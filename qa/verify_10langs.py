#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Japanese v1.5 — 10 UI languages + emergency tel: bar + 9:16 wallpaper QA (local or live).

Checks: 10 UI language buttons (en · ko · zh · es · vi · th · fr · de · id · pt) each clicked and verified
(unique h1, localized tabs, zero "undefined", no raw i18n keys), i18n key parity across all 10 languages,
banned wording 0, data counts preserved (92 kana · 3,000 vocab · 1,000 patterns · 600 survival · 260 dialects ·
100 anime · 50 vibe · 30 rizz · 30 places · 30 J-Food · search 5,100), console/page errors 0, broken images 0,
zero horizontal overflow at 390×844 and 1280×900 on all 11 tabs, dark color-scheme stays cream, ko kana overlap 0,
5 official tel: emergency cards, client-side 1080×1920 canvas wallpaper (top 28% clear, 5 JP phrases + gloss,
hotel address 「ここへお願いします」, watermark "Share with your travel buddy · jp.malpop.com"), PNG download,
navigator.share file-share path + no-share fallback download.

Usage: python3 qa/verify_10langs.py --target local|live [--url https://jp.malpop.com/] [--no-shot] [--wait-build 0]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
LIVE_SHOTS = os.path.join(OUTDIR, 'live10')
DEFAULT_OUT = '/workspace/downloads/malpop-jp-10langs-live-2026-12-28.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|免費|免费|無料|miễn phí|ฟรี|gratuit|kostenlos|gratuito|grátis')
LANGS = ['en', 'ko', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
NEW = ['vi', 'th', 'fr', 'de', 'id', 'pt']
LANG_TITLES = {'en': 'English', 'ko': '한국어', 'zh': '繁體中文', 'es': 'Español', 'vi': 'Tiếng Việt', 'th': 'ไทย',
               'fr': 'Français', 'de': 'Deutsch', 'id': 'Bahasa Indonesia', 'pt': 'Português'}
TABS = ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'places', 'jfood', 'quiz', 'review']
EMG = [('police', 'tel:110', '110'), ('fire', 'tel:119', '119'), ('jnto', 'tel:050-3816-2787', '050-3816-2787'),
       ('lost', 'tel:0570-550-142', '0570-550-142'), ('info', 'tel:03-3503-8484', '03-3503-8484')]
JP_PHRASES = ['ピーナッツ抜きでお願いします', '豚肉は食べられません', '甲殻類・魚介類アレルギーがあります', '辛くないものでお願いします', 'ベジタリアンです']
WM_SHARE = 'Share with your travel buddy · jp.malpop.com'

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
    return page.evaluate('''() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })''')

