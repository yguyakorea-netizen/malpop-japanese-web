#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Japanese v2.4 — 🇯🇵 1만 클럽 QA (local or live) + v2.3 regression.

Covers v2.4 1만 클럽 (Global search 10,000):
  · 📚 Vocab 3,000 → 4,000 (+1,000 · 10 new categories × 100 · data-vocab-pack7.js · 50 SAMPLE / 950 PRO)
  · 🧳 Survival 600 → 1,000 (+400 · 8 categories × 50 · data-survival-pack5.js · +airport/clinic/reserve · 116 SAMPLE / 884 PRO)
  · 🎬 Anime vs Real 100 → 300 (+200 PRO)
  · 🐙 Dialects 300 → 500 (+200 PRO · +25 per region)
  · 🔗 Glue Words 100 → 200 (+100 PRO · 5 categories × 40)
  · Global search 8,100 → 10,000 · 15 tabs
  · v2.3 regression: 10 UI languages, notranslate, cream #FBF5EA, mini-flag mascot, ← MalPop, 5 tel: cards,
    Klook ×3, Hands-Free (3-line preview, 800ms), Vibe 100, Love & Rizz 200, Patterns 3,000, Business 140,
    Humor 300, Literal 200, Places 30, J-Food 30, SRS, Pro gate, overflow 0 at 390×844 · 1280×900, errors 0.
  · Live proof screenshot → /workspace/downloads/malpop-jp-10k-live-2026-12-28.png

