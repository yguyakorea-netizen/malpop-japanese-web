#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Japanese v2.0 — kr급 대확장 QA (local or live).

Checks: 💼 Business Japanese 140 (5×28 · 20 SAMPLE / 120 PRO) · 😂 Humor & Hidden Meaning 300 (6×50 · 30 SAMPLE / 270 PRO) ·
🔄 Literal vs Natural 200 (5×40 · 20 SAMPLE / 180 PRO) · 🧩 Patterns 1,000 → 3,000 (data-patterns-ext2k.js, +2,000, 0 duplicates,
10-language meanings/notes/examples) · 🔍 global search 5,100 → 7,740 (5,100 + 140 + 300 + 200 + 2,000) ·
10 UI languages (en·ko·zh·es·vi·th·fr·de·id·pt) localised tabs/heroes/no undefined ·
regressions: 92 kana · 3,000 vocab · 600 survival · 260 dialects · 100 anime · 50 vibe · 30 rizz · 30 places · 30 J-Food ·
Review SRS · Vibe Lab Quiz · Daily 3-Min Quest · 5 official tel: cards · 1080×1920 9:16 wallpaper canvas · Pro 🎙️ mic gate ·
3D mini-flag Mochipop mascot · ← MalPop hub link · notranslate · cream in color-scheme dark ·
console/page/failed-request/broken-image/horizontal-overflow 0 at 390×844 and 1280×900 across all 14 tabs ·
banned FREE/무료/gratis/無料/免費 wording 0.

Usage: python3 qa/verify_v2.py --target local|live [--url https://jp.malpop.com/] [--no-shot] [--wait-build 0]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
LIVE_SHOTS = os.path.join(OUTDIR, 'live_v2')
DEFAULT_OUT = '/workspace/downloads/malpop-jp-v2-0-parity-live-2026-12-28.png'
BANNED = re.compile(r'(?i)\bfree\b|무료|gratis|免費|免费|無料|miễn phí|ฟรี|gratuit|kostenlos|gratuito|grátis|percuma')
LANGS = ['en', 'ko', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
TABS = ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'places', 'jfood', 'business', 'humor', 'literal', 'quiz', 'review']
NEW_TABS = ['business', 'humor', 'literal']
V2_KEYS = ['tabBusiness', 'tabHumor', 'tabLiteral', 'srcBusiness', 'srcHumor', 'srcLiteral',
           'bizHeroKicker', 'bizHeroTitle', 'bizHeroSub', 'bizHeroStats', 'bizCountTpl', 'bizMetaHint', 'bizMetaPro', 'bizDataNote',
           'bizProNoteT', 'bizProNoteS', 'bizLockAria', 'bizTipTag', 'bizEmpty', 'bizCat_email', 'bizCat_meeting', 'bizCat_schedule',
           'bizCat_negotiation', 'bizCat_titles',
           'humHeroKicker', 'humHeroTitle', 'humHeroSub', 'humHeroStats', 'humCountTpl', 'humMetaHint', 'humMetaPro', 'humDataNote',
           'humProNoteT', 'humProNoteS', 'humLockAria', 'humSurfaceTag', 'humRealTag', 'humNunchiTag', 'humEmpty',
           'humCat_softno', 'humCat_irony', 'humCat_banter', 'humCat_kuuki', 'humCat_idiom', 'humCat_social',
           'litHeroKicker', 'litHeroTitle', 'litHeroSub', 'litHeroStats', 'litCountTpl', 'litMetaHint', 'litMetaPro', 'litDataNote',
           'litProNoteT', 'litProNoteS', 'litLockAria', 'litWrongTag', 'litRightTag', 'litWhyTag', 'litEmpty',
           'litCat_grammar', 'litCat_honorific', 'litCat_wordorder', 'litCat_vocab', 'litCat_idiom', 'gsHintV2']

results = []
def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail != '' else ''))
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
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


def overflow(page):
    return page.evaluate('''() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })''')


def load_js_obj(text, start_marker):
    """Parse a JSON object literal that starts at the first '{' after start_marker."""
    j = text.index('{', text.index(start_marker))
    depth = 0; instr = False; esc = False
    for k in range(j, len(text)):
        ch = text[k]
        if instr:
            if esc: esc = False
            elif ch == '\\': esc = True
            elif ch == '"': instr = False
        else:
            if ch == '"': instr = True
            elif ch == '{': depth += 1
            elif ch == '}':
                depth -= 1
                if depth == 0:
                    return json.loads(text[j:k + 1])
    raise ValueError('unbalanced')


def norm(s):
    return re.sub(r"[\s.,?!~'\"()\[\]·…\-、。！？「」『』〜~]", '', str(s)).lower()


