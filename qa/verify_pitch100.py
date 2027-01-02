#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""🎵 MalPop Japanese — Tokyo pitch accent · 100 essential words QA (jp.malpop.com · 2027-01-02).

  LOCAL : python3 qa/verify_pitch100.py            (local repo server · B2 audio streamed for real)
  LIVE  : python3 qa/verify_pitch100.py --live     (https://jp.malpop.com/ · writes the 390×844 collage)

Checks — data (100 words · accents · 10 UI languages · B2 audio ids) · sub-view switch inside the Kana panel
(default = Kana chart untouched) · 100 cards / 100 pitch-line SVGs · 4-pattern guide · category pills
(37 / 16 / 16 / 15 / 16) · pitch geometry (頭高 · 尾高 · 平板 · 中高) · 1.0x / 0.8x B2 playback ·
10-language chrome labels · zero console errors · zero horizontal overflow · preserved features
(PRO guard · anti-FOUC · WHY 3 chips · Don'ts 20 · lang-picker · scroll-tabs · 16,060 count).
"""
import argparse
import functools
import http.server
import json
import os
import re
import socketserver
import sys
import threading
import time
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LIVE_URL = 'https://jp.malpop.com/'
VER_APP = 'app.js?v=20270102pitch100'
VER_CSS = 'pitch.css?v=20270102a'
OUT_PNG = '/workspace/downloads/malpop-jp-pitch-accent-100-live-2027-01-02.png'
SHOT_DIR = '/workspace/work-jp-pitch100/qa_shots'
LANGS = ['en', 'ko', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'id', 'pt']
CAT_COUNTS = {'all': 100, 'homophone': 37, 'travel': 16, 'food': 16, 'business': 15, 'daily': 16}

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), str(detail)[:300]))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:260]) if detail != '' else ''), flush=True)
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


def load_playwright():
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright
    return sync_playwright


def load_pitch_data():
    s = open(os.path.join(ROOT, 'data-pitch-100.js'), encoding='utf-8').read()
    i = s.index('window.MALPOP_JP_PITCH = ') + len('window.MALPOP_JP_PITCH = ')
    j = s.rindex(';')
    return json.loads(s[i:j])


def morae(kana):
    out = []
    for ch in kana:
        if ch in 'ゃゅょぁぃぅぇぉゎャュョァィゥェォヮ' and out:
            out[-1] += ch
        else:
            out.append(ch)
    return out


def expected_levels(n, k):
    a = []
    for i in range(1, n + 1):
        if k == 0:
            hi = i != 1
        elif i == 1:
            hi = k == 1
        else:
            hi = i <= k
        a.append(1 if hi else 0)
    a.append(1 if k == 0 else 0)
    return a


def static_checks():
    d = load_pitch_data()
    items = d['items']
    check('data: data-pitch-100.js · count 100', d.get('count') == 100 and len(items) == 100, len(items))
    check('data: uiLangs 10', d.get('uiLangs') == LANGS, d.get('uiLangs'))
    check('data: 100 unique ids · ranks 1..100', len({x['id'] for x in items}) == 100 and [x['rank'] for x in items] == list(range(1, 101)))
    cats = {}
    for it in items:
        cats[it['cat']] = cats.get(it['cat'], 0) + 1
    check('data: categories 37/16/16/15/16', cats == {k: v for k, v in CAT_COUNTS.items() if k != 'all'}, cats)
    bad = []
    for it in items:
        ms = morae(it['kana'])
        n = len(ms); k = it['accent']
        typ = 'heiban' if k == 0 else ('atamadaka' if k == 1 else ('odaka' if k == n else 'nakadaka'))
        if ms != it['morae'] or typ != it['type'] or not (0 <= k <= n):
            bad.append((it['id'], it['kana'], ms, it['morae'], k, it['type'], typ))
        for lg in LANGS:
            if not (it.get('m') or {}).get(lg):
                bad.append((it['id'], 'missing m.' + lg))
        if not it.get('ko'):
            bad.append((it['id'], 'missing ko'))
        if not it.get('audio'):
            bad.append((it['id'], 'missing audio'))
    check('data: morae · accent · type · 10-lang meanings · ko · audio complete', not bad, bad[:4])

    # homophone groups share the reading & list the members
    groups = {}
    for it in items:
        if it.get('group'):
            groups.setdefault(it['group'], []).append(it)
    gbad = []
    for g, its in groups.items():
        if len({x['kana'] for x in its}) != 1:
            gbad.append((g, 'kana mismatch'))
        for x in its:
            if sorted(x['pair']['words']) != sorted(y['kanji'] for y in its):
                gbad.append((g, 'pair words mismatch'))
            if len({x['accent'] for x in its}) < 2:
                gbad.append((g, 'no accent contrast'))
    check('data: homophone groups = same kana · contrast accents · pair lists', not gbad and len(groups) == 16, '%d groups %s' % (len(groups), gbad[:3]))
    # spot-check the classic pairs
    by = {}
    for it in items:
        by[it['kanji']] = it
    spot = [('橋', 2, 'odaka'), ('箸', 1, 'atamadaka'), ('端', 0, 'heiban'), ('雨', 1, 'atamadaka'), ('飴', 0, 'heiban'),
            ('柿', 0, 'heiban'), ('牡蠣', 1, 'atamadaka'), ('花', 2, 'odaka'), ('鼻', 0, 'heiban'), ('紙', 2, 'odaka'),
            ('神', 1, 'atamadaka'), ('髪', 2, 'odaka'), ('雪', 2, 'odaka'), ('行き', 0, 'heiban'), ('熱い', 2, 'nakadaka'),
            ('厚い', 0, 'heiban'), ('帰る', 1, 'atamadaka'), ('変える', 0, 'heiban'), ('大丈夫', 3, 'nakadaka'),
            ('新幹線', 3, 'nakadaka'), ('コーヒー', 3, 'nakadaka'), ('好き', 2, 'odaka'), ('元気', 1, 'atamadaka')]
    sbad = [(w, by.get(w, {}).get('accent'), by.get(w, {}).get('type')) for w, a, t in spot
            if not by.get(w) or by[w]['accent'] != a or by[w]['type'] != t]
    check('data: classic accents (橋②箸①端⓪ 雨①飴⓪ 柿⓪牡蠣① 花②鼻⓪ … 신칸센③ 다이죠부③)', not sbad, sbad[:4])

    # audio ids vs B2_AUDIO_MAP
    appjs = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    i = appjs.index('var B2_AUDIO_MAP = {')
    j = appjs.index('\n  };', i)
    b2 = json.loads(appjs[i + len('var B2_AUDIO_MAP = '):j + 4])
    b2vals = set(b2.values())
    reuse = [x for x in items if x.get('audioSrc') == 'reuse']
    new = [x for x in items if x.get('audioSrc') == 'new']
    rbad = [x['id'] for x in reuse if x['audio'] not in b2vals]
    nbad = [x['id'] for x in new if x['audio'] != x['id']]
    check('data: 45 reused B2 clips exist in B2_AUDIO_MAP · 55 new pa-NNN clips', len(reuse) == 45 and len(new) == 55 and not rbad and not nbad,
          'reuse=%d new=%d bad=%s' % (len(reuse), len(new), (rbad + nbad)[:3]))

    html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    check('index.html: pitch.css · app.js?v=20270102pitch100', ('href="%s"' % VER_CSS) in html and ('src="%s"' % VER_APP) in html)
    check('index.html: Kana panel sub-view + 🎵 containers', all(x in html for x in ['id="kanaSubSeg"', 'data-kana-sub="chart"', 'data-kana-sub="pitch"', 'id="kanaChartWrap"', 'id="pitchWrap"', 'id="pitchGuide"', 'id="pitchPills"', 'id="pitchList"', 'id="pitchAudio"']))
    check('index.html: default Kana panel first screen kept (kanaHead · kanaPills · kanaDetail · kanaGrid · kana-foot)', all(x in html for x in ['id="kanaHead"', 'id="kanaPills"', 'id="kanaDetail"', 'id="kanaGrid"', 'class="kana-foot"', 'data-i18n="kanaTitle"']))
    check('preserved: anti-FOUC head bootstrap + vipPass + privacy.html', 'mp-i18n-wait' in html and 'id="vipPass"' in html and os.path.exists(os.path.join(ROOT, 'privacy.html')))
    check('preserved: WHY 3 chips', html.count('class="why-chip"') == 3 and 'id="whyPlay1x"' in html and 'id="whyPlaySlow"' in html and 'id="whyCard"' in html)
    check('preserved: Don\'ts 20 panel + data file', 'id="panel-taboos"' in html and 'id="tabooBanner"' in html and os.path.exists(os.path.join(ROOT, 'data-taboos-20.js')))
    check('preserved: lang-picker · scroll-tabs · scroll-ux · hermes · stamp · tab-polish', all(os.path.exists(os.path.join(ROOT, f)) for f in ['lang-picker.js', 'scroll-tabs.js', 'scroll-ux.js', 'hermes.js', 'stamp.js', 'tab-polish.js', 'taboos.css', 'hermes.css']))
    check('preserved: 16,060 items · 16,574 MP3 count unchanged', '16,060' in html and '16,574' in html)
    check('preserved: no lifetime (평생) card wording', ('평생' not in appjs) and ('평생' not in html))
    check('app.js: PITCH_I18N merged · _pitch QA hook · pitchOnKana', 'PITCH_I18N' in appjs and '_pitch: PITCH_EXPORT' in appjs and 'pitchAfterKanaRender' in appjs)
    check('preserved: PRO guard on locked cards (is-locked → openPro) + no lifetime price card in Pro sheet', "closest('.card.is-locked')" in appjs and "openPro(lkReason)" in appjs and 'data-plan="monthly"' in html and 'data-plan="yearly"' in html and 'data-plan="lifetime"' not in html)
    return d


def overflow(page):
    return page.evaluate('''() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, bw: document.body.scrollWidth })''')


def svg_geometry(page, idx):
    """Return per-card pitch geometry: list of (cy, label) for the circles/texts of the SVG."""
    return page.evaluate('''(i) => {
      const c = document.querySelectorAll('#pitchList .pitch-card')[i];
      const svg = c.querySelector('svg.pitch-svg');
      const cs = Array.from(svg.querySelectorAll('circle')).map(x => ({ cx: +x.getAttribute('cx'), cy: +x.getAttribute('cy'), fill: x.getAttribute('fill') }));
      const ts = Array.from(svg.querySelectorAll('text')).map(x => ({ x: +x.getAttribute('x'), y: +x.getAttribute('y'), t: x.textContent }));
      return { cs: cs, ts: ts, w: svg.getAttribute('width'), h: svg.getAttribute('height'), vb: svg.getAttribute('viewBox') };
    }''', idx)


def pattern_from_geometry(g):
    """High = smaller cy. Return 'H/L' string for the dots (excluding the particle at the end)."""
    ys = sorted({c['cy'] for c in g['cs']})
    if len(ys) == 1:
        return '?' * len(g['cs'])
    hi = ys[0]
    return ''.join('H' if abs(c['cy'] - hi) < 0.01 else 'L' for c in g['cs'])


def wait_audio(page, expr, timeout=8.0):
    t0 = time.time()
    while time.time() - t0 < timeout:
        v = page.evaluate(expr)
        if v:
            return v
        page.wait_for_timeout(120)
    return page.evaluate(expr)


def wait_pitch_ready(page, timeout=10.0):
    t0 = time.time()
    while time.time() - t0 < timeout:
        try:
            if page.evaluate("() => !!(window.MalPopJP && window.MalPopJP._pitch && window.MalPopJP._pitch.ready() && document.querySelectorAll('#pitchList .pitch-card').length === 100)"):
                return True
        except Exception:
            pass
        page.wait_for_timeout(150)
    return False


def compose_collage(shots, out_png, title):
    from PIL import Image, ImageDraw, ImageFont
    imgs = [Image.open(p).convert('RGB') for p in shots]
    pad = 14
    head = 78
    W = pad + sum(im.width + pad for im in imgs)
    H = head + max(im.height for im in imgs) + pad
    canvas = Image.new('RGB', (W, H), (251, 245, 234))
    dr = ImageDraw.Draw(canvas)
    try:
        f1 = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 26)
        f2 = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 15)
    except Exception:
        f1 = f2 = ImageFont.load_default()
    dr.text((pad + 4, 10), title, fill=(21, 36, 63), font=f1)
    dr.text((pad + 4, 46), 'jp.malpop.com · 2027-01-02 · 390×844 live (ko) · 고저 악센트 필수 100단어 · 16,060 items kept', fill=(110, 96, 76), font=f2)
    x = pad
    for i, im in enumerate(imgs):
        canvas.paste(im, (x, head))
        dr.rectangle([x - 1, head - 1, x + im.width, head + im.height], outline=(233, 222, 201), width=1)
        x += im.width + pad
    os.makedirs(os.path.dirname(out_png), exist_ok=True)
    canvas.save(out_png, 'PNG')
    return canvas.size


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--url', default=None)
    ap.add_argument('--out', default=OUT_PNG)
    ap.add_argument('--no-shot', action='store_true')
    args = ap.parse_args()
    url = args.url or (LIVE_URL if args.live else None)

    static_checks()

    srv = None
    if not url:
        srv, port = start_server()
        url = 'http://127.0.0.1:%d/index.html' % port

    if args.live or args.url:
        st, body = None, ''
        for _ in range(20):
            try:
                req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 MalPopPitchQA/1.0'})
                with urllib.request.urlopen(req, timeout=25) as r:
                    st = r.status; body = r.read().decode('utf-8', 'replace')
                break
            except Exception as e:  # noqa
                last = str(e); time.sleep(2)
        check('LIVE: HTTP 200', st == 200, st if st else last)
        check('LIVE: serves app.js?v=20270102pitch100 + pitch.css?v=20270102a + data-pitch-100.js', ('src="%s"' % VER_APP) in body and ('href="%s"' % VER_CSS) in body)

    sync_playwright = load_playwright()
    os.makedirs(SHOT_DIR, exist_ok=True)
    errs = []
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=1)
        pg = ctx.new_page()
        pg.on('console', lambda m: errs.append(('console.' + m.type, m.text[:200])) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errs.append(('pageerror', str(e)[:200])))
        pg.goto(url, wait_until='domcontentloaded')
        pg.wait_for_timeout(1600)

        # ── default state = Kana chart, untouched ──
        st0 = pg.evaluate('''() => ({
          sub: window.MalPopJP.state.kanaSub,
          seg: !!document.querySelector('#kanaSubSeg') && document.querySelector('#kanaSubSeg').offsetParent !== null,
          segBtns: document.querySelectorAll('#kanaSubSeg [data-kana-sub]').length,
          pitchHidden: document.querySelector('#pitchWrap').hidden,
          kanaTiles: document.querySelectorAll('#kanaGrid .kana-tile').length,
          kanaDetail: (document.querySelector('#kanaDetail') || {}).textContent || '',
          trust: (document.querySelector('#heroTrust') || {}).textContent || '',
          whyChips: document.querySelectorAll('#whyTry .why-chip').length,
          dataLoadedEarly: window.MalPopJP._pitch.ready(),
          sw: document.documentElement.scrollWidth, iw: window.innerWidth
        })''')
        check('default: Kana chart shown · pitch sub-view lazy (not loaded)', st0['sub'] == 'chart' and st0['seg'] and st0['segBtns'] == 2 and st0['pitchHidden'] and st0['kanaTiles'] >= 92 and not st0['dataLoadedEarly'],
              'tiles=%s title=%r' % (st0['kanaTiles'], st0['kanaDetail'][:30]))
        check('default: first screen kept (WHY 3 chips · 16,060 items · 16,574 MP3)', st0['whyChips'] == 3 and '16,060' in st0['trust'] and '16,574' in st0['trust'], st0['trust'][:70])
        check('default: 390px no horizontal overflow', st0['sw'] <= st0['iw'] + 1, st0)

        # ── switch to 🎵 pitch accent ──
        pg.click('#kanaSubPitch')
        ok = wait_pitch_ready(pg)
        info = pg.evaluate('''() => ({
          sub: window.MalPopJP.state.kanaSub, visible: window.MalPopJP._pitch.visible(),
          chartHidden: document.querySelector('#kanaChartWrap').hidden, headHidden: document.querySelector('#kanaHead').hidden,
          total: window.MalPopJP._pitch.total(), cards: window.MalPopJP._pitch.cards(), svgs: window.MalPopJP._pitch.svgs(),
          guide: document.querySelectorAll('#pitchGuide .pg-tile').length,
          pills: Array.from(document.querySelectorAll('#pitchPills [data-pitch-cat]')).map(x => [x.getAttribute('data-pitch-cat'), x.textContent.trim()]),
          count: (document.querySelector('#pitchCount') || {}).textContent,
          first: Array.from(document.querySelectorAll('#pitchList .pitch-card')).slice(0, 6).map(c => c.querySelector('.pc-word').textContent),
          playButtons: window.MalPopJP._pitch.playButtons(),
          hero: document.querySelector('.pitch-hero-title').textContent,
          sw: document.documentElement.scrollWidth, iw: window.innerWidth
        })''')
        check('pitch: lazy data loads · 100 cards · 100 pitch-line SVGs · 200 play buttons', ok and info['visible'] and info['total'] == 100 and info['cards'] == 100 and info['svgs'] == 100 and info['playButtons'] == 200, info.get('count'))
        check('pitch: 4-pattern guide · 6 category pills (all + 5)', info['guide'] == 4 and len(info['pills']) == 6, info['pills'])
        check('pitch: chart hidden in pitch view · 390px no horizontal overflow', info['chartHidden'] and info['headHidden'] and info['sw'] <= info['iw'] + 1, (info['sw'], info['iw']))
        check('pitch: order starts 橋 箸 端 雨 飴 柿', info['first'] == ['橋', '箸', '端', '雨', '飴', '柿'], info['first'])

        # ── pitch geometry (H = smaller cy) ──
        g0 = svg_geometry(pg, 0); g1 = svg_geometry(pg, 1); g2 = svg_geometry(pg, 2)
        p0, p1, p2 = pattern_from_geometry(g0), pattern_from_geometry(g1), pattern_from_geometry(g2)
        check('geometry: 橋 尾高 = L H L (が falls) · は/し/が labels', p0 == 'LHL' and [t['t'] for t in g0['ts']] == ['は', 'し', 'が'], (p0, [t['t'] for t in g0['ts']]))
        check('geometry: 箸 頭高 = H L L · 端 平板 = L H H', p1 == 'HLL' and p2 == 'LHH', (p1, p2))
        # 中高 (熱い #28) and 4-mora 平板 (東京 #38), 6-mora 中高 (新幹線 #43)
        for idx, name, exp in [(27, '熱い 中高', 'LHLL'), (37, '東京 平板', 'LHHHH'), (42, '新幹線 中高', 'LHHLLLL'), (99, '大丈夫 中高', 'LHHLLL')]:
            gg = svg_geometry(pg, idx)
            pp = pattern_from_geometry(gg)
            check('geometry #%d %s = %s' % (idx + 1, name, exp), pp == exp, pp)

        # ── category pills filter ──
        fbad = []
        for cid, n in CAT_COUNTS.items():
            if cid == 'all':
                continue
            pg.click('#pitchPills [data-pitch-cat="%s"]' % cid)
            pg.wait_for_timeout(150)
            got = pg.evaluate("() => document.querySelectorAll('#pitchList .pitch-card').length")
            if got != n:
                fbad.append((cid, got, n))
        pg.click('#pitchPills [data-pitch-cat="all"]'); pg.wait_for_timeout(200)
        alln = pg.evaluate("() => document.querySelectorAll('#pitchList .pitch-card').length")
        check('pills: 동음이의어 37 · 여행 16 · 음식·쇼핑 16 · 비즈니스 15 · 매일 16 · 전체 100', not fbad and alln == 100, (fbad, alln))

        # ── audio: 1.0x reuse clip · 0.8x · new clip ──
        pg.evaluate("() => document.querySelector('#pitchList [data-pitch-play]').click()")
        a1 = wait_audio(pg, "() => { var a=window.MalPopJP._pitch.audio(); return (a.src && (a.t > 0 || a.ready > 0)) ? a : null; }")
        check('audio 1.0x: 橋 → existing B2 clip vc-place-20.mp3 plays', 'vc-place-20.mp3' in (a1 or {}).get('src', '') and (a1 or {}).get('err', 0) == 0, a1)
        pg.wait_for_timeout(700)
        # 0.8x on 箸 (index 1 → pa-002 is reused vc-food-34) ; new clip on 端 (#3 → pa-003)
        pg.evaluate("() => document.querySelectorAll('#pitchList [data-pitch-play]')[1].click()")   # card #01 (橋) 0.8x
        pg.wait_for_timeout(180)
        a2 = pg.evaluate("() => window.MalPopJP._pitch.audio()")
        check('audio 0.8x: playbackRate 0.8 · is-playing state on the pressed button', abs(a2.get('rate', 0) - 0.8) < 0.01 and pg.evaluate("() => document.querySelectorAll('#pitchList .pc-play.is-playing').length") >= 1, a2)
        pg.wait_for_timeout(900)
        pg.evaluate("() => { var b = document.querySelectorAll('#pitchList [data-pitch-play]')[4]; b.click(); }")   # card #03 端 1.0x → new pa-003
        a3 = wait_audio(pg, "() => { var a=window.MalPopJP._pitch.audio(); return (a.src.indexOf('pa-003') !== -1 && (a.t > 0 || a.ready > 0)) ? a : null; }")
        check('audio: new clip pa-003.mp3 (端) streams from B2 · no error', 'pa-003.mp3' in (a3 or {}).get('src', '') and (a3 or {}).get('err', 0) == 0, a3)
        pg.wait_for_timeout(700)
        # random extra new clips (東京 pa-038 · コーヒー pa-058 · 大丈夫 pa-100)
        pg.evaluate("() => document.querySelector('#pitchPills [data-pitch-cat=\"travel\"]').click()"); pg.wait_for_timeout(200)
        pg.evaluate("() => document.querySelector('#pitchList .pitch-card [data-pitch-play]').click()")   # 東京 (first travel card)
        a4 = wait_audio(pg, "() => { var a=window.MalPopJP._pitch.audio(); return (a.src.indexOf('pa-038') !== -1 && (a.t > 0 || a.ready > 0)) ? a : null; }")
        check('audio: new clip pa-038.mp3 (東京) plays', 'pa-038.mp3' in (a4 or {}).get('src', '') and (a4 or {}).get('err', 0) == 0, a4)
        pg.wait_for_timeout(800)
        toast = pg.evaluate("() => { var t=document.querySelector('#toast'); return {txt: t.textContent, on: t.classList.contains('show')}; }")
        check('audio: zero error toast after 4 plays', not toast['on'] or toast['txt'] == '', toast)
        pg.click('#pitchPills [data-pitch-cat="all"]'); pg.wait_for_timeout(200)

        # ── 10 UI languages: localised chrome labels · no empty · no overflow ──
        lang_bad = []; hero_titles = {}; overflow_bad = []
        nkeys = pg.evaluate("() => Object.keys(window.MalPopJP.I18N.en).filter(function(k){ return k.indexOf('pitch') === 0 || k.indexOf('kanaSub') === 0; }).length")
        for lg in LANGS:
            pg.evaluate("(l) => window.MalPopJP.setLang(l)", lg)
            pg.wait_for_timeout(260)
            snap = pg.evaluate('''() => {
              var d = window.MalPopJP.I18N[window.MalPopJP.state.lang];
              var ks = Object.keys(d).filter(function(k){ return k.indexOf('pitch') === 0 || k.indexOf('kanaSub') === 0; });
              var el = document.querySelector('.pitch-hero-title');
              var tile = document.querySelector('#pitchGuide .pg-tile .pg-desc');
              var cards = document.querySelectorAll('#pitchList .pitch-card');
              var mean0 = cards[0] ? cards[0].querySelector('.pc-mean').textContent : '';
              var type0 = cards[0] ? cards[0].querySelector('.pc-type').textContent : '';
              var cat0 = cards[0] ? cards[0].querySelector('.pc-cat').textContent : '';
              var pill1 = document.querySelector('#pitchPills [data-pitch-cat="homophone"]');
              return { n: ks.length, empty: ks.filter(function(k){ return !d[k]; }),
                       hero: el ? el.textContent : '', desc: tile ? tile.textContent : '', mean0: mean0, type0: type0, cat0: cat0,
                       pill: pill1 ? pill1.textContent : '', seg: document.querySelector('#kanaSubPitch').textContent,
                       sw: document.documentElement.scrollWidth, iw: window.innerWidth,
                       iconv: encodeURIComponent(document.querySelector('#pitchList .pc-word').textContent) };
            }''')
            hero_titles[lg] = snap['hero']
            if snap['n'] != nkeys or snap['empty'] or not snap['hero'] or not snap['desc'] or not snap['mean0'] or snap['mean0'] == 'undefined' or not snap['type0'] or not snap['cat0'] or not snap['pill']:
                lang_bad.append((lg, snap['n'], snap['empty'], snap['hero'][:20], snap['mean0'][:20]))
            if snap['sw'] > snap['iw'] + 1:
                overflow_bad.append((lg, snap['sw'], snap['iw']))
        check('i18n: 10 UI languages × %d pitch keys all filled · cards/guide/pills localised' % nkeys, not lang_bad, lang_bad[:3])
        check('i18n: hero title differs for every non-English language (9/9)', len({hero_titles[l] for l in LANGS if l != 'en'} - {hero_titles['en']}) == 9, list(hero_titles.values())[:2])
        check('i18n: 390px no horizontal overflow in any of 10 languages', not overflow_bad, overflow_bad[:3])
        # specific ko wording + hangul pronunciation
        pg.evaluate("() => window.MalPopJP.setLang('ko')"); pg.wait_for_timeout(250)
        ko = pg.evaluate('''() => Array.from(document.querySelectorAll('#pitchList .pitch-card')).slice(0, 3).map(c => [c.querySelector('.pc-word').textContent, c.querySelector('.pc-kana').textContent, c.querySelector('.pc-phon').textContent, c.querySelector('.pc-mean').textContent, c.querySelector('.pc-type').textContent])''')
        check('ko UI: 한글 발음 하시 · 뜻 다리/젓가락/끝 · 尾高/頭高/平板', ko == [['橋', 'はし', '하시', '다리', '尾高'], ['箸', 'はし', '하시', '젓가락', '頭高'], ['端', 'はし', '하시', '끝; 가장자리', '平板']], ko)
        check('ko UI: sub-view button label 🎵 고저 악센트 · 100', pg.evaluate("() => document.querySelector('#kanaSubPitch').textContent.trim()") == '🎵 고저 악센트 · 100')

        # ── screenshots (390×844, ko) ──
        shots = []
        if not args.no_shot:
            pg.evaluate("() => window.scrollTo(0, 0)"); pg.wait_for_timeout(300)
            p1 = os.path.join(SHOT_DIR, 'live_1_top.png'); pg.screenshot(path=p1); shots.append(p1)
            pg.evaluate("() => document.querySelector('.pitch-hero').scrollIntoView({block:'start'})"); pg.wait_for_timeout(350)
            p2 = os.path.join(SHOT_DIR, 'live_2_hero.png'); pg.screenshot(path=p2); shots.append(p2)
            pg.evaluate("() => document.querySelector('#pitchGuide').scrollIntoView({block:'start'})"); pg.wait_for_timeout(350)
            p3 = os.path.join(SHOT_DIR, 'live_3_guide.png'); pg.screenshot(path=p3); shots.append(p3)
            pg.evaluate("() => document.querySelector('#pitchList .pitch-card').scrollIntoView({block:'start'})"); pg.wait_for_timeout(350)
            p4 = os.path.join(SHOT_DIR, 'live_4_cards.png'); pg.screenshot(path=p4); shots.append(p4)
            pg.evaluate("() => { var cs=document.querySelectorAll('#pitchList .pitch-card'); cs[36].scrollIntoView({block:'start'}); }"); pg.wait_for_timeout(350)
            p5 = os.path.join(SHOT_DIR, 'live_5_cards2.png'); pg.screenshot(path=p5); shots.append(p5)
            if not args.no_shot:
                sz = compose_collage(shots, args.out, 'jp.malpop.com 고저 악센트 필수 100단어 — LIVE')
                check('collage saved: %s' % args.out, os.path.exists(args.out) and os.path.getsize(args.out) > 50000, sz)

        # ── desktop 1280: 2-col · no overflow ──
        pg2 = ctx.new_page()
        pg2.set_viewport_size({'width': 1280, 'height': 900})
        pg2.goto(url, wait_until='domcontentloaded'); pg2.wait_for_timeout(1200)
        pg2.evaluate("() => window.MalPopJP.setLang('ko')"); pg2.wait_for_timeout(250)
        pg2.click('#kanaSubPitch'); 
        t0 = time.time()
        while time.time() - t0 < 10 and pg2.evaluate("() => document.querySelectorAll('#pitchList .pitch-card').length !== 100"):
            pg2.wait_for_timeout(150)
        d = pg2.evaluate('''() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, cards: document.querySelectorAll('#pitchList .pitch-card').length,
            cols: getComputedStyle(document.querySelector('#pitchList')).gridTemplateColumns.split(' ').length,
            guideCols: getComputedStyle(document.querySelector('#pitchGuide .pg-grid')).gridTemplateColumns.split(' ').length })''')
        check('desktop 1280: 2-col cards · 4-col guide · no horizontal overflow', d['cards'] == 100 and d['cols'] == 2 and d['guideCols'] == 4 and d['sw'] <= d['iw'] + 1, d)
        if not args.no_shot:
            pg2.evaluate("() => document.querySelector('.pitch-hero').scrollIntoView({block:'start'})"); pg2.wait_for_timeout(300)
            pg2.screenshot(path=os.path.join(SHOT_DIR, 'desktop_pitch.png'))
        pg2.close()

        check('console/page errors: 0', not errs, errs[:4])
        b.close()
    if srv:
        srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok)
    print('\nSUMMARY %d/%d PASS' % (passed, len(results)))
    json.dump({'at': time.strftime('%Y-%m-%dT%H:%M:%S%z'), 'live': bool(args.live or args.url), 'url': url,
               'passed': passed, 'total': len(results),
               'results': [{'name': n, 'ok': ok, 'detail': d} for n, ok, d in results]},
              open('/workspace/work-jp-pitch100/qa_report_%s.json' % ('live' if (args.live or args.url) else 'local'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    sys.exit(0 if passed == len(results) else 1)


if __name__ == '__main__':
    main()