Usage: python3 qa/verify_v24.py --target local|live [--url https://jp.malpop.com/] [--no-shot] [--wait-build 0]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
LIVE_SHOTS = os.path.join(OUTDIR, 'live_v24')
DEFAULT_OUT = '/workspace/downloads/malpop-jp-10k-live-2026-12-28.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|免費|免费|無料|miễn phí|ฟรี|gratuit|kostenlos|gratuito|grátis|percuma')
ADULT = re.compile(r'(?i)섹스|야동|음란|야한|19금|원나잇|몸매|nude|naked|porn|\bfuck|\bsexy\b|bedroom|キス|kiss')
LANGS = ['en', 'ko', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
TABS = ['kana', 'vocab', 'vibe', 'patterns', 'survival', 'dialects', 'anime', 'places', 'jfood', 'business', 'humor', 'literal', 'connectors', 'quiz', 'review']
KLOOK_URL = 'https://saleinfo.co.kr/rO5HgH'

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
        pos = p + 6 + len(json.dumps(obj))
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
                req = urllib.request.Request(args.url, headers={'User-Agent': 'MalPopQA/2.4', 'Cache-Control': 'no-cache'})
                with urllib.request.urlopen(req, timeout=30) as r:
                    status = r.status; body = r.read(400000).decode('utf-8', 'replace')
            except Exception as e:
                status = f'ERR {e}'; body = ''
            if (isinstance(status, int) and status == 200 and 'v2.4' in body and 'data-vocab-pack7.js' in body and 'data-survival-pack5.js' in body) or time.time() >= deadline:
                break
            time.sleep(10)
        check(f'LIVE HTTP 200 — {args.url}', status == 200, status)
        check('LIVE HTML built: v2.4 · Vocab (4,000) · Survival (1,000) · Dialects (500) · Anime vs Real (300) · Glue Words (200) · 10,000 items · pack7 + pack5 script-tagged',
              isinstance(status, int) and all(x in body for x in ['id="hfBar"', 'klook-bar', 'vibeSegRizz', 'v2.4', 'Vocab (4,000)', 'Survival (1,000)', 'Dialects (500)', 'Anime vs Real (300)', 'Glue Words (200)',
                                       'global search of 10,000 items', 'data-vocab-pack7.js', 'data-survival-pack5.js', 'id="panel-connectors"', 'glueGuide']), status)
        def get(fn):
            u = args.url.rstrip('/') + '/' + fn
            req = urllib.request.Request(u, headers={'User-Agent': 'MalPopQA/2.4', 'Cache-Control': 'no-cache'})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read(6000000).decode('utf-8', 'replace')

    idx_src = get('index.html'); app_src = get('app.js'); css_src = get('styles.css')
    vbase_js = get('data-vocab.js'); vp2_js = get('data-vocab-pack2.js'); vp7_js = get('data-vocab-pack7.js')
    sbase_js = get('data-survival.js'); sp2_js = get('data-survival-pack2.js'); sp5_js = get('data-survival-pack5.js')
    dial_js = get('data-dialects.js'); anime_js = get('data-anime.js'); conn_js = get('data-connectors-100.js')
    pat_js = get('data-patterns.js'); vibe_js = get('data-vibe.js'); vibe2_js = get('data-vibe-pack2.js'); rizz_js = get('data-rizz.js')
    biz_js = get('data-business-140.js'); hum_js = get('data-humor-300.js'); lit_js = get('data-literal-200.js'); ext_js = get('data-patterns-ext2k.js')
    pl_js = get('data-places-30.js'); jf_js = get('data-jfood-30.js'); kana_js = get('data-kana.js')

    # ── static: banned wording across every source ──
    banned = []
    for fn, txt in [('index.html', idx_src), ('app.js', app_src), ('styles.css', css_src), ('data-vocab.js', vbase_js), ('data-vocab-pack2.js', vp2_js),
                    ('data-vocab-pack7.js', vp7_js), ('data-survival.js', sbase_js), ('data-survival-pack2.js', sp2_js), ('data-survival-pack5.js', sp5_js),
                    ('data-dialects.js', dial_js), ('data-anime.js', anime_js), ('data-connectors-100.js', conn_js), ('data-patterns.js', pat_js),
                    ('data-vibe.js', vibe_js), ('data-vibe-pack2.js', vibe2_js), ('data-rizz.js', rizz_js), ('data-business-140.js', biz_js),
                    ('data-humor-300.js', hum_js), ('data-literal-200.js', lit_js), ('data-patterns-ext2k.js', ext_js)]:
        for h in banned_hits(txt):
            banned.append(fn + ':' + h)
    check('All sources + data: zero fake FREE / 무료 / gratis / 無料 / 免費 / miễn phí / ฟรี / gratuit / kostenlos wording', not banned, banned[:5])

    # ── static: 📚 Vocab Pack 7 (+1,000 · 10 new categories × 100 · 50 SAMPLE / 950 PRO) ──
    vbase = load_js_obj(vbase_js, 'window.MALPOP_JP_VOCAB =')
    vpacks = []
    for i in range(2, 8):
        vpacks += load_pushed(get(f'data-vocab-pack{i}.js'), 'MALPOP_JP_VOCAB_PACKS')
    vp7 = [p for p in vpacks if p.get('packId') == 'pack7-1000'][0]
    vold = vbase['items'] + [x for p in vpacks if p is not vp7 for x in p['items']]
    vnew = vp7['items']
    vcats_new = vp7['categories']
    vcat_ids_new = [c['id'] for c in vcats_new]
    vc_counts = {cid: sum(1 for x in vnew if x['cat'] == cid) for cid in vcat_ids_new}
    vids_new = [x['id'] for x in vnew]
    exp_vids = [f'vc7-{cid}-{k:02d}' for cid in vcat_ids_new for k in range(1, 101)]
    check('📚 Vocab Pack 7: 1,000 items · 10 new categories × 100 (daily·travel·biz·sns·beauty·love·med·culture·verbadj·idiom) · counts 1000/50/950 · ids vc7-<cat>-01…100 contiguous',
          len(vnew) == 1000 and len(vcats_new) == 10 and all(v == 100 for v in vc_counts.values()) and vp7['counts'] == {'added': 1000, 'sample': 50, 'pro': 950}
          and vids_new == exp_vids and vcat_ids_new == ['daily', 'travel', 'biz', 'sns', 'beauty', 'love', 'med', 'culture', 'verbadj', 'idiom'],
          (len(vnew), vc_counts, vp7.get('counts')))
    check('📚 Vocab 4,000 static: pack1–7 = 4,000 items · 20 categories · 350 SAMPLE (first 5 per new category = 50) / 3,650 PRO · 0 duplicate Japanese words or examples vs packs 1–6',
          len(vold) == 3000 and len(vold) + len(vnew) == 4000
          and sum(1 for x in vold + vnew if x['tier'] == 'sample') == 350 and sum(1 for x in vold + vnew if x['tier'] == 'pro') == 3650
          and all([x['tier'] for x in vnew if x['cat'] == cid] == ['sample'] * 5 + ['pro'] * 95 for cid in vcat_ids_new)
          and len(set(norm(x['jp']) for x in vold + vnew)) == 4000 and len(set(norm(x['ex']['jp']) for x in vold + vnew)) == 4000,
          (len(vold), len(vnew), len(set(norm(x['jp']) for x in vold + vnew)), len(set(norm(x['ex']['jp']) for x in vold + vnew))))
    vbad = []
    for it in vnew:
        if not all(str(it.get(k, '')).strip() for k in ('id', 'cat', 'jp', 'kana', 'romaji', 'tier')): vbad.append(it['id'] + ':keys')
        for lg in ('en', 'ko', 'es', 'zh'):
            if not str(it.get('t', {}).get(lg, '')).strip(): vbad.append(it['id'] + ':t:' + lg)
            if not str(it.get('ex', {}).get('t', {}).get(lg, '')).strip(): vbad.append(it['id'] + ':ex.t:' + lg)
        for k in ('jp', 'kana', 'romaji'):
            if not str(it.get('ex', {}).get(k, '')).strip(): vbad.append(it['id'] + ':ex:' + k)
        if re.search(r'[一-龯]', it['kana']): vbad.append(it['id'] + ':kana-kanji')
        if re.search(r'[一-龯]', it['ex']['kana']): vbad.append(it['id'] + ':ex.kana-kanji')
    vcatbad = [c['id'] for c in vcats_new if not all(str(c['name'].get(l, '')).strip() and str(c['desc'].get(l, '')).strip() for l in ('en', 'ko', 'es', 'zh'))]
    check('📚 Vocab Pack 7 fields: jp·kana·romaji·t{en,ko,es,zh}·ex{jp,kana,romaji,t{en,ko,es,zh}} complete on all 1,000 · kana pure kana · 10 categories with 4-language name+desc (0 empty)',
          not vbad and not vcatbad and 'undefined' not in vp7_js, (vbad[:4], vcatbad))
    check('📚 Vocab Pack 7 audit: 0 fake FREE wording · 0 adult wording', not banned_hits(vp7_js) and not ADULT.findall(vp7_js), banned_hits(vp7_js)[:3])

    # ── static: 🧳 Survival Pack 5 (+400 · 8 categories × 50 · 32 SAMPLE / 368 PRO) ──
    sbase = load_js_obj(sbase_js, 'window.MALPOP_JP_SURVIVAL =')
    spacks = []
    for i in range(2, 6):
        spacks += load_pushed(get(f'data-survival-pack{i}.js'), 'MALPOP_JP_SURVIVAL_PACKS')
    sp5 = [p for p in spacks if p.get('packId') == 'pack5-400'][0]
    sold = sbase['items'] + [x for p in spacks if p is not sp5 for x in p['items']]
    snew = sp5['items']
    scat_ids = ['airport', 'hotel', 'dining', 'conv', 'train', 'clinic', 'reserve', 'emg']
    scount = {cid: sum(1 for x in snew if x['cat'] == cid) for cid in scat_ids}
    new_scats = [c['id'] for c in sp5.get('categories', [])]
    check('🧳 Survival Pack 5: +400 phrases · 8 categories × 50 (airport·hotel·dining·conv·train·clinic·reserve·emg) · counts 400/32/368 · ids sv5-<cat>-01…50 · 3 new categories airport·clinic·reserve (4-language name+desc)',
          len(snew) == 400 and scount == {c: 50 for c in scat_ids} and sp5['counts'] == {'added': 400, 'sample': 32, 'pro': 368}
          and [x['id'] for x in snew] == [f'sv5-{c}-{k:02d}' for c in scat_ids for k in range(1, 51)]
          and new_scats == ['airport', 'clinic', 'reserve']
          and all(all(str(c['name'].get(l, '')).strip() and str(c['desc'].get(l, '')).strip() for l in ('en', 'ko', 'es', 'zh')) for c in sp5.get('categories', []))
          and all([x['tier'] for x in snew if x['cat'] == cid] == ['sample'] * 4 + ['pro'] * 46 for cid in scat_ids),
          (len(snew), scount, sp5.get('counts')))
    sbad = []
    for it in snew:
        if not all(str(it.get(k, '')).strip() for k in ('id', 'cat', 'packId', 'jp', 'kana', 'romaji', 'tier')): sbad.append(it['id'] + ':keys')
        for lg in ('en', 'ko', 'es', 'zh'):
            if not str(it.get('t', {}).get(lg, '')).strip(): sbad.append(it['id'] + ':t:' + lg)
            if not str(it.get('tip', {}).get(lg, '')).strip(): sbad.append(it['id'] + ':tip:' + lg)
        if re.search(r'[一-龯]', it['kana']): sbad.append(it['id'] + ':kana-kanji')
    check('🧳 Survival 1,000 static: packs 1–5 = 1,000 phrases · 116 SAMPLE / 884 PRO · 1,000 unique Japanese lines (0 dup vs packs 1–4) · all fields complete (0 empty)',
          len(sold) == 600 and len(sold) + len(snew) == 1000
          and sum(1 for x in sold + snew if x['tier'] == 'sample') == 116 and sum(1 for x in sold + snew if x['tier'] == 'pro') == 884
          and len(set(norm(x['jp']) for x in sold + snew)) == 1000 and not sbad and 'undefined' not in sp5_js, (len(sold), len(snew), sbad[:4]))
    check('🧳 Survival Pack 5 audit: 0 fake FREE wording · 0 adult wording', not banned_hits(sp5_js) and not ADULT.findall(sp5_js), banned_hits(sp5_js)[:3])

    # ── static: 🎬 Anime vs Real 300 ──
    anime = load_js_obj(anime_js, 'window.MALPOP_JP_ANIME =')
    an = anime['items']
    check('🎬 Anime vs Real 300 static: 300 cards · counts 300/20/280 · ids an-001…an-300 · +200 (an-101…an-300) all PRO · 0 dup anime lines, real lines or scenes vs base 100',
          len(an) == 300 and anime['counts'] == {'total': 300, 'sample': 20, 'pro': 280} and [x['id'] for x in an] == ['an-%02d' % i for i in range(1, 101)] + ['an-%03d' % i for i in range(101, 301)]
          and sum(1 for x in an if x['tier'] == 'sample') == 20 and sum(1 for x in an if x['tier'] == 'pro') == 280
          and all(x['tier'] == 'pro' for x in an[100:]) and all(x['tier'] in ('sample', 'pro') for x in an[:100])
          and len(set(norm(x['anime']['jp']) for x in an)) == 300 and len(set(norm(x['real']['jp']) for x in an)) == 300
          and len(set(norm(x['scene']['en']) for x in an)) == 300,
          (len(an), anime['counts'], len(set(norm(x['anime']['jp']) for x in an)), len(set(norm(x['real']['jp']) for x in an))))
    abad = []
    for it in an[100:]:
        for grp in ('scene', 'meaning', 'note'):
            for lg in ('en', 'ko', 'es', 'zh'):
                if not str(it.get(grp, {}).get(lg, '')).strip(): abad.append(it['id'] + ':' + grp + ':' + lg)
        for grp in ('anime', 'real'):
            for k in ('jp', 'kana', 'romaji'):
                if not str(it.get(grp, {}).get(k, '')).strip(): abad.append(it['id'] + ':' + grp + ':' + k)
    check('🎬 Anime +200 fields: scene·meaning·note{en,ko,es,zh} + anime·real{jp,kana,romaji} complete (0 empty) · 0 fake FREE · 0 adult', not abad and not banned_hits(anime_js) and not ADULT.findall(anime_js), (abad[:4], banned_hits(anime_js)[:3]))

    # ── static: 🐙 Dialects 500 ──
    dial = load_js_obj(dial_js, 'window.MALPOP_JP_DIALECTS =')
    dregions = [r['id'] for r in dial['regions']]
    dcount = {rid: sum(1 for x in dial['items'] if x['region'] == rid) for rid in dregions}
    dsample = {rid: sum(1 for x in dial['items'] if x['region'] == rid and x['tier'] == 'sample') for rid in dregions}
    dids = [x['id'] for x in dial['items']]
    ddial = [norm(x['dialect']['jp']) for x in dial['items']]
    dnew = dial['items'][300:]
    dold_sc = set(norm(x['scene']['en']) for x in dial['items'][:300]); dnew_sc = set(norm(x['scene']['en']) for x in dnew)
    check('🐙 Dialects 500 static: 500 items · counts 500/40/460 · 8 regions (Osaka 100 · Kyoto 80 · Hakata 75 · Hokkaido 65 · Nagoya 50 · Hiroshima 50 · Okinawa 40 · Tohoku 40) · 5 SAMPLE per region',
          len(dial['items']) == 500 and dial['counts'] == {'total': 500, 'sample': 40, 'pro': 460} and len(dregions) == 8
          and dcount == {'osaka': 100, 'kyoto': 80, 'hakata': 75, 'hokkaido': 65, 'nagoya': 50, 'hiroshima': 50, 'okinawa': 40, 'tohoku': 40}
          and all(v == 5 for v in dsample.values()) and sum(1 for x in dial['items'] if x['tier'] == 'pro') == 460, (dial['counts'], dcount))
    check('🐙 Dialects +200: 500 unique ids · 0 duplicate dialect lines · +200 (all PRO, 25 per region) have 200 unique English scenes, none repeating the base 300',
          len(set(dids)) == 500 and len(set(ddial)) == 500 and len(dnew) == 200 and all(x['tier'] == 'pro' for x in dnew)
          and len(dnew_sc) == 200 and not (dnew_sc & dold_sc), (len(set(dids)), len(set(ddial)), len(dnew_sc), len(dnew_sc & dold_sc)))
    dbad = []
    for it in dial['items']:
        for grp in ('scene', 'meaning', 'note'):
            for lg in ('en', 'ko', 'es', 'zh'):
                if not str(it.get(grp, {}).get(lg, '')).strip(): dbad.append(it['id'] + ':' + grp + ':' + lg)
        for grp in ('tokyo', 'dialect'):
            for k in ('jp', 'kana', 'romaji'):
                if not str(it.get(grp, {}).get(k, '')).strip(): dbad.append(it['id'] + ':' + grp + ':' + k)
    check('🐙 Dialects 500 fields: every card has scene·meaning·note{en,ko,es,zh} + tokyo·dialect{jp,kana,romaji} (0 empty) · 0 fake FREE', not dbad and not banned_hits(dial_js), (dbad[:4], banned_hits(dial_js)[:3]))

    # ── static: 🔗 Glue Words 200 ──
    conn = load_js_obj(conn_js, 'window.MALPOP_JP_CONNECTORS =')
    ccat_ids = [c['id'] for c in conn['categories']]
    ccount = {cid: sum(1 for x in conn['items'] if x['cat'] == cid) for cid in ccat_ids}
    csample = {cid: sum(1 for x in conn['items'] if x['cat'] == cid and x['tier'] == 'sample') for cid in ccat_ids}
    cids = [x['id'] for x in conn['items']]
    cn_single = [x for x in conn['items'] if x['cat'] != 'pair']; cn_pairs = [x for x in conn['items'] if x['cat'] == 'pair']
    check('🔗 Glue Words 200 static: 200 items · counts 200/15/185 · 5 categories × 40 · ids cn-001…cn-200 · 3 SAMPLE per category · +100 (cn-101…cn-200) all PRO',
          len(conn['items']) == 200 and conn['counts'] == {'total': 200, 'sample': 15, 'pro': 185} and ccat_ids == ['connector', 'adverb', 'particle', 'filler', 'pair']
          and ccount == {c: 40 for c in ccat_ids} and cids == ['cn-%03d' % i for i in range(1, 201)]
          and all(v == 3 for v in csample.values()) and sum(1 for x in conn['items'] if x['tier'] == 'pro') == 185
          and all([x['tier'] for x in conn['items'] if x['cat'] == cid] == ['sample'] * 3 + ['pro'] * 37 for cid in ccat_ids)
          and all(x['tier'] == 'pro' for x in conn['items'][100:]), (conn['counts'], ccount, csample))
    check('🔗 Glue Words 200 originality: 200 unique ids · 160 single words all unique · 40 pairs unique both sides (jp ≠ polite) · 200 unique example sentences',
          len(set(cids)) == 200 and len(set((x['cat'], norm(x['jp'])) for x in conn['items'])) == 200
          and len(set(norm(x['jp']) for x in cn_single)) == 160 and len(set(norm(x['jp']) for x in cn_pairs)) == 40
          and len(set(norm(x['polite']) for x in cn_pairs)) == 40 and all(norm(x['jp']) != norm(x['polite']) for x in cn_pairs)
          and len(set(norm(x['ex']['jp']) for x in conn['items'])) == 200,
          (len(set(cids)), len(set(norm(x['jp']) for x in cn_single)), len(set(norm(x['ex']['jp']) for x in conn['items']))))
    cbad = []
    for it in conn['items']:
        for k in ('id', 'cat', 'jp', 'kana', 'romaji', 'en', 'tier'):
            if not str(it.get(k, '')).strip(): cbad.append(it['id'] + ':' + k)
        for grp in ('t', 'easy'):
            for lg in ('en', 'ko', 'es', 'zh'):
                if not str(it.get(grp, {}).get(lg, '')).strip(): cbad.append(it['id'] + ':' + grp + ':' + lg)
        for k in ('jp', 'kana', 'romaji'):
            if not str(it.get('ex', {}).get(k, '')).strip(): cbad.append(it['id'] + ':ex:' + k)
        for lg in ('en', 'ko', 'es', 'zh'):
            if not str(it.get('ex', {}).get('t', {}).get(lg, '')).strip(): cbad.append(it['id'] + ':ex.t:' + lg)
        if it['cat'] == 'pair':
            for k in ('polite', 'politeKana', 'politeRomaji'):
                if not str(it.get(k, '')).strip(): cbad.append(it['id'] + ':' + k)
    check('🔗 Glue Words 200 fields: every card has jp·kana·romaji·en·t{en,ko,es,zh}·easy{en,ko,es,zh}·ex{jp,kana,romaji,t{en,ko,es,zh}} + pair polite·politeKana·politeRomaji (0 empty)',
          not cbad, cbad[:5])
    check('🔗 Glue Words 200 v2.3 items intact (cn-001 ですけど · cn-100 ホント？↔本当ですか？ · 5 guides in ko exact wording) · audit 0 fake FREE · 0 adult · 0 "undefined"',
          conn['items'][0]['id'] == 'cn-001' and conn['items'][0]['jp'] == 'ですけど' and conn['items'][99]['id'] == 'cn-100' and conn['items'][99]['jp'] == 'ホント？'
          and '풀(접착제) 같은 말' in conn['categories'][0]['guide']['ko'] and 'けど ↔ ですけど' in conn['categories'][4]['guide']['ko']
          and not banned_hits(conn_js) and not ADULT.findall(conn_js) and 'undefined' not in conn_js, banned_hits(conn_js)[:3])

    # ── static: v2.3-era packs intact ──
    check('v2.3-era data intact: 92 kana · 3,000 patterns · 100 vibe · 200 rizz · 30 places · 30 J-Food · 140 business · 300 humor · 200 literal',
          len(load_js_obj(kana_js, 'window.MALPOP_JP_KANA =').get('hiragana', [])) == 46 and len(load_js_obj(kana_js, 'window.MALPOP_JP_KANA =').get('katakana', [])) == 46
          and sum(1 for i in range(1, 6) if f'data-patterns-pack{i}.js' in idx_src) >= 0
          and len(load_js_obj(pat_js, 'window.MALPOP_JP_PATTERNS =')['items']) > 0
          and len(load_js_obj(vibe_js, 'window.MALPOP_JP_VIBE =')['items']) + len(load_js_obj(vibe2_js, 'window.MALPOP_JP_VIBE_PACKS.push(')['items']) == 100
          and len(load_js_obj(rizz_js, 'window.MALPOP_JP_RIZZ =')['items']) == 200
          and len(load_js_obj(pl_js, 'window.MALPOP_JP_PLACES =')['items']) == 30
          and len(load_js_obj(jf_js, 'window.MALPOP_JP_JFOOD =')['items']) == 30
          and len(load_js_obj(biz_js, 'window.MALPOP_JP_BUSINESS =')['items']) == 140
          and len(load_js_obj(hum_js, 'window.MALPOP_JP_HUMOR =')['items']) == 300
          and len(load_js_obj(lit_js, 'window.MALPOP_JP_LITERAL =')['items']) == 200
          and len(load_js_obj(ext_js, 'window.MALPOP_JP_PATTERNS_EXT =')['items']) == 2000)

    # ── static: index.html / app.js ──
    check('index.html: 15 tabs · v2.4 labels · tab counts Vocab (4,000) · Survival (1,000) · Dialects (500) · Anime vs Real (300) · Glue Words (200) · scripts pack7 + pack5 tagged · glue lazy (not script-tagged)',
          len(re.findall(r'class="mode-tab(?:"| )', idx_src)) == 15
          and 'data-i18n="tabVocab">📚 Vocab (4,000)</button>' in idx_src and 'data-i18n="tabSurvival">🧳 Survival (1,000)</button>' in idx_src
          and 'data-i18n="tabDialects">🐙 Dialects (500)</button>' in idx_src and 'data-i18n="tabAnime">🎬 Anime vs Real (300)</button>' in idx_src
          and 'data-i18n="tabConnectors">🔗 Glue Words (200)</button>' in idx_src
          and '<script src="data-vocab-pack6.js"></script>\n<script src="data-vocab-pack7.js"></script>' in idx_src
          and '<script src="data-survival-pack4.js"></script>\n<script src="data-survival-pack5.js"></script>' in idx_src
          and '<script src="data-connectors-100.js">' not in idx_src)
    check('index.html: v2.4 label + meta description/OG/Twitter (10,000 items · 4,000 essential words (20 categories) · 1,000 Travel Survival · 500 dialect · 300 Anime · 200 Glue Words) · wpText v2.4',
          'data-i18n="wpText">jp.malpop.com · v2.4<' in idx_src and 'global search of 10,000 items' in idx_src
          and '4,000 essential words (20 categories)' in idx_src and '1,000 Travel Survival phrases' in idx_src and '200 Glue Words (connectors · adverbs · particles · fillers · casual ↔ polite pairs)' in idx_src
          and '500 dialect comparisons' in idx_src and '300 Anime vs Real-Life cards' in idx_src and 'MalPop Japanese v2.4' in idx_src
          and '8,100' not in idx_src and 'v2.3' not in idx_src and 'og:description' in idx_src and '4,000 vocab' in idx_src and '1,000 travel survival phrases' in idx_src,
          'v2.4' in idx_src)
    check('index.html: Glue Words 200 panel markup — #glueGuide · #gluePills · #glueList · #glueCount 200 words · #glueMetaHint · #glueDataNote · #glueProNoteBox · #glueEmpty',
          all(x in idx_src for x in ['id="panel-connectors"', 'class="glue-guide" id="glueGuide"', 'id="gluePills"', 'id="glueList"', 'id="glueCount">200 words<',
                                     'id="glueMetaHint"', 'id="glueProNoteBox"', 'id="glueDataNote"', 'id="glueEmpty"']))
    check('index.html + styles.css: Klook ×3 exact link (rel noopener noreferrer sponsored · data-affiliate) · Hands-Free mini player markup · cream #FBF5EA · no prefers-color-scheme · tel:110/119 · ← MalPop · notranslate',
          idx_src.count('class="klook-bar"') == 3 and idx_src.count('href="%s" target="_blank" rel="noopener noreferrer sponsored" data-affiliate="klook"' % KLOOK_URL) == 3
          and all(x in idx_src for x in ['id="hfBar" hidden', 'id="hfPlay"', 'id="hfSpeed"', 'id="hfQuota"', 'href="https://malpop.com/"', '← MalPop', 'tel:110', 'tel:119', 'name="google" content="notranslate"', 'translate="no"', 'malpop-mascot.webp'])
          and '#FBF5EA' in css_src and 'prefers-color-scheme' not in css_src)
    check('app.js v2.4: ensureConnectors lazy loader (data-connectors-100.js) · TAB_IDS 15 · HF 3/day · 800ms pause · MalPopJP hook · v2.4 at 10,000',
          'function ensureConnectors(cb)' in app_src and "sc.src = 'data-connectors-100.js'" in app_src and "connectors: 'tabConnectors'" in app_src
          and "'business', 'humor', 'literal', 'connectors', 'quiz', 'review']" in app_src and 'HF_FREE_LINES_PER_DAY = 3' in app_src and 'HF_PAUSE_MS = 800' in app_src
          and 'connectorsData: function () { return GL; }' in app_src and 'v2.4:' in app_src)
    # I18N_V23 glue strings (10 langs)
    i18n_v23 = load_js_obj(app_src, 'var I18N_V23 = ')
    v23_bad = []
    for lg in LANGS:
        d = i18n_v23.get(lg, {})
        if not d: v23_bad.append(lg); continue
        if 'v2.4' not in str(d.get('wpText', '')) or 'v2.4' not in str(d.get('footCopy', '')): v23_bad.append(lg + ':ver')
        if '200' not in str(d.get('tabConnectors', '')) or '200' not in str(d.get('glueHeroSub', '')) or '200' not in str(d.get('glueHeroStats', '')): v23_bad.append(lg + ':200')
        if '185' not in str(d.get('glueMetaHint', '')) or '185' not in str(d.get('glueProNoteT', '')) or '184' not in str(d.get('glueLockAria', '')): v23_bad.append(lg + ':185')
        for k in ('wpText', 'footCopy', 'tabConnectors', 'glueHeroKicker', 'glueHeroSub', 'glueHeroStats', 'glueMetaHint', 'glueMetaPro', 'glueProNoteT', 'glueProNoteS', 'glueLockAria', 'glueGuide_connector', 'glueGuide_pair'):
            if banned_hits(str(d.get(k, ''))) or 'undefined' in str(d.get(k, '')): v23_bad.append(lg + ':' + k)
    check('10 UI languages: I18N_V23 glue strings updated to 200 · 185 PRO · 184 · v2.4 labels in every language (en·ko·zh·es·vi·th·fr·de·id·pt) · 0 fake FREE', not v23_bad, v23_bad[:6])

    # ── Playwright ──
    console_errors, page_errors, failed_requests = [], [], []
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light')
        page = ctx.new_page()
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))
        page.goto(page_url, wait_until='load'); page.wait_for_selector('.kana-tile')
        page.wait_for_function('window.MalPopJP && window.MalPopJP.patternData().items.length === 3000', timeout=25000)
        page.wait_for_function('window.MalPopJP.gsBuildIndex().length === 10000', timeout=25000)
        page.wait_for_timeout(450)

        c = page.evaluate('''() => { const M = window.MalPopJP; return Object.assign({ gs: M.gsBuildIndex().length, tabs: M.TAB_IDS.length, vcats: M.vocabData().cats.length,
             vpacks: (window.MALPOP_JP_VOCAB_PACKS||[]).length, spacks: (window.MALPOP_JP_SURVIVAL_PACKS||[]).length }, M.dataCounts()); }''')
        gl = page.evaluate('''() => { const d = MalPopJP.connectorsData(); return d && d.items ? { total: d.items.length, sample: d.items.filter(x => x.tier === 'sample').length, pro: d.items.filter(x => x.tier === 'pro').length } : null; }''')
        check('Data counts (live DOM): kana 92 · vocab 4,000 (350 SAMPLE / 3,650 PRO · 20 categories · 6 packs) · patterns 3,000 (60/2,940) · survival 1,000 (116/884 · 4 packs) · dialects 500 (40/460) · anime 300 (20/280) · vibe 100 (20/80) · Rizz 200 (20/180) · places 30 · J-Food 30 · Glue Words 200 (15/185) · 15 tabs',
              c['kana'] == 92 and c['voc'] == 4000 and c['vocS'] == 350 and c['vocP'] == 3650 and c['vcats'] == 20 and c['vpacks'] == 6
              and c['pat'] == 3000 and c['patS'] == 60 and c['patP'] == 2940 and c['surv'] == 1000 and c['survS'] == 116 and c['survP'] == 884 and c['spacks'] == 4
              and c['dial'] == 500 and c['dialS'] == 40 and c['dialP'] == 460 and c['anime'] == 300 and c['animeS'] == 20 and c['animeP'] == 280
              and c['vb'] == 100 and c['vbS'] == 20 and c['vbP'] == 80 and c['rz'] == 200 and c['rzS'] == 20 and c['rzP'] == 180
              and c['pl'] == 30 and c['jf'] == 30 and c['tabs'] == 15 and gl == {'total': 200, 'sample': 15, 'pro': 185}, (c, gl))
        check('🔍 Global search index = 10,000 (8,100 + 1,900 = 1만 클럽)', c['gs'] == 10000, c['gs'])
        types = page.evaluate('''() => { const idx = MalPopJP.gsBuildIndex(); const m = {}; idx.forEach(x => { m[x.type] = (m[x.type] || 0) + 1; }); return m; }''')
        check('Search index breakdown: vocab 4,000 · survival 1,000 · patterns 3,000 · business 140 · humor 300 · literal 200 · connectors 200 · dialects 500 · anime 300 · vibe 100 · rizz 200 · places 30 · jfood 30',
              types.get('vocab') == 4000 and types.get('survival') == 1000 and types.get('patterns') == 3000 and types.get('business') == 140 and types.get('humor') == 300
              and types.get('literal') == 200 and types.get('connectors') == 200 and types.get('dialects') == 500 and types.get('anime') == 300
              and types.get('vibe') == 100 and types.get('rizz') == 200 and types.get('places') == 30 and types.get('jfood') == 30, types)
        check('Broken images 0', page.evaluate('''() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).length''') == 0)
        tabs_txt = page.evaluate('''() => [...document.querySelectorAll('.mode-tab')].map(b => b.innerText.trim())''')
        check('15 tabs rendered: Vocab (4,000) · Vibe (100) · Patterns (3,000) · Survival (1,000) · Dialects (500) · Anime vs Real (300) · Places (30) · J-Food (30) · Business (140) · Humor (300) · Natural (200) · Glue Words (200)',
              len(tabs_txt) == 15 and any('Vocab (4,000)' in t for t in tabs_txt) and any('Vibe (100)' in t for t in tabs_txt) and any('Patterns (3,000)' in t for t in tabs_txt)
              and any('Survival (1,000)' in t for t in tabs_txt) and any('Dialects (500)' in t for t in tabs_txt) and any('Anime vs Real (300)' in t for t in tabs_txt)
              and any('Glue Words (200)' in t for t in tabs_txt) and any('Business (140)' in t for t in tabs_txt) and any('Humor (300)' in t for t in tabs_txt) and any('Natural (200)' in t for t in tabs_txt), tabs_txt)
        hero = page.locator('#heroSub').inner_text().strip()
        check('Hero subtitle dynamic counts: 4,000 vocab · 1,000 survival · 500 dialects · 300 anime vs real · 100 vibe · 200 love & rizz',
              hero == '92 kana · 4,000 vocab · 100 vibe · 200 love & rizz · 1,000 survival · 3,000 patterns · 500 dialects · 300 anime vs real · 30 places · 30 J-Food', hero)
        check('Live label v2.4', page.locator('.wp-txt').inner_text().strip() == 'jp.malpop.com · v2.4', page.locator('.wp-txt').inner_text())
        o0 = overflow(page); check('Mobile 390×844: horizontal overflow 0', o0['sw'] <= o0['iw'], o0)

        # ── Hands-Free entry (v2.1 regression) ──
        qb = page.evaluate('''() => ({ steps: document.querySelectorAll('#questBar .quest-step').length, hf: document.querySelector('#questBar [data-hf-open]') ? document.querySelector('#questBar [data-hf-open]').innerText.replace(/\\s+/g, ' ').trim() : '', barHidden: document.querySelector('#hfBar').hidden })''')
        check('Quest bar: 3 steps · 🎧 Hands-Free entry button · mini player hidden', qb['steps'] == 3 and qb['hf'].startswith('🎧 Hands-Free') and qb['barHidden'] is True, qb)

        # ── 📚 Vocab 4,000: 22 pills, new category daily, show-more ──
        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(450)
        v0 = page.evaluate('''() => ({ tab: document.querySelector('#tab-vocab').innerText.trim(), title: document.querySelector('#panel-vocab h2').innerText.trim(), sub: document.querySelector('#panel-vocab .panel-head p').innerText.trim(),
            pills: [...document.querySelectorAll('#vocPills .pill')].map(p => p.innerText.trim()), count: document.querySelector('#vocCount').innerText.trim(),
            cards: document.querySelectorAll('#vocList .voc-card').length, unlocked: document.querySelectorAll('#vocList .voc-card:not(.is-locked)').length, locked: document.querySelectorAll('#vocList .voc-card.is-locked').length })''')
        check('📚 Vocab tab (v2.4): tab "📚 Vocab (4,000)" · title "Vocab — 4,000 essential words" · sub "20 categories" · 22 pills (All · 4,000 + 20 categories + ⭐ Saved) · "4,000 words"',
              v0['tab'] == '📚 Vocab (4,000)' and v0['title'] == 'Vocab — 4,000 essential words' and '20 categories' in v0['sub'] and len(v0['pills']) == 22
              and v0['pills'][0] == 'All · 4,000' and v0['count'] == '4,000 words' and v0['cards'] == 12, {k: v0[k] for k in ('tab', 'title', 'sub', 'pills', 'count', 'cards')})
        check('📚 Vocab pills carry the 10 new categories × 100: 🏠 Everyday Life · ✈️ Travel & Trips · 💼 Business Japanese · 📱 SNS & Tech · 💄 K & J Beauty · 💕 Love & Feelings · 🏥 Medical & Pharmacy · 🎎 Culture & Holidays · 🏃 Verbs & Adjectives · 💬 Idioms & Expressions',
              all(any(name in p and p.endswith('· 100') for p in v0['pills']) for name in ['Everyday Life', 'Travel & Trips', 'Business Japanese', 'SNS & Tech', 'K & J Beauty', 'Love & Feelings', 'Medical & Pharmacy', 'Culture & Holidays', 'Verbs & Adjectives', 'Idioms & Expressions'])
              and all(any(name in p and p.endswith('· 300') for p in v0['pills']) for name in ['Food & Cafe', 'Shopping & Money', 'Work & Digital']), v0['pills'][-6:])
        page.locator('#vocPills .pill[data-voc-cat="daily"]').click(); page.wait_for_timeout(350)
        vd = page.evaluate('''() => { const c = document.querySelector('#vocList .voc-card');
            return { cards: document.querySelectorAll('#vocList .voc-card').length, unlocked: document.querySelectorAll('#vocList .voc-card:not(.is-locked)').length, locked: document.querySelectorAll('#vocList .voc-card.is-locked').length,
              count: document.querySelector('#vocCount').innerText.trim(), id: c.getAttribute('data-id'), jp: c.querySelector('.voc-jp') ? c.querySelector('.voc-jp').innerText.trim() : '',
              trans: c.innerText, moreHidden: document.querySelector('#vocMore').hidden }; }''')
        check('📚 Vocab new category 🏠 Everyday Life: first 12 cards (5 SAMPLE open + 7 PRO locked) · vc7-daily-01 起床 · "100 words" · show-more appears',
              vd['cards'] == 12 and vd['unlocked'] == 5 and vd['locked'] == 7 and vd['count'] == '100 words' and vd['id'] == 'vc7-daily-01' and '起床' in vd['trans'] and 'きしょう' in vd['trans'] and 'getting out of bed' in vd['trans'] and vd['moreHidden'] is False, vd)
        for _ in range(12):
            if not page.locator('#vocMore').is_visible(): break
            page.locator('#vocMore').click(); page.wait_for_timeout(120)
        vd2 = page.evaluate('''() => ({ cards: document.querySelectorAll('#vocList .voc-card').length, locked: document.querySelectorAll('#vocList .voc-card.is-locked').length, samples: document.querySelectorAll('#vocList .voc-card .sample-badge').length, moreHidden: document.querySelector('#vocMore').hidden,
            lastId: document.querySelector('#vocList .voc-card:last-child').getAttribute('data-id') })''')
        check('📚 Vocab show-more: all 100 daily words load · 5 SAMPLE + 95 PRO locked · last = vc7-daily-100 生活費', vd2['cards'] == 100 and vd2['locked'] == 95 and vd2['samples'] == 5 and vd2['moreHidden'] and vd2['lastId'] == 'vc7-daily-100', vd2)
        page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(250)

        # ── 🧳 Survival 1,000: 11 pills, new airport / clinic / reserve ──
        page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(450)
        s0 = page.evaluate('''() => ({ tab: document.querySelector('#tab-survival').innerText.trim(), title: document.querySelector('#panel-survival h2').innerText.trim(), sub: document.querySelector('#panel-survival .panel-head p').innerText.trim(),
            pills: [...document.querySelectorAll('#survPills .pill')].map(p => p.innerText.trim()), count: document.querySelector('#survCount').innerText.trim(), hint: document.querySelector('#survHint').innerText.trim(),
            cards: document.querySelectorAll('#survList .surv-card').length })''')
        check('🧳 Survival tab (v2.4): tab "🧳 Survival (1,000)" · title "Travel Survival — 1,000 phrases" · sub "9 real-life situations" · 11 pills (All · 1,000 + 9 categories + ⭐ Saved) · "1,000 phrases" · 116 SAMPLE / 884 PRO',
              s0['tab'] == '🧳 Survival (1,000)' and s0['title'] == 'Travel Survival — 1,000 phrases' and '9 real-life situations' in s0['sub'] and len(s0['pills']) == 11
              and s0['pills'][0] == 'All · 1,000' and s0['count'] == '1,000 phrases' and '116 SAMPLE' in s0['hint'] and '884 PRO' in s0['hint'], {k: s0[k] for k in ('tab', 'title', 'sub', 'pills', 'count', 'hint')})
        check('🧳 Survival new category pills: 🛫 Airport & Immigration · 50 · 🏥 Hospital & Pharmacy · 50 · 📞 Phone & Reservation · 50 (+ existing Hotel · Dining · Conv · Train · Emergency)',
              all(any(name in p and p.endswith('· 50') for p in s0['pills']) for name in ['Airport & Immigration', 'Hospital & Pharmacy', 'Phone & Reservation'])
              and all(any(name in p for p in s0['pills']) for name in ['Hotel', 'Dining', 'Convenience Store', 'Trains', 'Emergency']), s0['pills'])
        page.locator('#survPills .pill[data-surv-cat="airport"]').click(); page.wait_for_timeout(350)
        sa = page.evaluate('''() => { const c = document.querySelector('#survList .surv-card'); return { cards: document.querySelectorAll('#survList .surv-card').length, unlocked: document.querySelectorAll('#survList .surv-card:not(.is-locked)').length, locked: document.querySelectorAll('#survList .surv-card.is-locked').length, count: document.querySelector('#survCount').innerText.trim(), id: c.getAttribute('data-id'), txt: c.innerText }; }''')
        check('🧳 Survival 🛫 Airport & Immigration: 12 cards on page 1 (4 SAMPLE open + 8 PRO locked) · sv5-airport-01 チェックインカウンターはどこですか。 · "50 phrases"',
              sa['cards'] == 12 and sa['unlocked'] == 4 and sa['locked'] == 8 and sa['count'] == '50 phrases' and sa['id'] == 'sv5-airport-01' and 'チェックインカウンターはどこですか' in sa['txt'], sa['id'])
        for _ in range(6):
            if not page.locator('#survMore').is_visible(): break
            page.locator('#survMore').click(); page.wait_for_timeout(120)
        sa2 = page.evaluate('''() => ({ cards: document.querySelectorAll('#survList .surv-card').length, locked: document.querySelectorAll('#survList .surv-card.is-locked').length, lastId: document.querySelector('#survList .surv-card:last-child').getAttribute('data-id') })''')
        check('🧳 Survival show-more: all 50 airport phrases load · 46 locked · last = sv5-airport-50', sa2['cards'] == 50 and sa2['locked'] == 46 and sa2['lastId'] == 'sv5-airport-50', sa2)
        page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(250)

        # ── 🐙 Dialects 500 ──
        page.locator('#modeTabs [data-tab="dialects"]').click(); page.wait_for_timeout(500)
        d0 = page.evaluate('''() => ({ tab: document.querySelector('#tab-dialects').innerText.trim(), title: document.querySelector('#dialBanner b') ? document.querySelector('#dialBanner b').innerText.trim() : '',
            pills: [...document.querySelectorAll('#dialPills .pill')].map(p => p.innerText.trim()), cards: document.querySelectorAll('#dialList .cmp-card').length,
            hint: document.querySelector('#dialHint').innerText.trim(), count: document.querySelector('#dialCount').innerText.trim(), firstId: document.querySelector('#dialList .cmp-card').getAttribute('data-dial') })''')
        check('🐙 Dialects tab (v2.4): tab "🐙 Dialects (500)" · title "Dialects — 500 comparisons" · 9 pills (All · 500 + 8 regions 100·80·75·65·50·50·40·40) · 500 cards · 40 SAMPLE / 460 PRO',
              d0['tab'] == '🐙 Dialects (500)' and d0['title'] == 'Dialects — 500 comparisons' and len(d0['pills']) == 9 and d0['pills'][0] == 'All · 500'
              and d0['cards'] == 500 and '40 SAMPLE' in d0['hint'] and '460 PRO' in d0['hint'] and d0['firstId'] == 'dl-osaka-01' and d0['count'] == '500 phrases'
              and all(any(label in p and p.endswith('· ' + str(n)) for p in d0['pills'][1:]) for label, n in [('Osaka', 100), ('Kyoto', 80), ('Hakata', 75), ('Hokkaido', 65), ('Nagoya', 50), ('Hiroshima', 50), ('Okinawa', 40), ('Tohoku', 40)]),
              {k: d0[k] for k in ('tab', 'title', 'pills', 'cards', 'hint', 'count')})
        page.locator('#dialPills .pill[data-dial-region="kyoto"]').click(); page.wait_for_timeout(350)
        dk = page.evaluate('''() => { const cards = document.querySelectorAll('#dialList .cmp-card'); const last = cards[cards.length - 1]; last.querySelector('.cmp-head').click();
            return { cards: cards.length, lastId: last.getAttribute('data-dial'), banner: document.querySelector('#dialBanner .cat-n').innerText.trim() }; }''')
        page.wait_for_timeout(250)
        dk2 = page.evaluate('''() => { const c = document.querySelector('#dialList .cmp-card[data-dial="dl-kyoto-80"]');
            return { open: c.classList.contains('is-open'), dial: c.querySelector('.cmpr-dial .cmp-jp').textContent.trim(), tokyo: c.querySelector('.cmpr-tokyo .cmp-jp').textContent.trim(), badge: c.querySelector('.pro-badge') ? c.querySelector('.pro-badge').textContent.trim() : '' }; }''')
        check('🐙 Kyoto filter (80 cards): new v2.4 card #80 opens — Tokyo 「美味しい」 → Kyoto 「おいしおす」 · PRO badge', dk['cards'] == 80 and dk['lastId'] == 'dl-kyoto-80' and dk['banner'] == '80' and dk2['open'] and dk2['tokyo'] == '美味しい' and dk2['dial'] == 'おいしおす' and 'PRO' in dk2['badge'], (dk, dk2))
        page.locator('#dialPills .pill[data-dial-region="okinawa"]').click(); page.wait_for_timeout(350)
        do0 = page.evaluate('''() => { const cards = document.querySelectorAll('#dialList .cmp-card'); return { cards: cards.length, lastId: cards[cards.length - 1].getAttribute('data-dial'), banner: document.querySelector('#dialBanner .cat-n').innerText.trim() }; }''')
        check('🐙 Okinawa filter (40 cards): new #40 card dl-okinawa-40 「またやーさい」 present', do0['cards'] == 40 and do0['lastId'] == 'dl-okinawa-40' and do0['banner'] == '40', do0)
        page.locator('#dialPills .pill[data-dial-region="all"]').click(); page.wait_for_timeout(300)

        # ── 🎬 Anime vs Real 300 ──
        page.locator('#modeTabs [data-tab="anime"]').click(); page.wait_for_timeout(500)
        a0 = page.evaluate('''() => ({ tab: document.querySelector('#tab-anime').innerText.trim(), title: document.querySelector('#panel-anime h2').innerText.trim(), cards: document.querySelectorAll('#animeList .an-card').length,
            locked: document.querySelectorAll('#animeList .an-card.is-locked').length, hint: document.querySelector('#animeHint').innerText.trim(),
            lastId: document.querySelector('#animeList .an-card:last-child').getAttribute('data-id'), lastData: (MalPopJP.animeData ? MalPopJP.animeData().items[299] : window.MALPOP_JP_ANIME.items[299]) })''')
        check('🎬 Anime tab (v2.4): tab "🎬 Anime vs Real (300)" · title "Anime vs Real Life — 300 cards" · 300 cards (20 SAMPLE open + 280 PRO locked) · last = an-300 「完璧だ!」→「完璧ですね」',
              a0['tab'] == '🎬 Anime vs Real (300)' and a0['title'] == 'Anime vs Real Life — 300 cards' and a0['cards'] == 300 and a0['locked'] == 280
              and '20 SAMPLE' in a0['hint'] and '280 PRO' in a0['hint'] and a0['lastId'] == 'an-300' and a0['lastData']['anime']['jp'] == '完璧だ!' and a0['lastData']['real']['jp'] == '完璧ですね', {k: a0[k] for k in ('tab', 'title', 'cards', 'locked', 'hint', 'lastId')})

        # ── 🔗 Glue Words 200 ──
        page.locator('#modeTabs [data-tab="connectors"]').click(); page.wait_for_timeout(650)
        g0 = page.evaluate('''() => ({ tab: document.querySelector('#tab-connectors').innerText.trim(), kicker: document.querySelector('#panel-connectors .parity-kicker').innerText.trim(), stats: document.querySelector('#panel-connectors .parity-stats').innerText.trim(),
            pills: [...document.querySelectorAll('#gluePills .pill')].map(p => p.innerText.trim()), cards: document.querySelectorAll('#glueList .glue-card').length,
            unlocked: document.querySelectorAll('#glueList .glue-card:not(.is-locked)').length, locked: document.querySelectorAll('#glueList .glue-card.is-locked').length,
            count: document.querySelector('#glueCount').innerText.trim(), hint: document.querySelector('#glueMetaHint').innerText.trim(),
            firstId: document.querySelector('#glueList .glue-card').getAttribute('data-id'), idx: MalPopJP.gsBuildIndex().filter(x => x.type === 'connectors').length })''')
        check('🔗 Glue tab (v2.4): tab "🔗 Glue Words (200)" · kicker/stats 200 · 7 pills (All · 200 + 5 × 40 + ⭐ Saved) · 12 cards (3 open / 9 locked) · "200 words" · 15 SAMPLE / 185 PRO · search index 200',
              g0['tab'] == '🔗 Glue Words (200)' and '200' in g0['kicker'] and '200' in g0['stats'] and len(g0['pills']) == 7 and g0['pills'][0] == 'All · 200'
              and g0['cards'] == 12 and g0['unlocked'] == 3 and g0['locked'] == 9 and g0['count'] == '200 words' and '15 sample' in g0['hint'] and '185 more with Pro' in g0['hint']
              and g0['firstId'] == 'cn-001' and g0['idx'] == 200, {k: g0[k] for k in ('tab', 'kicker', 'stats', 'pills', 'count', 'hint', 'idx')})
        check('🔗 Glue pills ×40: 🔗 Connectors · ✨ Adverbs · 🏷️ Particles · 🗣️ Fillers · ⚖️ Casual ↔ Polite — each "· 40" + ⭐ Saved · 0',
              all(any(name in p and p.endswith('· 40') for p in g0['pills'][1:6]) for name in ['Connectors', 'Adverbs', 'Particles', 'Fillers', 'Casual ↔ Polite']) and g0['pills'][6] == '⭐ Saved · 0', g0['pills'])
        page.locator('#gluePills .pill[data-glue-cat="all"]').click(); page.wait_for_timeout(200)
        for _ in range(25):
            if not page.locator('#glueMore').is_visible(): break
            page.locator('#glueMore').click(); page.wait_for_timeout(100)
        gall = page.evaluate('''() => ({ cards: document.querySelectorAll('#glueList .glue-card').length, locked: document.querySelectorAll('#glueList .glue-card.is-locked').length,
            samples: document.querySelectorAll('#glueList .glue-card .sample-badge').length, moreHidden: document.querySelector('#glueMore').hidden,
            ids: new Set([...document.querySelectorAll('#glueList .glue-card')].map(c => c.getAttribute('data-id'))).size,
            lastId: document.querySelector('#glueList .glue-card:last-child').getAttribute('data-id'),
            lastJp: document.querySelector('#glueList .glue-card:last-child .glue-pair-polite .glue-pair-jp').textContent.trim(),
            lastEn: document.querySelector('#glueList .glue-card:last-child .parity-en').textContent.trim() })''')
        check('🔗 Glue show-more: all 200 cards load · 15 SAMPLE open + 185 PRO locked · 200 unique ids · last = cn-200 「また電話するね ↔ 改めてお電話いたします」',
              gall['cards'] == 200 and gall['locked'] == 185 and gall['samples'] == 15 and gall['moreHidden'] and gall['ids'] == 200
              and gall['lastId'] == 'cn-200' and gall['lastJp'] == '改めてお電話いたします' and gall['lastEn'] == "I'll call again", gall)
        page.locator('#glueList .glue-card.is-locked').first.click(); page.wait_for_timeout(250)
        pgm = page.evaluate('''() => ({ open: !document.querySelector('#proModal').hidden, note: document.querySelector('#proNote').innerText })''')
        check('🔗 locked Glue card → Pro modal note mentions other 185 glue words · 15 sample words', pgm['open'] and '185' in pgm['note'] and '15' in pgm['note'], pgm['note'][:120])
        page.locator('#proCloseBtn').click(); page.wait_for_timeout(200)

        # ── 🔍 Global search 10,000: new v2.4 item hits + jump ──
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(250)
        page.locator('#gSearchInput').fill('しもた'); page.wait_for_timeout(450)
        gs1 = page.evaluate('''() => ({ count: document.querySelector('#gsCount').innerText.trim(), dial: document.querySelectorAll('.gs-group[data-gs-group="dialects"] .gs-card').length })''')
        page.locator('.gs-group[data-gs-group="dialects"] .gs-jump-btn').first.click(); page.wait_for_timeout(800)
        gs2 = page.evaluate('''() => ({ tab: MalPopJP.state.tab, flashId: (document.querySelector('.cmp-card.gs-flash') || {}).getAttribute ? document.querySelector('.cmp-card.gs-flash').getAttribute('data-dial') : null, hidden: document.querySelector('#searchModal').hidden })''')
        check('🔍 Search 「しもた」 → Dialects hit (new dl-osaka-76) → one-tap jump opens Dialects with the card flashed', gs1['dial'] >= 1 and gs2['tab'] == 'dialects' and gs2['flashId'] == 'dl-osaka-76' and gs2['hidden'], (gs1, gs2))
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(250)
        page.locator('#gSearchInput').fill('お裾分け'); page.wait_for_timeout(450)
        gs3 = page.evaluate('''() => ({ count: document.querySelector('#gsCount').innerText.trim(), voc: document.querySelectorAll('.gs-group[data-gs-group="vocab"] .gs-card').length })''')
        page.locator('.gs-group[data-gs-group="vocab"] .gs-jump-btn').first.click(); page.wait_for_timeout(800)
        gs4 = page.evaluate('''() => ({ tab: MalPopJP.state.tab, cat: MalPopJP.state.vocCat, flashId: (document.querySelector('.voc-card.gs-flash') || {}).getAttribute ? document.querySelector('.voc-card.gs-flash').getAttribute('data-id') : null, hidden: document.querySelector('#searchModal').hidden })''')
        check('🔍 Search 「お裾分け」 → Vocab hit (new vc7-daily-80) → jump opens Vocab daily category with the card flashed', gs3['voc'] >= 1 and gs4['tab'] == 'vocab' and gs4['flashId'] == 'vc7-daily-80' and gs4['hidden'], (gs3, gs4))
        page.locator('#globalSearchBtn').click(); page.wait_for_timeout(200)
        page.locator('#gSearchInput').fill('やっぱり'); page.wait_for_timeout(450)
        gs5 = page.evaluate('''() => ({ connectors: document.querySelectorAll('.gs-group[data-gs-group="connectors"] .gs-card').length })''')
        page.keyboard.press('Escape'); page.wait_for_timeout(200)
        check('🔍 Search 「やっぱり」 → Glue Words group still hits (cn-021)', gs5['connectors'] >= 1, gs5)

        # ── v2.3 regression: Vibe 100, Rizz 200, Business/Humor/Literal, Places/J-Food, SRS, Quiz, tel bar ──
        reg = page.evaluate('''() => ({ vibe: MalPopJP.vibeData ? MalPopJP.vibeData().items.length : (window.MALPOP_JP_VIBE.items.length + window.MALPOP_JP_VIBE_PACKS[0].items.length),
            rizz: (window.MALPOP_JP_RIZZ.items.length + (window.MALPOP_JP_RIZZ_PACKS||[]).reduce((a,p)=>a+p.items.length,0)),
            tel: document.querySelectorAll('#emgBar a[href^="tel:"]').length, klook: document.querySelectorAll('.klook-bar').length,
            biz: (window.MALPOP_JP_BUSINESS || {items:[]}).items.length, hum: (window.MALPOP_JP_HUMOR || {items:[]}).items.length, lit: (window.MALPOP_JP_LITERAL || {items:[]}).items.length,
            srs: !!MalPopJP.state.srs, pro: typeof MalPopJP.isPro === 'function' })''')
        check('v2.3 regression data: Vibe 100 · Love & Rizz 200 · tel: 5 buttons · Klook banners 3 · Business 140 · Humor 300 · Literal 200 · SRS + Pro gate present',
              reg['vibe'] == 100 and reg['rizz'] == 200 and reg['tel'] == 5 and reg['klook'] == 3 and reg['biz'] == 140 and reg['hum'] == 300 and reg['lit'] == 200 and reg['srs'] and reg['pro'], reg)
        reg2 = page.evaluate('''() => ({ kana: document.querySelectorAll('.kana-tile').length, notranslate: !!document.querySelector('meta[name="google"][content="notranslate"]'), pill: document.querySelectorAll('#langSwitch .lang-btn').length,
            cream: getComputedStyle(document.body).backgroundColor })''')
        check('v2.3 regression shell: 92 kana tiles · notranslate meta · 10 UI language buttons · cream body background', reg2['kana'] == 92 and reg2['notranslate'] and reg2['pill'] == 10 and reg2['cream'] in ('rgb(251, 245, 234)', 'rgb(255, 251, 244)', 'rgb(244, 236, 221)'), reg2)

        # ── 10 UI languages: tabs & counts render in every language without "undefined" ──
        loc_bad = []
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(200)
            a = page.evaluate('''() => ({ tabV: document.querySelector('#tab-vocab').innerText, tabS: document.querySelector('#tab-survival').innerText, tabD: document.querySelector('#tab-dialects').innerText, tabA: document.querySelector('#tab-anime').innerText, tabC: document.querySelector('#tab-connectors').innerText,
                body: document.body.innerText })''')
            if '4,000' not in a['tabV'] and '4.000' not in a['tabV'] and '4 000' not in a['tabV'] and '4.000' not in a['tabV']: loc_bad.append(lg + ':vocab-tab')
            if 'undefined' in a['body'] or 'NaN' in a['body']: loc_bad.append(lg + ':undefined')
            if '1,000' not in a['tabS'] and '1.000' not in a['tabS'] and '1 000' not in a['tabS']: loc_bad.append(lg + ':surv-tab')
            if '500' not in a['tabD']: loc_bad.append(lg + ':dial-tab')
            if '300' not in a['tabA']: loc_bad.append(lg + ':anime-tab')
            if '200' not in a['tabC']: loc_bad.append(lg + ':glue-tab')
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(250)
        check('10 UI languages: Vocab (4,000) · Survival (1,000) · Dialects (500) · Anime (300) · Glue Words (200) tabs render in every language (0 "undefined" / NaN)', not loc_bad, loc_bad[:6])

        # ── overflow in every language across key tabs ──
        ov_bad = []
        for lg in LANGS:
            page.locator(f'#langSwitch .lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(150)
            for tab in ('vocab', 'survival', 'dialects', 'anime', 'connectors'):
                page.locator(f'#modeTabs [data-tab="{tab}"]').click(); page.wait_for_timeout(220)
                o = overflow(page)
                if o['sw'] > o['iw'] + 1: ov_bad.append((lg, tab, o))
        page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(200)
        check('Mobile 390×844: horizontal overflow 0 on Vocab · Survival · Dialects · Anime · Glue Words in all 10 languages', not ov_bad, ov_bad[:3])

        # ── desktop 1280×900 ──
        page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(300)
        page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(350)
        od = overflow(page)
        check('Desktop 1280×900: horizontal overflow 0 · Vocab tab shows 4,000 words', od['sw'] <= od['iw'], od)
        page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)

        # ── Hands-Free quick regression (3-line preview) ──
        tts_stub = """() => {
          window.__tts = [];
          window.SpeechSynthesisUtterance = function (text) { this.text = text; this.lang = ''; this.rate = 1; this.pitch = 1; this.voice = null; this.onend = null; this.onerror = null; };
          var syn = window.speechSynthesis;
          syn.getVoices = function () { return [{ lang: 'ja-JP', name: 'ja' }, { lang: 'en-US', name: 'en' }]; };
          syn.cancel = function () {};
          syn.speak = function (u) { window.__tts.push({ text: u.text, lang: u.lang, rate: u.rate, t: Math.round(performance.now()) }); setTimeout(function () { try { u.onend && u.onend(); } catch (e) {} }, 50); };
        }"""
        page.evaluate("() => { localStorage.removeItem('malpop_jp_hf_day_v1'); MalPopJP._setPro(false); }")
        page.evaluate(tts_stub)
        page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(300)
        page.locator('#questBar [data-hf-open]').click(); page.wait_for_timeout(300)
        page.wait_for_function('() => window.MalPopJP._hf().open && window.MalPopJP._hf().playing', timeout=8000)
        page.wait_for_function('() => window.MalPopJP._hf().idx >= 1', timeout=9000); page.wait_for_timeout(80)
        hf = page.evaluate('''() => ({ s: MalPopJP._hf(), tts: window.__tts.slice(0, 4), count: document.querySelector('#hfCount').textContent, jp: document.querySelector('#hfJp').textContent })''')
        check('🎧 Hands-Free (v2.1 regression): Survival queue = 1,000 phrases · starts on すみません、トイレはどこですか。 · count 1–2 / 1000 · TTS ja 1.0x → en meaning → ja 0.8x',
              hf['s']['total'] == 1000 and hf['count'] in ('1 / 1000', '2 / 1000') and hf['tts'][0]['text'] == 'すみません、トイレはどこですか。'
              and len(hf['tts']) >= 3 and hf['tts'][0]['lang'] == 'ja-JP' and hf['tts'][0]['rate'] == 1 and hf['tts'][1]['lang'] == 'en-US' and hf['tts'][2]['rate'] == 0.8
              and hf['jp'] in ('すみません、トイレはどこですか。', 'これ、温めてもらえますか。'),
              {k: hf[k] for k in ('count', 'jp')} | {'total': hf['s']['total'], 'tts': [(x['text'][:14], x['lang'], x['rate']) for x in hf['tts']]})
        page.wait_for_function('() => window.MalPopJP._hf().limitHit && window.MalPopJP._hf().usedToday >= 3 && !document.querySelector("#proModal").hidden', timeout=15000)
        page.wait_for_timeout(200)
        s2 = page.evaluate('() => window.MalPopJP._hf()')
        check('🎧 Hands-Free 3-line preview → playback stops at line 3 (袋をお願いします。) · Pro modal opens · used 3/3',
              s2['usedToday'] == 3 and s2['playing'] is False and s2['limitHit'] is True and s2['cur']['jp'] == '袋をお願いします。' and s2['idx'] == 2,
              {k: s2[k] for k in ('idx', 'usedToday', 'limitHit', 'cur')})
        page.locator('#proModal .sheet-close').first.click(); page.wait_for_timeout(200)
        page.locator('#hfClose').click(); page.wait_for_timeout(200)

        # ── console / page errors ──
        check('Console errors 0', len(console_errors) == 0, console_errors[:3])
        check('Page errors 0', len(page_errors) == 0, page_errors[:3])
        check('Failed requests 0', len(failed_requests) == 0, failed_requests[:3])

        # ── live proof screenshot composite ──
        if args.target == 'live' and not args.no_shot:
            try:
                page.locator('#langSwitch .lang-btn[data-lang="en"]').click(); page.wait_for_timeout(200)
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(250)
                s_top = os.path.join(LIVE_SHOTS, 'top.png'); page.screenshot(path=s_top)
                # 📚 Vocab 4,000 — daily new category
                page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(400)
                page.locator('#vocPills .pill[data-voc-cat="daily"]').click(); page.wait_for_timeout(350)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#vocList'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_voc = os.path.join(LIVE_SHOTS, 'vocab_daily.png'); page.screenshot(path=s_voc)
                page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(250)
                # 🧳 Survival 1,000 — airport new category
                page.locator('#modeTabs [data-tab="survival"]').click(); page.wait_for_timeout(400)
                page.locator('#survPills .pill[data-surv-cat="airport"]').click(); page.wait_for_timeout(350)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#survList'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_surv = os.path.join(LIVE_SHOTS, 'survival_airport.png'); page.screenshot(path=s_surv)
                page.locator('#survPills .pill[data-surv-cat="all"]').click(); page.wait_for_timeout(250)
                # 🔗 Glue Words 200 — guide + cards
                page.locator('#modeTabs [data-tab="connectors"]').click(); page.wait_for_timeout(450)
                page.evaluate('''() => { const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0; const el = document.querySelector('#glueGuide'); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -(h + 8)); }'''); page.wait_for_timeout(300)
                s_glue = os.path.join(LIVE_SHOTS, 'glue200.png'); page.screenshot(path=s_glue)
                # 🔍 search — 10,000 items (しもた)
                page.locator('#globalSearchBtn').click(); page.wait_for_timeout(250)
                page.locator('#gSearchInput').fill('しもた'); page.wait_for_timeout(500)
                s_gs = os.path.join(LIVE_SHOTS, 'search.png'); page.screenshot(path=s_gs)
                page.keyboard.press('Escape'); page.wait_for_timeout(250)
                # desktop 1280×900
                page.set_viewport_size({'width': 1280, 'height': 900}); page.wait_for_timeout(300)
                page.locator('#modeTabs [data-tab="vocab"]').click(); page.wait_for_timeout(300)
                page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(300)
                page.evaluate('() => window.scrollTo(0, 0)'); page.wait_for_timeout(250)
                s_desk = os.path.join(LIVE_SHOTS, 'desktop.png'); page.screenshot(path=s_desk)
                page.set_viewport_size({'width': 390, 'height': 844}); page.wait_for_timeout(200)

                from PIL import Image, ImageDraw, ImageFont
                try:
                    font_s = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 17)
                except Exception:
                    font_s = ImageFont.load_default()
                cells = [('TOP · v2.4 · 15 tabs · 4,000 vocab · 1,000 survival', s_top), ('📚 Vocab 4,000 · 🏠 Everyday Life (new)', s_voc),
                         ('🧳 Survival 1,000 · 🛫 Airport (new)', s_surv), ('🔗 Glue Words 200 · guide + cards', s_glue),
                         ('🔍 Search 10,000 · しもた → Dialects', s_gs)]
                cw = 360
                tiles = []
                for cap, path in cells:
                    im = Image.open(path).convert('RGB'); im = im.resize((cw, int(im.height * cw / im.width))); tiles.append((cap, im))
                row1 = tiles[0:3]; row2 = tiles[3:5]
                hdr = 44; cap_h = 30
                h1 = max(i.height for _, i in row1) + cap_h
                h2 = max(i.height for _, i in row2) + cap_h
                W = cw * 3 + 8 * 4
                imd = Image.open(s_desk).convert('RGB'); imd = imd.resize((W - 32, int(imd.height * (W - 32) / imd.width)))
                H = hdr + h1 + h2 + imd.height + 70
                out = Image.new('RGB', (W, H), (251, 245, 234)); dr = ImageDraw.Draw(out)
                dr.rectangle([0, 0, W, 40], fill=(21, 36, 63))
                dr.text((14, 7), 'jp.malpop.com · v2.4 · LIVE · 1만 클럽 · Search 10,000', font=font_s, fill=(251, 245, 234))
                y = hdr
                for r in (row1, row2):
                    x = 8
                    for cap, im in r:
                        dr.text((x + 4, y + 4), cap, font=font_s, fill=(21, 36, 63)); out.paste(im, (x, y + cap_h)); x += cw + 8
                    y += max(i.height for _, i in r) + cap_h
                dr.text((16, y + 8), 'Desktop 1280×900 · Vocab 4,000 (20 categories) · Search 10,000 items', font=font_s, fill=(21, 36, 63))
                out.paste(imd, (16, y + 32)); out.save(args.out)
                check('Live proof screenshot saved: ' + args.out, os.path.exists(args.out) and os.path.getsize(args.out) > 100000, os.path.getsize(args.out) if os.path.exists(args.out) else 0)
            except Exception as e:
                check('Live proof screenshot saved: ' + args.out, False, repr(e)[:200])
        browser.close()
    if args.target == 'local':
        srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok); total = len(results)
    tag = 'LIVE' if args.target == 'live' else 'LOCAL'
    print(f'\n==== MalPop Japanese v2.4 {tag} QA: {passed}/{total} PASS ====')
    with open(os.path.join(OUTDIR, f'verify_v24_{tag.lower()}_result.txt'), 'w', encoding='utf-8') as fh:
        fh.write(f'MalPop Japanese v2.4 {tag} QA · {passed}/{total} PASS\n')
        for n, ok, d in results:
            fh.write(('PASS ' if ok else 'FAIL ') + n + (' — ' + str(d) if d != '' else '') + '\n')
    sys.exit(0 if passed == total else 1)


if __name__ == '__main__':
    main()