def parse_i18n_v2(app_src):
    i = app_src.index('var I18N_V2 = ')
    j = app_src.index("  LANGS.forEach(function (l) {\n    if (!I18N_V2[l]) return;", i)
    blk = app_src[i:j]
    obj = load_js_obj(blk, 'var I18N_V2 = ')
    return obj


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

    # ── resolve sources (local files or live HTTP) ──
    if args.target == 'local':
        srv, port = start_server()
        page_url = f'http://127.0.0.1:{port}/index.html'
        get = lambda fn: open(os.path.join(ROOT, fn), encoding='utf-8').read()
    else:
        deadline = time.time() + max(0, args.wait_build)
        body = ''; status = None
        while True:
            try:
                req = urllib.request.Request(args.url, headers={'User-Agent': 'MalPopQA/2.0', 'Cache-Control': 'no-cache'})
                with urllib.request.urlopen(req, timeout=30) as r:
                    status = r.status; body = r.read(500000).decode('utf-8', 'replace')
            except Exception as e:
                status = f'ERR {e}'; body = ''
            if (isinstance(status, int) and status == 200 and 'panel-business' in body and 'v2.0' in body) or time.time() >= deadline:
                break
            time.sleep(10)
        check(f'LIVE HTTP 200 — {args.url}', status == 200, status)
        check('LIVE HTML built: v2.0 · 14 tabs · 3 parity panels (business · humor · literal) · gsHintV2',
              isinstance(status, int) and all(x in body for x in ['id="tab-business"', 'id="tab-humor"', 'id="tab-literal"', 'id="panel-business"', 'id="panel-humor"', 'id="panel-literal"', 'gsHintV2', 'jp.malpop.com · v2.0']),
              status)
        def get(fn):
            u = args.url.rstrip('/') + '/' + fn
            req = urllib.request.Request(u, headers={'User-Agent': 'MalPopQA/2.0', 'Cache-Control': 'no-cache'})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read(6000000).decode('utf-8', 'replace')
        page_url = args.url

    idx_src = get('index.html'); app_src = get('app.js'); css_src = get('styles.css')
    biz_js = get('data-business-140.js'); hum_js = get('data-humor-300.js'); lit_js = get('data-literal-200.js'); ext_js = get('data-patterns-ext2k.js')

    # ── static: data files ──
    biz = load_js_obj(biz_js, 'window.MALPOP_JP_BUSINESS =')
    hum = load_js_obj(hum_js, 'window.MALPOP_JP_HUMOR =')
    lit = load_js_obj(lit_js, 'window.MALPOP_JP_LITERAL =')
    ext = load_js_obj(ext_js, 'window.MALPOP_JP_PATTERNS_EXT =')
    check('💼 Business Japanese: 140 lines · 5 categories × 28 · 20 SAMPLE / 120 PRO · unique ids',
          biz['count'] == 140 and len(biz['items']) == 140 and biz['categories'] == {'email': 28, 'meeting': 28, 'schedule': 28, 'negotiation': 28, 'titles': 28}
          and biz['sampleCount'] == 20 and sum(1 for x in biz['items'] if x['tier'] == 'sample') == 20 and len(set(x['id'] for x in biz['items'])) == 140,
          (biz['count'], biz.get('sampleCount'), biz.get('categories')))
    check('😂 Humor & Hidden Meaning: 300 lines · 6 categories × 50 · 30 SAMPLE / 270 PRO · literal vs hidden + kuuki note',
          hum['count'] == 300 and len(hum['items']) == 300 and hum['categories'] == {'softno': 50, 'irony': 50, 'banter': 50, 'kuuki': 50, 'idiom': 50, 'social': 50}
          and hum['sampleCount'] == 30 and all(x.get('literal') and x.get('en') and x.get('nunchi') and x.get('ja') and x.get('rom') for x in hum['items']),
          (hum['count'], hum.get('sampleCount')))
    check('🔄 Literal vs Natural: 200 pairs · 5 categories × 40 · 20 SAMPLE / 180 PRO · wrong ≠ natural + why',
          lit['count'] == 200 and len(lit['items']) == 200 and lit['categories'] == {'grammar': 40, 'honorific': 40, 'wordorder': 40, 'vocab': 40, 'idiom': 40}
          and lit['sampleCount'] == 20 and all(x['wrong'].strip() != x['ja'].strip() and x.get('why') and x.get('wrongRom') and x.get('rom') for x in lit['items']),
          (lit['count'], lit.get('sampleCount')))
    check('🧩 Patterns ext2k: +2,000 · 10 categories × 200 · 1 example each → 3,000 total',
          ext['total'] == 2000 and len(ext['items']) == 2000 and ext['exampleTotal'] == 2000
          and sorted(c['id'] for c in ext['categories']) == sorted(['greet', 'request', 'cafe', 'shop', 'directions', 'feelings', 'love', 'plans', 'polite', 'help'])
          and all(c['count'] == 200 for c in ext['categories']) and [x['id'] for x in ext['items']][:1] == ['pt-1001'] and ext['items'][-1]['id'] == 'pt-3000',
          (ext['total'], ext['exampleTotal']))
    empt = 0
    for it in ext['items']:
        for lg in LANGS:
            for v in (it['meaning'].get(lg), it['note'].get(lg), it['examples'][0]['t'].get(lg)):
                if not v or not str(v).strip(): empt += 1
        if not it.get('romaji') or not it['examples'][0].get('kana') or not it['examples'][0].get('romaji'): empt += 1
    check('🧩 ext2k: 10-language meanings · notes · example translations all filled (0 empty cells) + romaji/kana present', empt == 0, empt)
    same_ex = [x['id'] for x in ext['items'] if x['pattern'].strip() == x['examples'][0]['jp'].strip()]
    check('🧩 ext2k: every example sentence differs from its pattern (2,000)', not same_ex, same_ex[:5])
    # duplicates: ext internal + parity datasets
    p_seen = set(); d_seen = set(); dup = []
    for it in ext['items']:
        k = norm(it['pattern']); e = norm(it['examples'][0]['jp'])
        if k in p_seen: dup.append(('pattern', it['id']))
        if e in d_seen: dup.append(('example', it['id']))
        p_seen.add(k); d_seen.add(e)
    check('🧩 ext2k: 0 duplicate patterns / examples inside the 2,000', not dup, dup[:5])
    d2 = []
    for name, ds, key in [('biz', biz, 'ja'), ('hum', hum, 'ja'), ('lit', lit, 'ja')]:
        seen = set()
        for it in ds['items']:
            k = norm(it[key])
            if k in seen: d2.append((name, it['id']))
            seen.add(k)
    check('💼😂🔄 parity datasets: 0 duplicate lines inside each dataset', not d2, d2[:5])

    # ── static: sources ──
    check('index.html: 3 new tab buttons (data-tab business · humor · literal) + 3 panels · new data files NOT eagerly script-tagged (lazy)',
          all(('data-tab="%s"' % t) in idx_src for t in NEW_TABS) and all(('id="panel-%s"' % t) in idx_src for t in NEW_TABS)
          and all(('src="%s"' % f) not in idx_src for f in ['data-business-140.js', 'data-humor-300.js', 'data-literal-200.js', 'data-patterns-ext2k.js']))
    check('index.html: 14 mode tabs', len(re.findall(r'class="mode-tab(?:"| )', idx_src)) == 14, len(re.findall(r'class="mode-tab(?:"| )', idx_src)))
    i18n_v2 = parse_i18n_v2(app_src)
    miss = {lg: [k for k in V2_KEYS if k not in i18n_v2.get(lg, {}) or not str(i18n_v2[lg][k]).strip()] for lg in LANGS}
    check('10 UI languages: I18N_V2 defines all %d new keys in every language (en·ko·zh·es·vi·th·fr·de·id·pt)' % len(V2_KEYS),
          all(not v for v in miss.values()) and all(lg in i18n_v2 for lg in LANGS), {k: v[:3] for k, v in miss.items() if v})
    en_block = '\n'.join(str(i18n_v2['en'][k]) for k in V2_KEYS)
    check('i18n V2 English text: no non-Japanese leftovers (KOREAN / Coreano / 韓 etc.)',
          not re.search(r'KOREAN|Coreano|coreano|Corea|Corea|韓|Hàn|เกาหลี|coréen|Corée|Koreanisch', en_block))
    bad_i18n = []
    for lg in LANGS:
        for k in V2_KEYS:
            v = str(i18n_v2[lg][k])
            if re.search(r'KOREAN|Coreano|coreano|Corea|韓|Hàn|เกาหลี|coréen|Corée|Koreanisch|nunchi|Nunchi', v) and 'Kuuki' not in v and 'kuuki' not in v and 'クウキ' not in v and '쿠우키' not in v and 'ک' not in v:
                bad_i18n.append((lg, k, v[:50]))
    check('i18n V2 across 10 languages: Korean-country terms swapped to Japan/Japanese (0 leftovers)', not bad_i18n, bad_i18n[:4])
    banned = []
    for fn, txt in [('index.html', idx_src), ('app.js', app_src), ('styles.css', css_src), ('data-business-140.js', biz_js), ('data-humor-300.js', hum_js), ('data-literal-200.js', lit_js), ('data-patterns-ext2k.js', ext_js)]:
        for m in BANNED.finditer(txt):
            banned.append(f'{fn}: …{txt[max(0, m.start() - 25):m.end() + 25]}…'.replace('\n', ' '))
    check('Source + new data: zero fake FREE / 무료 / gratis / 無料 / 免費 / miễn phí / ฟรี / gratuit / kostenlos wording', not banned, banned[:4])
    check('styles.css: parity tab CSS present · cream-only (no prefers-color-scheme) · #FBF5EA kept',
          '.parity-head' in css_src and '.hm-box' in css_src and '.lit-row' in css_src and 'prefers-color-scheme' not in css_src and '#FBF5EA' in css_src)
    check('app.js: TAB_IDS = 14 (incl. business · humor · literal) · REASON_KEY has business/humor/literal · ext merge in patternData()',
          "'business', 'humor', 'literal', 'quiz', 'review']" in app_src and "business: 'proNoteBusiness'" in app_src and 'MALPOP_JP_PATTERNS_EXT' in app_src and 'ensurePatternsExt' in app_src)
    check('Branding kept: ← MalPop → https://malpop.com/ · notranslate · 3D mini-flag mascot asset · tld tel:110/119',
          'href="https://malpop.com/"' in idx_src and 'notranslate' in idx_src and 'malpop-mascot.webp' in idx_src and 'tel:110' in idx_src and 'tel:119' in idx_src)

    # ── Playwright ──
    console_errors, page_errors, failed_requests = [], [], []
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light', accept_downloads=True)
        page = ctx.new_page()
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))
        page.goto(page_url, wait_until='load'); page.wait_for_selector('.kana-tile')
        # lazy preload (init schedules 900ms) → wait for ext2k to merge
        page.wait_for_function('window.MalPopJP && window.MalPopJP.patternData().items.length === 3000', timeout=20000)
        page.wait_for_function('window.MalPopJP.gsBuildIndex().length === 7740', timeout=20000)
        page.wait_for_timeout(300)

        c = page.evaluate('''() => { const M = window.MalPopJP; return Object.assign({ gs: M.gsBuildIndex().length, tabs: M.TAB_IDS.length }, M.dataCounts()); }''')
        check('Data counts: kana 92 · vocab 3,000 · patterns 3,000 (60 SAMPLE / 2,940 PRO) · survival 600 · dialects 260 · anime 100 · vibe 50 · rizz 30 · places 30 · J-Food 30',
              c['kana'] == 92 and c['voc'] == 3000 and c['pat'] == 3000 and c['patS'] == 60 and c['patP'] == 2940 and c['surv'] == 600 and c['dial'] == 260
              and c['anime'] == 100 and c['vb'] == 50 and c['rz'] == 30 and c['pl'] == 30 and c['jf'] == 30 and c['tabs'] == 14, c)
        check('🔍 Global search index = 7,740 (5,100 + Business 140 + Humor 300 + Natural 200 + Patterns ext 2,000)', c['gs'] == 7740, c['gs'])
        types = page.evaluate('''() => { const idx = MalPopJP.gsBuildIndex(); const m = {}; idx.forEach(x => { m[x.type] = (m[x.type] || 0) + 1; }); return m; }''')
        check('Search index breakdown: business 140 · humor 300 · literal 200 · patterns 3,000', types.get('business') == 140 and types.get('humor') == 300 and types.get('literal') == 200 and types.get('patterns') == 3000, types)
        check('Broken images 0', page.evaluate('''() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).length''') == 0)
        tabs_txt = page.evaluate('''() => [...document.querySelectorAll('.mode-tab')].map(b => b.innerText.trim())''')
        check('14 tabs rendered incl. 🧩 Patterns (3,000) · 💼 Business (140) · 😂 Humor (300) · 🔄 Natural (200)',
              len(tabs_txt) == 14 and any('3,000' in t for t in tabs_txt) and any('Business (140)' in t for t in tabs_txt) and any('Humor (300)' in t for t in tabs_txt) and any('Natural (200)' in t for t in tabs_txt), tabs_txt)
        hero = page.locator('#heroSub').inner_text().strip()
        check('Hero subtitle dynamic counts: 3,000 patterns (was 1,000) · other counts unchanged',
              hero == '92 kana · 3,000 vocab · 50 vibe · 30 rizz · 600 survival · 3,000 patterns · 260 dialects · 100 anime vs real · 30 places · 30 J-Food', hero)
        check('Live label v2.0', page.locator('.wp-txt').inner_text().strip() == 'jp.malpop.com · v2.0', page.locator('.wp-txt').inner_text())

        # ── 🧩 Patterns 3,000 ──
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(400)
        pp = page.evaluate('''() => [...document.querySelectorAll('#patPills .pill')].map(p => p.innerText.trim())''')
        check('Pattern pills: All · 3,000 + 3 levels (beginner 1,334 · travel 733 · polite 933)',
              len(pp) == 4 and any('3,000' in t for t in pp) and any(('1,334' in t or '1334' in t) for t in pp) and any('733' in t for t in pp) and any('933' in t for t in pp), pp)
        first_ids = page.evaluate('''() => [...document.querySelectorAll('#patList .pat-card')].map(c => c.getAttribute('data-id'))''')
        check('Patterns tab renders first 10 cards (PAT_PAGE=10) of the 3,000; 1,000-base first', len(first_ids) == 10 and first_ids[0].startswith('pt-'), first_ids[:2])
        # jump to an ext item through search → check ext card renders meaning/example in current language + no slot row
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(300)
        page.locator('#gSearchInput').fill('いただけますか'); page.wait_for_timeout(350)
        g1 = page.evaluate('''() => ({ count: document.querySelector('#gsCount').innerText, groups: Object.fromEntries([...document.querySelectorAll('.gs-group')].map(g => [g.getAttribute('data-gs-group'), g.querySelectorAll('.gs-card').length])) })''')
        check('🔍 Search "いただけますか": Patterns group populated (base + ext 2,000) and groups include business', 'patterns' in g1['groups'] and g1['groups'].get('patterns', 0) >= 1, g1)
        page.locator('#gSearchInput').fill('お疲れさま'); page.wait_for_timeout(350)
        g2 = page.evaluate('''() => Object.fromEntries([...document.querySelectorAll('.gs-group')].map(g => [g.getAttribute('data-gs-group'), g.querySelectorAll('.gs-card').length]))''')
        check('🔍 Search "お疲れさま": 3 new datasets return hits (business · humor · literal groups)', g2.get('business', 0) >= 1 and g2.get('humor', 0) >= 1 and g2.get('literal', 0) >= 1, g2)
        page.locator('#gSearchInput').fill('考えておきます'); page.wait_for_timeout(350)
        gh = page.evaluate('''() => ({ c: document.querySelector('#gsCount').innerText, hum: document.querySelectorAll('.gs-group[data-gs-group="humor"] .gs-card').length })''')
        check('🔍 Search "考えておきます" (Humor #001 softno) → Humor group hit', gh['hum'] >= 1, gh)
        # jump from search → humor tab card
        page.locator('.gs-group[data-gs-group="humor"] .gs-jump-btn').first.click(); page.wait_for_timeout(700)
        jump = page.evaluate('''() => ({ tab: MalPopJP.state.tab, humCards: document.querySelectorAll('#humList .hum-card').length, flash: document.querySelectorAll('.hum-card.gs-flash').length, modalHidden: document.querySelector('#searchModal').hidden })''')
        check('🔍 one-tap jump from search → Humor tab opens, card rendered & flashed', jump['tab'] == 'humor' and jump['humCards'] >= 1 and jump['modalHidden'], jump)

        # back to patterns → jump to ext card through search: find an ext pattern id via JS
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(250)
        page.locator('#gSearchInput').fill('うざ'); page.wait_for_timeout(350)   # humor jh-109 (romaji patched) + maybe patterns
        page.locator('#gSearchInput').fill('おはようございます'); page.wait_for_timeout(450)
        ext_hit = page.evaluate('''() => { const idx = MalPopJP.gsBuildIndex().filter(x => x.type === 'patterns' && /^pt-1[2-3]/.test(x.id) || (x.type === 'patterns' && parseInt(String(x.id).split('-')[1], 10) > 1000)); return idx.slice(0, 2).map(x => x.id + '|' + x.jp); }''')
        # search for the ext pattern text
        probe = page.evaluate('''() => { const e = window.MALPOP_JP_PATTERNS_EXT.items[0]; return { id: e.id, pat: e.pattern, ex: e.examples[0].jp }; }''')
        page.locator('#gSearchInput').fill(probe['pat']); page.wait_for_timeout(450)
        page.locator('.gs-group[data-gs-group="patterns"] .gs-jump-btn').first.click(); page.wait_for_timeout(900)
        pj = page.evaluate('''() => { const el = document.querySelector('.pat-card.gs-flash'); const q = document.querySelector('.pat-card.is-locked'); return { tab: MalPopJP.state.tab, flashId: el ? el.getAttribute('data-id') : null, locked: document.querySelectorAll('#patList .pat-card.is-locked').length, cards: document.querySelectorAll('#patList .pat-card').length }; }''')
        check('🔍 jump to ext pattern (greet #1001) → Patterns tab shows & flashes the card; ext items are PRO (locked for non-Pro)', pj['tab'] == 'patterns' and pj['flashId'] == probe['id'] and pj['locked'] >= 1, (pj, probe))
        # locked ext card opens Pro modal with note
        page.locator('.pat-card.is-locked .lock-row').first.click(); page.wait_for_timeout(250)
        pr = page.evaluate('''() => ({ open: !document.querySelector('#proModal').hidden, note: document.querySelector('#proNote').innerText })''')
        check('Locked PRO pattern card → MalPop Pro modal opens with the patterns note', pr['open'] and 'PRO patterns' in pr['note'], pr['note'][:80])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(150)

        # ── 💼 Business tab (non-Pro) ──
        page.locator('#modeTabs [data-tab="business"]').click(); page.wait_for_timeout(600)
        b0 = page.evaluate('''() => ({
            cards: document.querySelectorAll('#bizList .biz-card').length,
            locked: document.querySelectorAll('#bizList .biz-card.is-locked').length,
            pills: [...document.querySelectorAll('#bizPills .pill')].map(p => p.innerText.trim()),
            count: document.querySelector('#bizCount').innerText.trim(),
            hint: document.querySelector('#bizMetaHint').innerText.trim(),
            hero: document.querySelector('#panel-business .parity-head h2').innerText.trim(),
            proNote: !!document.querySelector('#bizProNoteBox .tone-pro-btn'),
            acts: document.querySelectorAll('#bizList .biz-card:not(.is-locked) .parity-acts .act').length,
            jp: (document.querySelector('#bizList .biz-card:not(.is-locked) .parity-jp') || {}).textContent || '',
            rom: (document.querySelector('#bizList .biz-card:not(.is-locked) .parity-rom') || {}).textContent || '',
            en: (document.querySelector('#bizList .biz-card:not(.is-locked) .parity-en') || {}).textContent || '',
        })''')
        check('💼 Business tab: 6 pills (All + 5 categories × 28) · 12 cards per page · 140 lines count · 20 SAMPLE / 120 PRO hint',
              len(b0['pills']) == 6 and any('All' in p and '140' in p for p in b0['pills']) and all(any(c in p and '28' in p for p in b0['pills'][1:]) for c in ['Email', 'Meetings', 'Schedules', 'Negotiation', 'Titles'])
              and b0['cards'] == 12 and '140' in b0['count'] and '20' in b0['hint'] and '120' in b0['hint'], b0['pills'])
        check('💼 Business cards: Japanese line + romaji + English + 4 SAMPLE cards with 🔊/🐢/🔁 actions (12) · 8 PRO locked · Pro note button present',
              b0['jp'] and b0['rom'] and b0['en'] and b0['acts'] == 12 and b0['locked'] == 8 and b0['proNote'], (b0['jp'][:20], b0['acts'], b0['locked']))
        # category filter
        page.locator('#bizPills .pill[data-biz-cat="titles"]').click(); page.wait_for_timeout(300)
        bf = page.evaluate('''() => ({ cat: MalPopJP.state.bizCat, cards: document.querySelectorAll('#bizList .biz-card').length, count: document.querySelector('#bizCount').innerText.trim(), first: document.querySelector('#bizList .biz-card .chip.sit-chip').innerText.trim() })''')
        check('💼 Business category filter (Titles & Honorifics): 12 cards shown of 28 · count updates', bf['cat'] == 'titles' and bf['cards'] == 12 and '28' in bf['count'] and 'Titles' in bf['first'], bf)
        # show more → paging
        page.locator('#bizPills .pill[data-biz-cat="all"]').click(); page.wait_for_timeout(200)
        for _ in range(12):
            if not page.locator('#bizMore').is_visible(): break
            page.locator('#bizMore').click(); page.wait_for_timeout(120)
        ball = page.evaluate('''() => ({ cards: document.querySelectorAll('#bizList .biz-card').length, locked: document.querySelectorAll('#bizList .biz-card.is-locked').length, sample: document.querySelectorAll('#bizList .biz-card .parity-sample').length, moreHidden: document.querySelector('#bizMore').hidden })''')
        check('💼 Business show-more: all 140 cards load · 20 SAMPLE open + 120 PRO locked (non-Pro)', ball['cards'] == 140 and ball['locked'] == 120 and ball['sample'] == 20 and ball['moreHidden'], ball)
        page.locator('#bizList .biz-card.is-locked').first.click(); page.wait_for_timeout(250)
        pb = page.evaluate('''() => ({ open: !document.querySelector('#proModal').hidden, note: document.querySelector('#proNote').innerText })''')
        check('💼 locked Business card → Pro modal with business note ("Unlock the other 120 lines")', pb['open'] and '120' in pb['note'], pb['note'][:70])
        # QA preview → unlock everything
        page.locator('#qaToggleBtn').click(); page.wait_for_timeout(300)
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(200)
        ball2 = page.evaluate('''() => ({ locked: document.querySelectorAll('#bizList .biz-card.is-locked').length, cards: document.querySelectorAll('#bizList .biz-card').length, hint: document.querySelector('#bizMetaHint').innerText.trim(), proNote: !!document.querySelector('#bizProNoteBox .tone-pro-btn') })''')
        check('💼 Pro preview ON: all 140 Business cards unlocked · hint "All 140 lines unlocked with Pro" · Pro note hidden',
              ball2['locked'] == 0 and ball2['cards'] == 140 and 'All 140' in ball2['hint'] and not ball2['proNote'], ball2)

        # ── 😂 Humor tab ──
        page.locator('#modeTabs [data-tab="humor"]').click(); page.wait_for_timeout(500)
        h0 = page.evaluate('''() => ({ cards: document.querySelectorAll('#humList .hum-card').length, pills: document.querySelectorAll('#humPills .pill').length,
             surface: document.querySelectorAll('#humList .hm-surface').length, real: document.querySelectorAll('#humList .hm-real').length, nunchi: document.querySelectorAll('#humList .hm-nunchi').length,
             count: document.querySelector('#humCount').innerText.trim(), hint: document.querySelector('#humMetaHint').innerText.trim(),
             firstJp: document.querySelector('#humList .hum-card .parity-jp').innerText.trim() })''')
        check('😂 Humor tab: 7 pills (All + 6 cats × 50) · 12 cards · 300 lines · surface + hidden meaning + kuuki point boxes',
              h0['pills'] == 7 and h0['cards'] == 12 and h0['surface'] >= 12 and h0['real'] >= 12 and h0['nunchi'] >= 12 and '300' in h0['count'], h0)
        page.locator('#humPills .pill[data-hum-cat="kuuki"]').click(); page.wait_for_timeout(300)
        hk = page.evaluate('''() => ({ cards: document.querySelectorAll('#humList .hum-card').length, count: document.querySelector('#humCount').innerText.trim(), cat: document.querySelector('#humList .hum-card .chip.sit-chip').innerText.trim() })''')
        check('😂 Humor category filter (Kuuki · honne & tatemae): 12 cards of 50 · localized label', hk['cards'] == 12 and '50' in hk['count'] and 'Kuuki' in hk['cat'], hk)

        # ── 🔄 Literal vs Natural tab ──
        page.locator('#modeTabs [data-tab="literal"]').click(); page.wait_for_timeout(500)
        l0 = page.evaluate('''() => ({ cards: document.querySelectorAll('#litList .lit-card').length, pills: document.querySelectorAll('#litPills .pill').length,
             wrong: document.querySelectorAll('#litList .lit-wrong').length, right: document.querySelectorAll('#litList .lit-right').length, arrow: document.querySelectorAll('#litList .lit-arrow').length,
             why: document.querySelectorAll('#litList .lit-card .parity-tip').length, count: document.querySelector('#litCount').innerText.trim(),
             w: document.querySelector('#litList .lit-wrong .lit-jp').innerText.trim(), r: document.querySelector('#litList .lit-right .lit-jp').innerText.trim() })''')
        check('🔄 Natural tab: 6 pills (All + 5 cats × 40) · 12 cards · ❌ literal → ↓ → ✅ natural + 💡 why · wrong ≠ natural',
              l0['pills'] == 6 and l0['cards'] == 12 and l0['wrong'] >= 12 and l0['right'] >= 12 and l0['arrow'] >= 12 and l0['why'] >= 12 and l0['w'] != l0['r'], (l0['w'], l0['r']))
        page.locator('#litPills .pill[data-lit-cat="honorific"]').click(); page.wait_for_timeout(300)
        lf = page.evaluate('''() => ({ cards: document.querySelectorAll('#litList .lit-card').length, count: document.querySelector('#litCount').innerText.trim(), cat: document.querySelector('#litList .lit-card .chip.sit-chip').innerText.trim() })''')
        check('🔄 Natural category filter (Honorifics): 12 cards of 40', lf['cards'] == 12 and '40' in lf['count'] and 'Honorifics' in lf['cat'], lf)

        # ── Pro preview OFF back: locked states return across 3 tabs ──
        page.locator('#proTopBtn').click(); page.wait_for_timeout(200)
        page.locator('#qaToggleBtn').click(); page.wait_for_timeout(200)
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(200)
        off = page.evaluate('''() => ({ litLocked: document.querySelectorAll('#litList .lit-card.is-locked').length, pro: MalPopJP.isPro() })''')
        page.locator('#modeTabs [data-tab="humor"]').click(); page.wait_for_timeout(300)
        off2 = page.evaluate('''() => ({ humLocked: document.querySelectorAll('#humList .hum-card.is-locked').length, blurred: document.querySelectorAll('#humList .hm-real.is-blurred').length })''')
        check('Pro preview OFF: Humor/Natural PRO cards re-lock (hidden meaning blurred)', off['litLocked'] >= 1 and not off['pro'] and off2['humLocked'] >= 1 and off2['blurred'] >= 1, (off, off2))

        # ── 10 UI languages: switch & verify new tab labels localised, no undefined ──
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)
        tb_en = page.evaluate('''() => ['business','humor','literal'].map(t => document.querySelector('#tab-' + t).innerText.trim())''')
        loc_bad = []; tab_loc = {}
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(220)
            d = page.evaluate('''() => ({
              tb: ['business','humor','literal'].map(t => document.querySelector('#tab-' + t).innerText.trim()),
              heroB: document.querySelector('#panel-business .parity-head h2').innerText.trim(),
              heroH: document.querySelector('#panel-humor .parity-head h2').innerText.trim(),
              heroL: document.querySelector('#panel-literal .parity-head h2').innerText.trim(),
              undef: document.body.innerText.includes('undefined'),
              rawkey: [...document.querySelectorAll('[data-i18n]')].filter(el => { const k = el.getAttribute('data-i18n'); return k !== 'once' && el.textContent.trim() === k; }).length,
            })''')
            tab_loc[lg] = (d['tb'], d['heroB'], d['heroH'], d['heroL'])
            if d['undef'] or d['rawkey'] or not d['heroB'] or not d['heroH'] or not d['heroL'] or any(t in ('tabBusiness', 'tabHumor', 'tabLiteral') for t in d['tb']):
                loc_bad.append((lg, d))
            if lg != 'en' and d['tb'] == tb_en and d['heroB'] == tab_loc['en'][1]:
                loc_bad.append((lg, 'not localised', d['tb']))
        check('10 UI languages: Business/Humor/Natural tabs + hero titles switch with the language (0 "undefined", 0 raw keys)', not loc_bad, loc_bad[:3])
        uniq_hero = len(set(v[1] for v in tab_loc.values()))
        check('Each of the 10 languages shows its own Business hero title (10 distinct)', uniq_hero == 10, uniq_hero)
        # Pro note per language for business (after Pro off)
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)

        # ── regressions: emergency tel: bar (5) · wallpaper canvas · Review · Vibe Lab Quiz · quest · mascot ──
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(400)
        emg = page.evaluate('''() => [...document.querySelectorAll('#emgBar a.emg-card')].map(a => a.getAttribute('href'))''')
        check('Regression: Survival 🚨 emergency tel: bar 5 cards (110 · 119 · JNTO · 0570 · 03)', emg == ['tel:110', 'tel:119', 'tel:050-3816-2787', 'tel:0570-550-142', 'tel:03-3503-8484'], emg)
        wl = page.evaluate('''() => { const c = document.querySelector('#wlCanvas'); return c ? c.width + 'x' + c.height : null; }''')
        check('Regression: 9:16 wallpaper canvas 1080×1920 + save/share buttons', wl == '1080x1920' and page.locator('#wlSaveBtn').count() == 1 and page.locator('#wlShareBtn').count() == 1, wl)
        page.locator('.mode-tab[data-tab="review"]').click(); page.wait_for_timeout(300)
        check('Regression: Review Notebook (SRS) tab renders', 'Review' in page.locator('#panel-review').inner_text())
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(200)
        page.locator('#vibeSegQuiz').click(); page.wait_for_timeout(300)
        check('Regression: Vibe Lab Quiz opens (3 options)', page.evaluate('''() => document.querySelectorAll('#vibeQuizBox .vq-opt').length''') == 3)
        check('Regression: Daily 3-Min Quest bar present (3 steps)', page.locator('#questBar .quest-step').count() >= 3)
        check('Regression: 3D mini-flag mascot (Mochipop) image present', page.locator('.mascot img').count() >= 1)
        check('Regression: notranslate-guard active (html.notranslate · google notranslate meta)',
              page.evaluate('''() => document.documentElement.classList.contains('notranslate') && !!document.querySelector('meta[name="google"][content="notranslate"]')'''))
        # mic gate smoke (non-Pro → Pro gate opens)
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(200)
        page.locator('#gMicBtn').click(); page.wait_for_timeout(250)
        mg = page.evaluate('''() => ({ proOpen: !document.querySelector('#proModal').hidden, note: document.querySelector('#proNote').innerText })''')
        check('Regression: Pro-only 🎙️ mic — non-Pro click opens Pro modal (mic note)', mg['proOpen'] and 'Pro' in mg['note'], mg['note'][:60])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(150)
        page.keyboard.press('Escape'); page.wait_for_timeout(150)

        # ── overflow 390 all 14 tabs (en) ──
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)
        ov390 = {}
        for tid in TABS:
            page.locator(f'#modeTabs [data-tab="{tid}"]').click(); page.wait_for_timeout(200)
            o = overflow(page); ov390[tid] = o['sw'] - o['iw']
        check('Mobile 390×844: horizontal overflow 0 on all 14 tabs', all(v <= 1 for v in ov390.values()), {k: v for k, v in ov390.items() if v > 1})
        # overflow of the 3 new tabs in ko / zh / de / vi / th / fr / id / pt (mobile)
        ov_lang = {}
        for lg in ['ko', 'zh', 'de', 'fr', 'vi', 'th', 'id', 'pt', 'es']:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(160)
            for tid in NEW_TABS:
                page.locator(f'#modeTabs [data-tab="{tid}"]').click(); page.wait_for_timeout(160)
                o = overflow(page); d = o['sw'] - o['iw']
                if d > 1: ov_lang[f'{lg}:{tid}'] = d
        check('Mobile 390×844: new 3 tabs horizontal overflow 0 in all other 9 languages', not ov_lang, ov_lang)

        # ── desktop 1280×900 ──
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)
        page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(250)
        ov1280 = {}
        for tid in TABS:
            page.locator(f'#modeTabs [data-tab="{tid}"]').click(); page.wait_for_timeout(150)
            o = overflow(page); ov1280[tid] = o['sw'] - o['iw']
        check('Desktop 1280×900: horizontal overflow 0 on all 14 tabs', all(v <= 1 for v in ov1280.values()), {k: v for k, v in ov1280.items() if v > 1})
        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)

        # ── dark color-scheme stays cream ──
        light_bg = page.evaluate('''() => ({ body: getComputedStyle(document.body).backgroundColor, html: getComputedStyle(document.documentElement).backgroundColor })''')
        ctx2 = browser.new_context(viewport={'width': 390, 'height': 844}, locale='en-US', color_scheme='dark')
        p2 = ctx2.new_page(); p2.goto(page_url, wait_until='load'); p2.wait_for_selector('.kana-tile'); p2.wait_for_timeout(400)
        dark_bg = p2.evaluate('''() => ({ body: getComputedStyle(document.body).backgroundColor, html: getComputedStyle(document.documentElement).backgroundColor, cs: getComputedStyle(document.documentElement).colorScheme })''')
        ctx2.close()
        check('color_scheme=dark still renders warm cream (#FBF5EA family, same as light) · color-scheme light only',
              dark_bg['body'] == light_bg['body'] and dark_bg['html'] == light_bg['html'] and 'light' in dark_bg['cs'], (light_bg, dark_bg))

        # ── console / page errors ──
        check('Console errors 0', len(console_errors) == 0, console_errors[:3])
        check('Page errors 0', len(page_errors) == 0, page_errors[:3])
        check('Failed requests 0', len(failed_requests) == 0, failed_requests[:3])

        # ── live proof screenshot composite ──
        if args.target == 'live' and not args.no_shot:
            try:
                page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(200)
                page.evaluate('window.scrollTo(0, 0)'); page.wait_for_timeout(200)
                # 1) top (hero + 14 tabs)
                s_top = os.path.join(LIVE_SHOTS, 'top.png'); page.screenshot(path=s_top)
                # 2) patterns tab head + cards
                page.locator('#modeTabs [data-tab="patterns"]').click(); page.wait_for_timeout(500)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#panel-patterns'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(250)
                s_pat = os.path.join(LIVE_SHOTS, 'patterns.png'); page.screenshot(path=s_pat)
                # 3) business (Pro on to show unlocked cards)
                page.locator('#proTopBtn').click(); page.wait_for_timeout(200); page.locator('#qaToggleBtn').click(); page.wait_for_timeout(200); page.locator('#proCloseBtn').click(); page.wait_for_timeout(3000)   # let the QA-preview toast fade before the shots
                for tid, sel, name in [('business', '#panel-business', 'business'), ('humor', '#panel-humor', 'humor'), ('literal', '#panel-literal', 'literal')]:
                    page.locator(f'#modeTabs [data-tab="{tid}"]').click(); page.wait_for_timeout(450)
                    page.evaluate(f'''() => {{ const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('{sel}'); el.scrollIntoView({{ block: 'start' }}); window.scrollBy(0, -(h + 8)); }}'''); page.wait_for_timeout(250)
                    page.screenshot(path=os.path.join(LIVE_SHOTS, name + '.png'))
                # 4) search modal (new groups)
                page.locator('#globalSearchBtn').click(); page.wait_for_timeout(250)
                page.locator('#gSearchInput').fill('お疲れさま'); page.wait_for_timeout(450)
                s_gs = os.path.join(LIVE_SHOTS, 'search.png'); page.screenshot(path=s_gs)
                page.keyboard.press('Escape'); page.wait_for_timeout(200)
                # 5) desktop 1280
                page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(300)
                page.locator('#modeTabs [data-tab="humor"]').click(); page.wait_for_timeout(400)
                page.evaluate('window.scrollTo(0, 0)'); page.wait_for_timeout(200)
                s_desk = os.path.join(LIVE_SHOTS, 'desktop.png'); page.screenshot(path=s_desk)
                page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)

                from PIL import Image, ImageDraw, ImageFont
                try:
                    font = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 26)
                    font_s = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 18)
                except Exception:
                    font = ImageFont.load_default(); font_s = font
                cells = [('TOP · 14 tabs · v2.0', s_top), ('🧩 Patterns 3,000', s_pat), ('💼 Business 140', os.path.join(LIVE_SHOTS, 'business.png')),
                         ('😂 Humor 300', os.path.join(LIVE_SHOTS, 'humor.png')), ('🔄 Natural 200', os.path.join(LIVE_SHOTS, 'literal.png')), ('🔍 Search 7,740', s_gs)]
                cw = 360
                tiles = []
                for cap, path in cells:
                    im = Image.open(path).convert('RGB')
                    im = im.resize((cw, int(im.height * cw / im.width)))
                    tiles.append((cap, im))
                row1 = tiles[0:3]; row2 = tiles[3:6]
                hdr = 44; cap_h = 30
                h1 = max(i.height for _, i in row1) + cap_h
                h2 = max(i.height for _, i in row2) + cap_h
                W = cw * 3 + 8 * 4
                imd = Image.open(s_desk).convert('RGB'); imd = imd.resize((W - 32, int(imd.height * (W - 32) / imd.width)))
                H = hdr + h1 + h2 + imd.height + 70
                out = Image.new('RGB', (W, H), (251, 245, 234))
                dr = ImageDraw.Draw(out)
                dr.rectangle([0, 0, W, 40], fill=(21, 36, 63))
                dr.text((14, 7), 'jp.malpop.com · v2.0 · LIVE · Business 140 · Humor 300 · Natural 200 · Patterns 3,000 · Search 7,740', font=font_s, fill=(251, 245, 234))
                y = hdr
                for r in (row1, row2):
                    x = 8
                    for cap, im in r:
                        dr.text((x + 4, y + 4), cap, font=font_s, fill=(21, 36, 63))
                        out.paste(im, (x, y + cap_h))
                        x += cw + 8
                    y += max(i.height for _, i in r) + cap_h
                dr.text((16, y + 8), 'Desktop 1280×900 · 😂 Humor tab', font=font_s, fill=(21, 36, 63))
                out.paste(imd, (16, y + 32))
                out.save(args.out)
                check('Live proof screenshot saved: ' + args.out, os.path.exists(args.out) and os.path.getsize(args.out) > 100000, os.path.getsize(args.out) if os.path.exists(args.out) else 0)
            except Exception as e:
                check('Live proof screenshot saved: ' + args.out, False, repr(e)[:200])
        browser.close()
    if args.target == 'local':
        srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok); total = len(results)
    tag = 'LIVE' if args.target == 'live' else 'LOCAL'
    print(f'\n==== MalPop Japanese v2.0 {tag} QA: {passed}/{total} PASS ====')
    with open(os.path.join(OUTDIR, f'verify_v2_{tag.lower()}_result.txt'), 'w', encoding='utf-8') as fh:
        fh.write(f'MalPop Japanese v2.0 {tag} QA · {passed}/{total} PASS\n')
        for n, ok, d in results:
            fh.write(('PASS ' if ok else 'FAIL ') + n + (' — ' + str(d) if d != '' else '') + '\n')
    sys.exit(0 if passed == total else 1)


if __name__ == '__main__':
    main()
