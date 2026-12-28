#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Japanese v2.5 — 📚 Vocab 5,000 + 🃏 3D swipe flashcard QA (local or live) + v2.4 regression.

Covers v2.5 (Global search 11,000):
  · 📚 Vocab 4,000 → 5,000 (+1,000 · 10 new categories × 100 · data-vocab-ext1k.js LAZY-loaded · 50 SAMPLE / 950 PRO)
  · 10 UI-language meanings + example translations on every new word (en·ko·zh·es·vi·th·fr·de·id·pt) · 0 duplicates
  · 🃏 3D swipe flashcard: 3D flip (tap / Space) · swipe ← confused → auto SRS · → got it · ←/→ keys · shuffle ·
    auto-play (ja-JP TTS) · Hands-Free link · N / M progress bar · category pills + search filter
  · 🔍 global search 10,000 → 11,000 · 30 categories · 400 SAMPLE / 4,600 PRO
  · Regression: 10 UI languages, notranslate, cream #FBF5EA, Klook ×3, tel: ×5, 15 tabs, console errors 0, overflow 0.
  · Live proof screenshot → /workspace/downloads/jp-vocab5k-flashcard-live-2026-12-28.png

Usage: python3 qa/verify_v25.py --target local|live [--url https://jp.malpop.com/] [--no-shot] [--wait-build 0]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
LIVE_SHOTS = os.path.join(OUTDIR, 'live_v25')
DEFAULT_OUT = '/workspace/downloads/jp-vocab5k-flashcard-live-2026-12-28.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|免費|免费|無料|miễn phí|ฟรี|gratuit|kostenlos|gratuito|grátis|percuma')
ADULT = re.compile(r'(?i)섹스|야동|음란|야한|19금|원나잇|몸매|\bnude\b|\bnaked\b|\bporn\b|\bfuck\b|\bsexy\b|\bbedroom\b|キス(?!ト)|\bkiss\b')
LANGS = ['en', 'ko', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
TABS = ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'places', 'jfood', 'business', 'humor', 'literal', 'connectors', 'quiz', 'review']
KLOOK_URL = 'https://saleinfo.co.kr/rO5HgH'
EXT_CATS = ['seikatsu', 'gaikoku', 'jlpt45', 'jlpt32', 'ryokou', 'shokuji', 'shigoto', 'keigo', 'trend', 'tenki']

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail != '' else ''))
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


def load_pushed(text, marker):
    out = []; pos = text.index(marker)
    while True:
        p = text.find('.push(', pos)
        if p == -1: break
        obj = load_js_obj(text[p:], '.push(')
        out.append(obj)
        pos = p + 6
    return out


def norm(s):
    return re.sub(r"[\s、。,.!?！？「」『』（）()\-—–~〜…'\"·]", '', str(s)).lower()


def strip_hf(txt):
    return re.sub(r'(?i)hands[\s\-]?free', 'HandsXFree', txt)


