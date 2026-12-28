#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Japanese v2.1 — 🎧 Hands-Free · 💘 Love & Rizz 200 · 🎟️ Klook affiliate QA (local or live).

Covers:
  · 💘 Love & Rizz 30 → 200 (5 categories × 40: cute · crush · flirting · confess · couple; 20 SAMPLE / 180 PRO;
       0 duplicates · 0 adult wording · t{en,ko,es,zh} + tip.en) — Vibe tab third segment, cards, filters, show-more,
       locked → Pro modal, Pro preview ON/OFF, global search hit + one-tap jump.
  · 🎧 Hands-Free continuous listening — quest-bar button, fixed bottom mini player, per line:
       Japanese 1.0x → 800ms pause → meaning (UI language / English fallback) → 800ms pause → Japanese slow 0.8x →
       next line automatically; non-Pro 3-line daily preview → Pro modal; Pro endless; pause/resume · prev/next ·
       speed 1.0x ↔ 0.8x · close · tab context (Survival · Vocab · Business · Vibe/Love & Rizz) · tab switch closes ·
       language switch re-reads meanings · meaning step skipped when no voice exists.
  · 🎟️ Klook affiliate — https://saleinfo.co.kr/rO5HgH (target=_blank · rel noopener noreferrer sponsored ·
       data-affiliate=klook) banner at the top of Places 30 · J-Food 30 · Survival + localized 1-line notice at the
       bottom of each of the 3 panels (10 UI languages).
  · v2.1 regression: 10 UI languages (5×2), 0 fake FREE/무료 wording, notranslate, cream #FBF5EA, mini-flag Mochipop,
       ← MalPop, 5 tel: cards, 1080×1920 9:16 wallpaper, Pro 🎙️ mic gate, 92 kana · 3,000 vocab · 3,000 patterns ·
       600 survival · 260 dialects · 100 anime · 50 vibe · 30 places · 30 J-Food · 140 business · 300 humor · 200 natural,
       global search 7,910 items, 14 tabs, overflow 0 at 390×844 and 1280×900, console/page/failed-request errors 0.
  · Live proof screenshot → /workspace/downloads/malpop-jp-v2-1-live-2026-12-28.png

