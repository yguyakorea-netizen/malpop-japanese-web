#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Japanese v2.7 — 16,000 + smart TTS voice picker QA (local or live).

Covers v2.7:
  · 📚 Vocab 6,000 → 7,000 (+1,000 · 10 new categories × 100 · data-vocab-ext3k.js LAZY · 50 SAMPLE / 950 PRO)
  · 🧳 Survival 2,000 → 3,000 (+1,000 · 10 new categories × 100 · data-survival-pack7.js LAZY · 50 SAMPLE / 950 PRO)
  · 🧩 Patterns 3,000 → 4,000 (+1,000 · 5 new categories × 200 · data-patterns-ext3k.js LAZY · all PRO)
  · 10 UI-language meanings · examples · tips on all 3,000 new items · 0 duplicates · pure-kana readings · 0 banned/adult wording
  · 🔍 global search 13,000 → 16,000
  · 🔊 smart TTS voice picker: ja-JP exact locale 1000 · quality +40 (Natural·Neural·Premium·Enhanced·Siri·Google·Online) · eSpeak/compact −80
    · voiceschanged safe binding · session-once ttsNoVoice toast (10 UI languages) · MP3-first 357 preserved (157 + 200 core-200)
  · Metadata: 7,000 words (50 categories) · 3,000 Survival · 4,000 Patterns · 16,000-item search · og-card.png?v=16000 · I18N_V27
  · Regression: 10 UI languages, notranslate, cream #FBF5EA, Klook ×3, tel: ×5, 92 kana, 15 tabs, console errors 0, overflow 0.
  · Live proof screenshot → /workspace/downloads/malpop-jp-16k-live-2026-12-30.png