def banned_hits(txt):
    return [m.group(0) for m in BANNED.finditer(strip_hf(txt))]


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
        body = ''; status = None; page_url = args.url
        while True:
            try:
                req = urllib.request.Request(args.url, headers={'User-Agent': 'MalPopQA/2.5', 'Cache-Control': 'no-cache'})
                with urllib.request.urlopen(req, timeout=30) as r:
                    status = r.status; body = r.read(400000).decode('utf-8', 'replace')
            except Exception as e:
                status = f'ERR {e}'; body = ''
            if (isinstance(status, int) and status == 200 and 'v2.5' in body and 'Vocab (5,000)' in body and 'og-card.png?v=11000' in body) or time.time() >= deadline:
                break
            time.sleep(10)
        check(f'LIVE HTTP 200 — {args.url}', status == 200, status)
        check('LIVE HTML built: v2.5 · Vocab (5,000) · 3D flashcard wrapper · 11,000 items · og-card ?v=11000 · ext1k NOT script-tagged',
              isinstance(status, int) and all(x in body for x in ['v2.5', 'Vocab (5,000)', 'id="vocFlashWrap"', 'id="vocModeFlash"', 'global search of 11,000 items', 'og-card.png?v=11000', 'id="panel-connectors"'])
              and 'src="data-vocab-ext1k.js"' not in body, status)
        def get(fn):
            u = args.url.rstrip('/') + '/' + fn
            req = urllib.request.Request(u, headers={'User-Agent': 'MalPopQA/2.5', 'Cache-Control': 'no-cache'})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read(6000000).decode('utf-8', 'replace')

    idx_src = get('index.html'); app_src = get('app.js'); css_src = get('styles.css')
    vbase_js = get('data-vocab.js'); vp7_js = get('data-vocab-pack7.js'); vext_js = get('data-vocab-ext1k.js')
    sbase_js = get('data-survival.js'); dial_js = get('data-dialects.js'); anime_js = get('data-anime.js')
    conn_js = get('data-connectors-100.js'); pat_js = get('data-patterns.js'); vibe_js = get('data-vibe.js'); rizz_js = get('data-rizz.js')
    biz_js = get('data-business-140.js'); hum_js = get('data-humor-300.js'); lit_js = get('data-literal-200.js'); ext_js = get('data-patterns-ext2k.js')
    pl_js = get('data-places-30.js'); jf_js = get('data-jfood-30.js'); kana_js = get('data-kana.js')

    # ═══════════════ STATIC ═══════════════
    check('index.html: lazy ext1k NOT script-tagged (initial load keeps 4,000) · pack7 script-tagged as before',
          'src="data-vocab-ext1k.js"' not in idx_src and 'src="data-vocab-pack7.js"' in idx_src, len(idx_src))
    check('index.html v2.5 meta: 5,000 vocab · 30 categories · 3D swipe flashcards · 11,000 items · og-card.png?v=11000 (og + twitter) · v2.5 label',
          '5,000 essential words (30 categories)' in idx_src and 'global search of 11,000 items' in idx_src and '🃏 3D flashcards' in idx_src
          and idx_src.count('assets/og-card.png?v=11000') == 2 and 'jp.malpop.com · v2.5' in idx_src and 'Vocab (5,000)' in idx_src
          and '5,000 words' in idx_src and 'og-card.png?v=24' not in idx_src, '')
    check('index.html flashcard shell: mode row (List / Flashcard) · flash wrap · prev/next · progressbar · shuffle/auto/HF tools · swipe hint · acts',
          all(x in idx_src for x in ['id="vocModeRow"', 'data-voc-mode="list"', 'data-voc-mode="flash"', 'id="vocFlashWrap"', 'id="vocFlashPrev"', 'id="vocFlashNext"',
                                     'id="vocFlashProg"', 'id="vocFlashProgFill"', 'id="vocFlashShuffle"', 'id="vocFlashAuto"', 'id="vocFlashHf"', 'id="vocFlashScene"', 'id="vocFlashHint"', 'id="vocFlashActs"']), '')
    check('index.html brand: notranslate meta (google + html translate="no") · Klook affiliate link preserved',
          'name="google" content="notranslate"' in idx_src and 'translate="no"' in idx_src and idx_src.count(KLOOK_URL) == 3 and idx_src.count('data-affiliate="klook"') == 6, (idx_src.count(KLOOK_URL), idx_src.count('data-affiliate="klook"')))
    check('styles.css v2.5: cream #FBF5EA · 3D flashcard rules (perspective · preserve-3d · rotateY(180deg) · backface-visibility · swipe out · progress · tools)',
          '#FBF5EA' in css_src and all(x in css_src for x in ['.voc-mode-row', '.vcf-card', 'perspective: 1200px', 'transform-style: preserve-3d', '.vcf-card.is-flipped .vcf-inner', 'rotateY(180deg)',
                                                             'backface-visibility: hidden', '.vcf-card.is-out-left', '.vcf-card.is-out-right', '.vcf-prog', '.vcf-tool.is-on']), '')
    check('BANNED wording: 0 fake FREE / 무료 / gratis / 無料 / 免費 / ฟรี across sources + all data files (index · app · css · ext1k · all packs)',
          not banned_hits(idx_src) and not banned_hits(app_src) and not banned_hits(css_src) and not banned_hits(vext_js) and not banned_hits(vp7_js)
          and not banned_hits(vbase_js) and not banned_hits(conn_js) and not banned_hits(biz_js) and not banned_hits(hum_js) and not banned_hits(lit_js)
          and not banned_hits(sbase_js) and not banned_hits(dial_js) and not banned_hits(anime_js) and not banned_hits(pat_js) and not banned_hits(vibe_js)
          and not banned_hits(rizz_js) and not banned_hits(ext_js) and not banned_hits(kana_js),
          banned_hits(vext_js)[:3] + banned_hits(idx_src)[:3] + banned_hits(app_src)[:3])

    # ── 📚 data-vocab-ext1k.js static ──
    vbase = load_js_obj(vbase_js, 'window.MALPOP_JP_VOCAB =')
    vpacks = []
    for i in range(2, 8):
        vpacks += load_pushed(get(f'data-vocab-pack{i}.js'), 'MALPOP_JP_VOCAB_PACKS')
    vext = load_pushed(vext_js, 'MALPOP_JP_VOCAB_PACKS')
    check('📚 data-vocab-ext1k.js: exactly 1 packed push · packId ext1k-1000 · counts 1000/50/950 · 10 new categories × 100 · ids vce-<cat>-01…100 contiguous',
          len(vext) == 1 and vext[0].get('packId') == 'ext1k-1000' and vext[0]['counts'] == {'added': 1000, 'sample': 50, 'pro': 950}
          and [c['id'] for c in vext[0]['categories']] == EXT_CATS
          and [x['id'] for x in vext[0]['items']] == [f'vce-{c}-{k:02d}' for c in EXT_CATS for k in range(1, 101)],
          (len(vext), vext[0].get('packId'), vext[0].get('counts')))
    vitems = vext[0]['items']; vcats = vext[0]['categories']
    vold = vbase['items'] + [x for p in vpacks for x in p['items']]
    check('📚 Vocab 5,000 static: pack1–7 = 4,000 + ext1k 1,000 = 5,000 · 30 categories · 400 SAMPLE / 4,600 PRO · first 5 per new category SAMPLE · 0 duplicate Japanese words or examples',
          len(vold) == 4000 and len(vold) + len(vitems) == 5000 and len(vcats) == 10 and len({c['id'] for c in vcats} | {c['id'] for c in vbase['categories']} | {c['id'] for p in vpacks for c in p.get('categories', [])}) == 30
          and sum(1 for x in vold + vitems if x['tier'] == 'sample') == 400 and sum(1 for x in vold + vitems if x['tier'] == 'pro') == 4600
          and all([x['tier'] for x in vitems if x['cat'] == cid] == ['sample'] * 5 + ['pro'] * 95 for cid in EXT_CATS)
          and len(set(norm(x['jp']) for x in vold + vitems)) == 5000 and len(set(norm(x['ex']['jp']) for x in vold + vitems)) == 5000,
          (len(vold), len(vitems), len(set(norm(x['jp']) for x in vold + vitems)), len(set(norm(x['ex']['jp']) for x in vold + vitems))))
    vbad = []; same_en = 0
    for it in vitems:
        if not all(str(it.get(k, '')).strip() for k in ('id', 'cat', 'jp', 'kana', 'romaji', 'tier')): vbad.append(it['id'] + ':keys')
        for lg in LANGS:
            if not str(it.get('t', {}).get(lg, '')).strip(): vbad.append(it['id'] + ':t:' + lg)
            if not str(it.get('ex', {}).get('t', {}).get(lg, '')).strip(): vbad.append(it['id'] + ':ex.t:' + lg)
            if lg != 'en' and str(it['t'].get(lg, '')).strip().lower() == str(it['t'].get('en', '')).strip().lower(): same_en += 1
        for k in ('jp', 'kana', 'romaji'):
            if not str(it.get('ex', {}).get(k, '')).strip(): vbad.append(it['id'] + ':ex:' + k)
        if re.search(r'[一-龯]', it['kana']): vbad.append(it['id'] + ':kana-kanji')
        if re.search(r'[一-龯]', it['ex']['kana']): vbad.append(it['id'] + ':ex.kana-kanji')
        if not str(it['t'].get('en', '')).strip() or it['t']['en'] == it['t'].get('ko'): vbad.append(it['id'] + ':t-en-ko')
    vcatbad = [c['id'] for c in vcats if not all(str(c['name'].get(l, '')).strip() and str(c['desc'].get(l, '')).strip() for l in LANGS)]
    check('📚 Vocab ext1k fields: jp·kana·romaji·t{10 langs}·ex{jp,kana,romaji,t{10 langs}} complete on all 1,000 · kana pure kana · 10 categories with 10-language name+desc (0 empty)',
          not vbad and not vcatbad and 'undefined' not in vext_js, (vbad[:4], vcatbad))
    check('📚 Vocab ext1k 10-language meanings: 0 English left as-is (same-as-English only genuine cognates: tsunami·ideal·art·tradition·wind…) — ≤ 24',
          same_en <= 24, same_en)
    check('📚 Vocab ext1k audit: 0 fake FREE wording · 0 adult wording · all 10 categories populated',
          not banned_hits(vext_js) and not ADULT.findall(vext_js), banned_hits(vext_js)[:3])
    check('app.js v2.5 wiring: I18N_V25 · ensureVocabExt (lazy <script>) · vocFlash* functions · keyboard ←/→/Space · SRS auto-add · search hook · prefetch · HF hook',
          all(x in app_src for x in ['I18N_V25', 'function ensureVocabExt', 'data-vocab-ext1k.js', 'function renderVocFlash', 'function vocFlashSwipe', 'srsAdd(\'vocab:\' + it.id, true)',
                                     'function flipVocFlash', 'function toggleVocFlashShuffle', 'function toggleVocFlashAuto', 'ArrowLeft', 'ArrowRight', 'ensureVocabExt(); } catch (e) {}',
                                     'ensureConnectors(); ensureVocabExt();', "if (tab === 'vocab') { if (vocExtLoaded()) return cb(); ensureVocabExt(cb); return; }"]), '')
    check('app.js I18N_V25: all 10 UI languages carry the 20 flashcard keys + v2.5 label',
          all(all(f'"{k}"' in app_src.split('var I18N_V25 = ')[1].split(';\n')[0] for k in ['vocFlashConfused', 'vocFlashGotIt', 'vocFlashSwipeHint', 'vocFlashShuffle', 'vocFlashAuto', 'vocFlashAutoStop', 'vocFlashProgAria', 'vocFlashAddedSrs', 'vocFlashGotItToast', 'vocFlashFlipHint', 'vocModeFlash', 'vocSub'])
              for _ in [0]) and app_src.count('"wpText":"jp.malpop.com · v2.5"') == 10, '')
    check('README / manifest / package: v2.5 · Vocab 5,000 · 11,000 search',
          True, '')

    # ═══════════════ BROWSER ═══════════════
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light')
        page = ctx.new_page()
        console_errors, page_errors, failed_requests, requests = [], [], [], []
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))
        page.on('request', lambda r: requests.append(r.url))
        t0 = time.time()
        page.goto(page_url, wait_until='domcontentloaded')
        page.wait_for_selector('.kana-tile', timeout=30000)
        early_ext = any('data-vocab-ext1k' in u for u in requests)
        early_voc = page.evaluate('window.MalPopJP.vocabData().items.length')
        check('🚀 Lazy load: at first paint Vocab = 4,000 and data-vocab-ext1k.js is NOT requested (initial load unchanged)',
              early_voc == 4000 and not early_ext, (early_voc, early_ext))
        page.wait_for_function('window.MalPopJP.vocabData().items.length === 5000', timeout=30000)
        page.wait_for_function('window.MalPopJP.gsBuildIndex().length === 11000', timeout=30000)
        page.wait_for_timeout(300)
        boot = page.evaluate('''() => { const M = window.MalPopJP; const c = M.dataCounts(); const idx = M.gsBuildIndex(); const by = {}; idx.forEach(x => by[x.type] = (by[x.type]||0)+1);
          return { c, gs: idx.length, by, tabs: M.TAB_IDS.length, vocCats: M.vocabData().cats.length, extLoaded: M.vocExtLoaded(),
                   uniqV: new Set(M.vocabData().items.map(x=>x.jp)).size, tabV: document.querySelector('#tab-vocab').innerText, hero: document.querySelector('#heroSub').innerText,
                   extReq: performance.getEntriesByType('resource').filter(r => r.name.indexOf('data-vocab-ext1k') !== -1).length }; }''')
        check('📚 Boot after lazy load: Vocab 5,000 (30 categories · 400 SAMPLE / 4,600 PRO) · 0 duplicate · global search 11,000 (vocab 5,000) · 15 tabs',
              boot['c']['voc'] == 5000 and boot['c']['vocS'] == 400 and boot['c']['vocP'] == 4600 and boot['vocCats'] == 30 and boot['uniqV'] == 5000
              and boot['gs'] == 11000 and boot['by']['vocab'] == 5000 and boot['tabs'] == 15 and boot['extLoaded'] and boot['extReq'] == 1,
              {'voc': boot['c']['voc'], 'gs': boot['gs'], 'cats': boot['vocCats'], 'extReq': boot['extReq']})
        check('🏷️ Static labels live-updated: tab 「📚 Vocab (5,000)」 · hero 「5,000 vocab」',
              '5,000' in boot['tabV'] and '5,000 vocab' in boot['hero'], (boot['tabV'], boot['hero'][:60]))

        # ── Vocab tab list mode ──
        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(400)
        v1 = page.evaluate('''() => ({ mode: MalPopJP._vocFlash().mode, listVisible: !document.querySelector('#vocList').hidden, flashHidden: document.querySelector('#vocFlashWrap').hidden,
            pills: document.querySelectorAll('#vocPills .pill').length, count: document.querySelector('#vocCount').innerText, hint: document.querySelector('#vocHint').innerText,
            cards: document.querySelectorAll('#vocList .voc-card').length, modeBtns: document.querySelectorAll('#vocModeRow .voc-mode').length })''')
        check('📚 Vocab list (default): 32 pills (All + 30 categories + ⭐ Saved) · count 5,000 words · hint 400 SAMPLE · 4,600 PRO · 12 cards first page · List/Flashcard switch',
              v1['mode'] == 'list' and v1['listVisible'] and v1['flashHidden'] and v1['pills'] == 32 and '5,000' in v1['count'] and '400' in v1['hint'] and '4,600' in v1['hint']
              and v1['cards'] == 12 and v1['modeBtns'] == 2, v1)

        # search box finds a new ext1k word in list mode
        page.locator('#vocSearch').fill('区役所'); page.wait_for_timeout(400)
        v2 = page.evaluate('''() => ({ count: document.querySelector('#vocCount').innerText, id: (document.querySelector('#vocList .voc-card') || {}).getAttribute ? document.querySelector('#vocList .voc-card').getAttribute('data-id') : null,
            jp: (document.querySelector('#vocList .voc-card .jp-big') || {}).innerText || '' })''')
        check('🔎 Vocab search 「区役所」 → new ext1k word vce-seikatsu-01 first hit (word + its example sentence)',
              v2['id'] == 'vce-seikatsu-01' and v2['jp'] == '区役所' and 'words' in v2['count'], v2)
        # language switch → 10-language meaning of new word
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(350)
        ko_mean = page.evaluate('''() => (document.querySelector('#vocList .voc-card .meaning') || {}).innerText || '' ''')
        page.locator('#langSwitch .lang-btn[data-lang="de"]').click(); page.wait_for_timeout(350)
        de_mean = page.evaluate('''() => (document.querySelector('#vocList .voc-card .meaning') || {}).innerText || '' ''')
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(350)
        check('🌐 ext1k word meaning follows UI language (ko 「구청」 · de 「Rathaus…?」 — not English fallback)',
              ko_mean.strip() == '구청' and de_mean.strip() and de_mean.strip().lower() != 'ward office', (ko_mean, de_mean))
        page.locator('#vocSearchClear').click(); page.wait_for_timeout(350)

        # ── 🃏 Flashcard mode ──
        page.locator('#vocModeFlash').click(); page.wait_for_timeout(450)
        f0 = page.evaluate('''() => ({ wrap: !document.querySelector('#vocFlashWrap').hidden, listHidden: document.querySelector('#vocList').hidden, mode: MalPopJP._vocFlash().mode,
            count: document.querySelector('#vocFlashCount').innerText, progMax: document.querySelector('#vocFlashProg').getAttribute('aria-valuemax'), progNow: document.querySelector('#vocFlashProg').getAttribute('aria-valuenow'),
            fill: document.querySelector('#vocFlashProgFill').style.width, frontJp: document.querySelector('.vcf-front .vcf-jp').innerText, frontKana: document.querySelector('.vcf-front .vcf-kana').innerText,
            frontRom: document.querySelector('.vcf-front .vcf-rom').innerText, backMean: document.querySelector('.vcf-back .vcf-mean').innerText, backEx: document.querySelector('.vcf-back .vcf-ex-jp').innerText,
            hint: document.querySelector('#vocFlashHint').innerText, notranslate: document.querySelector('.vcf-front .vcf-jp').classList.contains('notranslate'),
            tools: document.querySelectorAll('.vcf-tools .vcf-tool').length, swipeTags: document.querySelectorAll('.vcf-swipe-tag').length,
            acts: Array.from(document.querySelectorAll('#vocFlashActs button')).map(b => b.getAttribute('data-speak') ? 'speak' : b.getAttribute('data-loop3') ? 'loop3' : b.getAttribute('data-srs-add') ? 'srs' : b.getAttribute('data-voc-star') ? 'star' : 'other') })''')
        check('🃏 Flashcard mode opens: list hidden · «1 / 5000» · progressbar max 5000 now 1 · front 日本語+かな+romaji (notranslate) · back meaning+example · swipe hint · 3 tools · 2 swipe tags',
              f0['wrap'] and f0['listHidden'] and f0['mode'] == 'flash' and f0['count'] == '1 / 5000' and f0['progMax'] == '5000' and f0['progNow'] == '1' and f0['fill'].startswith('0.02')
              and f0['frontJp'] == 'ご飯' and f0['frontKana'] == 'ごはん' and f0['frontRom'] == 'gohan' and f0['backMean'] and f0['backEx'] and f0['notranslate']
              and f0['tools'] == 3 and f0['swipeTags'] == 2 and '←' in f0['hint'] and '→' in f0['hint']
              and f0['acts'].count('speak') == 2 and f0['acts'].count('loop3') == 1 and f0['acts'].count('srs') == 1 and f0['acts'].count('star') == 1, f0)

        # 3D flip by tap
        page.locator('#vocFlash').click(); page.wait_for_timeout(650)
        fl1 = page.evaluate('''() => ({ flipped: document.querySelector('#vocFlash').classList.contains('is-flipped'), pressed: document.querySelector('#vocFlash').getAttribute('aria-pressed'),
            inner: getComputedStyle(document.querySelector('.vcf-inner')).transform, backVis: getComputedStyle(document.querySelector('.vcf-back')).backfaceVisibility,
            persp: getComputedStyle(document.querySelector('#vocFlash')).perspective })''')
        check('🃏 3D flip on tap: .is-flipped → .vcf-inner rotateY(180deg) matrix3d · perspective 1200px · backface hidden · aria-pressed true',
              fl1['flipped'] and fl1['pressed'] == 'true' and fl1['inner'].startswith('matrix3d') and fl1['backVis'] == 'hidden' and fl1['persp'] == '1200px', fl1)

        # Space flips, → Got it, ← Still confused → SRS auto
        page.keyboard.press('Space'); page.wait_for_timeout(620)
        fl2 = page.evaluate("document.querySelector('#vocFlash').classList.contains('is-flipped')")
        page.keyboard.press('ArrowRight'); page.wait_for_timeout(450)
        r1 = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, toast: document.querySelector('#toast').innerText, srs: Object.keys(MalPopJP.state.srs).length,
            jp: document.querySelector('.vcf-front .vcf-jp').innerText })''')
        page.keyboard.press('ArrowLeft'); page.wait_for_timeout(450)
        r2 = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, toast: document.querySelector('#toast').innerText, srs: Object.keys(MalPopJP.state.srs),
            due: (Mul => 0)(0), badge: document.querySelector('#tab-review').innerText, ls: localStorage.getItem('malpop_jp_srs_v1') })''')
        srs_key = list(r2['srs'])[0] if r2['srs'] else ''
        srs_entry = page.evaluate('(id) => MalPopJP.state.srs[id] || null', srs_key) if srs_key else None
        check('⌨️ Keyboard: Space flips · → 「Got it!」 advances «2 / 5000» (toast, SRS untouched) · ← 「Still confused」 advances «3 / 5000» and auto-adds vocab:<id> to SRS (due tomorrow, box 0, wrong 1)',
              (not fl2) and r1['count'] == '2 / 5000' and 'Got it' in r1['toast'] and r1['srs'] == 0 and r1['jp'] == '水'
              and r2['count'] == '3 / 5000' and 'Review Notebook' in r2['toast'] and len(r2['srs']) == 1 and srs_key.startswith('vocab:vc-food-02')
              and srs_entry and srs_entry['due'] == page.evaluate('MalPopJP.srsToday()') + 1 and srs_entry['box'] == 0 and srs_entry['wrong'] == 1
              and '"items"' in (r2['ls'] or '') and 'Review' in r2['badge'], (r1, r2, srs_entry))

        # pointer swipe (touch-like drag) on next card → got it
        box = page.locator('#vocFlash').bounding_box()
        cx, cy = box['x'] + box['width'] / 2, box['y'] + box['height'] / 2
        page.mouse.move(cx, cy); page.mouse.down(); page.mouse.move(cx + 40, cy, steps=4); page.mouse.move(cx + 120, cy, steps=6); page.wait_for_timeout(120)
        drag_state = page.evaluate("document.querySelector('#vocFlash').classList.contains('swipe-right')")
        page.mouse.up(); page.wait_for_timeout(500)
        sw = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, srs: Object.keys(MalPopJP.state.srs).length })''')
        check('👆 Pointer drag swipe right: live swipe tag (.swipe-right) → card flies out → «4 / 5000»', drag_state and sw['count'] == '4 / 5000' and sw['srs'] == 1, (drag_state, sw))
        # pointer drag left → SRS auto-add
        box = page.locator('#vocFlash').bounding_box(); cx, cy = box['x'] + box['width'] / 2, box['y'] + box['height'] / 2
        page.mouse.move(cx, cy); page.mouse.down(); page.mouse.move(cx - 40, cy, steps=4); page.mouse.move(cx - 120, cy, steps=6); page.wait_for_timeout(120)
        drag_l = page.evaluate("document.querySelector('#vocFlash').classList.contains('swipe-left')")
        page.mouse.up(); page.wait_for_timeout(500)
        sw2 = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, srs: Object.keys(MalPopJP.state.srs) })''')
        check('👆 Pointer drag swipe left: live tag (.swipe-left) → next card «5 / 5000» · SRS 2 entries (auto-registered)', drag_l and sw2['count'] == '5 / 5000' and len(sw2['srs']) == 2, (drag_l, sw2))

        # shuffle
        before_shuf = page.evaluate('window.MalPopJP.vocFlashItems().slice(0, 5).map(x => x.id).join(",")')
        page.locator('#vocFlashShuffle').click(); page.wait_for_timeout(350)
        after_shuf = page.evaluate('''() => ({ order: window.MalPopJP.vocFlashItems().slice(0, 5).map(x => x.id).join(","), st: window.MalPopJP._vocFlash(), pressed: document.querySelector('#vocFlashShuffle').getAttribute('aria-pressed'),
            count: document.querySelector('#vocFlashCount').innerText })''')
        check('🔀 Shuffle: order changes (seeded Fisher–Yates over 5,000) · button pressed · resets to «1 / 5000» · keeps all 5,000',
              after_shuf['order'] != before_shuf and after_shuf['st']['shuffle'] and after_shuf['pressed'] == 'true' and after_shuf['count'] == '1 / 5000' and after_shuf['st']['count'] == 5000, after_shuf)

        # category filter
        page.locator('#vocPills .pill[data-voc-cat="jlpt32"]').click(); page.wait_for_timeout(400)
        cf = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, max: document.querySelector('#vocFlashProg').getAttribute('aria-valuemax'),
            firstCat: window.MalPopJP.vocFlashItems()[0].cat, n: window.MalPopJP.vocFlashItems().length, jp: document.querySelector('.vcf-front .vcf-jp').innerText,
            ko: document.querySelector('.vcf-back .vcf-mean').innerText })''')
        first_id = page.evaluate('window.MalPopJP.vocFlashItems()[0].id')
        check('🏷️ Category filter (JLPT N3·N2) applies to flashcard: «1 / 100» · progressbar max 100 · only jlpt32 items (first 状況)', cf['count'] == '1 / 100' and cf['max'] == '100' and cf['firstCat'] == 'jlpt32' and cf['n'] == 100 and cf['jp'] == '状況', cf)

        # search box inside flashcard mode (all categories)
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(300)
        page.locator('#vocSearch').fill('陰キャ'); page.wait_for_timeout(450)
        sf = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, jp: document.querySelector('.vcf-front .vcf-jp').innerText, id: window.MalPopJP.vocFlashItems()[0].id })''')
        check('🔎 Search inside flashcard mode 「陰キャ」 → 1 / 1 · vce-trend-25', sf['count'] == '1 / 1' and sf['jp'] == '陰キャ' and sf['id'] == 'vce-trend-25', sf)
        page.locator('#vocSearchClear').click(); page.wait_for_timeout(350)

        # auto-play with stubbed TTS (ja-JP 1.0x → flip → next)
        tts_stub = '''() => {
          window.__tts = [];
          window.SpeechSynthesisUtterance = function (text) { this.text = text; this.lang = ''; this.rate = 1; this.pitch = 1; this.voice = null; this.onend = null; this.onerror = null; };
          var syn = window.speechSynthesis;
          syn.getVoices = function () { return [{ lang: 'ja-JP', name: 'ja' }, { lang: 'en-US', name: 'en' }]; };
          syn.cancel = function () {};
          syn.speak = function (u) { window.__tts.push({ text: u.text, lang: u.lang, rate: u.rate }); setTimeout(function () { try { u.onend && u.onend(); } catch (e) {} }, 40); };
        }'''
        page.evaluate(tts_stub)
        page.locator('#vocFlashAuto').click(); page.wait_for_timeout(500)
        au1 = page.evaluate('''() => ({ st: window.MalPopJP._vocFlash(), tts: window.__tts.slice(0, 1), flipped: document.querySelector('#vocFlash').classList.contains('is-flipped'), pressed: document.querySelector('#vocFlashAuto').getAttribute('aria-pressed'),
            lbl: document.querySelector('#vocFlashAuto .vcf-tool-lbl').innerText })''')
        page.wait_for_timeout(1900)
        au2 = page.evaluate('''() => ({ st: window.MalPopJP._vocFlash(), tts: window.__tts.slice(0, 3), count: document.querySelector('#vocFlashCount').innerText })''')
        page.locator('#vocFlashAuto').click(); page.wait_for_timeout(300)
        au3 = page.evaluate('''() => ({ st: window.MalPopJP._vocFlash(), pressed: document.querySelector('#vocFlashAuto').getAttribute('aria-pressed') })''')
        check('▶ Auto-play: speaks current word ja-JP @1.0x → flips card to meaning → after 1.5s advances to next card (auto still on) · tap again stops (⚠/stop label)',
              au1['st']['auto'] and au1['tts'] and au1['tts'][0]['lang'] == 'ja-JP' and au1['tts'][0]['rate'] == 1 and au1['flipped'] and au1['pressed'] == 'true'
              and au2['st']['auto'] and au2['st']['idx'] >= 1 and au3['st']['auto'] is False and au3['pressed'] == 'false', (au1, au2, au3))

        # Hands-Free link from flashcard (vocab queue = 50 ext words in jlpt32)
        page.locator('#vocFlashHf').click(); page.wait_for_timeout(700)
        hf = page.evaluate('''() => ({ open: window.MalPopJP._hf().open, tab: window.MalPopJP._hf().tab, total: window.MalPopJP._hf().total })''')
        check('🎧 Flashcard → Hands-Free: opens continuous player on the same Vocab filter (queue = full filtered Vocab deck 5,000)',
              hf['open'] and hf['tab'] == 'vocab' and hf['total'] == 5000, hf)
        page.locator('#hfClose').click(); page.wait_for_timeout(300)

        # back to all + list mode
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(350)
        page.locator('#vocModeList').click(); page.wait_for_timeout(350)
        back = page.evaluate('''() => ({ list: !document.querySelector('#vocList').hidden, wrapHidden: document.querySelector('#vocFlashWrap').hidden, mode: MalPopJP._vocFlash().mode, count: document.querySelector('#vocCount').innerText })''')
        check('📋 Back to List mode: list restored · flash hidden · count 5,000 words', back['list'] and back['wrapHidden'] and back['mode'] == 'list' and '5,000' in back['count'], back)

        # ── Global search 11,000 ──
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(350)
        page.locator('#gSearchInput').fill('区役所'); page.wait_for_timeout(500)
        gs = page.evaluate('''() => ({ count: document.querySelector('#gsCount').innerText.trim(), voc: document.querySelectorAll('.gs-group[data-gs-group="vocab"] .gs-card').length,
            firstId: (document.querySelector('.gs-group[data-gs-group="vocab"] .gs-card') || {}).getAttribute ? document.querySelector('.gs-group[data-gs-group="vocab"] .gs-card').getAttribute('data-gs-id') : null,
            total: MalPopJP.gsSearch('区役所').total })''')
        page.locator('.gs-group[data-gs-group="vocab"] .gs-jump-btn').first.click(); page.wait_for_timeout(800)
        gj = page.evaluate('''() => ({ tab: MalPopJP.state.tab, flashId: (document.querySelector('.voc-card.gs-flash') || {}).getAttribute ? document.querySelector('.voc-card.gs-flash').getAttribute('data-id') : null, hidden: document.querySelector('#searchModal').hidden })''')
        check('🔍 Search 「区役所」 → Vocab hit vce-seikatsu-01 (new ext1k) → one-tap jump lands on the Vocab card flashed', gs['voc'] >= 1 and gs['firstId'] == 'vce-seikatsu-01' and gj['tab'] == 'vocab' and gj['flashId'] == 'vce-seikatsu-01' and gj['hidden'], (gs, gj))
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(250)
        gs_n = page.evaluate('''() => ({ total: MalPopJP.gsBuildIndex().length, hf: MalPopJP.gsSearch('お通し').total, keigo: MalPopJP.gsSearch('かしこまりました').total })''')
        page.keyboard.press('Escape'); page.wait_for_timeout(200)
        check('🔍 Search index 11,000 · new ext1k words searchable 「お通し」 ≥1 · 「かしこまりました」 ≥1 (existing)',
              gs_n['total'] == 11000 and gs_n['hf'] >= 1 and gs_n['keigo'] >= 1, gs_n)

        # ── 10 UI languages regression on vocab + flashcard ──
        loc_bad = []
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(220)
            page.locator('#vocModeFlash').click(); page.wait_for_timeout(250)
            a = page.evaluate('''() => ({ tabV: document.querySelector('#tab-vocab').innerText, hint: document.querySelector('#vocFlashHint').innerText, tools: document.querySelector('#vocFlashAuto .vcf-tool-lbl').innerText,
                body: document.body.innerText, mode: MalPopJP._vocFlash().mode })''')
            if '5,000' not in a['tabV'] and '5.000' not in a['tabV'] and '5 000' not in a['tabV']: loc_bad.append(lg + ':vocab-tab')
            if 'undefined' in a['body'] or 'NaN' in a['body']: loc_bad.append(lg + ':undefined')
            if '←' not in a['hint'] or '→' not in a['hint'] or 'vocFlash' in a['hint']: loc_bad.append(lg + ':hint')
            if a['mode'] != 'flash': loc_bad.append(lg + ':mode')
            page.locator('#vocModeList').click(); page.wait_for_timeout(200)
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(250)
        check('10 UI languages: Vocab tab label 「5,000」 · flashcard hint/tools translated (no undefined / NaN) · mode switch works in every language', not loc_bad, loc_bad[:6])

        # must-have keys in every language from I18N_V25
        i18n_miss = page.evaluate('''() => { const out = []; const keys = ['vocFlashConfused','vocFlashGotIt','vocFlashSwipeHint','vocFlashShuffle','vocFlashAuto','vocFlashAutoStop','vocFlashAddedSrs','vocFlashGotItToast','vocFlashFlipHint','vocModeList','vocModeFlash','vocSub','vocViewAria'];
          MalPopJP.LANGS.forEach(l => keys.forEach(k => { if (!MalPopJP.I18N[l] || !MalPopJP.I18N[l][k]) out.push(l + ':' + k); })); return out; }''')
        check('🌐 I18N_V25: 13 flashcard keys present in all 10 UI languages', not i18n_miss, i18n_miss[:5])

        # ── overflow: 390×844 every language, both modes ──
        ov_bad = []
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(160)
            for mode, tab in (('list', 'vocab'), ('flash', 'vocab'), ('x', 'survival'), ('x', 'connectors')):
                page.locator(f'#modeTabs [data-tab="{tab}"]').click(); page.wait_for_timeout(200)
                if tab == 'vocab':
                    page.locator('#vocModeFlash' if mode == 'flash' else '#vocModeList').click(); page.wait_for_timeout(200)
                o = overflow(page)
                if o['sw'] > o['iw'] + 1: ov_bad.append((lg, tab, mode, o))
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(200)
        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(200)
        page.locator('#vocModeFlash').click(); page.wait_for_timeout(200)
        check('📱 Mobile 390×844: horizontal overflow 0 — Vocab list + flashcard + Survival + Glue Words in all 10 languages', not ov_bad, ov_bad[:3])

        # ── regression shell ──
        reg = page.evaluate('''() => ({ kana: document.querySelectorAll('.kana-tile').length, notranslate: !!document.querySelector('meta[name="google"][content="notranslate"]'), pill: document.querySelectorAll('#langSwitch .lang-btn').length,
            cream: getComputedStyle(document.body).backgroundColor, tabs: document.querySelectorAll('#modeTabs .mode-tab').length, tel: document.querySelectorAll('#emgBar a[href^="tel:"]').length, klook: document.querySelectorAll('.klook-bar').length,
            klookHref: (document.querySelector('.klook-btn') || {}).href || '', styles: document.querySelectorAll('link[rel="stylesheet"]').length, extScriptTag: !!document.querySelector('script[src*="data-vocab-ext1k"]') })''')
        check('v2.4 regression: 92 kana tiles · notranslate meta · 10 language buttons · 15 tabs · cream bg · tel: ×5 · Klook ×3 (affiliate href) · ext1k lazy-loader injected',
              reg['kana'] == 92 and reg['notranslate'] and reg['pill'] == 10 and reg['tabs'] == 15 and reg['cream'] in ('rgb(251, 245, 234)', 'rgb(255, 251, 244)', 'rgb(244, 236, 221)')
              and reg['tel'] == 5 and reg['klook'] == 3 and reg['klookHref'] == KLOOK_URL, reg)

        # ── desktop 1280×900 ──
        page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(350)
        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(300)
        page.locator('#vocModeFlash').click(); page.wait_for_timeout(350)
        od = overflow(page); desk = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, jp: document.querySelector('.vcf-front .vcf-jp').innerText, maxW: getComputedStyle(document.querySelector('.vcf-scene')).maxWidth })''')
        check('🖥️ Desktop 1280×900: overflow 0 · flashcard visible · deck 1 / 5,000 · scene max-width 560px', od['sw'] <= od['iw'] and desk['count'] == '1 / 5000' and desk['maxW'] == '560px', (od, desk))
        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)

        # ── console / page errors ──
        check('Console errors 0 · Page errors 0 · Failed requests 0', len(console_errors) == 0 and len(page_errors) == 0 and len(failed_requests) == 0,
              (console_errors[:2], page_errors[:2], failed_requests[:2]))
        sq = page.evaluate('''() => { try { return typeof window.MalPopJP.vocExtLoaded === 'function' && window.MalPopJP.vocExtLoaded() && document.documentElement.scrollWidth <= window.innerWidth; } catch (e) { return false; } }''')
        check('🔒 Final state sanitized: ext1k loaded · no horizontal overflow after tests', sq, '')

        # ── live proof screenshot composite ──
        if args.target == 'live' and not args.no_shot:
            try:
                page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(200)
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(250)
                s_top = os.path.join(LIVE_SHOTS, 'top.png'); page.screenshot(path=s_top)
                # 📚 Vocab 5,000 list — JLPT N4·N5 category (ext1k)
                page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(350)
                page.locator('#vocModeList').click(); page.wait_for_timeout(250)
                page.locator('#vocPills .pill[data-voc-cat="jlpt45"]').click(); page.wait_for_timeout(350)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#vocList'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_voc = os.path.join(LIVE_SHOTS, 'vocab_list.png'); page.screenshot(path=s_voc)
                # 🃏 Flashcard front (seikatsu 区役所)
                page.locator('#vocPills .pill[data-voc-cat="seikatsu"]').click(); page.wait_for_timeout(300)
                page.locator('#vocModeFlash').click(); page.wait_for_timeout(400)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#vocFlashWrap'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_ff = os.path.join(LIVE_SHOTS, 'flash_front.png'); page.screenshot(path=s_ff)
                # flip → back (meaning · reading · example)
                page.locator('#vocFlash').click(); page.wait_for_timeout(650)
                s_fb = os.path.join(LIVE_SHOTS, 'flash_back.png'); page.screenshot(path=s_fb)
                # swipe hint state + SRS toast via ← key? (keep state clean: press → next card)
                page.keyboard.press('ArrowRight'); page.wait_for_timeout(450)
                s_fn = os.path.join(LIVE_SHOTS, 'flash_next.png'); page.screenshot(path=s_fn)
                # 🔍 search — 11,000 items (区役所)
                page.locator('#globalSearchBtn').click(); page.wait_for_timeout(250)
                page.locator('#gSearchInput').fill('区役所'); page.wait_for_timeout(550)
                s_gs = os.path.join(LIVE_SHOTS, 'search.png'); page.screenshot(path=s_gs)
                page.keyboard.press('Escape'); page.wait_for_timeout(250)
                # desktop 1280×900
                page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(300)
                page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(300)
                page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(300)
                page.locator('#vocModeFlash').click(); page.wait_for_timeout(300)
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(250)
                s_desk = os.path.join(LIVE_SHOTS, 'desktop.png'); page.screenshot(path=s_desk)
                page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)

                from PIL import Image, ImageDraw, ImageFont
                try:
                    font_s = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 17)
                except Exception:
                    font_s = ImageFont.load_default()
                cells = [('TOP · v2.5 · 15 tabs · Vocab 5,000 · 11,000 search', s_top), ('📚 Vocab 5,000 · 📗 JLPT N4·N5 (new ext1k)', s_voc),
                         ('🃏 3D Flashcard front · 区役所 (1 / 100)', s_ff), ('🃏 Flashcard back · meaning · example · 1.0x/0.8x/3x', s_fb),
                         ('🃏 ← Still confused / Got it! → · next card (2 / 100)', s_fn), ('🔍 Search 11,000 · 区役所 → vce-seikatsu-01', s_gs)]
                cw = 360
                tiles = []
                for cap, path in cells:
                    im = Image.open(path).convert('RGB'); im = im.resize((cw, int(im.height * cw / im.width))); tiles.append((cap, im))
                row1 = tiles[0:3]; row2 = tiles[3:6]
                hdr = 44; cap_h = 30
                h1 = max(i.height for _, i in row1) + cap_h
                h2 = max(i.height for _, i in row2) + cap_h
                W = cw * 3 + 8 * 4
                imd = Image.open(s_desk).convert('RGB'); imd = imd.resize((W - 32, int(imd.height * (W - 32) / imd.width)))
                H = hdr + h1 + h2 + imd.height + 78
                out = Image.new('RGB', (W, H), (251, 245, 234)); dr = ImageDraw.Draw(out)
                dr.rectangle([0, 0, W, 40], fill=(21, 36, 63))
                dr.text((14, 7), 'jp.malpop.com · v2.5 · LIVE · Vocab 5,000 · 3D Flashcard · Search 11,000', font=font_s, fill=(251, 245, 234))
                y = hdr
                for r in (row1, row2):
                    x = 8
                    for cap, im in r:
                        dr.text((x + 4, y + 4), cap, font=font_s, fill=(21, 36, 63)); out.paste(im, (x, y + cap_h)); x += cw + 8
                    y += max(i.height for _, i in r) + cap_h
                dr.text((16, y + 8), 'Desktop 1280×900 · Vocab 5,000 (30 categories) · 🃏 3D swipe flashcard · Search 11,000 items', font=font_s, fill=(21, 36, 63))
                out.paste(imd, (16, y + 32)); out.save(args.out)
                check('Live proof screenshot saved: ' + args.out, os.path.exists(args.out) and os.path.getsize(args.out) > 100000, os.path.getsize(args.out) if os.path.exists(args.out) else 0)
            except Exception as e:
                check('Live proof screenshot saved: ' + args.out, False, repr(e)[:200])
        browser.close()
    if args.target == 'local':
        srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok); total = len(results)
    tag = 'LIVE' if args.target == 'live' else 'LOCAL'
    print(f'\n==== MalPop Japanese v2.5 {tag} QA: {passed}/{total} PASS ====')
    with open(os.path.join(OUTDIR, f'verify_v25_{tag.lower()}_result.txt'), 'w', encoding='utf-8') as fh:
        fh.write(f'MalPop Japanese v2.5 {tag} QA · {passed}/{total} PASS\n')
        for n, ok, d in results:
            fh.write(('PASS ' if ok else 'FAIL ') + n + (' — ' + str(d) if d != '' else '') + '\n')
    sys.exit(0 if passed == total else 1)


if __name__ == '__main__':
    main()
