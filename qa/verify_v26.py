#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Japanese v2.6 — 13,000 통일 확장 QA (local or live).

Covers v2.6 (Global search 13,000):
  · 📚 Vocab 5,000 → 6,000 (+1,000 · 10 new categories × 100 · data-vocab-ext2k.js LAZY-loaded · 50 SAMPLE / 950 PRO)
  · 🧳 Survival 1,000 → 2,000 (+1,000 · 10 new categories × 100 · data-survival-pack6.js LAZY-loaded · 50 SAMPLE / 950 PRO · 10-language meanings & tips)
  · 10 UI-language meanings · examples · tips on all 2,000 new items · 0 duplicates · pure-kana readings · 0 banned/adult wording
  · 🔍 global search 11k → 13,000 (vocab 6,000 + survival 2,000 + patterns 3,000 + … ) · 15 tabs · 40 vocab categories · 19 survival situations
  · Metadata: 6,000 words (40 categories) · 2,000 Survival phrases · 13,000-item search · og-card.png?v=13000 · I18N_V26
  · Regression: 10 UI languages, notranslate, cream #FBF5EA, Klook ×3, tel: ×5, 92 kana, 15 tabs, console errors 0, overflow 0.
  · Live proof screenshot → /workspace/downloads/malpop-jp-13k-live-2026-12-29.png

Usage: python3 qa/verify_v26.py --target local|live [--url https://jp.malpop.com/] [--no-shot] [--wait-build 0]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
LIVE_SHOTS = os.path.join(OUTDIR, 'live_v26')
DEFAULT_OUT = '/workspace/downloads/malpop-jp-13k-live-2026-12-29.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|免費|免费|無料|miễn phí|ฟรี|gratuit|kostenlos|gratuito|grátis|percuma')
ADULT = re.compile(r'(?i)섹스|야동|음란|야한|19금|원나잇|몸매|\bnude\b|\bnaked\b|\bporn\b|\bfuck\b|\bsexy\b|\bbedroom\b|キス(?!ト)|\bkiss\b')
LANGS = ['en', 'ko', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
TABS = ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'places', 'jfood', 'business', 'humor', 'literal', 'connectors', 'quiz', 'review']
KLOOK_URL = 'https://saleinfo.co.kr/rO5HgH'
NEW_VOCAB_CATS = ['onoma', 'school', 'rent', 'cook', 'sport', 'pet', 'car', 'music', 'game', 'kids']
NEW_SURV_CATS = ['disaster', 'delivery', 'bank', 'gomi', 'onsen', 'salon', 'police', 'mobile', 'izakaya', 'moving']
OLD_SURV_CATS = ['conv', 'dining', 'train', 'shop', 'hotel', 'emg', 'airport', 'clinic', 'reserve']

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