Usage: python3 qa/verify_v27.py --target local|live [--url https://jp.malpop.com/] [--no-shot] [--wait-build 0]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
LIVE_SHOTS = os.path.join(OUTDIR, 'live_v27')
DEFAULT_OUT = '/workspace/downloads/malpop-jp-16k-live-2026-12-30.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|免費|免费|無料|miễn phí|ฟรี|gratuit|kostenlos|gratuito|grátis|percuma')
ADULT = re.compile(r'(?i)섹스|야동|음란|야한|19금|원나잇|몸매|\bnude\b|\bnaked\b|\bporn\b|\bfuck\b|\bsexy\b|\bbedroom\b|キス(?!ト)|\bkiss\b')
LANGS = ['en', 'ko', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
TABS = ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'places', 'jfood', 'business', 'humor', 'literal', 'connectors', 'quiz', 'review']
KLOOK_URL = 'https://saleinfo.co.kr/rO5HgH'
NEW_VOCAB_CATS = ['bank', 'meeting', 'insurance', 'beach', 'delivery', 'repair', 'online', 'laundry', 'fitness', 'petcare']
NEW_SURV_CATS = ['beach', 'takeout', 'homefix', 'office', 'pets', 'ticket', 'onlineshop', 'cityhall', 'gym', 'camp']
PAT_CATS = ['work', 'clinic', 'money', 'social', 'house']
PAT_LEVEL = {'work': 'polite', 'clinic': 'travel', 'money': 'travel', 'social': 'beginner', 'house': 'beginner'}
PAT_LEVEL_COUNTS = {'beginner': 1734, 'travel': 1133, 'polite': 1133}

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
        http_get = None
    else:
        deadline = time.time() + max(0, args.wait_build)
        body = ''; status = None; page_url = args.url
        while True:
            try:
                req = urllib.request.Request(args.url, headers={'User-Agent': 'MalPopQA/2.7', 'Cache-Control': 'no-cache'})
                with urllib.request.urlopen(req, timeout=30) as r:
                    status = r.status; body = r.read(400000).decode('utf-8', 'replace')
            except Exception as e:
                status = f'ERR {e}'; body = ''
            if (isinstance(status, int) and status == 200 and 'v2.7' in body and 'Vocab (7,000)' in body and 'og-card.png?v=16000' in body) or time.time() >= deadline:
                break
            time.sleep(10)
        check(f'LIVE HTTP 200 — {args.url}', status == 200, status)
        check('LIVE HTML built: v2.7 · Vocab (7,000) · Patterns (4,000) · Survival (3,000) · 16,000 items · og-card ?v=16000 · ext3k / pack7 / patterns-ext3k NOT script-tagged',
              isinstance(status, int) and all(x in body for x in ['v2.7', 'Vocab (7,000)', 'Survival (3,000)', 'Patterns (4,000)', 'global search of 16,000 items', 'og-card.png?v=16000',
                                                                 '3,000 Travel Survival phrases', '7,000 essential words (50 categories)', '4,000 Core Patterns'])
              and 'src="data-vocab-ext3k.js"' not in body and 'src="data-survival-pack7.js"' not in body and 'src="data-patterns-ext3k.js"' not in body
              and 'src="data-vocab-ext2k.js"' not in body and 'src="data-survival-pack6.js"' not in body, (status, len(body)))

        def get(fn):
            u = args.url.rstrip('/') + '/' + fn
            req = urllib.request.Request(u, headers={'User-Agent': 'MalPopQA/2.7', 'Cache-Control': 'no-cache'})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read(9000000).decode('utf-8', 'replace')

    idx_src = get('index.html'); app_src = get('app.js'); css_src = get('styles.css')
    vbase_js = get('data-vocab.js'); vext_js = get('data-vocab-ext1k.js'); vext2_js = get('data-vocab-ext2k.js'); vext3_js = get('data-vocab-ext3k.js')
    sbase_js = get('data-survival.js'); sp6_js = get('data-survival-pack6.js'); sp7_js = get('data-survival-pack7.js')
    pat_js = get('data-patterns.js'); pext_js = get('data-patterns-ext2k.js'); pext3_js = get('data-patterns-ext3k.js')
    readme_src = get('README.md'); manifest_src = get('manifest.json'); pkg_src = get('package.json'); sitemap_src = get('sitemap.xml')

    # ═══════════════ STATIC ═══════════════
    check('index.html: lazy ext3k / pack7 / patterns-ext3k NOT script-tagged · ext1k/ext2k/pack6 not tagged either',
          all(f'src="{x}"' not in idx_src for x in ('data-vocab-ext1k.js', 'data-vocab-ext2k.js', 'data-vocab-ext3k.js', 'data-survival-pack6.js', 'data-survival-pack7.js', 'data-patterns-ext2k.js', 'data-patterns-ext3k.js'))
          and 'src="data-vocab-pack7.js"' in idx_src and 'src="data-survival-pack5.js"' in idx_src, len(idx_src))
    check('index.html v2.7 meta: 7,000 words (50 categories) · 3,000 Survival · 4,000 Patterns · 16,000 items · og-card.png?v=16000 (og + twitter) · v2.7 label · app.js?v=20261231b2pro10500',
          '7,000 essential words (50 categories)' in idx_src and '3,000 Travel Survival phrases' in idx_src and '4,000 Core Patterns' in idx_src
          and 'global search of 16,000 items' in idx_src and '7,000 vocab' in idx_src and '3,000 travel survival phrases' in idx_src
          and '4,000 core patterns' in idx_src and '16,000-item search' in idx_src
          and idx_src.count('assets/og-card.png?v=16000') == 2 and 'jp.malpop.com · v2.7' in idx_src
          and 'Vocab (7,000)' in idx_src and 'Survival (3,000)' in idx_src and 'Patterns (4,000)' in idx_src
          and '50 categories · 7,000 high-frequency words' in idx_src and '29 real-life situations · 3,000 phrases' in idx_src
          and 'app.js?v=20261231b2pro10500' in idx_src
          and 'og-card.png?v=13000' not in idx_src and 'Vocab (6,000)' not in idx_src and 'Survival (2,000)' not in idx_src and '13,000' not in idx_src, '')
    check('old 13,000 / 13000 gone from index.html · app.js · README · manifest · package · sitemap (0 left)',
          all('13,000' not in t and '13000' not in t for t in (idx_src, app_src, readme_src, manifest_src, pkg_src, sitemap_src)), '')
    check('16,000 unified in index.html · app.js · manifest · package · sitemap · README',
          all('16,000' in t for t in (idx_src, readme_src, manifest_src, pkg_src)) and '16,000' in app_src and 'lastmod>2026-12-30' in sitemap_src, '')
    check('app.js v2.7 wiring: ensureVocabExt3 · ensureSurvivalExt2 · ensurePatternsExt3 · data-vocab-ext3k.js · data-survival-pack7.js · data-patterns-ext3k.js · packId ext3k-1000 / pack7-1000 · renderTab · hfEnsureData · openGlobalSearch · gsJump · prefetch · exports · I18N_V27',
          all(x in app_src for x in ['function ensureVocabExt3', 'function ensureSurvivalExt2', 'function ensurePatternsExt3',
                                     'data-vocab-ext3k.js', 'data-survival-pack7.js', 'data-patterns-ext3k.js',
                                     "packId === 'ext3k-1000'", "packId === 'pack7-1000'",
                                     "if (!vocExt3Loaded()) ensureVocabExt3(); renderVocab();",
                                     "if (!survExt2Loaded()) ensureSurvivalExt2(); renderSurv();",
                                     "if (!patternsExt3Loaded()) ensurePatternsExt3(); renderPatterns();",
                                     "if (type === 'vocab' && !vocExt3Loaded())", "if (type === 'survival' && !survExt2Loaded())", "if (type === 'patterns' && !patternsExt3Loaded())",
                                     'ensureVocabExt2(); ensureVocabExt3(); ensureSurvivalExt(); ensureSurvivalExt2();',
                                     'ensurePatternsExt(); ensurePatternsExt3();',
                                     'ensureVocabExt3: ensureVocabExt3, vocExt3Loaded: vocExt3Loaded', 'ensureSurvivalExt2: ensureSurvivalExt2, survExt2Loaded: survExt2Loaded',
                                     'ensurePatternsExt3: ensurePatternsExt3, patternsExt3Loaded: patternsExt3Loaded',
                                     'var I18N_V27 = ']), '')
    check('app.js v2.7 smart voice: voiceScore (1000 exact locale · +40 boost · −80 penalty) · VOICE_BOOST_RE · VOICE_PENALTY_RE · voiceFor · resetVoiceCache · applyVoice · notifyNoVoice · voiceschanged safe binding · sessionStorage malpop_jp_tts_novoice_v1 · no jaVoice/loadVoices remnants · exports',
          all(x in app_src for x in ['function voiceScore', 'if (vl === want) score = 1000;', 'score += 40;', 'score -= 80;',
                                     'VOICE_BOOST_RE', 'VOICE_PENALTY_RE', 'function voiceFor', 'function resetVoiceCache', 'function applyVoice', 'function notifyNoVoice',
                                     'function bindVoiceEvents', "addEventListener('voiceschanged'", 'window.speechSynthesis.onvoiceschanged = onV',
                                     'malpop_jp_tts_novoice_v1', 'voiceFor: voiceFor, resetVoiceCache: resetVoiceCache, notifyNoVoice: notifyNoVoice'])
          and 'jaVoice' not in app_src and 'loadVoices' not in app_src
          and app_src.count('applyVoice(') >= 5, '')
    check('app.js I18N_V27: 10 UI languages · wpText v2.7 · footCopy v2.7 · ttsNoVoice ×10 · 50 categories · 29 situations',
          app_src.count('"wpText": "jp.malpop.com · v2.7"') == 10
          and app_src.count('"footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Japanese v2.7"') == 10
          and app_src.count('"ttsNoVoice":') == 10
          and '50 categories · {voc} high-frequency words' in app_src and '29 real-life situations · {surv} phrases' in app_src, '')
    check('BANNED wording: 0 fake FREE / 무료 / gratis / 無料 / 免費 / ฟรี across sources + 3 new data files',
          not banned_hits(idx_src) and not banned_hits(app_src) and not banned_hits(css_src) and not banned_hits(vext3_js) and not banned_hits(sp7_js) and not banned_hits(pext3_js), '')

    # ── 📚 data-vocab-ext3k.js static ──
    vbase = load_js_obj(vbase_js, 'window.MALPOP_JP_VOCAB =')
    vpacks = []
    for i in range(2, 8):
        vpacks += load_pushed(get(f'data-vocab-pack{i}.js'), 'MALPOP_JP_VOCAB_PACKS')
    vext = load_pushed(vext_js, 'MALPOP_JP_VOCAB_PACKS')
    vext2 = load_pushed(vext2_js, 'MALPOP_JP_VOCAB_PACKS')
    vext3 = load_pushed(vext3_js, 'MALPOP_JP_VOCAB_PACKS')
    check('📚 data-vocab-ext3k.js: exactly 1 packed push · packId ext3k-1000 · counts 1000/50/950 · 10 new categories × 100 · ids vc3-<cat>-01…100 contiguous',
          len(vext3) == 1 and vext3[0].get('packId') == 'ext3k-1000' and vext3[0]['counts'] == {'added': 1000, 'sample': 50, 'pro': 950}
          and [c['id'] for c in vext3[0]['categories']] == NEW_VOCAB_CATS
          and [x['id'] for x in vext3[0]['items']] == [f'vc3-{c}-{k:02d}' for c in NEW_VOCAB_CATS for k in range(1, 101)],
          (len(vext3), vext3[0].get('packId') if vext3 else None, vext3[0].get('counts') if vext3 else None))
    v3items = vext3[0]['items']; v3cats = vext3[0]['categories']
    vold = vbase['items'] + [x for p in vpacks for x in p['items']] + [x for p in vext for x in p['items']] + [x for p in vext2 for x in p['items']]
    all_v = vold + v3items
    vcat_ids = {c['id'] for c in vbase['categories']} | {c['id'] for p in vpacks for c in p.get('categories', [])} | {c['id'] for p in vext for c in p.get('categories', [])} | {c['id'] for p in vext2 for c in p.get('categories', [])} | {c['id'] for c in v3cats}
    check('📚 Vocab 7,000 static: base 500 + pack2–7 3,500 + ext1k 1,000 + ext2k 1,000 + ext3k 1,000 = 7,000 · 50 categories · 500 SAMPLE / 6,500 PRO · first 5 per new category SAMPLE · 0 duplicate Japanese words or examples',
          len(vold) == 6000 and len(all_v) == 7000 and len(v3cats) == 10 and len(vcat_ids) == 50
          and sum(1 for x in all_v if x['tier'] == 'sample') == 500 and sum(1 for x in all_v if x['tier'] == 'pro') == 6500
          and all([x['tier'] for x in v3items if x['cat'] == cid] == ['sample'] * 5 + ['pro'] * 95 for cid in NEW_VOCAB_CATS)
          and len({norm(x['jp']) for x in all_v}) == 7000
          and len({norm(x['ex']['jp']) for x in all_v}) == 7000,
          (len(vold), len(all_v), len(vcat_ids), len({norm(x['jp']) for x in all_v}), len({norm(x['ex']['jp']) for x in all_v})))
    vbad = []; same_en = 0
    for it in v3items:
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
    vcatbad = [c['id'] for c in v3cats if not all(str(c['name'].get(l, '')).strip() and str(c['desc'].get(l, '')).strip() for l in LANGS)]
    check('📚 Vocab ext3k fields: jp·kana·romaji·t{10 langs}·ex{jp,kana,romaji,t{10 langs}} complete on all 1,000 · kana pure kana · 10 categories with 10-language name+desc (0 empty)',
          not vbad and not vcatbad and 'undefined' not in vext3_js, (vbad[:4], vcatbad))
    check('📚 Vocab ext3k 10-language meanings: same-as-English only genuine cognates — ≤ 250 of 9,000', same_en <= 250, same_en)
    check('📚 Vocab ext3k audit: 0 fake FREE wording · 0 adult wording · 0 kana left in Korean translations',
          not banned_hits(vext3_js) and not ADULT.findall(vext3_js), banned_hits(vext3_js)[:3])

    # ── 🧳 data-survival-pack7.js static ──
    spacks_old = []
    for i in range(2, 7):
        spacks_old += load_pushed(get(f'data-survival-pack{i}.js'), 'MALPOP_JP_SURVIVAL_PACKS')
    sp7 = load_pushed(sp7_js, 'MALPOP_JP_SURVIVAL_PACKS')
    check('🧳 data-survival-pack7.js: exactly 1 packed push · packId pack7-1000 · counts 1000/50/950 · 10 new categories × 100 · ids sv7-<cat>-01…100 contiguous',
          len(sp7) == 1 and sp7[0].get('packId') == 'pack7-1000' and sp7[0]['counts'] == {'added': 1000, 'sample': 50, 'pro': 950}
          and [c['id'] for c in sp7[0]['categories']] == NEW_SURV_CATS
          and [x['id'] for x in sp7[0]['items']] == [f'sv7-{c}-{k:02d}' for c in NEW_SURV_CATS for k in range(1, 101)],
          (len(sp7), sp7[0].get('packId') if sp7 else None, sp7[0].get('counts') if sp7 else None))
    s7items = sp7[0]['items']; s7cats = sp7[0]['categories']
    sbase = load_js_obj(sbase_js, 'window.MALPOP_JP_SURVIVAL =')
    sold = sbase['items'] + [x for p in spacks_old for x in p['items']]
    all_s = sold + s7items
    sset = {c['id'] for c in sbase['categories']} | {c['id'] for p in spacks_old for c in p.get('categories', [])} | {c['id'] for c in s7cats}
    check('🧳 Survival 3,000 static: packs 1–6 2,000 + pack7 1,000 = 3,000 · 29 categories · 216 SAMPLE / 2,784 PRO · first 5 per new category SAMPLE · 0 duplicate phrases',
          len(sold) == 2000 and len(all_s) == 3000 and len(sset) == 29
          and sum(1 for x in sold if x['tier'] == 'sample') == 166 and sum(1 for x in s7items if x['tier'] == 'sample') == 50
          and sum(1 for x in all_s if x['tier'] == 'sample') == 216 and sum(1 for x in all_s if x['tier'] == 'pro') == 2784
          and all([x['tier'] for x in s7items if x['cat'] == cid] == ['sample'] * 5 + ['pro'] * 95 for cid in NEW_SURV_CATS)
          and len({norm(x['jp']) for x in all_s}) == 3000,
          (len(sold), len(all_s), len(sset), len({norm(x['jp']) for x in all_s})))
    sbad = []; s_same = 0; s_kana_left = 0
    for it in s7items:
        if not all(str(it.get(k, '')).strip() for k in ('id', 'cat', 'packId', 'jp', 'kana', 'romaji', 'tier')): sbad.append(it['id'] + ':keys')
        for lg in LANGS:
            if not str(it.get('t', {}).get(lg, '')).strip(): sbad.append(it['id'] + ':t:' + lg)
            if not str(it.get('tip', {}).get(lg, '')).strip(): sbad.append(it['id'] + ':tip:' + lg)
            if lg != 'en' and str(it['t'].get(lg, '')).strip().lower() == str(it['t'].get('en', '')).strip().lower(): s_same += 1
            if lg not in ('en', 'zh') and re.search(r'[ぁ-んァ-ヶ一-龯]', it['tip'].get(lg, '')): s_kana_left += 1
        if not KANA_RE.match(it['kana']): sbad.append(it['id'] + ':kana:' + it['kana'])
        if not re.match(r"^[a-z0-9' ,.!?~-]+$", it['romaji']): sbad.append(it['id'] + ':romaji:' + it['romaji'])
        if re.search(r'[ぁ-んァ-ヶ一-龯]', it['t'].get('ko', '')): sbad.append(it['id'] + ':ko-jp')
    scatbad = [c['id'] for c in s7cats if not all(str(c['name'].get(l, '')).strip() and str(c['desc'].get(l, '')).strip() for l in LANGS)]
    check('🧳 Survival pack7 fields: jp·kana·romaji·t{10 langs}·tip{10 langs} complete on all 1,000 · pure-kana readings · romaji clean · 10 categories with 10-language name+desc (0 empty)',
          not sbad and not scatbad and 'undefined' not in sp7_js, (sbad[:4], scatbad))
    check('🧳 Survival pack7 translations: 0 Japanese script left in non-EN/ZH tips · same-as-English cognates ≤ 80', s_kana_left == 0 and s_same <= 80, (s_kana_left, s_same))
    check('🧳 Survival pack7 audit: 0 fake FREE wording · 0 adult wording', not banned_hits(sp7_js) and not ADULT.findall(sp7_js), banned_hits(sp7_js)[:3])

    # ── 🧩 data-patterns-ext3k.js static ──
    pbase = load_js_obj(pat_js, 'window.MALPOP_JP_PATTERNS =')
    ppacks = []
    for i in range(3, 6):
        ppacks += load_pushed(get(f'data-patterns-pack{i}.js'), 'MALPOP_JP_PATTERNS_PACKS')
    pext = load_js_obj(pext_js, 'window.MALPOP_JP_PATTERNS_EXT =')
    pext3 = load_pushed(pext3_js, 'MALPOP_JP_PATTERNS_PACKS')
    check('🧩 data-patterns-ext3k.js: pushed 1 pack · packId ext3k-1000 · 5 categories × 200 · ids pt-3001…pt-4000 · levels polite/travel/beginner',
          len(pext3) == 1 and pext3[0].get('packId') == 'ext3k-1000' and pext3[0].get('total') == 1000
          and [c['id'] for c in pext3[0]['categories']] == PAT_CATS
          and all(c['count'] == 200 and PAT_LEVEL[c['id']] == [x for x in pext3[0]['categories'] if x['id'] == c['id']][0]['level'] for c in pext3[0]['categories'])
          and [x['id'] for x in pext3[0]['items']] == [f'pt-{n}' for n in range(3001, 4001)]
          and all(PAT_LEVEL[x['cat']] == x['level'] and x['tier'] == 'pro' for x in pext3[0]['items']),
          (len(pext3), pext3[0].get('packId') if pext3 else None, len(pext3[0]['items']) if pext3 else 0))
    p3items = pext3[0]['items']
    pat_old_items = pbase['items'] + [x for p in ppacks for x in p['items']] + pext['items']
    all_p = pat_old_items + p3items
    old_pats = {norm(x['pattern']) for x in pat_old_items}
    old_exs = {norm(e['jp']) for x in pat_old_items for e in (x.get('examples') or [])}
    check('🧩 Patterns 4,000 static: 3,000 existing + 1,000 ext3k = 4,000 · ext3k 1,000 unique patterns/examples · 0 duplicates vs the 3,000 existing · 60 SAMPLE / 3,940 PRO',
          len(pat_old_items) == 3000 and len(all_p) == 4000
          and sum(1 for x in all_p if x['tier'] == 'sample') == 60 and sum(1 for x in all_p if x['tier'] == 'pro') == 3940
          and len({norm(x['pattern']) for x in p3items}) == 1000
          and len({norm(x['examples'][0]['jp']) for x in p3items}) == 1000
          and not [x['id'] for x in p3items if norm(x['pattern']) in old_pats or norm(x['examples'][0]['jp']) in old_exs],
          (len(pat_old_items), len(all_p), len({norm(x['pattern']) for x in p3items}), len({norm(x['examples'][0]['jp']) for x in p3items})))
    pbad = []
    for it in p3items:
        if not all(str(it.get(k, '')).strip() for k in ('id', 'level', 'cat', 'pattern', 'romaji', 'kana')): pbad.append(it['id'] + ':keys')
        for lg in LANGS:
            if not str(it['meaning'].get(lg, '')).strip(): pbad.append(it['id'] + ':meaning:' + lg)
            if not str(it['note'].get(lg, '')).strip(): pbad.append(it['id'] + ':note:' + lg)
            if not str(it['examples'][0]['t'].get(lg, '')).strip(): pbad.append(it['id'] + ':ex.t:' + lg)
        for k in ('jp', 'kana', 'romaji'):
            if not str(it['examples'][0].get(k, '')).strip(): pbad.append(it['id'] + ':ex:' + k)
        if re.search(r'[一-龯]', it['examples'][0]['kana']): pbad.append(it['id'] + ':ex.kana-kanji')
    check('🧩 Patterns ext3k fields: pattern·romaji·kana·meaning{10}·note{10}·examples{jp,kana,romaji,t{10}} complete on all 1,000 · kana pure kana',
          not pbad and 'undefined' not in pext3_js, pbad[:5])
    check('🧩 Patterns ext3k audit: 0 fake FREE wording · 0 adult wording', not banned_hits(pext3_js) and not ADULT.findall(pext3_js), banned_hits(pext3_js)[:3])

    # ── cross-tab duplicates vs 13,000 corpus (local only) ──
    corpus_path = '/workspace/work-jp-16k/existing_all_jp_norm.json'
    if os.path.exists(corpus_path) and args.target == 'local':
        existing_all_norm = set(json.load(open(corpus_path, encoding='utf-8')))
        cross_v = [x['id'] for x in v3items if norm(x['jp']) in existing_all_norm or norm(x['ex']['jp']) in existing_all_norm]
        cross_s = [x['id'] for x in s7items if norm(x['jp']) in existing_all_norm]
        cross_p = [x['id'] for x in p3items if norm(x['pattern']) in existing_all_norm or norm(x['examples'][0]['jp']) in existing_all_norm]
        check('🔁 Cross-tab duplicates: 0 new vocab words/examples, 0 new survival phrases, 0 new patterns/examples collide with the 13,000 existing items', not cross_v and not cross_s and not cross_p, (cross_v[:3], cross_s[:3], cross_p[:3]))

    # ═══════════════ BROWSER ═══════════════
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light')
        page = ctx.new_page()
        console_errors, page_errors, failed_requests = [], [], []
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))
        page.goto(page_url, wait_until='domcontentloaded')
        page.wait_for_selector('.kana-tile', timeout=30000)
        page.wait_for_function('window.MalPopJP && window.MalPopJP.vocabData().items.length === 7000', timeout=30000)
        page.wait_for_function('window.MalPopJP.survivalData().items.length === 3000', timeout=30000)
        page.wait_for_function('window.MalPopJP.patternData().items.length === 4000', timeout=30000)
        page.wait_for_function('window.MalPopJP.gsBuildIndex().length === 16000', timeout=30000)
        page.wait_for_timeout(400)
        boot = page.evaluate('''() => { const M = window.MalPopJP; const c = M.dataCounts(); const idx = M.gsBuildIndex(); const by = {}; idx.forEach(x => by[x.type] = (by[x.type]||0)+1);
          const lv = {}; M.patternData().items.forEach(x => lv[x.level] = (lv[x.level]||0)+1);
          const res = performance.getEntriesByType('resource').map(r => r.name);
          return { c, gs: idx.length, by, lv, tabs: M.TAB_IDS.length, vocCats: M.vocabData().cats.length, survCats: M.survivalData().cats.length,
                   uniqV: new Set(M.vocabData().items.map(x=>x.jp)).size, uniqS: new Set(M.survivalData().items.map(x=>x.jp)).size,
                   tabV: document.querySelector('#tab-vocab').innerText, tabS: document.querySelector('#tab-survival').innerText, tabP: document.querySelector('#tab-patterns').innerText,
                   hero: document.querySelector('#heroSub').innerText,
                   ext3Req: res.filter(r => r.indexOf('data-vocab-ext3k') !== -1).length,
                   p7Req: res.filter(r => r.indexOf('data-survival-pack7') !== -1).length,
                   pe3Req: res.filter(r => r.indexOf('data-patterns-ext3k') !== -1).length,
                   ext3Loaded: M.vocExt3Loaded(), surv2Loaded: M.survExt2Loaded(), pat3Loaded: M.patternsExt3Loaded(), wp: document.querySelector('.wp-txt').innerText }; }''')
        check('📚 Boot (lazy loaders done): Vocab 7,000 (50 cats · 500 SAMPLE / 6,500 PRO) · Survival 3,000 (29 cats · 216 / 2,784) · Patterns 4,000 (60 / 3,940 · beginner 1,734 · travel 1,133 · polite 1,133) · global search 16,000 · 15 tabs',
              boot['c']['voc'] == 7000 and boot['c']['vocS'] == 500 and boot['c']['vocP'] == 6500
              and boot['c']['surv'] == 3000 and boot['c']['survS'] == 216 and boot['c']['survP'] == 2784
              and boot['c']['pat'] == 4000 and boot['c']['patS'] == 60 and boot['c']['patP'] == 3940
              and boot['lv'] == PAT_LEVEL_COUNTS
              and boot['vocCats'] == 50 and boot['survCats'] == 29 and boot['uniqV'] == 7000 and boot['uniqS'] == 3000
              and boot['gs'] == 16000 and boot['by']['vocab'] == 7000 and boot['by']['survival'] == 3000 and boot['by']['patterns'] == 4000 and boot['tabs'] == 15
              and boot['ext3Loaded'] and boot['surv2Loaded'] and boot['pat3Loaded']
              and boot['ext3Req'] == 1 and boot['p7Req'] == 1 and boot['pe3Req'] == 1,
              {'voc': boot['c']['voc'], 'surv': boot['c']['surv'], 'pat': boot['c']['pat'], 'gs': boot['gs'], 'lv': boot['lv'], 'ext3Req': boot['ext3Req'], 'p7Req': boot['p7Req'], 'pe3Req': boot['pe3Req']})
        check('🏷️ Static labels live-updated: 「📚 Vocab (7,000)」 · 「🧳 Survival (3,000)」 · 「🧩 Patterns (4,000)」 · hero 「7,000 vocab」「3,000 survival」「4,000 patterns」 · wpText v2.7',
              '7,000' in boot['tabV'] and '3,000' in boot['tabS'] and '4,000' in boot['tabP']
              and '7,000 vocab' in boot['hero'] and '3,000 survival' in boot['hero'] and '4,000 patterns' in boot['hero'] and 'v2.7' in boot['wp'],
              (boot['tabV'], boot['tabS'], boot['tabP'], boot['hero'][:80], boot['wp']))

        # ── Vocab tab ──
        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(450)
        v1 = page.evaluate('''() => ({ mode: MalPopJP._vocFlash().mode, pills: document.querySelectorAll('#vocPills .pill').length, count: document.querySelector('#vocCount').innerText,
            hint: document.querySelector('#vocHint').innerText, cards: document.querySelectorAll('#vocList .voc-card').length, sub: document.querySelector('#panel-vocab .panel-head p').innerText,
            newPill: !!document.querySelector('#vocPills .pill[data-voc-cat="bank"]') && !!document.querySelector('#vocPills .pill[data-voc-cat="petcare"]') })''')
        check('📚 Vocab list: 52 pills (All + 50 categories + ⭐ Saved) · count 7,000 words · hint 500 SAMPLE · 6,500 PRO · 12 cards first page · sub “50 categories”',
              v1['mode'] == 'list' and v1['pills'] == 52 and '7,000' in v1['count'] and '500' in v1['hint'] and '6,500' in v1['hint'] and v1['cards'] == 12 and v1['newPill'] and '50 categories' in v1['sub'], v1)

        page.locator('#vocSearch').fill('口座名義'); page.wait_for_timeout(450)
        v2 = page.evaluate('''() => ({ id: document.querySelector('#vocList .voc-card').getAttribute('data-id'),
            jp: document.querySelector('#vocList .voc-card .jp-big').innerText, count: document.querySelector('#vocCount').innerText })''')
        check('🔎 Vocab search 「口座名義」 → new ext3k word vc3-bank-01 first hit', v2['id'] == 'vc3-bank-01' and v2['jp'] == '口座名義' and 'word' in v2['count'], v2)
        page.locator('#langSwitch .lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(350)
        ko_mean = page.evaluate("() => (document.querySelector('#vocList .voc-card .meaning') || {}).innerText || ''")
        page.locator('#langSwitch .lang-btn[data-lang="de"]').click(); page.wait_for_timeout(350)
        de_mean = page.evaluate("() => (document.querySelector('#vocList .voc-card .meaning') || {}).innerText || ''")
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(350)
        check('🌐 ext3k word meaning follows UI language (ko 「계좌 소유자 이름」 · de 「Name des Kontoinhabers」 — not English fallback)',
              ko_mean.strip() == '계좌 소유자 이름' and de_mean.strip() == 'Name des Kontoinhabers', (ko_mean, de_mean))
        page.locator('#vocSearchClear').click(); page.wait_for_timeout(350)

        # flashcard
        page.locator('#vocModeFlash').click(); page.wait_for_timeout(500)
        f0 = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, max: document.querySelector('#vocFlashProg').getAttribute('aria-valuemax') })''')
        check('🃏 Flashcard mode: «1 / 7000» · progressbar max 7000', f0['count'] == '1 / 7000' and f0['max'] == '7000', f0)
        page.locator('#vocPills .pill[data-voc-cat="bank"]').click(); page.wait_for_timeout(450)
        cf = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, max: document.querySelector('#vocFlashProg').getAttribute('aria-valuemax'),
            jp: document.querySelector('.vcf-front .vcf-jp').innerText, id: window.MalPopJP.vocFlashItems()[0].id, n: window.MalPopJP.vocFlashItems().length })''')
        check('🏷️ New category filter (🏦 Banking & Transfers) on flashcard: «1 / 100» · max 100 · first card 口座名義 (vc3-bank-01)', cf['count'] == '1 / 100' and cf['max'] == '100' and cf['jp'] == '口座名義' and cf['id'] == 'vc3-bank-01' and cf['n'] == 100, cf)
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(300)
        page.locator('#vocModeList').click(); page.wait_for_timeout(300)

        # Pro lock intact
        page.locator('#vocSearch').fill('銀行カード'); page.wait_for_timeout(450)
        lock = page.evaluate('''() => { const c = document.querySelector('#vocList .voc-card[data-id="vc3-bank-06"]'); return c ? { locked: c.classList.contains('is-locked'), hasLockRow: !!c.querySelector('.lock-row') } : null; }''')
        if lock and lock['hasLockRow']:
            page.click('#vocList .voc-card[data-id="vc3-bank-06"] .lock-row'); page.wait_for_timeout(250)
        pro_open = page.evaluate("!document.getElementById('proModal').hidden")
        try:
            page.click('#proCloseBtn'); page.wait_for_timeout(200)
        except Exception:
            pass
        check('🔒 Pro lock intact: PRO ext3k word (vc3-bank-06) is-locked with lock-row → opens Pro modal → closes', lock and lock['locked'] and lock['hasLockRow'] and pro_open, (lock, pro_open))
        page.locator('#vocSearchClear').click(); page.wait_for_timeout(300)

        # ── Survival tab ──
        page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(500)
        s1 = page.evaluate('''() => ({ pills: document.querySelectorAll('#survPills .pill').length, count: document.querySelector('#survCount').innerText, hint: document.querySelector('#survHint').innerText,
            cards: document.querySelectorAll('#survList .surv-card').length, newPill: !!document.querySelector('#survPills .pill[data-surv-cat="beach"]') && !!document.querySelector('#survPills .pill[data-surv-cat="camp"]'),
            sub: document.querySelector('#panel-survival .panel-head p').innerText, title: document.querySelector('#panel-survival .panel-head h2').innerText })''')
        check('🧳 Survival tab: 31 pills (All + 29 situations + ⭐ Saved) · count 3,000 phrases · hint 216 / 2,784 · title & sub “29 real-life situations · 3,000”',
              s1['pills'] == 31 and '3,000' in s1['count'] and '216' in s1['hint'] and '2,784' in s1['hint'] and s1['newPill'] and '29 real-life situations' in s1['sub'] and '3,000' in s1['title'], s1)
        page.locator('#survPills .pill[data-surv-cat="beach"]').click(); page.wait_for_timeout(450)
        s2 = page.evaluate('''() => { const cards = Array.from(document.querySelectorAll('#survList .surv-card')); return { count: document.querySelector('#survCount').innerText, n: cards.length,
            first: cards[0].getAttribute('data-id'), firstJp: (cards[0].querySelector('.jp-big') || {}).innerText || '', firstLocked: cards[0].classList.contains('is-locked'),
            fifthLocked: cards[4].classList.contains('is-locked'), sixthLocked: cards[5].classList.contains('is-locked'), sixthId: cards[5].getAttribute('data-id'),
            firstKana: (cards[0].querySelector('.kana-line') || {}).innerText || '', firstRom: (cards[0].querySelector('.phonetic') || {}).innerText || '',
            firstMean: (cards[0].querySelector('.meaning') || {}).innerText || '' }; }''')
        check('🏖️ Survival category 🏖️ Beach & Swimming: 100 phrases · first sv7-beach-01 遊泳区域はどこですか (🔓 sample) + kana/romaji/meaning · 5th sample unlocked · 6th locked (Pro)',
              '100' in s2['count'] and s2['n'] == 12 and s2['first'] == 'sv7-beach-01' and s2['firstJp'] == '遊泳区域はどこですか。' and not s2['firstLocked'] and not s2['fifthLocked'] and s2['sixthLocked'] and s2['sixthId'] == 'sv7-beach-06'
              and s2['firstKana'] and s2['firstRom'] and 'swimming' in s2['firstMean'].lower(), s2)
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(300)

        # ── Patterns tab ──
        page.locator('#modeTabs [data-tab="patterns"]').click(); page.wait_for_timeout(500)
        p1 = page.evaluate('''() => { const pills = Array.from(document.querySelectorAll('#patPills .pill')).map(b => b.innerText);
            return { pills, count: document.querySelector('#patCount').innerText, hint: document.querySelector('#patHint').innerText, cards: document.querySelectorAll('#patList .pat-card').length,
                     sub: document.querySelector('#panel-patterns .panel-head p').innerText }; }''')
        check('🧩 Patterns tab: 4 pills (All 4,000 · Beginner 1734 · Travel 1133 · Polite 1133) · count 4,000 patterns · hint 60 / 3,940 · 10 cards first page',
              len(p1['pills']) == 4 and any('4,000' in x for x in p1['pills']) and any('1734' in x for x in p1['pills']) and any('1133' in x for x in p1['pills'])
              and '4,000' in p1['count'] and '60' in p1['hint'] and '3,940' in p1['hint'] and p1['cards'] == 10, p1)
        page.locator('#patSearch').fill('見積書を確認していただけますか'); page.wait_for_timeout(450)
        p2 = page.evaluate('''() => { const c = document.querySelector('#patList .pat-card'); return { id: c ? c.getAttribute('data-id') : null, txt: c ? c.innerText.slice(0, 120) : '', count: document.querySelector('#patCount').innerText }; }''')
        check('🔎 Patterns search 「見積書を確認していただけますか」 → new ext3k pattern pt-3001 (work · polite)', p2['id'] == 'pt-3001' and '見積書を確認' in p2['txt'] and 'pattern' in p2['count'], p2)
        page.locator('#patSearchClear').click(); page.wait_for_timeout(300)

        # ── Global search 16,000 ──
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(350)
        page.locator('#gSearchInput').fill('口座名義'); page.wait_for_timeout(600)
        gs = page.evaluate('''() => ({ count: document.querySelector('#gsCount').innerText.trim(), voc: document.querySelectorAll('.gs-group[data-gs-group="vocab"] .gs-card').length,
            firstId: (document.querySelector('.gs-group[data-gs-group="vocab"] .gs-card') || {}).getAttribute ? document.querySelector('.gs-group[data-gs-group="vocab"] .gs-card').getAttribute('data-gs-id') : null,
            total: MalPopJP.gsSearch('口座名義').total })''')
        page.locator('.gs-group[data-gs-group="vocab"] .gs-jump-btn').first.click(); page.wait_for_timeout(900)
        gj = page.evaluate('''() => ({ tab: MalPopJP.state.tab, flashId: (document.querySelector('.voc-card.gs-flash') || {}).getAttribute ? document.querySelector('.voc-card.gs-flash').getAttribute('data-id') : null, hidden: document.querySelector('#searchModal').hidden })''')
        check('🔍 Search 「口座名義」 → Vocab hit vc3-bank-01 (new ext3k) → one-tap jump lands on the Vocab card flashed', gs['voc'] >= 1 and gs['firstId'] == 'vc3-bank-01' and gj['tab'] == 'vocab' and gj['flashId'] == 'vc3-bank-01' and gj['hidden'], (gs, gj))
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(300)
        page.locator('#gSearchInput').fill('遊泳区域'); page.wait_for_timeout(600)
        gs2 = page.evaluate('''() => ({ surv: Array.from(document.querySelectorAll('.gs-group[data-gs-group="survival"] .gs-card')).map(x => x.getAttribute('data-gs-id')),
            total: MalPopJP.gsSearch('遊泳区域').total })''')
        check('🔍 Search 「遊泳区域」 → new Survival pack7 hit (sv7-beach-01) appears in results', any(x and x.startswith('sv7-beach') for x in gs2['surv']), gs2)
        page.locator('#gSearchInput').fill('見積書を確認していただけますか'); page.wait_for_timeout(600)
        gs3 = page.evaluate('''() => ({ pats: Array.from(document.querySelectorAll('.gs-group[data-gs-group="patterns"] .gs-card')).map(x => x.getAttribute('data-gs-id')),
            total: MalPopJP.gsSearch('見積書を確認していただけますか').total, idx: MalPopJP.gsBuildIndex().length })''')
        page.keyboard.press('Escape'); page.wait_for_timeout(250)
        check('🔍 Search index 16,000 · 「見積書を確認していただけますか」 → patterns hit pt-3001 (new ext3k)', gs3['idx'] == 16000 and any(x == 'pt-3001' for x in gs3['pats']), gs3)

        # ── 🔊 MP3-first 357 preserved (157 + 200 core-200) ──
        mp3 = page.evaluate('''async () => {
            const map = MalPopJP.sampleAudioMap; const urls = Array.from(new Set(Object.values(map)));
            const out = await Promise.all(urls.map(async u => { try { const r = await fetch('audio/sample/' + u, { cache: 'no-store' }); const b = await r.blob(); return [u, r.status, b.size]; } catch (e) { return [u, 'ERR', 0]; } }));
            const firstKey = Object.keys(map)[0];
            return { keys: Object.keys(map).length, urls: urls.length, badN: out.filter(x => x[1] !== 200 || x[2] < 1000).length, bad: out.filter(x => x[1] !== 200).slice(0, 3),
                     mapped: MalPopJP.sampleAudioFor(firstKey) || null };
        }''')
        check('🔊 SAMPLE MP3 intact: sampleAudioMap 357 keys → 357 unique audio/sample/*.mp3 · every file HTTP 200 (>1 KB) · 0 bad (157 legacy + 200 core-200)',
              mp3['keys'] == 357 and mp3['urls'] == 357 and mp3['badN'] == 0 and mp3['mapped'] and mp3['mapped'].endswith('.mp3'), mp3)

        # TTS stub (records utterances; getVoices fakeable)
        tts_stub = '''() => {
          window.__spoken = []; window.__voices = [];
          window.SpeechSynthesisUtterance = function (text) { this.text = text; this.lang = ''; this.rate = 1; this.pitch = 1; this.voice = null; this.onend = null; this.onerror = null; };
          var syn = window.speechSynthesis;
          syn.getVoices = function () { return window.__voices; };
          syn.cancel = function () {};
          syn.speak = function (u) { window.__spoken.push({ text: u.text, lang: u.lang, rate: u.rate, voice: u.voice ? u.voice.name : null }); setTimeout(function () { try { u.onend && u.onend(); } catch (e) {} }, 20); };
        }'''
        page.evaluate(tts_stub)

        # MP3-first click on a mapped sample card (vc-food-01 「こんにちは」? use its exact jp) → no speechSynthesis call
        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(350)
        mapped_jp = page.evaluate('''() => { const it = MalPopJP.vocabData().items.find(x => MalPopJP.sampleAudioFor(x.jp)); return it ? { id: it.id, jp: it.jp, url: MalPopJP.sampleAudioFor(it.jp) } : null; }''')
        page.evaluate("window.__spoken.length = 0; document.querySelector('#toast').textContent = '';")
        page.evaluate('(t) => MalPopJP.speak(t, 1)', mapped_jp['jp'])
        page.wait_for_timeout(300)
        mp3a = page.evaluate('''() => ({ state: MalPopJP._sampleAudioState(), spoken: window.__spoken.length, toast: document.querySelector('#toast').textContent })''')
        check('🔊 MP3-first playback intact: speak(「%s」) → <audio> %s (src set, rate 1.0) · no speechSynthesis call (spoken 0) · no toast' % (mapped_jp['jp'], mapped_jp['url']),
              mapped_jp['url'] in mp3a['state']['src'] and mp3a['spoken'] == 0 and mp3a['toast'] == '', (mapped_jp, mp3a))

        # ── smart voice selection (fake getVoices injection) ──
        vsel = page.evaluate('''() => {
          const F1 = [{lang:'ja-JP',name:'Japanese JP compact',localService:true},{lang:'ja-JP',name:'Kyoko (Enhanced)',localService:true},{lang:'ja',name:'Google 日本語',localService:false}];
          const F2 = [{lang:'ja',name:'Google 日本語',localService:false},{lang:'en-US',name:'Samantha (Enhanced)',localService:true}];
          const F3 = [{lang:'ja-JP',name:'eSpeak Japanese',localService:true},{lang:'ja-JP',name:'Microsoft Nanami Natural',localService:false}];
          const F4 = [{lang:'ja-JP',name:'Japanese JP compact',localService:true},{lang:'en-US',name:'Alex',localService:true}];
          const F5 = [{lang:'ja-JP',name:'eSpeak',localService:true},{lang:'ja-JP',name:'Otoya',localService:true}];
          const F6 = [{lang:'ja-JP',name:'Google 日本語',localService:false},{lang:'ja-JP',name:'Kyoko',localService:true}];
          const pick = (vs, lang) => { window.__voices = vs; MalPopJP.resetVoiceCache(); const v = MalPopJP.voiceFor(lang); return v ? v.name : null; };
          const r1 = pick(F1, 'ja-JP'), r2 = pick(F2, 'ja-JP'), r3 = pick(F3, 'ja-JP'), r4 = pick(F4, 'ja-JP'), r5 = pick(F5, 'ja-JP'), r6 = pick(F6, 'ja-JP');
          window.__voices = F1; MalPopJP.resetVoiceCache(); window.__spoken.length = 0;
          MalPopJP.speak('これは登録されていないテスト用の文章です。', 1);
          const talk = window.__spoken[0] ? window.__spoken[0].voice : null;
          const talkLang = window.__spoken[0] ? window.__spoken[0].lang : null;
          return { r1, r2, r3, r4, r5, r6, talk, talkLang };
        }''')
        check('🎙️ Smart voice picker (fake getVoices): exact ja-JP Enhanced beats exact compact · ja fallback Google 日本語 · Natural beats eSpeak · compact beats non-ja · Otoya beats eSpeak · Google online beats plain Kyoko (+6) · speak() assigns chosen voice with lang ja-JP',
              vsel['r1'] == 'Kyoko (Enhanced)' and vsel['r2'] == 'Google 日本語' and vsel['r3'] == 'Microsoft Nanami Natural'
              and vsel['r4'] == 'Japanese JP compact' and vsel['r5'] == 'Otoya' and vsel['r6'] == 'Google 日本語'
              and vsel['talk'] == 'Kyoko (Enhanced)' and vsel['talkLang'] == 'ja-JP', vsel)

        # ── no-voice toast once per session ──
        nv = page.evaluate('''() => {
          window.__voices = []; MalPopJP.resetVoiceCache();
          const el = document.querySelector('#toast'); el.textContent = '';
          try { sessionStorage.removeItem('malpop_jp_tts_novoice_v1'); } catch (e) {}
          MalPopJP.speak('これは音声のない環境を試すための未登録の文章です。', 1);
          const first = el.textContent; const flag = sessionStorage.getItem('malpop_jp_tts_novoice_v1');
          el.textContent = '';
          MalPopJP.speak('もう一度ためすための別の未登録の文章です。', 1);
          const second = el.textContent;
          return { first, flag, second };
        }''')
        check('🔇 No voice (getVoices → []): first speak shows ttsNoVoice toast 「No voice is available on this device…」 once · sessionStorage flag malpop_jp_tts_novoice_v1 = 1 · second speak → no second toast',
              nv['first'].startswith('No voice is available on this device') and nv['flag'] == '1' and nv['second'] == '', nv)
        # ttsNoVoice strings in all 10 UI languages
        page.evaluate("MalPopJP.setLang('ko')")
        i18n_nv = page.evaluate('''() => { const out = {}; ['en','ko','zh','es','vi','th','fr','de','id','pt'].forEach(l => { out[l] = MalPopJP.I18N[l].ttsNoVoice || ''; }); return out; }''')
        check('🌐 ttsNoVoice toast strings exist in all 10 UI languages (non-empty)', all(str(v).strip() for v in i18n_nv.values()) and len(i18n_nv) == 10, i18n_nv['ko'])
        page.evaluate("() => { MalPopJP.setLang('en'); window.__voices = [{lang:'ja-JP',name:'Kyoko (Enhanced)',localService:true}]; MalPopJP.resetVoiceCache(); }")
        page.wait_for_timeout(200)

        # ── overflow: 390×844 every language (vocab list + survival + patterns) ──
        ov_bad = []
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(150)
            for tab in ('vocab', 'survival', 'patterns'):
                page.locator(f'#modeTabs [data-tab="{tab}"]').click(); page.wait_for_timeout(220)
                o = overflow(page)
                if o['sw'] > o['iw'] + 1: ov_bad.append((lg, tab, o))
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(200)
        check('📱 Mobile 390×844: horizontal overflow 0 — Vocab list + Survival + Patterns in all 10 languages', not ov_bad, ov_bad[:3])

        # ── regression shell ──
        reg = page.evaluate('''() => ({ kana: document.querySelectorAll('.kana-tile').length, notranslate: !!document.querySelector('meta[name="google"][content="notranslate"]'), pill: document.querySelectorAll('#langSwitch .lang-btn').length,
            cream: getComputedStyle(document.body).backgroundColor, tabs: document.querySelectorAll('#modeTabs .mode-tab').length, tel: document.querySelectorAll('#emgBar a[href^="tel:"]').length, klook: document.querySelectorAll('.klook-bar').length,
            klookHref: (document.querySelector('.klook-btn') || {}).href || '', styles: document.querySelectorAll('link[rel="stylesheet"]').length,
            ext3Tag: !!document.querySelector('script[src*="data-vocab-ext3k"]'), pack7Tag: !!document.querySelector('script[src*="data-survival-pack7"]'), pe3Tag: !!document.querySelector('script[src*="data-patterns-ext3k"]') })''')
        check('v2.6 regression: 92 kana tiles · notranslate meta · 10 language buttons · 15 tabs · cream bg · tel: ×5 · Klook ×3 (affiliate href) · lazy loaders injected (not tagged)',
              reg['kana'] == 92 and reg['notranslate'] and reg['pill'] == 10 and reg['tabs'] == 15 and reg['cream'] in ('rgb(251, 245, 234)', 'rgb(255, 251, 244)', 'rgb(244, 236, 221)')
              and reg['tel'] == 5 and reg['klook'] == 3 and reg['klookHref'] == KLOOK_URL and reg['ext3Tag'] and reg['pack7Tag'] and reg['pe3Tag'], reg)

        # ── desktop 1280×900 ──
        page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(350)
        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(300)
        page.locator('#vocModeFlash').click(); page.wait_for_timeout(350)
        od = overflow(page); desk = page.evaluate('''() => ({ count: document.querySelector('#vocFlashCount').innerText, jp: document.querySelector('.vcf-front .vcf-jp').innerText, maxW: getComputedStyle(document.querySelector('.vcf-scene')).maxWidth })''')
        check('🖥️ Desktop 1280×900: overflow 0 · flashcard visible · deck 1 / 7000 · scene max-width 560px', od['sw'] <= od['iw'] and desk['count'] == '1 / 7000' and desk['maxW'] == '560px', (od, desk))
        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)
        page.locator('#vocModeList').click(); page.wait_for_timeout(200)

        # ── console / page errors ──
        check('Console errors 0 · Page errors 0 · Failed requests 0', len(console_errors) == 0 and len(page_errors) == 0 and len(failed_requests) == 0,
              (console_errors[:2], page_errors[:2], failed_requests[:2]))
        sq = page.evaluate('''() => { try { return typeof window.MalPopJP.vocExt3Loaded === 'function' && window.MalPopJP.vocExt3Loaded() && window.MalPopJP.survExt2Loaded() && window.MalPopJP.patternsExt3Loaded() && document.documentElement.scrollWidth <= window.innerWidth; } catch (e) { return false; } }''')
        check('🔒 Final state sanitized: ext3k + pack7 + patterns-ext3k loaded · no horizontal overflow after tests', sq, '')

        # ── live proof screenshot composite ──
        if not args.no_shot and not console_errors and not page_errors:
            try:
                page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(200)
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(300)
                s_top = os.path.join(LIVE_SHOTS, 'top.png'); page.screenshot(path=s_top)
                # Vocab 7,000 — new category 🏦 Banking & Transfers (ext3k)
                page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(350)
                page.locator('#vocModeList').click(); page.wait_for_timeout(250)
                page.locator('#vocPills .pill[data-voc-cat="bank"]').click(); page.wait_for_timeout(350)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#vocList'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_voc = os.path.join(LIVE_SHOTS, 'vocab_bank.png'); page.screenshot(path=s_voc)
                # Search 16,000 — 口座名義
                page.locator('#globalSearchBtn').click(); page.wait_for_timeout(250)
                page.locator('#gSearchInput').fill('口座名義'); page.wait_for_timeout(550)
                s_gs = os.path.join(LIVE_SHOTS, 'search.png'); page.screenshot(path=s_gs)
                page.locator('#gSearchInput').fill('遊泳区域'); page.wait_for_timeout(550)
                s_gs2 = os.path.join(LIVE_SHOTS, 'search_surv.png'); page.screenshot(path=s_gs2)
                page.keyboard.press('Escape'); page.wait_for_timeout(250)
                # Survival 3,000 — 🏖️ Beach & Swimming (pack7)
                page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(350)
                page.locator('#survPills .pill[data-surv-cat="beach"]').click(); page.wait_for_timeout(400)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#survList'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_surv = os.path.join(LIVE_SHOTS, 'survival_beach.png'); page.screenshot(path=s_surv)
                # Patterns 4,000 — search 見積書を確認していただけますか → pt-3001
                page.locator('#modeTabs [data-tab="patterns"]').click(); page.wait_for_timeout(350)
                page.locator('#patSearch').fill('見積書を確認していただけますか'); page.wait_for_timeout(500)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#patList'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_pat = os.path.join(LIVE_SHOTS, 'patterns_work.png'); page.screenshot(path=s_pat)
                page.locator('#patSearchClear').click(); page.wait_for_timeout(250)
                # desktop 1280×900 flashcard
                page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(300)
                page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(300)
                page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(300)
                page.locator('#vocModeFlash').click(); page.wait_for_timeout(350)
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(250)
                s_desk = os.path.join(LIVE_SHOTS, 'desktop.png'); page.screenshot(path=s_desk)
                page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)

                from PIL import Image, ImageDraw, ImageFont
                try:
                    font_s = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 16)
                except Exception:
                    font_s = ImageFont.load_default()
                cells = [('TOP · v2.7 · 15 tabs · 7,000 / 3,000 / 4,000', s_top),
                         ('Vocab 7,000 · Banking & Transfers (ext3k)', s_voc),
                         ('Search 16,000 · 口座名義 → vc3-bank-01', s_gs),
                         ('Search 遊泳区域 → pack7 survival', s_gs2),
                         ('Survival 3,000 · Beach & Swimming (pack7)', s_surv),
                         ('Patterns 4,000 · 見積書 → pt-3001 (ext3k)', s_pat)]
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
                dr.text((14, 7), 'jp.malpop.com · v2.7 · LIVE · Vocab 7,000 · Survival 3,000 · Patterns 4,000 · Search 16,000', font=font_s, fill=(251, 245, 234))
                y = hdr
                for r in (row1, row2):
                    x = 8
                    for cap, im in r:
                        dr.text((x + 4, y + 4), _plain(cap), font=font_s, fill=(21, 36, 63)); out.paste(im, (x, y + cap_h)); x += cw + 8
                    y += max(i.height for _, i in r) + cap_h
                dr.text((16, y + 8), 'Desktop 1280×900 · Vocab 7,000 (50 categories) · 3D swipe flashcard · Search 16,000 items · smart TTS voice picker', font=font_s, fill=(21, 36, 63))
                out.paste(imd, (16, y + 32)); out.save(args.out)
                check('Proof screenshot saved: ' + args.out, os.path.exists(args.out) and os.path.getsize(args.out) > 100000, os.path.getsize(args.out) if os.path.exists(args.out) else 0)
            except Exception as e:
                check('Proof screenshot saved: ' + args.out, False, repr(e)[:200])
        browser.close()
    if args.target == 'local':
        srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok); total = len(results)
    tag = 'LIVE' if args.target == 'live' else 'LOCAL'
    print(f'\n==== MalPop Japanese v2.7 {tag} QA: {passed}/{total} PASS ====')
    with open(os.path.join(OUTDIR, f'verify_v27_{tag.lower()}_result.txt'), 'w', encoding='utf-8') as fh:
        fh.write(f'MalPop Japanese v2.7 {tag} QA · {passed}/{total} PASS\n')
        for n, ok, d in results:
            fh.write(('PASS ' if ok else 'FAIL ') + n + (' — ' + str(d) if d != '' else '') + '\n')
    sys.exit(0 if passed == total else 1)


if __name__ == '__main__':
    main()