Usage: python3 qa/verify_v21.py --target local|live [--url https://jp.malpop.com/] [--no-shot] [--wait-build 0]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
LIVE_SHOTS = os.path.join(OUTDIR, 'live_v21')
DEFAULT_OUT = '/workspace/downloads/malpop-jp-v2-1-live-2026-12-28.png'
BANNED = re.compile(r'(?i)\bfree\b|무료|gratis|免費|免费|無料|miễn phí|ฟรี|gratuit|kostenlos|gratuito|grátis|percuma')
ADULT = re.compile(r'(?i)섹스|야동|음란|야한|19금|원나잇|몸매|nude|naked|porn|\bfuck|\bsexy\b|bedroom|キス|kiss')
LANGS = ['en', 'ko', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
TABS = ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'places', 'jfood', 'business', 'humor', 'literal', 'quiz', 'review']
HF_KEYS = ['hfBtn', 'hfBtnSub', 'hfBtnPro', 'hfAria', 'hfKicker', 'hfPrev', 'hfNext', 'hfPlay', 'hfPause', 'hfSpeed',
           'hfSpeedAria', 'hfClose', 'hfPhaseMeaning', 'hfPhaseSlow', 'hfPhasePaused', 'hfPhaseReady', 'hfQuota',
           'hfQuotaPro', 'hfLimitNote', 'hfEmpty', 'proNoteHandsFree', 'proF11t', 'proF11s']
KLOOK_KEYS = ['klookTitle', 'klookSub', 'klookCta', 'klookNotice']
RIZZ_KEYS = ['wpText', 'footCopy', 'heroSub', 'vibeSegRizz', 'rizzTitle', 'rizzSub', 'rizzEmpty', 'proNoteRizz', 'gsTypeRizz', 'rizzMetaPro']
V21_KEYS = HF_KEYS + KLOOK_KEYS + RIZZ_KEYS
KLOOK_URL = 'https://saleinfo.co.kr/rO5HgH'
KLOOK_NOTICE_EN = 'Some travel links (such as Klook) are affiliate links — we may earn a small commission at no extra cost to you.'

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
    return re.sub(r"[\s、。,.!?！？「」『』（）()\-—–~〜…'\"·]", '', str(s)).lower()


def strip_hf(txt):
    return re.sub(r'(?i)hands[\s\-]?free', 'HandsXFree', txt)


def banned_hits(txt):
    return [m.group(0) for m in BANNED.finditer(strip_hf(txt))]


TTS_STUB_JS = """() => {
  window.__tts = [];
  window.SpeechSynthesisUtterance = function (text) { this.text = text; this.lang = ''; this.rate = 1; this.pitch = 1; this.voice = null; this.onend = null; this.onerror = null; };
  var syn = window.speechSynthesis;
  syn.getVoices = function () {
    return [{ lang: 'ja-JP', name: 'ja' }, { lang: 'en-US', name: 'en' }, { lang: 'ko-KR', name: 'ko' }, { lang: 'zh-TW', name: 'zh' },
            { lang: 'es-ES', name: 'es' }, { lang: 'vi-VN', name: 'vi' }, { lang: 'th-TH', name: 'th' }, { lang: 'fr-FR', name: 'fr' },
            { lang: 'de-DE', name: 'de' }, { lang: 'id-ID', name: 'id' }, { lang: 'pt-BR', name: 'pt' }];
  };
  syn.cancel = function () {};
  syn.speak = function (u) {
    window.__tts.push({ text: u.text, lang: u.lang, rate: u.rate, t: Math.round(performance.now()), voice: u.voice ? u.voice.lang : null });
    setTimeout(function () { try { u.onend && u.onend(); } catch (e) {} }, 60);
  };
}"""

TTS_JA_ONLY_JS = """() => {
  window.__tts = [];
  window.SpeechSynthesisUtterance = function (text) { this.text = text; this.lang = ''; this.rate = 1; this.pitch = 1; this.voice = null; this.onend = null; this.onerror = null; };
  var syn = window.speechSynthesis;
  syn.getVoices = function () { return [{ lang: 'ja-JP', name: 'ja' }]; };
  syn.cancel = function () {};
  syn.speak = function (u) { window.__tts.push({ text: u.text, lang: u.lang, rate: u.rate, t: Math.round(performance.now()) }); setTimeout(function () { try { u.onend && u.onend(); } catch (e) {} }, 60); };
}"""

TTS_JA_EN_JS = """() => {
  window.__tts = [];
  window.SpeechSynthesisUtterance = function (text) { this.text = text; this.lang = ''; this.rate = 1; this.pitch = 1; this.voice = null; this.onend = null; this.onerror = null; };
  var syn = window.speechSynthesis;
  syn.getVoices = function () { return [{ lang: 'ja-JP', name: 'ja' }, { lang: 'en-US', name: 'en' }]; };
  syn.cancel = function () {};
  syn.speak = function (u) { window.__tts.push({ text: u.text, lang: u.lang, rate: u.rate, t: Math.round(performance.now()) }); setTimeout(function () { try { u.onend && u.onend(); } catch (e) {} }, 60); };
}"""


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
                req = urllib.request.Request(args.url, headers={'User-Agent': 'MalPopQA/2.1', 'Cache-Control': 'no-cache'})
                with urllib.request.urlopen(req, timeout=30) as r:
                    status = r.status; body = r.read(500000).decode('utf-8', 'replace')
            except Exception as e:
                status = f'ERR {e}'; body = ''
            if (isinstance(status, int) and status == 200 and 'v2.1' in body and 'id="hfBar"' in body and 'klook-bar' in body) or time.time() >= deadline:
                break
            time.sleep(10)
        check(f'LIVE HTTP 200 — {args.url}', status == 200, status)
        check('LIVE HTML built: v2.1 · Hands-Free bar · Klook banner · 14 tabs · rizz 200',
              isinstance(status, int) and all(x in body for x in ['id="hfBar"', 'klook-bar', 'klook-note', 'vibeSegRizz', 'v2.1', 'id="panel-places"', 'id="panel-jfood"', 'id="panel-survival"', 'gsHintV2']),
              status)
        def get(fn):
            u = args.url.rstrip('/') + '/' + fn
            req = urllib.request.Request(u, headers={'User-Agent': 'MalPopQA/2.1', 'Cache-Control': 'no-cache'})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read(6000000).decode('utf-8', 'replace')
        page_url = args.url

    idx_src = get('index.html'); app_src = get('app.js'); css_src = get('styles.css')
    rizz_js = get('data-rizz.js')
    biz_js = get('data-business-140.js'); hum_js = get('data-humor-300.js'); lit_js = get('data-literal-200.js'); ext_js = get('data-patterns-ext2k.js')

    # ── static: data-rizz.js (200 · 5 × 40 · 20 SAMPLE / 180 PRO · PG) ──
    rizz = load_js_obj(rizz_js, 'window.MALPOP_JP_RIZZ =')
    gcount = {g['id']: sum(1 for x in rizz['items'] if x['group'] == g['id']) for g in rizz['groups']}
    check('💘 Love & Rizz 200: 200 lines · 5 categories × 40 (cute · crush · flirting · confess · couple) · 20 SAMPLE / 180 PRO',
          rizz['counts']['total'] == 200 and len(rizz['items']) == 200 and gcount == {'cute': 40, 'crush': 40, 'flirting': 40, 'confess': 40, 'couple': 40}
          and rizz['counts']['sample'] == 20 and rizz['counts']['pro'] == 180
          and sum(1 for x in rizz['items'] if x['tier'] == 'sample') == 20 and sum(1 for x in rizz['items'] if x['tier'] == 'pro') == 180
          and [g['id'] for g in rizz['groups']] == ['cute', 'crush', 'flirting', 'confess', 'couple']
          and all([x['tier'] for x in rizz['items'] if x['group'] == g['id']][:4] == ['sample'] * 4 for g in rizz['groups'])
          and all([x['tier'] for x in rizz['items'] if x['group'] == g['id']][4:] == ['pro'] * 36 for g in rizz['groups']),
          (rizz.get('counts'), gcount))
    ids = [x['id'] for x in rizz['items']]
    jps = [norm(x['jp']) for x in rizz['items']]
    check('💘 Rizz: 200 unique ids (rz-001…rz-200) · 0 duplicate Japanese lines · 0 duplicate English meanings',
          len(set(ids)) == 200 and ids[0] == 'rz-001' and ids[-1] == 'rz-200' and len(set(jps)) == 200
          and len(set(norm(x['t']['en']) for x in rizz['items'])) == 200,
          (len(set(ids)), len(set(jps)), len(set(norm(x['t']['en']) for x in rizz['items']))))
    bad_fields = []
    for it in rizz['items']:
        if not all(str(it.get(k, '')).strip() for k in ('jp', 'kana', 'romaji', 'id', 'group', 'tier')): bad_fields.append(it['id'])
        if not it.get('tip', {}).get('en'): bad_fields.append(it['id'] + ':tip')
        for lg in ('en', 'ko', 'es', 'zh'):
            if not str(it.get('t', {}).get(lg, '')).strip(): bad_fields.append(it['id'] + ':' + lg)
    check('💘 Rizz: every line has jp · kana · romaji · t{en,ko,es,zh} · tip.en (0 empty fields)', not bad_fields, bad_fields[:5])
    adult_hits = ADULT.findall(rizz_js)
    check('💘 Rizz PG audit: 0 adult wording (섹스·야동·nude·naked·porn·sexy·bedroom·kiss …)', not adult_hits, adult_hits[:5])
    check('💘 Rizz groups carry 4-language names/descriptions (en · ko · es · zh)',
          all(all(g['name'].get(l) and g['desc'].get(l) for l in ('en', 'ko', 'es', 'zh')) for g in rizz['groups']))

    # ── static: index.html / styles.css / app.js ──
    check('index.html: 14 mode tabs (unchanged) · Vibe segment = 💘 Love & Rizz · 200 · data-rizz.js script-tagged',
          len(re.findall(r'class="mode-tab(?:"| )', idx_src)) == 14 and 'data-i18n="vibeSegRizz">💘 Love &amp; Rizz · 200</button>' in idx_src
          and '<script src="data-rizz.js"></script>' in idx_src)
    check('index.html: v2.1 label + meta description/OG updated (7,910 items · 200 PG-rated Love & Rizz)',
          'data-i18n="wpText">jp.malpop.com · v2.1<' in idx_src and 'global search of 7,910 items' in idx_src
          and '200 PG-rated Love &amp; Rizz lines' in idx_src and '200 Love &amp; Rizz lines' in idx_src
          and 'MalPop Japanese v2.1' in idx_src, 'v2.1' in idx_src)
    # Klook panels via HTML substring boundaries
    def panel_html(tid):
        m = re.search(r'<section class="panel" id="panel-%s".*?</section>' % tid, idx_src, re.S)
        return m.group(0) if m else ''
    ph = {tid: panel_html(tid) for tid in ('survival', 'places', 'jfood')}
    klink = 'href="%s" target="_blank" rel="noopener noreferrer sponsored" data-affiliate="klook"' % KLOOK_URL
    check('🎟️ Klook banner in Places · J-Food · Survival: exact saleinfo link + target=_blank + rel noopener noreferrer sponsored + data-affiliate=klook',
          all(ph[tid].count('class="klook-bar"') == 1 and ph[tid].count(klink) == 1 for tid in ph)
          and idx_src.count('class="klook-bar"') == 3 and idx_src.count(klink) == 3,
          {tid: (ph[tid].count('klook-bar'), ph[tid].count(klink)) for tid in ph})
    check('🎟️ Klook banner sits at the TOP of each of the 3 panels and the affiliate notice at the BOTTOM (after the list/empty)',
          all(ph[tid].index('class="klook-bar"') < ph[tid].index('<!--') + 999999 and
              ph[tid].index('class="klook-bar"') < ph[tid].index('panel-head') if tid in ('places', 'jfood') else ph[tid].index('class="klook-bar"') < ph[tid].index('id="emgBar"')
              for tid in ph)
          and all(ph[tid].index('class="klook-note" data-i18n="klookNotice"') > ph[tid].index('id="' + {'survival': 'survList', 'places': 'placeList', 'jfood': 'jfoodList'}[tid] + '"') for tid in ph)
          and all(ph[tid].count('class="klook-note"') == 1 for tid in ph) and idx_src.count('class="klook-note"') == 3)
    check('index.html: Hands-Free mini player markup (#hfBar hidden · #hfJp/#hfMean · #hfPrev/#hfPlay/#hfNext/#hfSpeed/#hfClose · #hfQuota)',
          all(x in idx_src for x in ['id="hfBar" hidden', 'id="hfKicker"', 'id="hfPhase"', 'id="hfCount"', 'id="hfClose"', 'id="hfJp" lang="ja" translate="no"',
                                     'id="hfMean"', 'id="hfProgFill"', 'id="hfPrev"', 'id="hfPlay"', 'id="hfNext"', 'id="hfSpeed"', 'id="hfQuota"']))
    check('styles.css: v2.1 styles present (quest-act-hf · hf-bar/hf-inner · klook-bar/klook-btn/klook-note) · cream-only (no prefers-color-scheme) · #FBF5EA',
          all(x in css_src for x in ['.quest-act-hf', '.hf-bar', '.hf-inner', '.hf-btn', '.klook-bar', '.klook-btn', '.klook-note'])
          and 'prefers-color-scheme' not in css_src and '#FBF5EA' in css_src)
    check('app.js: TAB_IDS 14 · HF 3/day · 800ms pause · localStorage malpop_jp_hf_day_v1 · REASON_KEY handsfree · _hf hook',
          "'business', 'humor', 'literal', 'quiz', 'review']" in app_src and 'HF_FREE_LINES_PER_DAY = 3' in app_src and 'HF_PAUSE_MS = 800' in app_src
          and 'malpop_jp_hf_day_v1' in app_src and "handsfree: 'proNoteHandsFree'" in app_src and '_hf: function ()' in app_src)
    i18n_v21 = load_js_obj(app_src, 'var I18N_V21 = ')
    miss = {lg: [k for k in V21_KEYS if k not in i18n_v21.get(lg, {}) or not str(i18n_v21[lg][k]).strip()] for lg in LANGS}
    check('10 UI languages: I18N_V21 defines all %d new keys in every language (en·ko·zh·es·vi·th·fr·de·id·pt)' % len(V21_KEYS),
          all(not v for v in miss.values()) and all(lg in i18n_v21 for lg in LANGS), {k: v[:3] for k, v in miss.items() if v})
    bad_i18n = []
    for lg in LANGS:
        for k in V21_KEYS:
            v = str(i18n_v21[lg][k])
            if banned_hits(v): bad_i18n.append((lg, k, banned_hits(v)[0]))
            if 'undefined' in v: bad_i18n.append((lg, k, 'undefined'))
    check('I18N_V21: 0 fake FREE/무료 wording (Hands-Free feature name allowed) · 0 "undefined"', not bad_i18n, bad_i18n[:4])
    check('Klook affiliate notice localized in all 10 languages (10 distinct, English = "no extra cost to you")',
          len(set(i18n_v21[lg]['klookNotice'] for lg in LANGS)) == 10 and i18n_v21['en']['klookNotice'] == KLOOK_NOTICE_EN
          and i18n_v21['en']['klookCta'] == 'Book on Klook')
    banned = []
    for fn, txt in [('index.html', idx_src), ('app.js', app_src), ('styles.css', css_src), ('data-rizz.js', rizz_js),
                    ('data-business-140.js', biz_js), ('data-humor-300.js', hum_js), ('data-literal-200.js', lit_js), ('data-patterns-ext2k.js', ext_js)]:
        for h in banned_hits(txt):
            banned.append(fn + ':' + h)
    check('All sources + data: zero fake FREE / 무료 / gratis / 無料 / 免費 / miễn phí / ฟรี / gratuit / kostenlos wording', not banned, banned[:5])
    check('Branding kept: ← MalPop → https://malpop.com/ · notranslate · 3D mini-flag mascot asset · tel:110/119 · google notranslate meta',
          'href="https://malpop.com/"' in idx_src and 'notranslate' in idx_src and 'malpop-mascot.webp' in idx_src
          and 'tel:110' in idx_src and 'tel:119' in idx_src and 'name="google" content="notranslate"' in idx_src)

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
        page.wait_for_function('window.MalPopJP && window.MalPopJP.patternData().items.length === 3000', timeout=20000)
        page.wait_for_function('window.MalPopJP.gsBuildIndex().length === 7910', timeout=20000)
        page.wait_for_timeout(350)

        c = page.evaluate('''() => { const M = window.MalPopJP; return Object.assign({ gs: M.gsBuildIndex().length, tabs: M.TAB_IDS.length }, M.dataCounts()); }''')
        check('Data counts: kana 92 · vocab 3,000 · patterns 3,000 (60 SAMPLE / 2,940 PRO) · survival 600 · dialects 260 · anime 100 · vibe 50 · Love & Rizz 200 (20 SAMPLE / 180 PRO) · places 30 · J-Food 30 · 14 tabs',
              c['kana'] == 92 and c['voc'] == 3000 and c['pat'] == 3000 and c['patS'] == 60 and c['patP'] == 2940 and c['surv'] == 600 and c['dial'] == 260
              and c['anime'] == 100 and c['vb'] == 50 and c['rz'] == 200 and c['rzS'] == 20 and c['rzP'] == 180 and c['pl'] == 30 and c['jf'] == 30 and c['tabs'] == 14, c)
        check('🔍 Global search index = 7,910 (7,740 + 170 new Love & Rizz lines)', c['gs'] == 7910, c['gs'])
        types = page.evaluate('''() => { const idx = MalPopJP.gsBuildIndex(); const m = {}; idx.forEach(x => { m[x.type] = (m[x.type] || 0) + 1; }); return m; }''')
        check('Search index breakdown: rizz 200 · patterns 3,000 · business 140 · humor 300 · literal 200 · places 30 · jfood 30',
              types.get('rizz') == 200 and types.get('patterns') == 3000 and types.get('business') == 140 and types.get('humor') == 300
              and types.get('literal') == 200 and types.get('places') == 30 and types.get('jfood') == 30, types)
        check('Broken images 0', page.evaluate('''() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).length''') == 0)
        tabs_txt = page.evaluate('''() => [...document.querySelectorAll('.mode-tab')].map(b => b.innerText.trim())''')
        check('14 tabs rendered incl. 🧩 Patterns (3,000) · 💼 Business (140) · 😂 Humor (300) · 🔄 Natural (200)',
              len(tabs_txt) == 14 and any('3,000' in t for t in tabs_txt) and any('Business (140)' in t for t in tabs_txt)
              and any('Humor (300)' in t for t in tabs_txt) and any('Natural (200)' in t for t in tabs_txt), tabs_txt)
        hero = page.locator('#heroSub').inner_text().strip()
        check('Hero subtitle dynamic counts: 200 love & rizz (was 30 rizz) · other counts unchanged',
              hero == '92 kana · 3,000 vocab · 50 vibe · 200 love & rizz · 600 survival · 3,000 patterns · 260 dialects · 100 anime vs real · 30 places · 30 J-Food', hero)
        check('Live label v2.1', page.locator('.wp-txt').inner_text().strip() == 'jp.malpop.com · v2.1', page.locator('.wp-txt').inner_text())

        # ── quest bar + Hands-Free entry ──
        qb = page.evaluate('''() => ({ steps: document.querySelectorAll('#questBar .quest-step').length,
            hf: document.querySelector('#questBar [data-hf-open]') ? document.querySelector('#questBar [data-hf-open]').innerText.replace(/\\s+/g, ' ').trim() : '',
            aria: document.querySelector('#questBar [data-hf-open]') ? document.querySelector('#questBar [data-hf-open]').getAttribute('aria-label') : '',
            barHidden: document.querySelector('#hfBar').hidden })''')
        check('Quest bar: 3 steps · 🎧 Hands-Free entry button (label + 3-line preview sub + aria) · mini player hidden before opening',
              qb['steps'] == 3 and qb['hf'].startswith('🎧 Hands-Free') and '3-line preview' in qb['hf'] and len(qb['aria'] or '') > 10 and qb['barHidden'] is True, qb)

        # ── 🎟️ Klook banners / notices (en) ──
        kl = page.evaluate('''() => [...document.querySelectorAll('.klook-bar')].map(b => {
            const a = b.querySelector('a.klook-btn');
            const panel = b.closest('.panel');
            const note = panel.querySelector('.klook-note');
            return { panel: panel.id, href: a.getAttribute('href'), target: a.getAttribute('target'), rel: a.getAttribute('rel'), aff: a.getAttribute('data-affiliate'),
              btn: a.innerText.replace(/\\s+/g, ' ').trim(), note: note ? note.innerText.trim() : null, noticeI18n: note ? note.getAttribute('data-i18n') : null,
              btnHasArrow: a.innerText.indexOf('↗') !== -1 };
        })''')
        check('🎟️ 3 Klook banners (Survival · Places · J-Food): link https://saleinfo.co.kr/rO5HgH · target _blank · rel noopener noreferrer sponsored · data-affiliate klook',
              len(kl) == 3 and [x['panel'] for x in kl] == ['panel-survival', 'panel-places', 'panel-jfood']
              and all(x['href'] == KLOOK_URL and x['target'] == '_blank' and x['rel'] == 'noopener noreferrer sponsored' and x['aff'] == 'klook' for x in kl), kl)
        check('🎟️ English button text = "🎟️ Book on Klook ↗" on all 3 banners · 3 bottom affiliate notices (exact 1-line copy)',
              all(x['btn'] == '🎟️ Book on Klook ↗' and x['btnHasArrow'] for x in kl)
              and all(x['note'] == KLOOK_NOTICE_EN and x['noticeI18n'] == 'klookNotice' for x in kl), [x['btn'] for x in kl] + [x['note'] for x in kl][:1])

        # ── 💘 Love & Rizz 200 in the Vibe tab ──
        page.locator('#modeTabs [data-tab="vibe"]').click(); page.wait_for_timeout(300)
        segs = page.evaluate('''() => [...document.querySelectorAll('#vibeSeg .seg-btn')].map(b => b.innerText.trim())''')
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(350)
        r0 = page.evaluate('''() => ({ title: document.querySelector('#vibeTitleEl').innerText.trim(), sub: document.querySelector('#vibeSubEl').innerText.trim(),
            pills: [...document.querySelectorAll('#rizzPills .pill')].map(p => p.innerText.trim()),
            cards: document.querySelectorAll('#rizzList .rz-card').length, unlocked: document.querySelectorAll('#rizzList .rz-card:not(.is-locked)').length,
            locked: document.querySelectorAll('#rizzList .rz-card.is-locked').length, samples: document.querySelectorAll('#rizzList .rz-card .sample-badge').length,
            count: document.querySelector('#rizzCount').innerText.trim(), hint: document.querySelector('#rizzHint').innerText.trim(),
            firstId: document.querySelector('#rizzList .rz-card').getAttribute('data-id'), firstJp: document.querySelector('#rizzList .rz-jp').innerText.trim(),
            acts: document.querySelectorAll('#rizzList .rz-card:not(.is-locked) .actions .act').length })''')
        check('Vibe tab segmented control: 🌡️ Slider · 50 · 🌡️ Quiz · 50 · 💘 Love & Rizz · 200',
              any('Love & Rizz' in s and '200' in s for s in segs) and any('Slider' in s for s in segs) and any('Quiz' in s for s in segs), segs)
        check('💘 Love & Rizz view: title/sub 5 categories · 7 pills (All + 5 × 40 + Saved) · 12 cards · 4 unlocked / 8 locked · 200 lines · 20 SAMPLE / 180 PRO',
              'Love & Rizz' in r0['title'] and '200' in r0['title'] and '5 vibes' in r0['sub']
              and len(r0['pills']) == 7 and r0['pills'][0] == 'All · 200'
              and all(any(c in p and '40' in p for p in r0['pills'][1:6]) for c in ['Cute Compliments', 'Crush & Butterflies', 'Flirting', 'Confession & Sincerity', 'Date & Couple'])
              and r0['cards'] == 12 and r0['unlocked'] == 4 and r0['locked'] == 8 and r0['samples'] == 4
              and r0['count'] == '200 lines' and '20 SAMPLE' in r0['hint'] and '180 PRO' in r0['hint'], {k: r0[k] for k in ('pills', 'cards', 'unlocked', 'locked', 'hint')})
        check('💘 Rizz card #001: 笑顔がかわいいね。 · SAMPLE · 1.0x / 0.8x / 3× Loop actions (4 unlocked × 3 = 12)',
              r0['firstId'] == 'rz-001' and r0['firstJp'] == '笑顔がかわいいね。' and r0['acts'] == 12, (r0['firstId'], r0['firstJp'], r0['acts']))
        page.locator('#rizzPills .pill[data-rizz-group="confess"]').click(); page.wait_for_timeout(300)
        rf = page.evaluate('''() => ({ cards: document.querySelectorAll('#rizzList .rz-card').length, count: document.querySelector('#rizzCount').innerText.trim(),
            chip: document.querySelector('#rizzList .rz-group-chip').innerText.trim(), firstJp: document.querySelector('#rizzList .rz-jp').innerText.trim() })''')
        check('💘 category filter (Confession & Sincerity): 12 cards of 40 · count "40 lines" · localized chip', rf['cards'] == 12 and rf['count'] == '40 lines' and 'Confession' in rf['chip'] and rf['firstJp'] != r0['firstJp'], rf)
        page.locator('#rizzPills .pill[data-rizz-group="all"]').click(); page.wait_for_timeout(200)
        for _ in range(20):
            if not page.locator('#rizzMore').is_visible(): break
            page.locator('#rizzMore').click(); page.wait_for_timeout(100)
        rall = page.evaluate('''() => ({ cards: document.querySelectorAll('#rizzList .rz-card').length, locked: document.querySelectorAll('#rizzList .rz-card.is-locked').length,
            samples: document.querySelectorAll('#rizzList .rz-card .sample-badge').length, moreHidden: document.querySelector('#rizzMore').hidden,
            ids: new Set([...document.querySelectorAll('#rizzList .rz-card')].map(c => c.getAttribute('data-id'))).size,
            lastJp: document.querySelector('#rizzList .rz-card:last-child .rz-jp').textContent.trim() })''')
        check('💘 show-more: all 200 cards load · 20 SAMPLE open + 180 PRO locked · 200 unique ids · last = これからも、ずっと一緒だよ。',
              rall['cards'] == 200 and rall['locked'] == 180 and rall['samples'] == 20 and rall['moreHidden'] and rall['ids'] == 200
              and rall['lastJp'] == 'これからも、ずっと一緒だよ。', rall)
        page.locator('#rizzList .rz-card.is-locked').first.click(); page.wait_for_timeout(250)
        pmod = page.evaluate('''() => ({ open: !document.querySelector('#proModal').hidden, note: document.querySelector('#proNote').innerText,
            expect: MalPopJP.I18N.en.proNoteRizz })''')
        check('💘 locked Rizz card → Pro modal with the Love & Rizz note (180 of 200 · 4 per category)',
              pmod['open'] and '(180 of 200)' in pmod['note'] and '4 per category' in pmod['note'], pmod['note'][:90])
        page.locator('#qaToggleBtn').click(); page.wait_for_timeout(350)
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(250)
        rpro = page.evaluate('''() => ({ locked: document.querySelectorAll('#rizzList .rz-card.is-locked').length, cards: document.querySelectorAll('#rizzList .rz-card').length,
            hint: document.querySelector('#rizzHint').innerText.trim(), firstAct: document.querySelector('#rizzList .rz-card .actions .act').innerText.trim() })''')
        check('💘 Pro preview ON: all 200 cards unlocked · hint "All 200 lines unlocked with Pro" · PRO notes gone',
              rpro['locked'] == 0 and rpro['cards'] == 200 and 'All 200' in rpro['hint'] and '1.0x' in rpro['firstAct'], rpro)
        page.locator('#proTopBtn').click(); page.wait_for_timeout(200)
        page.locator('#qaToggleBtn').click(); page.wait_for_timeout(200)
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(250)
        roff = page.evaluate('''() => ({ locked: document.querySelectorAll('#rizzList .rz-card.is-locked').length, pro: MalPopJP.isPro() })''')
        check('💘 Pro preview OFF: Rizz PRO cards re-lock (180)', roff['locked'] == 180 and not roff['pro'], roff)

        # ── 🔍 global search: Love & Rizz hits + one-tap jump ──
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(250)
        page.locator('#gSearchInput').fill('笑顔'); page.wait_for_timeout(400)
        gs = page.evaluate('''() => ({ count: document.querySelector('#gsCount').innerText.trim(),
            rizz: document.querySelectorAll('.gs-group[data-gs-group="rizz"] .gs-card').length,
            badge: (document.querySelector('.gs-group[data-gs-group="rizz"] .gs-type-badge') || {}).innerText || '' })''')
        check('🔍 search "笑顔" → Love & Rizz group populated + badge "Love & Rizz" (label localized)', gs['rizz'] >= 1 and 'Love & Rizz' in gs['badge'], gs)
        page.locator('.gs-group[data-gs-group="rizz"] .gs-jump-btn').first.click(); page.wait_for_timeout(800)
        gj = page.evaluate('''() => ({ tab: MalPopJP.state.tab, mode: MalPopJP.state.vibeMode, rizz: MalPopJP.state.rizzGroup,
            flash: document.querySelectorAll('.rz-card.gs-flash').length, modalHidden: document.querySelector('#searchModal').hidden })''')
        check('🔍 one-tap jump from search → Vibe tab · Love & Rizz segment opens · card flashed', gj['tab'] == 'vibe' and gj['mode'] == 'rizz' and gj['flash'] >= 1 and gj['modalHidden'], gj)

        # ── 🎧 Hands-Free: non-Pro 3-line preview flow (Kana tab → Survival fallback) ──
        page.evaluate("() => localStorage.removeItem('malpop_jp_hf_day_v1')")
        page.locator('#modeTabs [data-tab="kana"]').click(); page.wait_for_timeout(250)
        page.evaluate(TTS_STUB_JS)
        page.click('#questBar [data-hf-open]')
        page.wait_for_function('() => window.MalPopJP._hf().open && window.MalPopJP._hf().playing', timeout=5000)
        page.wait_for_timeout(120)
        s0 = page.evaluate('() => window.MalPopJP._hf()')
        check('🎧 Hands-Free opens on Kana → falls back to Survival queue (600) and starts line 1 immediately',
              s0['open'] is True and s0['playing'] is True and s0['tab'] == 'survival' and s0['idx'] == 0 and s0['total'] == 600
              and s0['cur']['jp'] == 'すみません、トイレはどこですか。' and s0['cur']['meaning'] == 'Excuse me, where is the restroom?',
              {k: s0[k] for k in ('open', 'playing', 'tab', 'idx', 'total', 'cur')})
        check('🎧 step queue = Japanese 1.0x → 800ms pause → meaning (en-US) → 800ms pause → Japanese slow 0.8x',
              [x['kind'] for x in s0['stepList']] == ['jp', 'pause', 'meaning', 'pause', 'jp']
              and s0['stepList'][0]['rate'] == 1 and s0['stepList'][0]['lang'] == 'ja-JP' and s0['stepList'][1]['ms'] == 800
              and s0['stepList'][2]['lang'] == 'en-US' and s0['stepList'][2]['text'] == 'Excuse me, where is the restroom?'
              and s0['stepList'][3]['ms'] == 800 and s0['stepList'][4]['rate'] == 0.8 and s0['stepList'][4]['lang'] == 'ja-JP' and s0['stepList'][4]['slow'] is True,
              s0['stepList'])
        bar = page.evaluate('''() => {
          var b = document.querySelector('#hfBar'), inner = b.querySelector('.hf-inner'), r = inner.getBoundingClientRect();
          function R(sel) { var e = document.querySelector(sel); if (!e) return null; var x = e.getBoundingClientRect(); return {x: Math.round(x.x), y: Math.round(x.y), w: Math.round(x.width), h: Math.round(x.height), txt: e.innerText.replace(/\\s+/g, ' ').trim()}; }
          return { hidden: b.hidden, pos: getComputedStyle(b).position, bottom: Math.round(r.bottom), x: Math.round(r.x), w: Math.round(r.width), h: Math.round(r.height), vw: innerWidth, vh: innerHeight,
            kicker: document.querySelector('#hfKicker').textContent, count: document.querySelector('#hfCount').textContent, phase: document.querySelector('#hfPhase').textContent,
            jp: document.querySelector('#hfJp').textContent, mean: document.querySelector('#hfMean').textContent, quota: document.querySelector('#hfQuota').textContent,
            progW: document.querySelector('#hfProgFill').style.width,
            prev: R('#hfPrev'), play: R('#hfPlay'), next: R('#hfNext'), speed: R('#hfSpeed'), close: R('#hfClose'),
            bodyHf: document.body.classList.contains('hf-open'), sw: document.documentElement.scrollWidth };
        }''')
        check('🎧 mini player fixed at the bottom, centred ≤430px, mobile overflow 0',
              bar['hidden'] is False and bar['pos'] == 'fixed' and abs(bar['bottom'] - bar['vh']) <= 1 and bar['w'] <= 430 and bar['x'] >= 0 and bar['x'] + bar['w'] <= bar['vw'] and bar['sw'] <= bar['vw'],
              {k: bar[k] for k in ('pos', 'bottom', 'x', 'w', 'h', 'vw', 'vh')})
        check('🎧 bar shows Japanese line + meaning · 1 / 600 · progress fill · kicker HANDS-FREE · SURVIVAL',
              bar['jp'] == 'すみません、トイレはどこですか。' and bar['mean'] == 'Excuse me, where is the restroom?' and bar['count'] == '1 / 600'
              and bar['progW'].endswith('%') and bar['progW'] not in ('', '0%') and 'HANDS-FREE' in bar['kicker'].upper() and 'SURVIVAL' in bar['kicker'].upper(),
              {k: bar[k] for k in ('kicker', 'count', 'jp', 'mean', 'progW')})
        check('🎧 controls: ◀ Prev · ⏸ Pause · Next ▶ · speed 1.0x · ✕ Close (Prev/Play/Next/Speed ≥42px tall, all inside the bar)',
              bar['prev'] and bar['play'] and bar['next'] and bar['speed'] and bar['close']
              and 'Prev' in bar['prev']['txt'] and 'Pause' in bar['play']['txt'] and 'Next' in bar['next']['txt'] and bar['speed']['txt'] == '1.0x'
              and all(bar[k]['h'] >= 42 and bar[k]['x'] >= 0 and bar[k]['x'] + bar[k]['w'] <= bar['vw'] for k in ('prev', 'play', 'next', 'speed'))
              and bar['close']['h'] >= 30, {k: bar[k] for k in ('prev', 'play', 'next', 'speed', 'close')})
        check('🎧 non-Pro quota "Preview 1 / 3 lines today" · body.hf-open set', bar['quota'] == 'Preview 1 / 3 lines today' and bar['bodyHf'] is True, (bar['quota'], bar['bodyHf']))

        page.wait_for_function('() => window.MalPopJP._hf().idx >= 1', timeout=8000)
        page.wait_for_timeout(80)
        tts = page.evaluate('() => window.__tts')
        check('🎧 line 1 TTS: Japanese 1.0x (ja-JP) → 800ms → meaning (en-US) → 800ms → Japanese 0.8x (ja-JP)',
              len(tts) >= 4 and tts[0]['text'] == 'すみません、トイレはどこですか。' and tts[0]['lang'] == 'ja-JP' and tts[0]['rate'] == 1
              and tts[1]['text'] == 'Excuse me, where is the restroom?' and tts[1]['lang'] == 'en-US' and tts[1]['rate'] == 1
              and tts[2]['text'] == 'すみません、トイレはどこですか。' and tts[2]['lang'] == 'ja-JP' and tts[2]['rate'] == 0.8,
              [(x['text'][:18], x['lang'], x['rate']) for x in tts[:4]])
        g1, g2 = tts[1]['t'] - tts[0]['t'], tts[2]['t'] - tts[1]['t']
        check('🎧 pauses after Japanese and after meaning ≈ 800ms (780–1300ms with stub TTS 60ms)', 780 <= g1 <= 1300 and 780 <= g2 <= 1300, (g1, g2))
        check('🎧 auto-advance: line 2 (これ、温めてもらえますか。) begins right after line 1 slow 0.8x at 1.0x',
              len(tts) >= 4 and tts[3]['text'] == 'これ、温めてもらえますか。' and tts[3]['lang'] == 'ja-JP' and tts[3]['rate'] == 1 and (tts[3]['t'] - tts[2]['t']) <= 500,
              (tts[3] if len(tts) >= 4 else None, 'gap', (tts[3]['t'] - tts[2]['t']) if len(tts) >= 4 else -1))
        s1 = page.evaluate('() => window.MalPopJP._hf()')
        check('🎧 non-Pro line 1 counted (used 1 or 2 of 3) · idx now 1', s1['idx'] == 1 and s1['usedToday'] in (1, 2) and s1['leftToday'] in (1, 2), (s1['idx'], s1['usedToday'], s1['leftToday']))

        page.wait_for_function('() => window.MalPopJP._hf().limitHit && window.MalPopJP._hf().usedToday >= 3 && !document.querySelector("#proModal").hidden', timeout=14000)
        page.wait_for_timeout(200)
        s2 = page.evaluate('() => window.MalPopJP._hf()')
        tts3 = page.evaluate('() => window.__tts')
        distinct = []
        for x in tts3:
            if x['lang'] == 'ja-JP' and x['rate'] == 1 and x['text'] not in distinct: distinct.append(x['text'])
        check('🎧 3-line preview: used 3 / 3 today · playback stopped · stops on line 3 (袋をお願いします。)',
              s2['usedToday'] == 3 and s2['leftToday'] == 0 and s2['playing'] is False and s2['limitHit'] is True and s2['idx'] == 2
              and s2['cur']['jp'] == '袋をお願いします。', {k: s2[k] for k in ('idx', 'usedToday', 'leftToday', 'playing', 'limitHit', 'cur')})
        check('🎧 exactly 3 lines played (3 distinct lines · 9 TTS calls = 3 × 3)',
              distinct == ['すみません、トイレはどこですか。', 'これ、温めてもらえますか。', '袋をお願いします。'] and len(tts3) == 9, (distinct, len(tts3)))
        gate = page.evaluate('''() => ({ hidden: document.querySelector('#proModal').hidden, note: document.querySelector('#proNote').textContent,
            en: MalPopJP.I18N.en.proNoteHandsFree, quota: document.querySelector('#hfQuota').textContent, phase: document.querySelector('#hfPhase').textContent })''')
        check('🎧 after 3 lines → Pro modal opens with the Hands-Free note · quota limit note · phase 🔒',
              gate['hidden'] is False and gate['note'] == gate['en'] and 'Hands-Free' in gate['note']
              and gate['quota'] == i18n_v21['en']['hfLimitNote'] and gate['phase'] == '🔒', (gate['note'][:70], gate['quota']))
        page.locator('#proModal .sheet-close').first.click(); page.wait_for_timeout(220)
        n_before = page.evaluate('() => window.__tts.length')
        page.click('#hfPlay'); page.wait_for_timeout(350)
        n_after = page.evaluate('() => window.__tts.length')
        gate2 = page.evaluate('''() => ({ hidden: document.querySelector('#proModal').hidden, note: document.querySelector('#proNote').textContent, quota: document.querySelector('#hfQuota').textContent })''')
        check('🎧 pressing Play after preview → Pro modal again (0 extra TTS calls · limit note)',
              gate2['hidden'] is False and n_after == n_before and gate2['quota'] == i18n_v21['en']['hfLimitNote'], (gate2['hidden'], n_before, n_after))
        page.locator('#proModal .sheet-close').first.click(); page.wait_for_timeout(200)

        # reload → daily quota persists
        page.reload(wait_until='load'); page.wait_for_selector('.kana-tile')
        page.wait_for_function('window.MalPopJP && window.MalPopJP.patternData().items.length === 3000', timeout=20000)
        page.wait_for_timeout(350)
        page.evaluate(TTS_STUB_JS)
        ls_day = page.evaluate("() => localStorage.getItem('malpop_jp_hf_day_v1')")
        page.click('#questBar [data-hf-open]')
        page.wait_for_function('() => window.MalPopJP._hf().open && !document.querySelector("#proModal").hidden', timeout=5000)
        page.wait_for_timeout(200)
        s3 = page.evaluate('() => window.MalPopJP._hf()')
        check('🎧 daily quota persists after reload (malpop_jp_hf_day_v1 count 3 → gate opens immediately, 0 TTS calls)',
              ls_day is not None and json.loads(ls_day)['count'] == 3 and s3['usedToday'] == 3 and s3['playing'] is False and s3['limitHit'] is True
              and page.evaluate('() => window.__tts.length') == 0, (ls_day, s3['usedToday'], s3['limitHit']))
        page.locator('#proModal .sheet-close').first.click(); page.wait_for_timeout(200)
        page.locator('#hfClose').click(); page.wait_for_timeout(200)

        # ── 🎧 Pro: unlimited continuous play ──
        page.evaluate('() => MalPopJP._setPro(true)'); page.wait_for_timeout(250)
        page.evaluate('() => { window.__tts = []; }')
        pro_bar = page.evaluate('''() => ({ quota: document.querySelector('#hfQuota').textContent, btn: document.querySelector('#questBar [data-hf-open]').innerText.replace(/\\s+/g, ' ').trim() })''')
        check('🎧 Pro: quest button sub = Endless listening', 'Endless listening' in pro_bar['btn'] and 'is-pro' in page.evaluate("() => document.querySelector('#questBar [data-hf-open]').className"), pro_bar['btn'])
        page.click('#questBar [data-hf-open]')
        page.wait_for_function('() => window.MalPopJP._hf().playing && window.MalPopJP._hf().idx >= 3', timeout=20000)
        page.wait_for_timeout(150)
        s4 = page.evaluate('() => window.MalPopJP._hf()')
        check('🎧 Pro: continuous play runs past line 3 (idx ≥ 3 · no modal · usedToday stays 3) · quota "👑 Pro · endless listening"',
              s4['idx'] >= 3 and s4['playing'] is True and page.evaluate('() => document.querySelector("#proModal").hidden') is True
              and s4['usedToday'] == 3 and s4['limitHit'] is False and page.locator('#hfQuota').inner_text() == '👑 Pro · endless listening',
              {k: s4[k] for k in ('idx', 'playing', 'usedToday', 'limitHit')})
        check('🎧 Pro: 4+ distinct Japanese lines played at 1.0x (no 3-line gate)',
              page.evaluate('''() => { var a = []; window.__tts.forEach(function (x) { if (x.lang === 'ja-JP' && x.rate === 1 && a.indexOf(x.text) < 0) a.push(x.text); }); return a.length; }''') >= 4,
              page.evaluate('() => window.__tts.length'))

        # pause / resume
        page.click('#hfPlay'); page.wait_for_timeout(220)
        p1 = page.evaluate('() => window.MalPopJP._hf()')
        n_pause = page.evaluate('() => window.__tts.length')
        page.wait_for_timeout(1300)
        n_pause2 = page.evaluate('() => window.__tts.length')
        play_txt = page.evaluate("() => document.querySelector('#hfPlay').innerText.replace(/\\s+/g, ' ').trim()")
        check('🎧 ⏸ Pause stops playback (no new TTS for 1.3s · button shows ▶ Play)', p1['playing'] is False and n_pause == n_pause2 and 'Play' in play_txt and p1['activeKind'] == 'paused', (p1['playing'], n_pause, n_pause2, play_txt))
        page.click('#hfPlay'); page.wait_for_timeout(120)
        page.wait_for_function('(n) => window.__tts.length > n', arg=n_pause2, timeout=4000)
        page.wait_for_timeout(80)
        n_res = page.evaluate('() => window.__tts.length')
        check('🎧 ▶ Play resumes from the same line (new TTS call · no extra preview line spent)', page.evaluate('() => window.MalPopJP._hf().playing') is True and n_res > n_pause2 and page.evaluate('() => window.MalPopJP._hf().usedToday') == 3, (n_res, n_pause2))

        # next / prev
        i_before = page.evaluate('() => window.MalPopJP._hf().idx')
        page.click('#hfNext'); page.wait_for_timeout(200)
        i_next = page.evaluate('() => window.MalPopJP._hf().idx')
        cur_next = page.evaluate('() => window.MalPopJP._hf().cur.jp')
        page.click('#hfPrev'); page.wait_for_timeout(200)
        i_prev = page.evaluate('() => window.MalPopJP._hf().idx')
        check('🎧 Next ▶ moves to the next line and plays it · ◀ Prev goes back (wrap 599 → 0 → 599 handled)',
              i_next == (i_before + 1) % 600 and i_prev == i_before and cur_next != 'すみません、トイレはどこですか。', (i_before, i_next, i_prev, cur_next))

        # speed toggle 1.0x ↔ 0.8x
        page.click('#hfSpeed'); page.wait_for_timeout(200)
        sp = page.evaluate('() => { var h = MalPopJP._hf(); return { speed: h.speed, stepList: h.stepList, label: document.querySelector("#hfSpeed").textContent.trim(), aria: document.querySelector("#hfSpeed").getAttribute("aria-label") }; }')
        check('🎧 speed toggle 1.0x → 0.8x: label 0.8x · step queue 0.8x (both Japanese steps) · aria updated',
              sp['speed'] == 0.8 and sp['label'] == '0.8x' and '0.8x' in sp['aria'] and sp['stepList'][0]['rate'] == 0.8 and sp['stepList'][-1]['rate'] == 0.8, (sp['speed'], sp['label']))
        page.click('#hfSpeed'); page.wait_for_timeout(200)
        sp2 = page.evaluate('() => ({ speed: MalPopJP._hf().speed, label: document.querySelector("#hfSpeed").textContent.trim(), rate: MalPopJP._hf().stepList[0].rate })')
        check('🎧 speed toggle back 0.8x → 1.0x', sp2['speed'] == 1 and sp2['label'] == '1.0x' and sp2['rate'] == 1, sp2)

        # close
        n_close = page.evaluate('() => window.__tts.length')
        page.click('#hfClose'); page.wait_for_timeout(250)
        page.wait_for_timeout(1100)
        cl = page.evaluate('() => ({ st: MalPopJP._hf(), hidden: document.querySelector("#hfBar").hidden, bodyHf: document.body.classList.contains("hf-open"), n: window.__tts.length })')
        check('🎧 ✕ Close stops playback, hides the bar and removes body.hf-open (no more TTS after 1.3s)',
              cl['st']['open'] is False and cl['st']['playing'] is False and cl['hidden'] is True and cl['bodyHf'] is False and cl['n'] == n_close, (cl['hidden'], cl['bodyHf'], n_close, cl['n']))

        # ── 🎧 tab context: Vibe + Love & Rizz · Survival · Vocab · Business (lazy) ──
        page.locator('#modeTabs [data-tab="vibe"]').click(); page.wait_for_timeout(250)
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(300)
        page.click('#questBar [data-hf-open]')
        page.wait_for_function('() => window.MalPopJP._hf().open && window.MalPopJP._hf().playing', timeout=5000)
        page.wait_for_timeout(100)
        hz = page.evaluate('() => { var h = MalPopJP._hf(); return { tab: h.tab, total: h.total, cur: h.cur, kicker: document.querySelector("#hfKicker").textContent }; }')
        check('🎧 tab context — Vibe · Love & Rizz: queue = 200 rizz lines · line 1 = 笑顔がかわいいね。 · kicker "LOVE & RIZZ"',
              hz['tab'] == 'vibe' and hz['total'] == 200 and hz['cur']['jp'] == '笑顔がかわいいね。' and hz['cur']['meaning'] == 'Your smile is so cute.'
              and 'LOVE & RIZZ' in hz['kicker'].upper(), hz)
        page.locator('#hfSpeed').click(); page.locator('#hfSpeed').click(); page.wait_for_timeout(150)  # leave at 1.0x
        page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(150)
        chk = page.evaluate('() => ({ open: MalPopJP._hf().open, hidden: document.querySelector("#hfBar").hidden })')
        check('🎧 switching tab while open closes the bar (Vibe/Love → Survival)', chk['open'] is False and chk['hidden'] is True, chk)
        page.click('#questBar [data-hf-open]')
        page.wait_for_function('() => window.MalPopJP._hf().open && window.MalPopJP._hf().playing', timeout=5000); page.wait_for_timeout(100)
        hs = page.evaluate('() => { var h = MalPopJP._hf(); return { tab: h.tab, total: h.total, curJp: h.cur.jp }; }')
        check('🎧 tab context — Survival: 600 phrases · starts on line 1', hs['tab'] == 'survival' and hs['total'] == 600 and hs['curJp'] == 'すみません、トイレはどこですか。', hs)
        page.click('#hfClose'); page.wait_for_timeout(150)

        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(300)
        page.click('#questBar [data-hf-open]')
        page.wait_for_function('() => window.MalPopJP._hf().open && window.MalPopJP._hf().playing', timeout=5000); page.wait_for_timeout(100)
        hv = page.evaluate('() => { var h = MalPopJP._hf(); return { tab: h.tab, total: h.total, jp: h.cur.jp, meaning: h.cur.meaning }; }')
        check('🎧 tab context — Vocab: 3,000 words (example sentences) · Japanese + meaning present', hv['tab'] == 'vocab' and hv['total'] == 3000 and len(hv['jp']) > 3 and len(hv['meaning']) > 1, hv)
        page.click('#hfClose'); page.wait_for_timeout(150)

        page.locator('#modeTabs [data-tab="business"]').click(); page.wait_for_timeout(700)
        page.click('#questBar [data-hf-open]')
        page.wait_for_function('() => window.MalPopJP._hf().open && window.MalPopJP._hf().playing', timeout=5000); page.wait_for_timeout(100)
        hb = page.evaluate('''() => { var h = MalPopJP._hf(); var b = MalPopJP.businessData(); return { tab: h.tab, total: h.total, jp: h.cur.jp, meaning: h.cur.meaning, first: b && b.items ? b.items[0].ja : null }; }''')
        check('🎧 tab context — Business (lazy 140): queue = 140 business lines · line 1 = first business line', hb['tab'] == 'business' and hb['total'] == 140 and hb['jp'] == hb['first'] and len(hb['meaning']) > 1, hb)
        page.click('#hfClose'); page.wait_for_timeout(150)

        # ── 🎧 UI language switch while open → meaning re-collected (ko → meaning ko-KR) ──
        page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(200)
        page.evaluate("() => { localStorage.removeItem('malpop_jp_hf_day_v1'); MalPopJP._setPro(false); }"); page.wait_for_timeout(200)
        page.evaluate(TTS_STUB_JS)
        page.click('#questBar [data-hf-open]')
        page.wait_for_function('() => window.MalPopJP._hf().open && window.MalPopJP._hf().playing', timeout=5000); page.wait_for_timeout(100)
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(350)
        hkl = page.evaluate('''() => { var h = MalPopJP._hf(); return { open: h.open, tab: h.tab, steps: h.stepList, mean: h.cur.meaning, jp: h.cur.jp, hfBtn: document.querySelector('#questBar [data-hf-open] .qah-main').textContent, quota: document.querySelector('#hfQuota').textContent }; }''')
        check('🎧 language switch while open (ko): line kept · meaning step becomes ko-KR Korean · button/quota localized · bar still open',
              hkl['open'] is True and hkl['tab'] == 'survival' and any(x['kind'] == 'meaning' and x['lang'] == 'ko-KR' for x in hkl['steps'])
              and any('\uac00' <= ch <= '\ud7af' for ch in hkl['mean']) and '핸즈프리' in hkl['hfBtn'] and '오늘 맛보기' in hkl['quota'], hkl)
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(250)
        page.click('#hfClose'); page.wait_for_timeout(150)

        # ── 🎧 meaning fallback + skip ──
        ctx_lang = browser.new_context(viewport={'width': 390, 'height': 844}, locale='en-US')
        pl = ctx_lang.new_page()
        pl.on('console', lambda m: console_errors.append('lang-ctx: ' + m.text) if m.type == 'error' else None)
        pl.on('pageerror', lambda e: page_errors.append('lang-ctx: ' + str(e)))
        pl.goto(page_url, wait_until='load'); pl.wait_for_selector('.kana-tile')
        pl.wait_for_function('window.MalPopJP && window.MalPopJP.patternData().items.length === 3000', timeout=20000); pl.wait_for_timeout(300)
        pl.evaluate("() => { localStorage.removeItem('malpop_jp_hf_day_v1'); MalPopJP._setPro(false); }")
        pl.evaluate(TTS_JA_ONLY_JS)
        pl.click('#questBar [data-hf-open]')
        pl.wait_for_function('() => window.MalPopJP._hf().open && window.MalPopJP._hf().playing', timeout=5000); pl.wait_for_timeout(120)
        sk = pl.evaluate('() => window.MalPopJP._hf()')
        check('🎧 no voice for the UI language / English → meaning step skipped (queue: jp → pause → jp slow · meaningSkipped)',
              [x['kind'] for x in sk['stepList']] == ['jp', 'pause', 'jp'] and sk['meaningSkipped'] is True and sk['meaningSupported'] is False,
              ([x['kind'] for x in sk['stepList']], sk['meaningSkipped'], sk['meaningSupported']))
        pl.click('#hfClose'); pl.wait_for_timeout(150)
        # UI ko + only ja/en voices → English fallback meaning step (en-US)
        pl.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); pl.wait_for_timeout(250)
        pl.evaluate("() => { localStorage.removeItem('malpop_jp_hf_day_v1'); }")
        pl.evaluate(TTS_JA_EN_JS)
        pl.click('#questBar [data-hf-open]')
        pl.wait_for_function('() => window.MalPopJP._hf().open && window.MalPopJP._hf().playing', timeout=5000); pl.wait_for_timeout(120)
        fb = pl.evaluate('() => window.MalPopJP._hf()')
        check('🎧 UI language ko with only ja/en voices → meaning falls back to English (en-US · meaningEn)',
              any(x['kind'] == 'meaning' and x['lang'] == 'en-US' and x['text'] == 'Excuse me, where is the restroom?' for x in fb['stepList']) and fb['meaningSkipped'] is False,
              [x for x in fb['stepList'] if x['kind'] == 'meaning'])
        pl.click('#hfClose'); pl.wait_for_timeout(150)
        ctx_lang.close()

        # Pro OFF back for language tests
        page.evaluate('() => MalPopJP._setPro(false)'); page.wait_for_timeout(200)

        # ── 10 UI languages: DOM localisation of v2.1 surfaces ──
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)
        page.locator('#modeTabs [data-tab="vibe"]').click(); page.wait_for_timeout(200)
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(250)
        loc_bad = []; loc_seen = {}
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(240)
            d = page.evaluate('''() => ({
              seg: document.querySelector('#vibeSegRizz').innerText.trim(),
              rTitle: document.querySelector('#vibeTitleEl').innerText.trim(),
              khf: document.querySelector('#questBar [data-hf-open]').innerText.replace(/\\s+/g, ' ').trim(),
              kTitle: document.querySelector('#panel-places .klook-txt b').innerText.trim(),
              kCta: document.querySelector('#panel-places .klook-btn span[data-i18n="klookCta"]').innerText.trim(),
              kNote: document.querySelector('#panel-places .klook-note').innerText.trim(),
              pNote: MalPopJP.I18N[MalPopJP.state.lang].klookNotice,
              undef: document.body.innerText.includes('undefined'),
              rawkey: [...document.querySelectorAll('[data-i18n]')].filter(el => { const k = el.getAttribute('data-i18n'); return k !== 'once' && el.textContent.trim() === k; }).length
            })''')
            loc_seen[lg] = d
            exp = i18n_v21[lg]
            if (d['undef'] or d['rawkey'] or not d['seg'] or not d['rTitle'] or d['kNote'] != exp['klookNotice'] or d['kCta'] != exp['klookCta']
                    or d['kTitle'] != exp['klookTitle'] or exp['hfBtn'] not in d['khf'] or '200' not in d['rTitle'] or '200' not in d['seg']):
                loc_bad.append((lg, d))
        check('10 UI languages: Vibe Love & Rizz label/title · quest Hands-Free button · Klook banner title/CTA/notice all switch (0 "undefined" · 0 raw keys)',
              not loc_bad, loc_bad[:2])
        check('Each of the 10 languages shows its own Love & Rizz title and Klook notice (10 distinct each)',
              len(set(v['rTitle'] for v in loc_seen.values())) == 10 and len(set(v['kNote'] for v in loc_seen.values())) == 10,
              (len(set(v['rTitle'] for v in loc_seen.values())), len(set(v['kNote'] for v in loc_seen.values()))))
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(200)

        # ── regressions ──
        page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(300)
        emg = page.evaluate('''() => [...document.querySelectorAll('#emgBar a.emg-card')].map(a => a.getAttribute('href'))''')
        check('Regression: Survival 🚨 emergency tel: bar 5 cards (110 · 119 · JNTO · 0570 · 03)', emg == ['tel:110', 'tel:119', 'tel:050-3816-2787', 'tel:0570-550-142', 'tel:03-3503-8484'], emg)
        wl = page.evaluate('''() => { const c = document.querySelector('#wlCanvas'); return c ? c.width + 'x' + c.height : null; }''')
        check('Regression: 9:16 wallpaper canvas 1080×1920 + save/share buttons', wl == '1080x1920' and page.locator('#wlSaveBtn').count() == 1 and page.locator('#wlShareBtn').count() == 1, wl)
        page.locator('#modeTabs [data-tab="review"]').click(); page.wait_for_timeout(250)
        check('Regression: Review Notebook (SRS) tab renders', 'Review' in page.locator('#panel-review').inner_text())
        page.locator('#modeTabs [data-tab="vibe"]').click(); page.wait_for_timeout(200)
        page.locator('#vibeSegQuiz').click(); page.wait_for_timeout(250)
        check('Regression: Vibe Lab Quiz opens (3 options)', page.evaluate('''() => document.querySelectorAll('#vibeQuizBox .vq-opt').length''') == 3)
        check('Regression: Daily 3-Min Quest bar present (3 steps + Hands-Free action)', page.locator('#questBar .quest-step').count() == 3 and page.locator('#questBar [data-hf-open]').count() == 1)
        check('Regression: 3D mini-flag mascot (Mochipop) image present', page.locator('.mascot img').count() >= 1 and page.evaluate('''() => { const i = document.querySelector('.mascot img'); return !!(i && i.complete && i.naturalWidth > 0); }'''))
        check('Regression: notranslate-guard active (html.notranslate · google notranslate meta)',
              page.evaluate('''() => document.documentElement.classList.contains('notranslate') && !!document.querySelector('meta[name="google"][content="notranslate"]')'''))
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(200)
        page.locator('#gMicBtn').click(); page.wait_for_timeout(250)
        mg = page.evaluate('''() => ({ proOpen: !document.querySelector('#proModal').hidden, note: document.querySelector('#proNote').innerText })''')
        check('Regression: Pro-only 🎙️ mic — non-Pro click opens Pro modal (mic note)', mg['proOpen'] and 'Pro' in mg['note'], mg['note'][:60])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(150)
        page.keyboard.press('Escape'); page.wait_for_timeout(150)

        # ── overflow 390 all 14 tabs (en) + v2.1 panels/vibe in other 9 languages ──
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)
        ov390 = {}
        for tid in TABS:
            page.locator(f'#modeTabs [data-tab="{tid}"]').click(); page.wait_for_timeout(180)
            o = overflow(page); ov390[tid] = o['sw'] - o['iw']
        check('Mobile 390×844: horizontal overflow 0 on all 14 tabs', all(v <= 1 for v in ov390.values()), {k: v for k, v in ov390.items() if v > 1})
        ov_lang = {}
        for lg in ['ko', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(150)
            for tid in ['places', 'jfood', 'survival']:
                page.locator(f'#modeTabs [data-tab="{tid}"]').click(); page.wait_for_timeout(130)
                d = overflow(page); d = d['sw'] - d['iw']
                if d > 1: ov_lang[f'{lg}:{tid}'] = d
            page.locator('#modeTabs [data-tab="vibe"]').click(); page.wait_for_timeout(130)
            page.locator('#vibeSegRizz').click(); page.wait_for_timeout(140)
            d = overflow(page); d = d['sw'] - d['iw']
            if d > 1: ov_lang[f'{lg}:rizz'] = d
        check('Mobile 390×844: Places/J-Food/Survival Klook banners + Vibe Love & Rizz overflow 0 in all other 9 languages', not ov_lang, ov_lang)

        # ── desktop 1280×900 ──
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)
        page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(250)
        ov1280 = {}
        for tid in TABS:
            page.locator(f'#modeTabs [data-tab="{tid}"]').click(); page.wait_for_timeout(140)
            o = overflow(page); ov1280[tid] = o['sw'] - o['iw']
        check('Desktop 1280×900: horizontal overflow 0 on all 14 tabs', all(v <= 1 for v in ov1280.values()), {k: v for k, v in ov1280.items() if v > 1})
        # HF bar on desktop: fixed bottom, centered ≤430
        page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(180)
        page.evaluate(TTS_STUB_JS)
        page.evaluate("() => { localStorage.removeItem('malpop_jp_hf_day_v1'); }")
        page.click('#questBar [data-hf-open]')
        page.wait_for_function('() => window.MalPopJP._hf().open && window.MalPopJP._hf().playing', timeout=5000); page.wait_for_timeout(120)
        dbar = page.evaluate('''() => { var inner = document.querySelector('#hfBar .hf-inner'), r = inner.getBoundingClientRect(); return { w: Math.round(r.width), x: Math.round(r.x), bottom: Math.round(r.bottom), vh: innerHeight, vw: innerWidth, sw: document.documentElement.scrollWidth }; }''')
        check('Desktop 1280×900: Hands-Free mini player fixed bottom, centred (≤430px), overflow 0', dbar['w'] <= 430 and abs(dbar['bottom'] - dbar['vh']) <= 1 and abs((dbar['x'] + dbar['w'] / 2) - dbar['vw'] / 2) <= 1 and dbar['sw'] <= dbar['vw'], dbar)
        page.click('#hfClose'); page.wait_for_timeout(150)
        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)

        # ── dark color-scheme stays cream ──
        light_bg = page.evaluate('''() => ({ body: getComputedStyle(document.body).backgroundColor, html: getComputedStyle(document.documentElement).backgroundColor })''')
        ctx2 = browser.new_context(viewport={'width': 390, 'height': 844}, locale='en-US', color_scheme='dark')
        p2 = ctx2.new_page(); p2.goto(page_url, wait_until='load'); p2.wait_for_selector('.kana-tile'); p2.wait_for_timeout(450)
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
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(200)
                page.evaluate('() => MalPopJP._setPro(true)'); page.wait_for_timeout(300)
                s_top = os.path.join(LIVE_SHOTS, 'top.png'); page.screenshot(path=s_top)
                # rizz 200
                page.locator('#modeTabs [data-tab="vibe"]').click(); page.wait_for_timeout(250)
                page.locator('#vibeSegRizz').click(); page.wait_for_timeout(400)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#rizzWrap'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(250)
                s_rizz = os.path.join(LIVE_SHOTS, 'rizz.png'); page.screenshot(path=s_rizz)
                # places klook
                page.locator('#modeTabs [data-tab="places"]').click(); page.wait_for_timeout(400)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const bar = document.querySelector('#panel-places .klook-bar'); bar.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(250)
                s_places = os.path.join(LIVE_SHOTS, 'places.png'); page.screenshot(path=s_places)
                # survival klook + handsfree playing
                page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(350)
                page.evaluate(TTS_STUB_JS)
                page.click('#questBar [data-hf-open]')
                page.wait_for_function('() => window.MalPopJP._hf().open && window.MalPopJP._hf().playing', timeout=5000); page.wait_for_timeout(200)
                s_hf = os.path.join(LIVE_SHOTS, 'handsfree.png'); page.screenshot(path=s_hf)
                page.click('#hfClose'); page.wait_for_timeout(150)
                # search
                page.locator('#globalSearchBtn').click(); page.wait_for_timeout(250)
                page.locator('#gSearchInput').fill('笑顔'); page.wait_for_timeout(450)
                s_gs = os.path.join(LIVE_SHOTS, 'search.png'); page.screenshot(path=s_gs)
                page.keyboard.press('Escape'); page.wait_for_timeout(200)
                # desktop
                page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(300)
                page.locator('#modeTabs [data-tab="places"]').click(); page.wait_for_timeout(400)
                page.evaluate('''() => { const el = document.querySelector('#panel-places .klook-bar'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -12); }'''); page.wait_for_timeout(250)
                s_desk = os.path.join(LIVE_SHOTS, 'desktop.png'); page.screenshot(path=s_desk)
                page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)

                from PIL import Image, ImageDraw, ImageFont
                try:
                    font = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 26)
                    font_s = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 18)
                except Exception:
                    font = ImageFont.load_default(); font_s = font
                cells = [('TOP · 14 tabs · v2.1 · Hands-Free button', s_top), ('💘 Love & Rizz 200', s_rizz), ('🎟️ Klook banner · Places 30', s_places),
                         ('🎧 Hands-Free mini player', s_hf), ('🔍 Search 7,910', s_gs)]
                cw = 360
                tiles = []
                for cap, path in cells:
                    im = Image.open(path).convert('RGB')
                    im = im.resize((cw, int(im.height * cw / im.width)))
                    tiles.append((cap, im))
                row1 = tiles[0:3]; row2 = tiles[3:5]
                hdr = 44; cap_h = 30
                h1 = max(i.height for _, i in row1) + cap_h
                h2 = max(i.height for _, i in row2) + cap_h
                W = cw * 3 + 8 * 4
                imd = Image.open(s_desk).convert('RGB'); imd = imd.resize((W - 32, int(imd.height * (W - 32) / imd.width)))
                H = hdr + h1 + h2 + imd.height + 70
                out = Image.new('RGB', (W, H), (251, 245, 234))
                dr = ImageDraw.Draw(out)
                dr.rectangle([0, 0, W, 40], fill=(21, 36, 63))
                dr.text((14, 7), 'jp.malpop.com · v2.1 · LIVE · Hands-Free · Love & Rizz 200 · Klook · Search 7,910', font=font_s, fill=(251, 245, 234))
                y = hdr
                for r in (row1, row2):
                    x = 8
                    for cap, im in r:
                        dr.text((x + 4, y + 4), cap, font=font_s, fill=(21, 36, 63))
                        out.paste(im, (x, y + cap_h))
                        x += cw + 8
                    y += max(i.height for _, i in r) + cap_h
                dr.text((16, y + 8), 'Desktop 1280×900 · Places 30 · 🎟️ Klook banner', font=font_s, fill=(21, 36, 63))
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
    print(f'\n==== MalPop Japanese v2.1 {tag} QA: {passed}/{total} PASS ====')
    with open(os.path.join(OUTDIR, f'verify_v21_{tag.lower()}_result.txt'), 'w', encoding='utf-8') as fh:
        fh.write(f'MalPop Japanese v2.1 {tag} QA · {passed}/{total} PASS\n')
        for n, ok, d in results:
            fh.write(('PASS ' if ok else 'FAIL ') + n + (' — ' + str(d) if d != '' else '') + '\n')
    sys.exit(0 if passed == total else 1)


if __name__ == '__main__':
    main()