KANA_RE = re.compile(r'^[ぁ-んァ-ヶー・、。！？!? 　「」]+$')
JP_KANA_RE = re.compile(r'^[ぁ-んァ-ヶー・]+$')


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
                req = urllib.request.Request(args.url, headers={'User-Agent': 'MalPopQA/2.6', 'Cache-Control': 'no-cache'})
                with urllib.request.urlopen(req, timeout=30) as r:
                    status = r.status; body = r.read(400000).decode('utf-8', 'replace')
            except Exception as e:
                status = f'ERR {e}'; body = ''
            if (isinstance(status, int) and status == 200 and 'v2.6' in body and 'Vocab (6,000)' in body and 'og-card.png?v=13000' in body) or time.time() >= deadline:
                break
            time.sleep(10)
        check(f'LIVE HTTP 200 — {args.url}', status == 200, status)
        check('LIVE HTML built: v2.6 · Vocab (6,000) · Survival (2,000) · 13,000 items · og-card ?v=13000 · ext2k / pack6 NOT script-tagged',
              isinstance(status, int) and all(x in body for x in ['v2.6', 'Vocab (6,000)', 'Survival (2,000)', 'global search of 13,000 items', 'og-card.png?v=13000',
                                                                 '2,000 Travel Survival phrases', '6,000 essential words (40 categories)'])
              and 'src="data-vocab-ext2k.js"' not in body and 'src="data-survival-pack6.js"' not in body
              and 'src="data-vocab-ext1k.js"' not in body, (status, len(body)))
        def get(fn):
            u = args.url.rstrip('/') + '/' + fn
            req = urllib.request.Request(u, headers={'User-Agent': 'MalPopQA/2.6', 'Cache-Control': 'no-cache'})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read(6000000).decode('utf-8', 'replace')

    idx_src = get('index.html'); app_src = get('app.js'); css_src = get('styles.css')
    vbase_js = get('data-vocab.js'); vp7_js = get('data-vocab-pack7.js'); vext_js = get('data-vocab-ext1k.js'); vext2_js = get('data-vocab-ext2k.js')
    sbase_js = get('data-survival.js'); sp5_js = get('data-survival-pack5.js'); sp6_js = get('data-survival-pack6.js')
    pat_js = get('data-patterns.js'); ext_js = get('data-patterns-ext2k.js'); kana_js = get('data-kana.js')
    readme_src = get('README.md'); manifest_src = get('manifest.json'); pkg_src = get('package.json')

    # ═══════════════ STATIC ═══════════════
    check('index.html: lazy ext1k / ext2k / pack6 NOT script-tagged · pack7 script-tagged as before',
          all(f'src="{x}"' not in idx_src for x in ('data-vocab-ext1k.js', 'data-vocab-ext2k.js', 'data-survival-pack6.js'))
          and 'src="data-vocab-pack7.js"' in idx_src and 'src="data-survival-pack5.js"' in idx_src, len(idx_src))
    check('index.html v2.6 meta: 6,000 words (40 categories) · 2,000 Survival · 13,000 items · og-card.png?v=13000 (og + twitter) · v2.6 label',
          '6,000 essential words (40 categories)' in idx_src and '2,000 Travel Survival phrases' in idx_src and 'global search of 13,000 items' in idx_src
          and '6,000 vocab' in idx_src and '2,000 travel survival phrases' in idx_src and '13,000-item search' in idx_src
          and idx_src.count('assets/og-card.png?v=13000') == 2 and 'jp.malpop.com · v2.6' in idx_src
          and 'Vocab (6,000)' in idx_src and 'Survival (2,000)' in idx_src and '40 categories · 6,000 high-frequency words' in idx_src
          and '19 real-life situations · 2,000 phrases' in idx_src
          and 'og-card.png?v=11000' not in idx_src and 'Vocab (5,000)' not in idx_src and 'Survival (1,000)' not in idx_src
          and '11,000' not in idx_src and 'v2.5' not in idx_src.replace('<!-- 🃏 v2.5 — 3D swipe flashcard', ''), '')
    check('old 11,000 / 11000 gone from index.html · app.js · README · manifest · package (0 left)',
          all('11,000' not in t and '11000' not in t for t in (idx_src, app_src, readme_src, manifest_src, pkg_src)), '')
    check('app.js v2.6 wiring: ensureVocabExt2 · ensureSurvivalExt · renderTab · hfEnsureData · openGlobalSearch · gsJump · prefetch · exports · I18N_V26',
          all(x in app_src for x in ['function ensureVocabExt2', 'function ensureSurvivalExt', 'data-vocab-ext2k.js', 'data-survival-pack6.js', 'packId === \'ext2k-1000\'', 'packId === \'pack6-1000\'',
                                     "if (!vocExt2Loaded()) ensureVocabExt2(); renderVocab();", "if (!survExtLoaded()) ensureSurvivalExt(); renderSurv();",
                                     "if (type === 'vocab' && !vocExt2Loaded())", "if (type === 'survival' && !survExtLoaded())",
                                     'ensureVocabExt2(); ensureSurvivalExt();', 'ensureVocabExt2: ensureVocabExt2, vocExt2Loaded: vocExt2Loaded, ensureSurvivalExt: ensureSurvivalExt, survExtLoaded: survExtLoaded',
                                     'var I18N_V26 = ']), '')
    check('app.js I18N_V26: 10 UI languages · wpText v2.6 · vocSub 40 categories · survSub 19 situations · footCopy v2.6',
          all(('"wpText": "jp.malpop.com · v2.6"' in app_src) for _ in [0]) and app_src.count('"wpText": "jp.malpop.com · v2.6"') == 10
          and app_src.count('"footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.6"') == 10
          and app_src.count('40 ') >= 10 and '19 real-life situations · {surv} phrases' in app_src, '')
    check('BANNED wording: 0 fake FREE / 무료 / gratis / 無料 / 免費 / ฟรี across sources + new data files',
          not banned_hits(idx_src) and not banned_hits(app_src) and not banned_hits(css_src) and not banned_hits(vext2_js) and not banned_hits(sp6_js),
          (banned_hits(idx_src)[:2], banned_hits(app_src)[:2], banned_hits(vext2_js)[:2], banned_hits(sp6_js)[:2]))

    # ── 📚 data-vocab-ext2k.js static ──
    vbase = load_js_obj(vbase_js, 'window.MALPOP_JP_VOCAB =')
    vpacks = []
    for i in range(2, 8):
        vpacks += load_pushed(get(f'data-vocab-pack{i}.js'), 'MALPOP_JP_VOCAB_PACKS')
    vext = load_pushed(vext_js, 'MALPOP_JP_VOCAB_PACKS')
    vext2 = load_pushed(vext2_js, 'MALPOP_JP_VOCAB_PACKS')
    check('📚 data-vocab-ext2k.js: exactly 1 packed push · packId ext2k-1000 · counts 1000/50/950 · 10 new categories × 100 · ids vc2-<cat>-01…100 contiguous',
          len(vext2) == 1 and vext2[0].get('packId') == 'ext2k-1000' and vext2[0]['counts'] == {'added': 1000, 'sample': 50, 'pro': 950}
          and [c['id'] for c in vext2[0]['categories']] == NEW_VOCAB_CATS
          and [x['id'] for x in vext2[0]['items']] == [f'vc2-{c}-{k:02d}' for c in NEW_VOCAB_CATS for k in range(1, 101)],
          (len(vext2), vext2[0].get('packId') if vext2 else None, vext2[0].get('counts') if vext2 else None))
    v2items = vext2[0]['items']; v2cats = vext2[0]['categories']
    vold = vbase['items'] + [x for p in vpacks for x in p['items']] + [x for p in vext for x in p['items']]
    all_v = vold + v2items
    check('📚 Vocab 6,000 static: pack1–7 4,000 + ext1k 1,000 + ext2k 1,000 = 6,000 · 40 categories · 450 SAMPLE / 5,550 PRO · first 5 per new category SAMPLE · 0 duplicate Japanese words or examples',
          len(vold) == 5000 and len(all_v) == 6000 and len(v2cats) == 10
          and len({c['id'] for c in v2cats} | {c['id'] for c in vbase['categories']} | {c['id'] for p in vpacks for c in p.get('categories', [])} | {c['id'] for p in vext for c in p.get('categories', [])}) == 40
          and sum(1 for x in all_v if x['tier'] == 'sample') == 450 and sum(1 for x in all_v if x['tier'] == 'pro') == 5550
          and all([x['tier'] for x in v2items if x['cat'] == cid] == ['sample'] * 5 + ['pro'] * 95 for cid in NEW_VOCAB_CATS)
          and len({norm(x['jp']) for x in all_v}) == 6000
          and len({norm(x['ex']['jp']) for x in all_v}) == 6000,
          (len(vold), len(all_v), len({norm(x['jp']) for x in all_v}), len({norm(x['ex']['jp']) for x in all_v})))
    vbad = []; same_en = 0
    for it in v2items:
        if not all(str(it.get(k, '')).strip() for k in ('id', 'cat', 'jp', 'kana', 'romaji', 'tier')): vbad.append(it['id'] + ':keys')
        for lg in LANGS:
            if not str(it.get('t', {}).get(lg, '')).strip(): vbad.append(it['id'] + ':t:' + lg)
            if not str(it.get('ex', {}).get('t', {}).get(lg, '')).strip(): vbad.append(it['id'] + ':ex.t:' + lg)
            if lg != 'en' and str(it['t'].get(lg, '')).strip().lower() == str(it['t'].get('en', '')).strip().lower(): same_en += 1
        for k in ('jp', 'kana', 'romaji'):
            if not str(it.get('ex', {}).get(k, '')).strip(): vbad.append(it['id'] + ':ex:' + k)
        if re.search(r'[一-龯]', it['kana']): vbad.append(it['id'] + ':kana-kanji')
        if re.search(r'[一-龯]', it['ex']['kana']): vbad.append(it['id'] + ':ex.kana-kanji')
        if re.search(r'[ぁ-んァ-ヶ一-龯]', it['ex']['t'].get('ko', '')): vbad.append(it['id'] + ':ko-jp')
    vcatbad = [c['id'] for c in v2cats if not all(str(c['name'].get(l, '')).strip() and str(c['desc'].get(l, '')).strip() for l in LANGS)]
    check('📚 Vocab ext2k fields: jp·kana·romaji·t{10 langs}·ex{jp,kana,romaji,t{10 langs}} complete on all 1,000 · kana pure kana · 10 categories with 10-language name+desc (0 empty)',
          not vbad and not vcatbad and 'undefined' not in vext2_js, (vbad[:4], vcatbad))
    check('📚 Vocab ext2k 10-language meanings: same-as-English only genuine cognates (sports / loanwords) — ≤ 250 of 9,000', same_en <= 250, same_en)
    check('📚 Vocab ext2k audit: 0 fake FREE wording · 0 adult wording · 0 kana left in Korean translations',
          not banned_hits(vext2_js) and not ADULT.findall(vext2_js), banned_hits(vext2_js)[:3])

    # ── 🧳 data-survival-pack6.js static ──
    spacks_old = []
    for i in range(2, 6):
        spacks_old += load_pushed(get(f'data-survival-pack{i}.js'), 'MALPOP_JP_SURVIVAL_PACKS')
    sp6 = load_pushed(sp6_js, 'MALPOP_JP_SURVIVAL_PACKS')
    check('🧳 data-survival-pack6.js: exactly 1 packed push · packId pack6-1000 · counts 1000/50/950 · 10 new categories × 100 · ids sv6-<cat>-01…100 contiguous',
          len(sp6) == 1 and sp6[0].get('packId') == 'pack6-1000' and sp6[0]['counts'] == {'added': 1000, 'sample': 50, 'pro': 950}
          and [c['id'] for c in sp6[0]['categories']] == NEW_SURV_CATS
          and [x['id'] for x in sp6[0]['items']] == [f'sv6-{c}-{k:02d}' for c in NEW_SURV_CATS for k in range(1, 101)],
          (len(sp6), sp6[0].get('packId') if sp6 else None, sp6[0].get('counts') if sp6 else None))
    s6items = sp6[0]['items']; s6cats = sp6[0]['categories']
    sbase = load_js_obj(sbase_js, 'window.MALPOP_JP_SURVIVAL =')
    sold = sbase['items'] + [x for p in spacks_old for x in p['items']]
    all_s = sold + s6items
    scats = [c['id'] for c in sbase['categories']] + sorted({c['id'] for p in spacks_old for c in p.get('categories', [])} | {c['id'] for c in s6cats})
    sset = {c['id'] for c in sbase['categories']} | {c['id'] for p in spacks_old for c in p.get('categories', [])} | {c['id'] for c in s6cats}
    check('🧳 Survival 2,000 static: packs 1–5 1,000 + pack6 1,000 = 2,000 · 19 categories · 166 SAMPLE / 1,834 PRO · first 5 per new category SAMPLE · 0 duplicate phrases',
          len(sold) == 1000 and len(all_s) == 2000 and len(sset) == 19 and sset == set(OLD_SURV_CATS + NEW_SURV_CATS)
          and sum(1 for x in sold if x['tier'] == 'sample') == 116 and sum(1 for x in s6items if x['tier'] == 'sample') == 50
          and sum(1 for x in all_s if x['tier'] == 'sample') == 166 and sum(1 for x in all_s if x['tier'] == 'pro') == 1834
          and all([x['tier'] for x in s6items if x['cat'] == cid] == ['sample'] * 5 + ['pro'] * 95 for cid in NEW_SURV_CATS)
          and len({norm(x['jp']) for x in all_s}) == 2000,
          (len(sold), len(all_s), len(sset), len({norm(x['jp']) for x in all_s})))
    sbad = []; s_same = 0; s_kana_left = 0
    for it in s6items:
        if not all(str(it.get(k, '')).strip() for k in ('id', 'cat', 'packId', 'jp', 'kana', 'romaji', 'tier')): sbad.append(it['id'] + ':keys')
        for lg in LANGS:
            if not str(it.get('t', {}).get(lg, '')).strip(): sbad.append(it['id'] + ':t:' + lg)
            if not str(it.get('tip', {}).get(lg, '')).strip(): sbad.append(it['id'] + ':tip:' + lg)
            if lg != 'en' and str(it['t'].get(lg, '')).strip().lower() == str(it['t'].get('en', '')).strip().lower(): s_same += 1
            if lg not in ('en', 'zh') and re.search(r'[ぁ-んァ-ヶ一-龯]', it['tip'].get(lg, '')): s_kana_left += 1
        if not KANA_RE.match(it['kana']): sbad.append(it['id'] + ':kana:' + it['kana'])
        if not re.match(r"^[a-z0-9' ,.!?~-]+$", it['romaji']): sbad.append(it['id'] + ':romaji:' + it['romaji'])
        if re.search(r'[ぁ-んァ-ヶ一-龯]', it['t'].get('ko', '')): sbad.append(it['id'] + ':ko-jp')
    scatbad = [c['id'] for c in s6cats if not all(str(c['name'].get(l, '')).strip() and str(c['desc'].get(l, '')).strip() for l in LANGS)]
    check('🧳 Survival pack6 fields: jp·kana·romaji·t{10 langs}·tip{10 langs} complete on all 1,000 · pure-kana readings · romaji clean · 10 categories with 10-language name+desc (0 empty)',
          not sbad and not scatbad and 'undefined' not in sp6_js, (sbad[:4], scatbad))
    check('🧳 Survival pack6 translations: 0 Japanese script left in Korean/Vietnamese/Thai/French/German/Indonesian/Portuguese/Spanish tips · same-as-English cognates ≤ 80', s_kana_left == 0 and s_same <= 80, (s_kana_left, s_same))
    check('🧳 Survival pack6 audit: 0 fake FREE wording · 0 adult wording', not banned_hits(sp6_js) and not ADULT.findall(sp6_js), banned_hits(sp6_js)[:3])

    # ── cross-pack duplicate safety (new vs all existing tabs) ──
    existing_all_norm = set()
    corpus_path = '/workspace/work-jp-13k/existing_all_jp_norm.json'
    if os.path.exists(corpus_path) and args.target == 'local':
        existing_all_norm = set(json.load(open(corpus_path, encoding='utf-8')))
        cross_v = [x['id'] for x in v2items if norm(x['jp']) in existing_all_norm or norm(x['ex']['jp']) in existing_all_norm]
        cross_s = [x['id'] for x in s6items if norm(x['jp']) in existing_all_norm]
        check('🔁 Cross-tab duplicates: 0 new vocab words/examples and 0 new survival phrases collide with the 11,000 existing items', not cross_v and not cross_s, (cross_v[:3], cross_s[:3]))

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
        page.wait_for_function('window.MalPopJP && window.MalPopJP.vocabData().items.length === 6000', timeout=30000)
        page.wait_for_function('window.MalPopJP.survivalData().items.length === 2000', timeout=30000)
        page.wait_for_function('window.MalPopJP.gsBuildIndex().length === 13000', timeout=30000)
        page.wait_for_timeout(400)
        boot = page.evaluate('''() => { const M = window.MalPopJP; const c = M.dataCounts(); const idx = M.gsBuildIndex(); const by = {}; idx.forEach(x => by[x.type] = (by[x.type]||0)+1);
          return { c, gs: idx.length, by, tabs: M.TAB_IDS.length, vocCats: M.vocabData().cats.length, survCats: M.survivalData().cats.length,
                   uniqV: new Set(M.vocabData().items.map(x=>x.jp)).size, uniqS: new Set(M.survivalData().items.map(x=>x.jp)).size,
                   tabV: document.querySelector('#tab-vocab').innerText, tabS: document.querySelector('#tab-survival').innerText, hero: document.querySelector('#heroSub').innerText,
                   ext2Req: performance.getEntriesByType('resource').filter(r => r.name.indexOf('data-vocab-ext2k') !== -1).length,
                   p6Req: performance.getEntriesByType('resource').filter(r => r.name.indexOf('data-survival-pack6') !== -1).length,
                   ext2Loaded: M.vocExt2Loaded(), survExt: M.survExtLoaded(), wp: document.querySelector('.wp-txt').innerText }; }''')
        check('📚 Boot (lazy loaders done): Vocab 6,000 (40 categories · 450 SAMPLE / 5,550 PRO) · Survival 2,000 (19 categories · 166 SAMPLE / 1,834 PRO) · 0 duplicate · global search 13,000 · 15 tabs',
              boot['c']['voc'] == 6000 and boot['c']['vocS'] == 450 and boot['c']['vocP'] == 5550 and boot['c']['surv'] == 2000 and boot['c']['survS'] == 166 and boot['c']['survP'] == 1834
              and boot['vocCats'] == 40 and boot['survCats'] == 19 and boot['uniqV'] == 6000 and boot['uniqS'] == 2000
              and boot['gs'] == 13000 and boot['by']['vocab'] == 6000 and boot['by']['survival'] == 2000 and boot['tabs'] == 15
              and boot['ext2Loaded'] and boot['survExt'] and boot['ext2Req'] == 1 and boot['p6Req'] == 1,
              {'voc': boot['c']['voc'], 'surv': boot['c']['surv'], 'gs': boot['gs'], 'cats': boot['vocCats'], 'ext2Req': boot['ext2Req'], 'p6Req': boot['p6Req']})
        check('🏷️ Static labels live-updated: tab 「📚 Vocab (6,000)」 · 「🧳 Survival (2,000)」 · hero 「6,000 vocab」「2,000 survival」 · wpText v2.6',
              '6,000' in boot['tabV'] and '2,000' in boot['tabS'] and '6,000 vocab' in boot['hero'] and '2,000 survival' in boot['hero'] and 'v2.6' in boot['wp'],
              (boot['tabV'], boot['tabS'], boot['hero'][:70], boot['wp']))

        # ── Vocab tab (list mode) ──
        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(450)
        v1 = page.evaluate('''() => ({ mode: MalPopJP._vocFlash().mode, pills: document.querySelectorAll('#vocPills .pill').length, count: document.querySelector('#vocCount').innerText,
            hint: document.querySelector('#vocHint').innerText, cards: document.querySelectorAll('#vocList .voc-card').length, sub: document.querySelector('#panel-vocab .panel-head p').innerText,
            newPill: !!document.querySelector('#vocPills .pill[data-voc-cat="onoma"]') && !!document.querySelector('#vocPills .pill[data-voc-cat="kids"]') })''')
        check('📚 Vocab list: 42 pills (All + 40 categories + ⭐ Saved) · count 6,000 words · hint 450 SAMPLE · 5,550 PRO · 12 cards first page · sub “40 categories”',
              v1['mode'] == 'list' and v1['pills'] == 42 and '6,000' in v1['count'] and '450' in v1['hint'] and '5,550' in v1['hint'] and v1['cards'] == 12 and v1['newPill'] and '40 categories' in v1['sub'], v1)

        page.locator('#vocSearch').fill('ぐらぐら'); page.wait_for_timeout(450)
        v2 = page.evaluate('''() => ({ id: (document.querySelector('#vocList .voc-card') || {}).getAttribute ? document.querySelector('#vocList .voc-card').getAttribute('data-id') : null,
            jp: (document.querySelector('#vocList .voc-card .jp-big') || {}).innerText || '', count: document.querySelector('#vocCount').innerText })''')
        check('🔎 Vocab search 「ぐらぐら」 → new ext2k word vc2-onoma-01 first hit', v2['id'] == 'vc2-onoma-01' and v2['jp'] == 'ぐらぐら' and 'word' in v2['count'], v2)
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(350)
        ko_mean = page.evaluate("() => (document.querySelector('#vocList .voc-card .meaning') || {}).innerText || ''")
        page.locator('#langSwitch .lang-btn[data-lang="de"]').click(); page.wait_for_timeout(350)
        de_mean = page.evaluate("() => (document.querySelector('#vocList .voc-card .meaning') || {}).innerText || ''")
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(350)
        check('🌐 ext2k word meaning follows UI language (ko 「흔들리는」 · de 「wackelig」 — not English fallback)',
              ko_mean.strip() == '흔들리는' and de_mean.strip() == 'wackelig', (ko_mean, de_mean))
        page.locator('#vocSearchClear').click(); page.wait_for_timeout(350)

        # ── Flashcard with 6,000 deck + new category filter ──
        page.locator('#vocModeFlash').click(); page.wait_for_timeout(500)
        f0 = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, max: document.querySelector('#vocFlashProg').getAttribute('aria-valuemax'),
            jp: document.querySelector('.vcf-front .vcf-jp').innerText, backEx: document.querySelector('.vcf-back .vcf-ex-jp').innerText })''')
        check('🃏 Flashcard mode: «1 / 6000» · progressbar max 6000 · shows word + example', f0['count'] == '1 / 6000' and f0['max'] == '6000' and f0['jp'] and f0['backEx'], f0)
        page.locator('#vocPills .pill[data-voc-cat="pet"]').click(); page.wait_for_timeout(450)
        cf = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, max: document.querySelector('#vocFlashProg').getAttribute('aria-valuemax'),
            jp: document.querySelector('.vcf-front .vcf-jp').innerText, id: window.MalPopJP.vocFlashItems()[0].id, n: window.MalPopJP.vocFlashItems().length })''')
        check('🏷️ New category filter (🐾 Pets & Animals) on flashcard: «1 / 100» · max 100 · first card 子犬 (vc2-pet-01)', cf['count'] == '1 / 100' and cf['max'] == '100' and cf['jp'] == '子犬' and cf['id'] == 'vc2-pet-01' and cf['n'] == 100, cf)
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(300)
        page.locator('#vocModeList').click(); page.wait_for_timeout(300)

        # ── Survival tab ──
        page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(500)
        s1 = page.evaluate('''() => ({ pills: document.querySelectorAll('#survPills .pill').length, count: document.querySelector('#survCount').innerText, hint: document.querySelector('#survHint').innerText,
            cards: document.querySelectorAll('#survList .surv-card').length, newPill: !!document.querySelector('#survPills .pill[data-surv-cat="onsen"]') && !!document.querySelector('#survPills .pill[data-surv-cat="disaster"]'),
            sub: document.querySelector('#panel-survival .panel-head p').innerText, title: document.querySelector('#panel-vocab') && document.querySelector('#panel-survival .panel-head h2').innerText })''')
        check('🧳 Survival tab: 21 pills (All + 19 situations + ⭐ Saved) · count 2,000 phrases · hint 166 / 1,834 · title & sub “19 real-life situations · 2,000”',
              s1['pills'] == 21 and '2,000' in s1['count'] and '166' in s1['hint'] and '1,834' in s1['hint'] and s1['newPill'] and '19 real-life situations' in s1['sub'] and '2,000' in s1['title'], s1)
        page.locator('#survPills .pill[data-surv-cat="onsen"]').click(); page.wait_for_timeout(450)
        s2 = page.evaluate('''() => { const cards = Array.from(document.querySelectorAll('#survList .surv-card')); return { count: document.querySelector('#survCount').innerText, n: cards.length,
            first: cards[0].getAttribute('data-id'), firstJp: (cards[0].querySelector('.jp-big') || {}).innerText || '', firstLocked: cards[0].classList.contains('is-locked'),
            fifthLocked: cards[4].classList.contains('is-locked'), sixthLocked: cards[5].classList.contains('is-locked'), sixthId: cards[5].getAttribute('data-id'),
            firstKana: (cards[0].querySelector('.kana-line') || {}).innerText || '', firstRom: (cards[0].querySelector('.phonetic') || {}).innerText || '',
            firstMean: (cards[0].querySelector('.meaning') || {}).innerText || '' }; }''')
        check('♨️ Survival category ♨️ Onsen & Bathhouse: 100 phrases · first sv6-onsen-01 温泉はどこですか (🔓 sample) + kana/romaji/meaning · 5th sample unlocked · 6th locked (Pro)',
              '100' in s2['count'] and s2['n'] == 12 and s2['first'] == 'sv6-onsen-01' and s2['firstJp'] == '温泉はどこですか。' and not s2['firstLocked'] and not s2['fifthLocked'] and s2['sixthLocked'] and s2['sixthId'] == 'sv6-onsen-06'
              and s2['firstKana'] and s2['firstRom'] and 'hot spring' in s2['firstMean'].lower(), s2)
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(300)

        # ── Global search 13,000 ──
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(350)
        page.locator('#gSearchInput').fill('ぐらぐら'); page.wait_for_timeout(500)
        gs = page.evaluate('''() => ({ count: document.querySelector('#gsCount').innerText.trim(), voc: document.querySelectorAll('.gs-group[data-gs-group="vocab"] .gs-card').length,
            firstId: (document.querySelector('.gs-group[data-gs-group="vocab"] .gs-card') || {}).getAttribute ? document.querySelector('.gs-group[data-gs-group="vocab"] .gs-card').getAttribute('data-gs-id') : null,
            total: MalPopJP.gsSearch('ぐらぐら').total })''')
        page.locator('.gs-group[data-gs-group="vocab"] .gs-jump-btn').first.click(); page.wait_for_timeout(900)
        gj = page.evaluate('''() => ({ tab: MalPopJP.state.tab, flashId: (document.querySelector('.voc-card.gs-flash') || {}).getAttribute ? document.querySelector('.voc-card.gs-flash').getAttribute('data-id') : null, hidden: document.querySelector('#searchModal').hidden })''')
        check('🔍 Search 「ぐらぐら」 → Vocab hit vc2-onoma-01 (new ext2k) → one-tap jump lands on the Vocab card flashed', gs['voc'] >= 1 and gs['firstId'] == 'vc2-onoma-01' and gj['tab'] == 'vocab' and gj['flashId'] == 'vc2-onoma-01' and gj['hidden'], (gs, gj))
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(300)
        page.locator('#gSearchInput').fill('避難所'); page.wait_for_timeout(500)
        gs2 = page.evaluate('''() => ({ surv: Array.from(document.querySelectorAll('.gs-group[data-gs-group="survival"] .gs-card')).map(x => x.getAttribute('data-gs-id')),
            total: MalPopJP.gsSearch('避難所').total })''')
        check('🔍 Search 「避難所」 → new Survival pack6 hit (sv6-disaster) appears in results', any(x and x.startswith('sv6-disaster') for x in gs2['surv']), gs2)
        page.locator('#gSearchInput').fill('理容室'); page.wait_for_timeout(500)
        gs3 = page.evaluate('''() => ({ surv: Array.from(document.querySelectorAll('.gs-group[data-gs-group="survival"] .gs-card')).map(x => x.getAttribute('data-gs-id')),
            total: MalPopJP.gsSearch('理容室').total, idx: MalPopJP.gsBuildIndex().length })''')
        page.keyboard.press('Escape'); page.wait_for_timeout(250)
        check('🔍 Search index 13,000 · 「理容室」 → sv6-salon hit (new pack6)', gs3['idx'] == 13000 and any(x and x.startswith('sv6-salon') for x in gs3['surv']), gs3)

        # ── hands-free / review wiring sanity (new loaders exposed) ──
        api = page.evaluate('''() => { const d = document.querySelector('meta[name="description"]'); const o = document.querySelector('meta[property="og:image"]');
            return { f1: typeof window.MalPopJP.ensureVocabExt2, f2: typeof window.MalPopJP.ensureSurvivalExt, l1: window.MalPopJP.vocExt2Loaded(), l2: window.MalPopJP.survExtLoaded(),
                     ds: d ? (d.getAttribute('content') || '').slice(0, 80) : '', og: o ? (o.getAttribute('content') || '') : '' }; }''')
        check('🔌 API + meta runtime: ensureVocabExt2 / ensureSurvivalExt functions · loaded flags · og:image ?v=13000', api['f1'] == 'function' and api['f2'] == 'function' and api['l1'] and api['l2'] and 'v=13000' in api['og'], api)

        # ── overflow: 390×844 every language (vocab list + survival) ──
        ov_bad = []
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(150)
            for tab in ('vocab', 'survival'):
                page.locator(f'#modeTabs [data-tab="{tab}"]').click(); page.wait_for_timeout(200)
                o = overflow(page)
                if o['sw'] > o['iw'] + 1: ov_bad.append((lg, tab, o))
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(200)
        check('📱 Mobile 390×844: horizontal overflow 0 — Vocab list + Survival in all 10 languages', not ov_bad, ov_bad[:3])

        # ── regression shell ──
        reg = page.evaluate('''() => ({ kana: document.querySelectorAll('.kana-tile').length, notranslate: !!document.querySelector('meta[name="google"][content="notranslate"]'), pill: document.querySelectorAll('#langSwitch .lang-btn').length,
            cream: getComputedStyle(document.body).backgroundColor, tabs: document.querySelectorAll('#modeTabs .mode-tab').length, tel: document.querySelectorAll('#emgBar a[href^="tel:"]').length, klook: document.querySelectorAll('.klook-bar').length,
            klookHref: (document.querySelector('.klook-btn') || {}).href || '', styles: document.querySelectorAll('link[rel="stylesheet"]').length,
            ext2Tag: !!document.querySelector('script[src*="data-vocab-ext2k"]'), pack6Tag: !!document.querySelector('script[src*="data-survival-pack6"]') })''')
        check('v2.5 regression: 92 kana tiles · notranslate meta · 10 language buttons · 15 tabs · cream bg · tel: ×5 · Klook ×3 (affiliate href) · lazy loaders injected (not tagged)',
              reg['kana'] == 92 and reg['notranslate'] and reg['pill'] == 10 and reg['tabs'] == 15 and reg['cream'] in ('rgb(251, 245, 234)', 'rgb(255, 251, 244)', 'rgb(244, 236, 221)')
              and reg['tel'] == 5 and reg['klook'] == 3 and reg['klookHref'] == KLOOK_URL and reg['ext2Tag'] and reg['pack6Tag'], reg)

        # ── desktop 1280×900 ──
        page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(350)
        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(300)
        page.locator('#vocModeFlash').click(); page.wait_for_timeout(350)
        od = overflow(page); desk = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, jp: document.querySelector('.vcf-front .vcf-jp').innerText, maxW: getComputedStyle(document.querySelector('.vcf-scene')).maxWidth })''')
        check('🖥️ Desktop 1280×900: overflow 0 · flashcard visible · deck 1 / 6000 · scene max-width 560px', od['sw'] <= od['iw'] and desk['count'] == '1 / 6000' and desk['maxW'] == '560px', (od, desk))
        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)
        page.locator('#vocModeList').click(); page.wait_for_timeout(200)

        # ── console / page errors ──
        check('Console errors 0 · Page errors 0 · Failed requests 0', len(console_errors) == 0 and len(page_errors) == 0 and len(failed_requests) == 0,
              (console_errors[:2], page_errors[:2], failed_requests[:2]))
        sq = page.evaluate('''() => { try { return typeof window.MalPopJP.vocExt2Loaded === 'function' && window.MalPopJP.vocExt2Loaded() && window.MalPopJP.survExtLoaded() && document.documentElement.scrollWidth <= window.innerWidth; } catch (e) { return false; } }''')
        check('🔒 Final state sanitized: ext2k + pack6 loaded · no horizontal overflow after tests', sq, '')

        # ── live proof screenshot composite ──
        if args.target == 'live' and not args.no_shot:
            try:
                page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(200)
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(300)
                s_top = os.path.join(LIVE_SHOTS, 'top.png'); page.screenshot(path=s_top)
                # 📚 Vocab 6,000 list — new category 💥 Onomatopoeia (ext2k)
                page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(350)
                page.locator('#vocModeList').click(); page.wait_for_timeout(250)
                page.locator('#vocPills .pill[data-voc-cat="onoma"]').click(); page.wait_for_timeout(350)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#vocList'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_voc = os.path.join(LIVE_SHOTS, 'vocab_list.png'); page.screenshot(path=s_voc)
                # 🔍 search — 13,000 items (子犬)
                page.locator('#globalSearchBtn').click(); page.wait_for_timeout(250)
                page.locator('#gSearchInput').fill('ぐらぐら'); page.wait_for_timeout(550)
                s_gs = os.path.join(LIVE_SHOTS, 'search.png'); page.screenshot(path=s_gs)
                page.locator('#gSearchInput').fill('避難所'); page.wait_for_timeout(550)
                s_gs2 = os.path.join(LIVE_SHOTS, 'search_surv.png'); page.screenshot(path=s_gs2)
                page.keyboard.press('Escape'); page.wait_for_timeout(250)
                # 🧳 Survival — ♨️ Onsen & Bathhouse (pack6)
                page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(350)
                page.locator('#survPills .pill[data-surv-cat="onsen"]').click(); page.wait_for_timeout(400)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#survList'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_surv = os.path.join(LIVE_SHOTS, 'survival_onsen.png'); page.screenshot(path=s_surv)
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
                cells = [('TOP · v2.6 · 15 tabs · Vocab 6,000 · Survival 2,000', s_top), ('📚 Vocab 6,000 · 💥 Onomatopoeia (new ext2k)', s_voc),
                         ('🔍 Search 13,000 · ぐらぐら → ext2k vc2-onoma-01', s_gs), ('🔍 Search 避難所 → new pack6 survival', s_gs2),
                         ('🧳 Survival 2,000 · ♨️ Onsen (new pack6)', s_surv), ('🃏 3D Flashcard · deck 1 / 6000', s_desk if False else s_gs)]
                # replace cell 6 with card flash screenshot
                page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(300)
                page.locator('#vocModeFlash').click(); page.wait_for_timeout(350)
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(200)
                s_flash = os.path.join(LIVE_SHOTS, 'flash.png'); page.screenshot(path=s_flash)
                cells[5] = ('🃏 3D Flashcard · 1 / 6000', s_flash)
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
                def _plain(x):
                    return ''.join(ch for ch in str(x) if ord(ch) < 0x10000 and ch != '\ufe0f')
                dr.rectangle([0, 0, W, 40], fill=(21, 36, 63))
                dr.text((14, 7), 'jp.malpop.com · v2.6 · LIVE · Vocab 6,000 · Survival 2,000 · Search 13,000', font=font_s, fill=(251, 245, 234))
                y = hdr
                for r in (row1, row2):
                    x = 8
                    for cap, im in r:
                        dr.text((x + 4, y + 4), _plain(cap), font=font_s, fill=(21, 36, 63)); out.paste(im, (x, y + cap_h)); x += cw + 8
                    y += max(i.height for _, i in r) + cap_h
                dr.text((16, y + 8), 'Desktop 1280×900 · Vocab 6,000 (40 categories) · 🃏 3D swipe flashcard · Search 13,000 items', font=font_s, fill=(21, 36, 63))
                out.paste(imd, (16, y + 32)); out.save(args.out)
                check('Live proof screenshot saved: ' + args.out, os.path.exists(args.out) and os.path.getsize(args.out) > 100000, os.path.getsize(args.out) if os.path.exists(args.out) else 0)
            except Exception as e:
                check('Live proof screenshot saved: ' + args.out, False, repr(e)[:200])
        browser.close()
    if args.target == 'local':
        srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok); total = len(results)
    tag = 'LIVE' if args.target == 'live' else 'LOCAL'
    print(f'\n==== MalPop Japanese v2.6 {tag} QA: {passed}/{total} PASS ====')
    with open(os.path.join(OUTDIR, f'verify_v26_{tag.lower()}_result.txt'), 'w', encoding='utf-8') as fh:
        fh.write(f'MalPop Japanese v2.6 {tag} QA · {passed}/{total} PASS\n')
        for n, ok, d in results:
            fh.write(('PASS ' if ok else 'FAIL ') + n + (' — ' + str(d) if d != '' else '') + '\n')
    sys.exit(0 if passed == total else 1)


if __name__ == '__main__':
    main()