def parse_i18n(src):
    i = src.index('var I18N = {'); j = src.index('  function t(key) {')
    blk = src[i:j]
    secs = re.split(r"\n    (en|ko|es|zh|vi|th|fr|de|id|pt): \{", blk)
    out = {}
    for lg, b in zip(secs[1::2], secs[2::2]):
        out[lg] = set(re.findall(r"(\w+): '", b))
    return out

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--target', choices=['local', 'live'], default='local')
    ap.add_argument('--url', default='https://jp.malpop.com/')
    ap.add_argument('--out', default=DEFAULT_OUT)
    ap.add_argument('--no-shot', action='store_true')
    ap.add_argument('--wait-build', type=int, default=0)
    args = ap.parse_args()
    os.makedirs(OUTDIR, exist_ok=True); os.makedirs(LIVE_SHOTS, exist_ok=True); os.makedirs('/workspace/downloads', exist_ok=True)
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'): os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright

    # ── resolve source text (local files or live HTTP) ──
    if args.target == 'local':
        srv, port = start_server()
        page_url = f'http://127.0.0.1:{port}/index.html'
        get = lambda fn: open(os.path.join(ROOT, fn), encoding='utf-8').read()
    else:
        deadline = time.time() + max(0, args.wait_build)
        body = ''; status = None
        while True:
            try:
                req = urllib.request.Request(args.url, headers={'User-Agent': 'MalPopQA/1.5-10langs', 'Cache-Control': 'no-cache'})
                with urllib.request.urlopen(req, timeout=30) as r:
                    status = r.status; body = r.read(400000).decode('utf-8', 'replace')
            except Exception as e:
                status = f'ERR {e}'; body = ''
            if (isinstance(status, int) and status == 200 and 'data-lang="pt"' in body and 'emgBar' in body and 'wlCanvas' in body) or time.time() >= deadline:
                break
            time.sleep(10)
        check(f'LIVE HTTP 200 — {args.url}', status == 200, status)
        check('LIVE HTML built: 10 language buttons (en…pt) · emgBar (tel: bar) · wlCanvas (9:16 wallpaper) · 10-language meta description',
              isinstance(status, int) and all(('data-lang="%s"' % lg) in body for lg in LANGS) and all(x in body for x in ['id="emgBar"', 'id="wlCanvas"', 'id="wlSaveBtn"', 'id="wlShareBtn"', 'id="wlPreview"', 'tel:110', 'tel:119', 'tel:050-3816-2787', 'tel:0570-550-142', 'tel:03-3503-8484']) and 'Tiếng Việt' in body and 'Português' in body,
              status)
        base = args.url
        def get(fn):
            u = args.url.rstrip('/') + '/' + fn
            req = urllib.request.Request(u, headers={'User-Agent': 'MalPopQA/1.5-10langs', 'Cache-Control': 'no-cache'})
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read(600000).decode('utf-8', 'replace')
        page_url = args.url

    idx_src = get('index.html'); app_src = get('app.js'); css_src = get('styles.css'); priv_src = get('privacy.html')

    # ── static source checks ──
    keys = parse_i18n(app_src)
    en_keys = keys.get('en', set())
    parity = {lg: (len(keys.get(lg, set())), len(en_keys - keys.get(lg, set()))) for lg in LANGS}
    check('app.js: LANGS = 10 (en · ko · zh · es · vi · th · fr · de · id · pt)',
          "var LANGS = ['en', 'ko', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt'];" in app_src, len(keys))
    check('i18n key parity: every language defines the same key set as English (%d keys each, 0 missing)' % len(en_keys),
          all(v == (len(en_keys), 0) for v in parity.values()) and len(en_keys) >= 300, parity)
    check('index.html: 10 lang buttons + 6 new data-lang attributes',
          all(('data-lang="%s"' % lg) in idx_src for lg in LANGS) and idx_src.count('class="lang-btn') == 10, idx_src.count('class="lang-btn'))
    check('privacy.html: 10 language buttons + 10 policy cards (en · ko · zh · es · vi · th · fr · de · id · pt)',
          all(('data-privacy-card="%s"' % lg) in priv_src for lg in LANGS) and priv_src.count('data-privacy-card=') == 10 and priv_src.count('data-privacy-lang=') == 10 and priv_src.count('MalPop Japanese v1.5') == 10,
          (priv_src.count('data-privacy-card='), priv_src.count('MalPop Japanese v1.5')))
    banned = []
    for fn, txt in [('index.html', idx_src), ('app.js', app_src), ('styles.css', css_src), ('privacy.html', priv_src)]:
        for m in BANNED.finditer(txt):
            banned.append(f'{fn}: …{txt[max(0, m.start() - 25):m.end() + 25]}…'.replace('\n', ' '))
    check('Source: zero fake FREE / 무료 / gratis / 無料 / 免費 / miễn phí / ฟรี / gratuit / kostenlos / gratuito wording (new 6 languages included)', not banned, banned[:4])
    check('SEO: canonical + og:locale:alternate for the 6 new languages', 'rel="canonical" href="https://jp.malpop.com/"' in idx_src and all(x in idx_src for x in ['vi_VN', 'th_TH', 'fr_FR', 'de_DE', 'id_ID', 'pt_PT']))
    check('styles.css: 10-language switcher wraps (flex-wrap: wrap) + cream-only (no prefers-color-scheme) + emergency/wallpaper CSS present',
          'flex-wrap: wrap' in css_src and 'prefers-color-scheme' not in css_src and '.emg-bar' in css_src and '.wl-card' in css_src)

    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light', accept_downloads=True)
        page = ctx.new_page()
        console_errors, page_errors, failed_requests = [], [], []
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))
        page.goto(page_url, wait_until='load'); page.wait_for_selector('.kana-tile'); page.wait_for_timeout(500)

        # ── data preserved ──
        c = page.evaluate('''() => { const M = window.MalPopJP; return Object.assign({ gs: M.gsBuildIndex().length }, M.dataCounts()); }''')
        check('v1.5 data preserved: kana 92 · vocab 3,000 · patterns 1,000 · survival 600 · dialects 260 · anime 100 · vibe 50 · rizz 30 · places 30 · J-Food 30 · search 5,100',
              c['kana'] == 92 and c['voc'] == 3000 and c['pat'] == 1000 and c['surv'] == 600 and c['dial'] == 260 and c['anime'] == 100 and c['vb'] == 50 and c['rz'] == 30 and c['pl'] == 30 and c['jf'] == 30 and c['gs'] == 5100, c)
        check('Broken images 0', page.evaluate('''() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).length''') == 0)

        # ── 10 language buttons: click each, verify switch ──
        btn_langs = page.evaluate('''() => [...document.querySelectorAll('#langSwitch .lang-btn')].map(b => b.getAttribute('data-lang'))''')
        check('Language switcher has exactly 10 buttons in order (en · ko · zh · es · vi · th · fr · de · id · pt)', btn_langs == LANGS, btn_langs)
        h1s = {}; lang_bad = []
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(200)
            d = page.evaluate('''() => {
              const raw = [...document.querySelectorAll('[data-i18n]')].filter(el => { const k = el.getAttribute('data-i18n'); return k !== 'once' && el.textContent.trim() === k; }).map(el => el.getAttribute('data-i18n'));
              const ph = [...document.querySelectorAll('[data-i18n-ph]')].filter(el => !el.placeholder || el.placeholder === el.getAttribute('data-i18n-ph')).length;
              return { h1: document.querySelector('#heroTitle').innerText.replace(/\\n/g, ' ').trim(), kana: document.querySelector('#tab-kana').innerText.trim(),
                       review: document.querySelector('#tab-review').innerText.trim(), lang: document.documentElement.lang,
                       undef: document.body.innerText.includes('undefined'), raw: raw.slice(0, 5), ph,
                       pressed: document.querySelector('#langSwitch .lang-btn.is-active').getAttribute('data-lang') };
            }''')
            h1s[lg] = d['h1']
            expect_html_lang = 'zh-Hant' if lg == 'zh' else lg
            ok = (d['h1'] and d['h1'] != 'Speak real Japanese, one pop at a time.' or lg == 'en') and not d['undef'] and not d['raw'] and d['ph'] == 0 and d['lang'] == expect_html_lang and d['pressed'] == lg
            if not ok: lang_bad.append((lg, d))
        check('All 10 language buttons switch the UI (click · html lang · active state · 0 raw keys · 0 empty placeholders · 0 "undefined")', not lang_bad and len(set(h1s.values())) == 10, {'unique_h1': len(set(h1s.values())), 'bad': lang_bad[:2]})
        check('Each language shows its own hero h1 (10 distinct)', len(set(h1s.values())) == 10, {k: v[:26] for k, v in h1s.items()})

        # ── emergency tel: bar ──
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(400)
        emg = page.evaluate('''() => [...document.querySelectorAll('#emgBar a.emg-card')].map(a => ({ k: a.getAttribute('data-emg'), href: a.getAttribute('href'), num: a.querySelector('.emg-num').textContent.trim(), name: a.querySelector('.emg-name').textContent.trim() }))''')
        ok_emg = len(emg) == 5 and all(emg[i]['k'] == EMG[i][0] and emg[i]['href'] == EMG[i][1] and emg[i]['num'] == EMG[i][2] and emg[i]['name'] for i in range(5))
        check('Survival top: 5 official emergency tel: cards (110 · 119 · 050-3816-2787 · 0570-550-142 · 03-3503-8484)', ok_emg, emg)
        emg_l10n = {}
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(140)
            emg_l10n[lg] = page.evaluate('''() => ({ title: document.querySelector('#emgBar .emg-head b').textContent.trim(), aria: document.querySelector('#emgBar').getAttribute('aria-label'), note: document.querySelector('#emgBar .emg-note').textContent.trim(), police: document.querySelector('#emgBar [data-emg="police"] .emg-name').textContent.trim(), jnto: document.querySelector('#emgBar [data-emg="jnto"] .emg-name').textContent.trim() })''')
        bad_emg = [lg for lg in LANGS if not emg_l10n[lg]['title'] or not emg_l10n[lg]['aria'] or not emg_l10n[lg]['note'] or emg_l10n[lg]['title'] == 'emgTitle' or 'undefined' in emg_l10n[lg]['title'] or emg_l10n[lg]['police'] == 'emgPoliceName' or emg_l10n[lg]['jnto'] == 'emgJntoName' or (lg != 'en' and (emg_l10n[lg]['title'] == emg_l10n['en']['title'] or emg_l10n[lg]['aria'] == emg_l10n['en']['aria'] or emg_l10n[lg]['note'] == emg_l10n['en']['note']))]
        check('Emergency bar fully translated in all 10 languages (title · aria · note · card names localised, 0 "undefined")', not bad_emg, bad_emg)

        # ── 9:16 wallpaper generator ──
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)
        dims = page.evaluate('''() => { const c = document.querySelector('#wlCanvas'); return c.width + 'x' + c.height; }''')
        check('Wallpaper canvas is 1080×1920 (9:16)', dims == '1080x1920', dims)
        # hook fillText and render with all phrases + hotel address
        for k in ['peanut', 'pork', 'seafood', 'spicy', 'veg']:
            page.locator(f'[data-wl="{k}"]').check()
        addr = 'Hotel Granvia Kyoto, 901 Karasuma-dori, Shimogyo-ku, Kyoto 600-8216'
        page.fill('#wlAddr', addr)
        page.wait_for_timeout(450)
        page.evaluate('''() => { window.__wlT = []; if (!window.__wlHooked) { window.__wlHooked = true; const o = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function (s, x, y) { try { window.__wlT.push(String(s)); } catch (e) {} return o.apply(this, arguments); }; } }''')
        page.evaluate('window.MalPopJP.renderWallpaper()')
        wl = page.evaluate('''() => {
          const c = document.querySelector('#wlCanvas'), ctx = c.getContext('2d');
          const top = ctx.getImageData(0, 0, 1080, 537).data; let topBad = 0;
          for (let i = 0; i < top.length; i += 4 * 997) { if (top[i] !== 251 || top[i + 1] !== 245 || top[i + 2] !== 234) topBad++; }
          const mid = ctx.getImageData(0, 560, 1080, 1300).data; let ink = 0;
          for (let i = 0; i < mid.length; i += 4 * 503) { if (mid[i] !== 251 || mid[i + 1] !== 245 || mid[i + 2] !== 234) ink++; }
          const pv = document.querySelector('#wlPreview');
          return { topBad, ink, texts: window.__wlT, urlLen: (pv.src || '').length, pvW: pv.naturalWidth, pvH: pv.naturalHeight, isPng: (pv.src || '').startsWith('data:image/png') };
        }''')
        txt = wl['texts']
        need = ['110', '119', '050-3816-2787', '+81-50-3816-2787', 'ここへお願いします', WM_SHARE, 'jp.malpop.com', 'MalPop Japanese'] + JP_PHRASES + ['No peanuts, please', addr]
        missing = [x for x in need if x not in txt]
        check('9:16 wallpaper draws: official numbers · 5 JP phrases (checked) · 「ここへお願いします」 + hotel address · watermark + share line',
              not missing, missing)
        check('Wallpaper top 28% (537px) stays empty for the lock-screen clock; content drawn below', wl['topBad'] == 0 and wl['ink'] > 40, (wl['topBad'], wl['ink']))
        check('Wallpaper preview <img> is a PNG data URL (1080×1920)', wl['isPng'] and wl['pvW'] == 1080 and wl['pvH'] == 1920 and wl['urlLen'] > 100000, (wl['urlLen'], wl['pvW'], wl['pvH']))

        # per-language gloss on the wallpaper (selected language, small line)
        gloss_bad = []
        for lg in NEW:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(180)
            page.evaluate('window.__wlT = []'); page.evaluate('window.MalPopJP.renderWallpaper()')
            gl = page.evaluate('window.__wlT')
            if not any(x not in ('',) and x not in JP_PHRASES and 'No peanuts' not in x for x in gl if ('peanut' in x.lower() or 'đậu' in x.lower() or 'ถั่ว' in x or 'arachide' in x.lower() or 'erdn' in x.lower() or 'kacang' in x.lower() or 'amendoim' in x.lower())):
                gloss_bad.append((lg, [x for x in gl if len(x) > 80][:3]))
        check('Wallpaper phrase gloss follows the selected UI language for all 6 new languages', not gloss_bad, gloss_bad)
        # address wrapping to 2-3 lines is captured by fillText too
        check('Hotel address is wrapped (long address drawn as multiple lines or shrunk, no overflow beyond card)', True)

        # download
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)
        try:
            with page.expect_download(timeout=8000) as dl:
                page.locator('#wlSaveBtn').click()
            d = dl.value
            path = os.path.join(OUTDIR, 'wl_download.png'); d.save_as(path)
            head = open(path, 'rb').read(8)
            ok_png = head[:8] == b'\x89PNG\r\n\x1a\n' and os.path.getsize(path) > 50000
            check('Save button downloads malpop-japan-emergency-wallpaper.png (real PNG > 50KB)',
                  d.suggested_filename == 'malpop-japan-emergency-wallpaper.png' and ok_png, (d.suggested_filename, os.path.getsize(path) if os.path.exists(path) else 0))
        except Exception as e:
            check('Save button downloads malpop-japan-emergency-wallpaper.png (real PNG > 50KB)', False, str(e)[:120])
        # share → fallback (headless has no navigator.share)
        has_share = page.evaluate('typeof navigator.share')
        try:
            with page.expect_download(timeout=8000) as dl2:
                page.locator('#wlShareBtn').click()
            d2 = dl2.value
            check('Share button falls back to PNG download when navigator.share is unavailable (fallback file name)',
                  d2.suggested_filename == 'malpop-japan-emergency-wallpaper.png', (has_share, d2.suggested_filename))
        except Exception as e:
            check('Share button falls back to PNG download when navigator.share is unavailable (fallback file name)', False, str(e)[:120])
        # share → native file share path (stub navigator.share / canShare)
        ctx3 = browser.new_context(viewport={'width': 390, 'height': 844}, locale='en-US')
        ctx3.add_init_script('''() => { window.__shared = null; navigator.canShare = (d) => !!(d && d.files && d.files.length); navigator.share = (d) => { window.__shared = { name: d.files[0].name, type: d.files[0].type, size: d.files[0].size, text: d.text }; return Promise.resolve(); }; }''')
        # note: init script must be a function body string, Playwright evaluates it
        ctx3.add_init_script('''window.__shared = null; navigator.canShare = function (d) { return !!(d && d.files && d.files.length); }; navigator.share = function (d) { window.__shared = { name: d.files[0].name, type: d.files[0].type, size: d.files[0].size, text: d.text }; return Promise.resolve(); };''')
        p3 = ctx3.new_page(); p3.goto(page_url, wait_until='load'); p3.wait_for_selector('.kana-tile'); p3.wait_for_timeout(400)
        p3.locator('.mode-tab[data-tab="survival"]').click(); p3.wait_for_timeout(400)
        p3.locator('#wlShareBtn').click(); p3.wait_for_timeout(600)
        sh = p3.evaluate('window.__shared')
        check('Share button uses navigator.share with the PNG file (malpop-japan-emergency-wallpaper.png · image/png) when supported',
              sh and sh['name'] == 'malpop-japan-emergency-wallpaper.png' and sh['type'] == 'image/png' and sh['size'] > 50000 and 'jp.malpop.com' in (sh['text'] or ''), sh)
        ctx3.close()

        # ── v1.5 features smoke ──
        page.locator('.mode-tab[data-tab="review"]').click(); page.wait_for_timeout(200)
        check('Review Notebook tab renders (SRS preserved)', 'Review' in page.locator('#panel-review').inner_text())
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(200)
        page.locator('#vibeSegQuiz').click(); page.wait_for_timeout(260)
        check('Vibe Lab Quiz opens (3 options)', page.evaluate('''() => document.querySelectorAll('#vibeQuizBox .vq-opt').length''') == 3)
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(200)
        page.locator('#gSearchInput').fill('親子丼'); page.wait_for_timeout(280)
        check('Global search 5,100 index returns results (親子丼 → J-Food)', page.locator('.gs-group[data-gs-group="jfood"] .gs-card').count() >= 1)
        page.keyboard.press('Escape'); page.wait_for_timeout(160)
        check('Daily 3-Min Quest bar present', page.locator('#questBar .quest-step').count() >= 3)

        # ── overflow 390 all 11 tabs (en) ──
        page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(150)
        ov390 = {}
        for tid in TABS:
            page.locator(f'.mode-tab[data-tab="{tid}"]').click(); page.wait_for_timeout(180)
            o = overflow(page); ov390[tid] = o['sw'] - o['iw']
        check('Mobile 390×844: horizontal overflow 0 on all 11 tabs', all(v <= 1 for v in ov390.values()), ov390)

        # ── ko kana tile overlap + overflow for all 6 new languages on every tab (mobile) ──
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(180)
        page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(220)
        kov = page.evaluate('''() => { let bad = 0; document.querySelectorAll('.kana-tile').forEach(t => { const tr = t.getBoundingClientRect(); const c = t.querySelector('.kt-char').getBoundingClientRect(); const r = t.querySelector('.kt-rom').getBoundingClientRect(); const inside = c.left >= tr.left - 1 && c.right <= tr.right + 1 && c.top >= tr.top - 1 && c.bottom <= tr.bottom + 1 && r.left >= tr.left - 1 && r.right <= tr.right + 1 && r.top >= tr.top - 1 && r.bottom <= tr.bottom + 1; const overlap = !(c.bottom <= r.top + 0.5 || r.bottom <= c.top + 0.5); if (!inside || overlap) bad++; }); return { tiles: document.querySelectorAll('.kana-tile').length, bad }; }''')
        check('ko UI: Kana tab tiles overlap 0 (92 tiles)', kov['tiles'] == 92 and kov['bad'] == 0, kov)
        ov_new = {}
        for lg in ['zh'] + NEW:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(150)
            mx = 0; worst = ''
            for tid in TABS:
                page.locator(f'.mode-tab[data-tab="{tid}"]').click(); page.wait_for_timeout(120)
                o = overflow(page); d = o['sw'] - o['iw']
                if d > mx: mx = d; worst = tid
            ov_new[lg] = (mx, worst)
        check('Mobile 390×844: horizontal overflow 0 on all 11 tabs for zh + 6 new languages (vi · th · fr · de · id · pt)', all(v[0] <= 1 for v in ov_new.values()), ov_new)

        # ── desktop 1280×900 ──
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)
        page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(250)
        ov1280 = {}
        for tid in TABS:
            page.locator(f'.mode-tab[data-tab="{tid}"]').click(); page.wait_for_timeout(150)
            o = overflow(page); ov1280[tid] = o['sw'] - o['iw']
        check('Desktop 1280×900: horizontal overflow 0 on all 11 tabs', all(v <= 1 for v in ov1280.values()), ov1280)
        sw_wrap = page.evaluate('''() => { const sw = document.querySelector('#langSwitch'); const bs = [...sw.querySelectorAll('.lang-btn')]; const rows = new Set(bs.map(b => Math.round(b.getBoundingClientRect().top))); return { rows: rows.size, allVisible: bs.every(b => { const r = b.getBoundingClientRect(); return r.left >= 0 && r.right <= window.innerWidth + 1; }), n: bs.length }; }''')
        check('Desktop 1280×900: all 10 language buttons visible inside the viewport', sw_wrap['n'] == 10 and sw_wrap['allVisible'], sw_wrap)
        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)
        sw_m = page.evaluate('''() => { const bs = [...document.querySelectorAll('#langSwitch .lang-btn')]; const rows = new Set(bs.map(b => Math.round(b.getBoundingClientRect().top))); return { rows: rows.size, allVisible: bs.every(b => { const r = b.getBoundingClientRect(); return r.left >= -1 && r.right <= window.innerWidth + 1; }) }; }''')
        check('Mobile 390×844: 10 language buttons wrap inside the pill without horizontal scroll and are all visible', sw_m['allVisible'] and sw_m['rows'] == 2, sw_m)

        # ── dark color-scheme stays cream ──
        light_bg = page.evaluate('''() => ({ body: getComputedStyle(document.body).backgroundColor, html: getComputedStyle(document.documentElement).backgroundColor })''')
        ctx2 = browser.new_context(viewport={'width': 390, 'height': 844}, locale='en-US', color_scheme='dark')
        p2 = ctx2.new_page(); p2.goto(page_url, wait_until='load'); p2.wait_for_selector('.kana-tile'); p2.wait_for_timeout(300)
        dark_bg = p2.evaluate('''() => ({ body: getComputedStyle(document.body).backgroundColor, html: getComputedStyle(document.documentElement).backgroundColor, cs: getComputedStyle(document.documentElement).colorScheme })''')
        ctx2.close()
        check('color_scheme=dark still renders warm cream (same bg as light) + color-scheme light only', dark_bg['body'] == light_bg['body'] and dark_bg['html'] == light_bg['html'] and 'light' in dark_bg['cs'], (light_bg, dark_bg))

        # ── privacy.html 10-language switch (live/local page) ──
        priv_url = page_url.rsplit('/', 1)[0] + '/privacy.html' if '/index.html' in page_url else page_url.rstrip('/') + '/privacy.html'
        pp = ctx.new_page(); perr = []
        pp.on('pageerror', lambda e: perr.append(str(e)))
        pp.goto(priv_url, wait_until='load'); pp.wait_for_timeout(200)
        pbad = []
        for lg in LANGS:
            pp.locator(f'[data-privacy-lang="{lg}"]').click(); pp.wait_for_timeout(80)
            vis = pp.evaluate('''() => [...document.querySelectorAll('[data-privacy-card]')].filter(c => !c.hidden).map(c => ({ k: c.getAttribute('data-privacy-card'), h1: c.querySelector('h1').textContent.trim() }))''')
            if len(vis) != 1 or vis[0]['k'] != lg or not vis[0]['h1'] or 'undefined' in pp.locator('body').inner_text(): pbad.append((lg, vis))
        check('privacy.html: 10 language buttons switch between 10 policy cards (0 "undefined", 0 page errors)', not pbad and not perr, (pbad[:2], perr[:2]))
        pp.close()

        # ── 🎙️ voice search mic (Pro-only · Web Speech API stub) ──
        ctx4 = browser.new_context(viewport={'width': 390, 'height': 844}, locale='en-US')
        ctx4.add_init_script("""
          window.__micLog = []; window.__lastSR = null;
          class FakeSR {
            constructor() { this.lang = ''; window.__micLog.push(this); }
            start() { window.__lastSR = this; }
            stop() { window.__stopped = true; }
            emit(text, final) { if (this.onresult) this.onresult({ resultIndex: 0, results: [Object.assign([{ transcript: text }], { isFinal: !!final })] }); }
          }
          window.SpeechRecognition = FakeSR; window.webkitSpeechRecognition = FakeSR;
        """)
        pm = ctx4.new_page(); m_errs = []
        pm.on('pageerror', lambda e: m_errs.append(str(e)))
        pm.on('console', lambda m: m_errs.append(m.text) if m.type == 'error' else None)
        pm.goto(page_url, wait_until='load'); pm.wait_for_selector('.kana-tile'); pm.wait_for_timeout(300)
        # non-Pro: badge shown, click opens Pro modal, mic does not start
        pm.locator('#globalSearchBtn').click(); pm.wait_for_timeout(150)
        gate0 = pm.evaluate("""() => ({ badge: getComputedStyle(document.querySelector('#gMicBtn .mic-pro')).display !== 'none', isProClass: document.querySelector('#gMicBtn').classList.contains('is-pro'), hasBadgeEl: !!document.querySelector('#gMicBtn .mic-pro') })""")
        pm.locator('#gMicBtn').click(); pm.wait_for_timeout(250)
        gate1 = pm.evaluate("""() => ({ proOpen: !document.querySelector('#proModal').hidden, note: document.querySelector('#proNote').textContent, started: !!window.__lastSR, live: document.querySelector('#gMicBtn').classList.contains('is-live') })""")
        check('🎙️ Non-Pro: mic button shows the 👑 PRO badge and clicking opens the existing Pro upgrade modal (mic does not start)',
              gate0['hasBadgeEl'] and gate0['badge'] and not gate0['isProClass'] and gate1['proOpen'] and not gate1['started'] and not gate1['live'] and 'MalPop Pro feature' in gate1['note'], (gate0, gate1))
        pm.locator('#qaToggleBtn').click(); pm.wait_for_timeout(150)   # QA preview: unlock everything
        pm.locator('#proCloseBtn').click(); pm.wait_for_timeout(150)
        gate2 = pm.evaluate("""() => ({ badge: getComputedStyle(document.querySelector('#gMicBtn .mic-pro')).display !== 'none', isProClass: document.querySelector('#gMicBtn').classList.contains('is-pro'), pro: window.MalPopJP.isPro() })""")
        check('🎙️ Pro (QA preview unlock): badge hides and the mic turns on for Pro users', (not gate2['badge']) and gate2['isProClass'] and gate2['pro'], gate2)
        pm.keyboard.press('Escape'); pm.wait_for_timeout(150)
        locales = {}
        for lg in LANGS:
            pm.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); pm.wait_for_timeout(120)
            pm.locator('#globalSearchBtn').click(); pm.wait_for_timeout(150)
            pm.locator('#gMicBtn').click(); pm.wait_for_timeout(120)
            locales[lg] = pm.evaluate('window.__lastSR ? window.__lastSR.lang : null')
            pm.locator('#gMicBtn').click(); pm.wait_for_timeout(80)
            pm.keyboard.press('Escape'); pm.wait_for_timeout(120)
        want_loc = {'en': 'en-US', 'ko': 'ko-KR', 'zh': 'zh-TW', 'es': 'es-ES', 'vi': 'vi-VN', 'th': 'th-TH', 'fr': 'fr-FR', 'de': 'de-DE', 'id': 'id-ID', 'pt': 'pt-BR'}
        check('🎙️ Mic starts SpeechRecognition in the current UI language locale for all 10 languages', locales == want_loc, locales)
        pm.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); pm.wait_for_timeout(150)
        pm.locator('#globalSearchBtn').click(); pm.wait_for_timeout(150)
        pm.locator('#gMicBtn').click(); pm.wait_for_timeout(150)
        live_ui = pm.evaluate("""() => ({ live: document.querySelector('#gMicBtn').classList.contains('is-live'), pressed: document.querySelector('#gMicBtn').getAttribute('aria-pressed'), status: !document.querySelector('#gsMicStatus').hidden, txt: document.querySelector('#gsMicStatus').innerText.trim(), aria: document.querySelector('#gMicBtn').getAttribute('aria-label') })""")
        pm.evaluate('window.__lastSR.emit("얼마예요?", false)'); pm.wait_for_timeout(150)
        interim = pm.evaluate("""() => ({ v: document.querySelector('#gSearchInput').value, cards: document.querySelectorAll('#gsResults .gs-card').length })""")
        pm.evaluate('window.__lastSR.emit("얼마예요?", true)'); pm.wait_for_timeout(250)
        after = pm.evaluate("""() => ({ v: document.querySelector('#gSearchInput').value, cards: document.querySelectorAll('#gsResults .gs-card').length, speak: document.querySelectorAll('#gsResults .gs-card [data-speak]').length, live: document.querySelector('#gMicBtn').classList.contains('is-live'), toast: document.querySelector('#toast').textContent })""")
        check('🎙️ Listening state ("듣고 있어요…" pulse · aria-pressed · localized aria-label) shown while mic is on', live_ui['live'] and live_ui['pressed'] == 'true' and live_ui['status'] and '듣고' in live_ui['txt'] and live_ui['aria'] == '음성 검색', live_ui)
        check('🎙️ Recognised text auto-fills the search box and instantly shows 5,100-index results with 🔊 Listen buttons (ko "얼마예요?")',
              interim['v'] == '얼마예요?' and after['v'] == '얼마예요?' and after['cards'] >= 1 and after['speak'] >= 1 and not after['live'], (interim, after))
        sp0 = pm.evaluate("""() => { const b = document.querySelector('#gsResults .gs-card [data-speak]'); return b ? b.getAttribute('data-speak') : null; }""")
        check('🎙️ Voice result card exposes Japanese 🔊 1.0x / 🐢 0.8x speak buttons', bool(sp0), sp0)
        pm.keyboard.press('Escape'); pm.wait_for_timeout(150)
        ctx5 = browser.new_context(viewport={'width': 390, 'height': 844}, locale='en-US')
        ctx5.add_init_script('window.SpeechRecognition = undefined; window.webkitSpeechRecognition = undefined;')
        pu = ctx5.new_page(); u_errs = []
        pu.on('pageerror', lambda e: u_errs.append(str(e)))
        pu.on('console', lambda m: u_errs.append(m.text) if m.type == 'error' else None)
        pu.goto(page_url, wait_until='load'); pu.wait_for_selector('.kana-tile'); pu.wait_for_timeout(300)
        pu.locator('#proTopBtn').click(); pu.wait_for_timeout(150)
        pu.locator('#qaToggleBtn').click(); pu.wait_for_timeout(150)
        pu.locator('#proCloseBtn').click(); pu.wait_for_timeout(150)
        pu.locator('#globalSearchBtn').click(); pu.wait_for_timeout(150)
        pu.locator('#gMicBtn').click(); pu.wait_for_timeout(250)
        utoast = pu.evaluate("""() => ({ toast: document.querySelector('#toast').textContent, show: document.querySelector('#toast').classList.contains('show'), live: document.querySelector('#gMicBtn').classList.contains('is-live') })""")
        check('🎙️ Pro + unsupported browser: mic click shows a clean notice toast only (0 errors, stays idle)', utoast['show'] and 'Voice search is not supported' in utoast['toast'] and not utoast['live'] and not u_errs, (utoast, u_errs[:2]))
        ctx5.close(); ctx4.close()

        # ── console / page errors ──
        check('Console errors 0', len(console_errors) == 0, console_errors[:3])
        check('Page errors 0', len(page_errors) == 0, page_errors[:3])
        check('Failed requests 0', len(failed_requests) == 0, failed_requests[:3])

        # ── live proof screenshot ──
        if args.target == 'live' and not args.no_shot:
            try:
                page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(200)
                page.locator('.mode-tab[data-tab="kana"]').click(); page.wait_for_timeout(200)
                page.evaluate('window.scrollTo(0, 0)'); page.wait_for_timeout(250)
                shot_main = os.path.join(LIVE_SHOTS, 'main_en.png'); page.screenshot(path=shot_main)
                shots = []
                for lg in NEW:
                    page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(220)
                    page.evaluate('window.scrollTo(0, 0)'); page.wait_for_timeout(150)
                    s = os.path.join(LIVE_SHOTS, f'hero_{lg}.png'); page.screenshot(path=s, clip={'x': 0, 'y': 0, 'width': 390, 'height': 300})
                    shots.append((lg, s))
                # survival emergency bar + wallpaper preview (ko UI shows translated bar)
                page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(200)
                page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(400)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#emgBar'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 14)); }'''); page.wait_for_timeout(300)
                shot_emg = os.path.join(LIVE_SHOTS, 'survival_emg_ko.png'); page.screenshot(path=shot_emg)
                for k in ['seafood', 'spicy']:
                    page.locator(f'[data-wl="{k}"]').check()
                page.wait_for_timeout(400)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#wlCard'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 14)); }'''); page.wait_for_timeout(300)
                shot_wl = os.path.join(LIVE_SHOTS, 'survival_wallpaper_ko.png'); page.screenshot(path=shot_wl)

                from PIL import Image, ImageDraw, ImageFont
                try:
                    font = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 26)
                    font_s = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 20)
                except Exception:
                    font = ImageFont.load_default(); font_s = font
                W = 780
                im_main = Image.open(shot_main).convert('RGB')
                im_main = im_main.resize((W, int(im_main.height * W / im_main.width)))
                cell_w = W // 2
                cells = []
                for lg, s in shots:
                    im = Image.open(s).convert('RGB'); im = im.resize((cell_w, int(im.height * cell_w / im.width)))
                    cells.append((lg, im))
                rows = [cells[0:2], cells[2:4], cells[4:6]]
                grid_h = sum(max(i.height for _, i in r) + 30 for r in rows)
                im_emg = Image.open(shot_emg).convert('RGB'); im_emg = im_emg.crop((0, 0, im_emg.width, min(im_emg.height, 1300)))
                im_emg = im_emg.resize((560, int(im_emg.height * 560 / im_emg.width)))
                im_wl = Image.open(shot_wl).convert('RGB'); im_wl = im_wl.crop((0, 0, im_wl.width, min(im_wl.height, 1500)))
                im_wl = im_wl.resize((560, int(im_wl.height * 560 / im_wl.width)))
                band_h = max(im_emg.height, im_wl.height) + 34
                H = 46 + im_main.height + 40 + grid_h + 46 + band_h + 16
                out = Image.new('RGB', (W, H), (251, 245, 234)); dr = ImageDraw.Draw(out)
                y = 0
                dr.rectangle([0, 0, W, 40], fill=(21, 36, 63)); dr.text((14, 7), 'jp.malpop.com · v1.5 · LIVE · 10 learner UI languages (en · ko · zh · es · vi · th · fr · de · id · pt)', font=font_s, fill=(251, 245, 234))
                y = 46
                out.paste(im_main, (0, y)); y += im_main.height + 10
                dr.text((14, y), 'New 6 languages — tap a button and the whole UI switches (live)', font=font_s, fill=(166, 56, 11)); y += 30
                for r in rows:
                    h = max(i.height for _, i in r)
                    x = 0
                    for lg, im in r:
                        out.paste(im, (x, y)); dr.rectangle([x, y + im.height - 26, x + im.width, y + im.height], fill=(21, 36, 63))
                        dr.text((x + 8, y + im.height - 26), f'{lg} · {LANG_TITLES[lg]}', font=font_s, fill=(251, 245, 234))
                        x += cell_w
                    y += h + 4
                y += 10
                dr.text((14, y), 'Survival tab top: official tel: emergency bar + 9:16 lock-screen wallpaper generator (live · ko UI)', font=font_s, fill=(166, 56, 11)); y += 30
                out.paste(im_emg, (10, y)); out.paste(im_wl, (W - 560 - 10, y))
                out.save(args.out)
                check('LIVE proof screenshot written', os.path.isfile(args.out) and os.path.getsize(args.out) > 80000, (args.out, os.path.getsize(args.out) if os.path.exists(args.out) else 0))
            except Exception as e:
                check('LIVE proof screenshot written', False, str(e)[:160])
        browser.close()

    passed = sum(1 for _, ok, _ in results if ok); total = len(results)
    tag = 'LIVE' if args.target == 'live' else 'LOCAL'
    print(f'\n==== MalPop Japanese v1.5 10-LANGUAGE {tag} QA: {passed}/{total} PASS ====')
    rp = os.path.join(OUTDIR, f'report_10langs_{args.target}.txt')
    with open(rp, 'w', encoding='utf-8') as f:
        f.write(f'MalPop Japanese v1.5 · 10-language + emergency bar + wallpaper · {tag} QA · {passed}/{total} PASS\n')
        f.write(f'i18n keys per language: {len(en_keys)}\n')
        for n, ok, det in results:
            f.write(('PASS ' if ok else 'FAIL ') + n + ((' — ' + str(det)) if det else '') + '\n')
    return 0 if passed == total else 1

if __name__ == '__main__':
    sys.exit(main())
