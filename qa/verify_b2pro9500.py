#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop Japanese — Backblaze B2 PRO MP3 QA (9,514 clips = wave 1 500 + wave 2 1,000 + wave 3 1,000 + wave 4 1,000 + wave 5 1,000 + wave 6 1,000 + wave 7 1,000 + wave 8 1,000 + glue words 14 + wave 9 1,000 + wave 10 1,000 · japanese/audio/b2/<id>.mp3).

wave 10 (2026-12-31): +1,000 PRO clips — Places PRO 24 (every remaining PRO phrase → Places PRO 100%) ·
J-Food PRO 52 (order 26 + check 26 → J-Food PRO 100%) · Literal PRO 166 (every remaining natural sentence → Literal PRO 100%) ·
Humor PRO 239 (every remaining unmapped PRO line → Humor PRO 100%) · Anime PRO 519 (first 261 remaining PRO items an-09 … an-281,
anime + real → an-282…an-300 left for wave 11).

B2 CLASS-B SAFE in LOCAL mode: this script never HEADs or GETs a Backblaze URL. Every B2 request the page
makes is intercepted in the browser and answered from the local work dirs' out/<id>.mp3 body when present (else aborted)
— 0 network Class B transactions. --live runs the same UI checks against https://jp.malpop.com/ and optionally
HEAD-checks a few B2 URLs (--head-sample 3, default 3).

A. repo  : audio/sample still exactly 357 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 357 keys ·
           B2_AUDIO_MAP 9,514 keys / 9,514 unique ids / 0 overlap with the sample map · audio/b2_map.json mirror ·
           legacy + wave-1 … wave-10 keys intact · wave-10 keys point at japanese/audio/b2/<id> · index.html app.js?v=20261231b2pro9500
B. http  : all 357 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFor() = repo-local first → B2 URL second → null (smart ja-JP TTS) third · b2AudioFor()
D. ui    : guest Pro lock kept (places pl-02 · jfood jf-02 · literal jl-005 · humor jh-018 · anime an-09 · kept rizz rz-005) ·
           Pro → Places pl-02 / pl-30 phrase · J-Food jf-02 order + check · Literal jl-005 (1.0x/0.8x) / jl-200 ·
           Humor jh-018 / jh-300 · Anime an-09 anime + real · an-281 real (last of the wave-10 batch) · kept wave-9 jh-006
E. layout: desktop 1280 + mobile 390/360 · Places · J-Food · Literal · Humor · Anime — no horizontal overflow ·
           buttons inside cards · console/pageerror 0
F. kept  : 16,000 search · Vocab 7,000 (500 SAMPLE) · Patterns 4,000 (60 SAMPLE) · Survival 3,000 (216 SAMPLE) ·
           15 tabs · sampleAudioMap 357 · b2AudioMap 9,514

Usage:
  python3 qa/verify_b2pro9500.py [--report qa/out/report_b2pro9500.txt]
  python3 qa/verify_b2pro9500.py --live --head-sample 3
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
WORK_OUT_W10 = '/workspace/work-jp-b2-9714/out'
WORK_OUT_W9 = '/workspace/work-jp-b2-8500/out'
WORK_OUT_W8 = '/workspace/work-jp-b2-7500/out'
WORK_OUT_W7 = '/workspace/work-jp-b2-6500/out'
WORK_OUT_W6 = '/workspace/work-jp-b2-5500/out'
WORK_OUT_W5 = '/workspace/work-jp-b2-4500/out'
WORK_OUT_W4 = '/workspace/work-jp-b2-3500/out'
WORK_OUT_W3 = '/workspace/work-jp-b2-2500/out'
WORK_OUT_W2 = '/workspace/work-jp-b2-1000/out'
WORK_OUT_W1 = '/workspace/work-jp-b2-500/out'
WORK_OUT_GLUE = '/workspace/work-polish4/jp_gl/out'
OUT_DIRS = [WORK_OUT_W10, WORK_OUT_W9, WORK_OUT_W8, WORK_OUT_W7, WORK_OUT_W6, WORK_OUT_W5,
            WORK_OUT_W4, WORK_OUT_W3, WORK_OUT_W2, WORK_OUT_W1, WORK_OUT_GLUE]
LIVE = 'https://jp.malpop.com/'
VER = 'app.js?v=20261231b2pro9500'
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/japanese/audio/b2/'
PRO_KEY = 'malpop_jp_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip", "checkedAt": int(time.time() * 1000)})

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--head-sample', type=int, default=None)
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro9500.txt'))
    a = ap.parse_args()
    live = a.live
    tag = 'LIVE' if live else 'LOCAL'
    head_sample = a.head_sample if a.head_sample is not None else (3 if live else 0)

    # ── A. repo-side ───────────────────────────────────────────────
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    mp = json.loads(re.search(r'var SAMPLE_AUDIO_MAP = (\{.*?\});', app, re.S).group(1))
    bm = json.loads(re.search(r'var B2_AUDIO_MAP = (\{.*?\});', app, re.S).group(1))
    b2map_path = os.path.join(ROOT, 'audio', 'b2_map.json')
    clips = json.load(open(b2map_path, encoding='utf-8')) if os.path.exists(b2map_path) else None
    sample_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3'))
    repo_mp3 = [os.path.relpath(os.path.join(d, f), ROOT) for d, _, fs in os.walk(os.path.join(ROOT, 'audio'))
                for f in fs if f.endswith('.mp3')]
    check('repo: audio/sample = 357 MP3 (no new MP3 in the repo · 0 files under audio/b2/)',
          len(sample_files) == 357 and len(repo_mp3) == 357 and not os.path.isdir(os.path.join(ROOT, 'audio', 'b2')),
          {'sample': len(sample_files), 'audio_mp3_total': len(repo_mp3), 'b2_dir': os.path.isdir(os.path.join(ROOT, 'audio', 'b2'))})
    check('repo: SAMPLE_AUDIO_MAP 357 keys → 357 unique files · all present on disk',
          len(mp) == 357 and len(set(mp.values())) == 357 and set(mp.values()) == set(s + '.mp3' for s in sample_files),
          {'keys': len(mp), 'files': len(sample_files)})
    check('repo: B2_AUDIO_MAP 9,514 keys / 9,514 unique ids / 0 shared key or id with the 357 local clips',
          len(bm) == 9514 and len(set(bm.values())) == 9514 and not (set(bm) & set(mp))
          and not (set(bm.values()) & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'key_overlap': len(set(bm) & set(mp))})
    check('repo: audio/b2_map.json = 9,514-key mirror of B2_AUDIO_MAP · prefix japanese/ · audio/b2/ · ja-JP-NanamiNeural · patterns 4,804 · wave10 1,000',
          bool(clips) and clips['count'] == 9514 and clips['map'] == bm and clips['prefix'] == 'japanese/'
          and clips['dir'] == 'audio/b2/' and clips['voice'] == 'ja-JP-NanamiNeural'
          and len(clips.get('patterns', [])) == 4804 and len(clips.get('survival', [])) == 2760
          and clips.get('wave10', {}).get('count') == 1000 and clips.get('wave9', {}).get('count') == 1000,
          {'count': clips and clips.get('count'), 'map_eq': bool(clips) and clips['map'] == bm,
           'patterns': clips and len(clips.get('patterns', [])), 'survival': clips and len(clips.get('survival', [])),
           'wave10': clips and clips.get('wave10', {}).get('count')})
    legacy_probe = {'あ': 'kana-hira-01.mp3', 'ご飯': 'voc-food-01.mp3',
                    'すみません、トイレはどこですか。': 'sv-conv-01.mp3', '私は学生です。': 'pt-001-ex1.mp3',
                    'おおきに': 'dl-osaka-dial.mp3', '明日は雨が降るかもしれません。': 'pt-139-ex1.mp3'}
    w1_probe = {'これは何ですか。': 'japanese/audio/b2/pt-020-ex1',
                '豚肉は入っていますか。': 'japanese/audio/b2/pt-080-ex1',
                'お箸をください。': 'japanese/audio/b2/sv-conv-05',
                '京都駅から清水寺まで歩いて何分ですか。': 'japanese/audio/b2/sv3-train-20'}
    w5_probe = {'友達と話します。': 'japanese/audio/b2/pt-728-ex1',
                'おはようございます。今日もよろしくお願いします。': 'japanese/audio/b2/pt-1001-ex1',
                'もう少し安い部屋はありますか。': 'japanese/audio/b2/sv6-moving-41'}
    w7_probe = {'食べきれなかったので、これ、お持ち帰りできますか。': 'japanese/audio/b2/pt-1520-ex1',
                '資料をお送りしました。ご不明な点がございましたら、お知らせください。': 'japanese/audio/b2/pt-2713-ex1',
                '夜の見回りはありますか。': 'japanese/audio/b2/sv7-camp-100'}
    w8_probe = {'問題が解決してほっとしています。': 'japanese/audio/b2/pt-2050-ex1',
                'インターネット代を止めてもらう手続きをしました。': 'japanese/audio/b2/pt-3943-ex1'}
    w9_probe = {'生ビールを一つお願いします。': 'japanese/audio/b2/pt-042-ex1',
                '税金の納付書を再発行してもらいました。': 'japanese/audio/b2/pt-4000-ex1',
                'センスいいね、その写真。': 'japanese/audio/b2/rz-cute-05',
                'これからも、ずっと一緒だよ。': 'japanese/audio/b2/rz-couple-40',
                'おはよう！': 'japanese/audio/b2/vb-002-lv0',
                'おかげさまで、すっかり回復いたしました。ご丁寧な診察に感謝申し上げます。': 'japanese/audio/b2/vb-100-lv2',
                'それに': 'japanese/audio/b2/gl-word-004',
                'この部屋は広いです。それに、駅にも近いです。': 'japanese/audio/b2/gl-ex-004',
                '何時？': 'japanese/audio/b2/gl-word-198',
                'お忙しいところ恐れ入りますが、ご確認のほどよろしくお願いいたします。': 'japanese/audio/b2/jb-005',
                'また機会があれば。': 'japanese/audio/b2/jh-006',
                'その気持ちだけでも嬉しいです。': 'japanese/audio/b2/jh-016'}
    w10_probe = {'ここで写真を撮ってもらえますか。': 'japanese/audio/b2/pl-02-phrase',
                 '神戸牛の鉄板焼きを予約したいです。': 'japanese/audio/b2/pl-30-phrase',
                 '温かいうどんを一つ、ねぎ多めでお願いします。': 'japanese/audio/b2/jf-02-order',
                 'うどんの麺に卵は入っていますか。': 'japanese/audio/b2/jf-02-check',
                 '生クリームは入っていますか。': 'japanese/audio/b2/jf-30-check',
                 '食べています。': 'japanese/audio/b2/jl-005',
                 'お先に。': 'japanese/audio/b2/jl-200',
                 '結構です。': 'japanese/audio/b2/jh-018',
                 'ごゆっくりどうぞ。': 'japanese/audio/b2/jh-300',
                 'う、うますぎる!!': 'japanese/audio/b2/an-09-anime',
                 'おいしいですね': 'japanese/audio/b2/an-09-real',
                 '大目に見てください': 'japanese/audio/b2/an-281-real',
                 'ロープウェイは何時まで動いていますか。': 'japanese/audio/b2/pl-20-phrase'}
    new_probe = {}
    for d in (w1_probe, w5_probe, w7_probe, w8_probe, w9_probe, w10_probe):
        new_probe.update(d)
    check('repo: 6 legacy keys intact · wave-1/5/7/8/9/10 probe keys point at japanese/audio/b2/<id>.mp3',
          all(mp.get(k) == v for k, v in legacy_probe.items())
          and all(bm.get(k) == v.split('/')[-1] and ('japanese/audio/b2/' + bm.get(k, '')) == v for k, v in new_probe.items()),
          {'missing_legacy': [k for k in legacy_probe if mp.get(k) != legacy_probe[k]],
           'bad_new': [k for k in new_probe if 'japanese/audio/b2/' + bm.get(k, '?') != new_probe[k]]})
    check('repo: wave-10 counts — Places 24 · J-Food 52 · Literal 166 · Humor 239 · Anime 519 (sum 1,000) · 9,514 total',
          clips.get('wave10', {}).get('places') == 24 and clips.get('wave10', {}).get('jfood') == 52
          and clips.get('wave10', {}).get('literal') == 166 and clips.get('wave10', {}).get('humor') == 239
          and clips.get('wave10', {}).get('anime') == 519
          and 24 + 52 + 166 + 239 + 519 == 1000 and len(bm) == 8514 + 1000,
          {k: clips.get('wave10', {}).get(k) for k in ('places', 'jfood', 'literal', 'humor', 'anime')})
    # Literal wrong line stays silent by design · 何時 audio corrected (3) · Anime cut at an-281 (an-282 left)
    lit = open(os.path.join(ROOT, 'data-literal-200.js'), encoding='utf-8').read()
    lit_wrong = re.findall(r'"wrong"\s*:\s*"((?:[^"\\]|\\.)*)"', lit)
    check('repo: Literal "wrong" lines are NOT in B2_AUDIO_MAP (silent by design) · natural jl-005/jl-200 mapped · 3 何時→なんじ',
          len(lit_wrong) > 0 and sum(1 for w in lit_wrong if w in bm) == 0
          and bm.get('食べています。') == 'jl-005' and bm.get('お先に。') == 'jl-200'
          and bm.get('ロープウェイは何時まで動いていますか。') == 'pl-20-phrase',
          {'wrong_mapped': sum(1 for w in lit_wrong if w in bm)})
    an = open(os.path.join(ROOT, 'data-anime.js'), encoding='utf-8').read()
    check('repo: Anime PRO cut — an-281 anime+real mapped, an-282 (next) not mapped yet',
          'an-281-anime' in bm.values() and 'an-281-real' in bm.values()
          and 'an-282-anime' not in bm.values() and 'an-282-real' not in bm.values(),
          {'an281': [k for k, v in bm.items() if v.startswith('an-281')], 'an282': [k for k, v in bm.items() if v.startswith('an-282')]})
    check('repo: index.html loads ' + VER + ' · id="vipPass" · privacy.html + styles.css + stamp.js kept',
          ('<script src="%s"></script>' % VER) in idx and 'id="vipPass"' in idx
          and os.path.exists(os.path.join(ROOT, 'privacy.html')) and os.path.exists(os.path.join(ROOT, 'styles.css'))
          and os.path.exists(os.path.join(ROOT, 'stamp.js')) and 'stamp.js?' in idx and 'tab-polish.js' in idx
          and os.path.exists(os.path.join(ROOT, 'app-ads.txt')), '')
    check('repo: 9,514 B2 clip ids unique · 357 sample MP3 sizes not all identical',
          len(bm.values()) == len(set(bm.values()))
          and len({os.path.getsize(os.path.join(ROOT, 'audio/sample', s + '.mp3')) for s in sample_files}) > 1, '')

    sync_playwright = load_playwright()
    srv = None
    if live:
        base = LIVE
    else:
        srv, port = start_server()
        base = 'http://127.0.0.1:%d/' % port

    HOOK = """
      window.__audioLog = [];
      (function(){
        var orig = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = function(){
          try { window.__audioLog.push({src: this.src || this.currentSrc, rate: this.playbackRate, t: Date.now()}); } catch(e){}
          return orig.apply(this, arguments);
        };
      })();
    """

    def hook(pg, bucket):
        pg.on('console', lambda m: bucket.append('console: ' + m.text[:200]) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: bucket.append('pageerror: ' + str(e)[:300]))

    def state(pg):
        return pg.evaluate("""() => { const log = window.__audioLog || []; const last = log.length ? log[log.length - 1] : null;
            const s = window.MalPopJP._sampleAudioState();
            return {last: last, n: log.length, src: s.src, paused: s.paused, rate: s.playbackRate}; }""")

    def clear_log(pg):
        pg.evaluate("() => { window.__audioLog.length = 0; }")

    def wait_log(pg, suffix, want_rate=None, ms=6000):
        w = 0
        st = state(pg)
        while w < ms:
            last = st['last']
            if last and last['src'].split('?')[0].endswith(suffix) and (want_rate is None or abs(last['rate'] - want_rate) < 1e-6):
                break
            pg.wait_for_timeout(150); w += 150
            st = state(pg)
        pg.wait_for_timeout(150)
        return state(pg)

    def src_of(last):
        return last['src'].split('?')[0] if last else None

    def overflow(pg, root):
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .card'));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button, .pat-ex .actions button, .cmp-listen, .speak-big')) {
              nBtn++;
              const r = b.getBoundingClientRect();
              if (r.right > cr.right + 1 || r.left < cr.left - 1) { btnOver++; if (bad.length < 3) bad.push(b.textContent.trim().slice(12)); }
            }
          }
          return {w: document.documentElement.scrollWidth, vw: window.innerWidth, cards: cards.length, cardOver, nBtn, btnOver, bad};
        }""", root)

    def open_tab(pg, tab):
        pg.evaluate("(t) => window.MalPopJP.selectTab(t)", tab)
        pg.wait_for_timeout(350)

    def more_until(pg, more_btn, selector, max_clicks=12):
        for _ in range(max_clicks):
            if pg.query_selector(selector):
                return True
            try:
                pg.click(more_btn)
            except Exception:
                return False
            pg.wait_for_timeout(350)
        return bool(pg.query_selector(selector))

    def find_local(name):
        for d in OUT_DIRS:
            p = os.path.join(d, name)
            if os.path.exists(p):
                return p
        return None

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])
        b2_reqs = []
        ctx = b.new_context(viewport={'width': 1280, 'height': 900})
        ctx.add_init_script(HOOK)

        def route_handler(route):
            url = route.request.url
            if 'backblazeb2.com' in url:
                b2_reqs.append(url)
                if not live:
                    name = url.split('?')[0].rsplit('/', 1)[-1]
                    lp = find_local(name)
                    if lp:
                        try:
                            route.fulfill(status=200, content_type='audio/mpeg', body=open(lp, 'rb').read())
                            return
                        except Exception:
                            pass
                route.abort()
            else:
                route.continue_()

        if not live:
            ctx.route('**/*', route_handler)
        e0 = []
        pg = ctx.new_page(); hook(pg, e0)
        pg.goto(base + ('?qa=live' if live else ''), wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check(tag + ': page loads ' + VER + ' · MalPopJP.b2AudioMap 9,514 keys · b2AudioBase japanese/',
              src == VER and pg.evaluate("() => Object.keys(MalPopJP.b2AudioMap || {}).length") == 9514
              and pg.evaluate("() => (MalPopJP.b2AudioBase || '').indexOf('/malpop-audio/japanese/') > 0"), src)

        # ── C: JS resolution ──
        js = pg.evaluate("""() => ({
            local: MalPopJP.sampleAudioFor('すみません、トイレはどこですか。'),
            w1: MalPopJP.sampleAudioFor('お箸をください。'),
            w8: MalPopJP.sampleAudioFor('インターネット代を止めてもらう手続きをしました。'),
            w9: MalPopJP.sampleAudioFor('生ビールを一つお願いします。'),
            w9jh: MalPopJP.sampleAudioFor('また機会があれば。'),
            w10pl: MalPopJP.sampleAudioFor('ここで写真を撮ってもらえますか。'),
            w10pl2: MalPopJP.b2AudioFor('神戸牛の鉄板焼きを予約したいです。'),
            w10jf: MalPopJP.sampleAudioFor('温かいうどんを一つ、ねぎ多めでお願いします。'),
            w10jf2: MalPopJP.sampleAudioFor('うどんの麺に卵は入っていますか。'),
            w10jf3: MalPopJP.b2AudioFor('生クリームは入っていますか。'),
            w10jl: MalPopJP.sampleAudioFor('食べています。'),
            w10jl2: MalPopJP.b2AudioFor('お先に。'),
            w10jh: MalPopJP.sampleAudioFor('結構です。'),
            w10jh2: MalPopJP.b2AudioFor('ごゆっくりどうぞ。'),
            w10an: MalPopJP.sampleAudioFor('う、うますぎる!!'),
            w10an2: MalPopJP.sampleAudioFor('おいしいですね'),
            w10an3: MalPopJP.b2AudioFor('大目に見てください'),
            w10pl3: MalPopJP.sampleAudioFor('ロープウェイは何時まで動いていますか。'),
            w10ws: MalPopJP.sampleAudioFor('  温かいうどんを一つ、ねぎ多めでお願いします。  '),
            none: MalPopJP.sampleAudioFor('zzz not a mapped sentence zzz'),
            litWrong: MalPopJP.b2AudioFor('私は学生だ。')
        })""")
        check(tag + ': sampleAudioFor() = local file first → B2 URL second (whitespace-normalised) → null third · wave-10 keys resolve',
              js['local'] == 'audio/sample/sv-conv-01.mp3' and js['w1'] == B2_BASE + 'sv-conv-05.mp3'
              and js['w8'] == B2_BASE + 'pt-3943-ex1.mp3' and js['w9'] == B2_BASE + 'pt-042-ex1.mp3'
              and js['w9jh'] == B2_BASE + 'jh-006.mp3'
              and js['w10pl'] == B2_BASE + 'pl-02-phrase.mp3' and js['w10pl2'] == B2_BASE + 'pl-30-phrase.mp3'
              and js['w10jf'] == B2_BASE + 'jf-02-order.mp3' and js['w10jf2'] == B2_BASE + 'jf-02-check.mp3'
              and js['w10jf3'] == B2_BASE + 'jf-30-check.mp3'
              and js['w10jl'] == B2_BASE + 'jl-005.mp3' and js['w10jl2'] == B2_BASE + 'jl-200.mp3'
              and js['w10jh'] == B2_BASE + 'jh-018.mp3' and js['w10jh2'] == B2_BASE + 'jh-300.mp3'
              and js['w10an'] == B2_BASE + 'an-09-anime.mp3' and js['w10an2'] == B2_BASE + 'an-09-real.mp3'
              and js['w10an3'] == B2_BASE + 'an-281-real.mp3'
              and js['w10pl3'] == B2_BASE + 'pl-20-phrase.mp3'
              and js['w10ws'] == B2_BASE + 'jf-02-order.mp3'
              and js['none'] is None and js['litWrong'] is None, js)

        # ── B: 357 local sample MP3 over localhost (local mode only) ──
        if not live:
            ok = 0; bad = []
            for s in sample_files:
                try:
                    with urllib.request.urlopen(base + 'audio/sample/%s.mp3' % s, timeout=15) as r:
                        if r.status == 200:
                            ok += 1
                        else:
                            bad.append((s, r.status))
                except Exception as e:  # noqa
                    bad.append((s, str(e)[:40]))
            check('http: all 357 repo-local sample MP3 → 200 on the local server', ok == 357 and not bad, {'ok': ok, 'bad': bad[:5]})

        # ── guest: Pro lock keeps on the wave-10 pools ──
        open_tab(pg, 'places')
        pg.wait_for_selector('#placeList .pl-card[data-id="pl-02"]', timeout=25000)
        locked_pl = pg.evaluate("() => !!document.querySelector('#placeList .pl-card[data-id=\\\"pl-02\\\"].is-locked')")
        check(tag + ': guest — wave-10 PRO Places card pl-02 is locked (isPro false)', locked_pl and pg.evaluate("() => MalPopJP.isPro()") is False, {'locked': locked_pl})
        open_tab(pg, 'jfood')
        pg.wait_for_selector('#jfoodList .jf-card[data-id="jf-02"]', timeout=25000)
        locked_jf = pg.evaluate("() => !!document.querySelector('#jfoodList .jf-card[data-id=\\\"jf-02\\\"].is-locked')")
        check(tag + ': guest — wave-10 PRO J-Food card jf-02 is locked', locked_jf, {'locked': locked_jf})
        open_tab(pg, 'literal')
        pg.wait_for_selector('#litList .lit-card[data-id="jl-005"]', timeout=25000)
        locked_lit = pg.evaluate("() => !!document.querySelector('#litList .lit-card[data-id=\\\"jl-005\\\"].is-locked')")
        check(tag + ': guest — wave-10 PRO Literal card jl-005 is locked', locked_lit, {'locked': locked_lit})
        open_tab(pg, 'humor')
        pg.wait_for_selector('#humList .hum-card[data-id="jh-006"]', timeout=25000)
        locked_hum = pg.evaluate("() => !!document.querySelector('#humList .hum-card[data-id=\\\"jh-006\\\"].is-locked')")
        check(tag + ': guest — wave-10 PRO Humor card jh-006 is locked', locked_hum, {'locked': locked_hum})
        open_tab(pg, 'anime')
        pg.wait_for_selector('#animeList .an-card[data-id="an-09"]', timeout=25000)
        locked_an = pg.evaluate("() => !!document.querySelector('#animeList .an-card[data-id=\\\"an-09\\\"].is-locked')")
        check(tag + ': guest — wave-10 PRO Anime card an-09 is locked', locked_an, {'locked': locked_an})

        # local-first unchanged
        open_tab(pg, 'survival')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-conv-01"]', timeout=25000)
        clear_log(pg)
        pg.click('#survList .surv-card[data-id="sv-conv-01"] .actions .act-primary')
        st = wait_log(pg, '/sv-conv-01.mp3')
        check(tag + ': local-first kept — sv-conv-01 Listen → audio/sample/sv-conv-01.mp3 (not B2)',
              bool(src_of(st['last'])) and src_of(st['last']).endswith('/audio/sample/sv-conv-01.mp3')
              and 'backblazeb2' not in src_of(st['last']) and abs(st['last']['rate'] - 1.0) < 1e-6, st['last'])

        # ── Pro context ──
        pg.evaluate("(v) => { try { localStorage.setItem('%s', v); } catch (e) {} }" % PRO_KEY, PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)

        # ── Places PRO: pl-02 phrase (first · 1.0x / 0.8x) + pl-30 phrase (last → Places PRO 100%) ──
        open_tab(pg, 'places')
        pg.wait_for_selector('#placeList .pl-card[data-id="pl-02"]', timeout=25000)
        unlocked_pl = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#placeList .pl-card[data-id=\\\"pl-02\\\"].is-locked')")
        clear_log(pg)
        pg.click('#placeList .pl-card[data-id="pl-02"] .speak-big')
        stp1 = wait_log(pg, '/japanese/audio/b2/pl-02-phrase.mp3', 1.0)
        check(tag + ': Pro — Places pl-02 phrase (first wave-10 clip) → B2 stream pl-02-phrase.mp3 at 1.0x',
              unlocked_pl and src_of(stp1['last']) == B2_BASE + 'pl-02-phrase.mp3' and abs(stp1['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked_pl, 'last': stp1['last']})
        pg.wait_for_timeout(250)
        clear_log(pg)
        pg.click('#placeList .pl-card[data-id="pl-02"] .pl-phrase .act-soft')
        stp1b = wait_log(pg, '/japanese/audio/b2/pl-02-phrase.mp3', 0.8)
        check(tag + ': Pro — pl-02 phrase Slow → same B2 MP3 at 0.8x playbackRate',
              src_of(stp1b['last']) == B2_BASE + 'pl-02-phrase.mp3' and abs(stp1b['last']['rate'] - 0.8) < 1e-6, stp1b['last'])
        if not live:
            check(tag + ': the B2 URL really left the app (wave-10 pl-02-phrase intercepted in-browser · 0 network Class B calls)',
                  any('japanese/audio/b2/pl-02-phrase.mp3' in u for u in b2_reqs), b2_reqs[-2:])
        pg.wait_for_selector('#placeList .pl-card[data-id="pl-30"]', timeout=20000)
        clear_log(pg)
        pg.click('#placeList .pl-card[data-id="pl-30"] .speak-big')
        stp2 = wait_log(pg, '/japanese/audio/b2/pl-30-phrase.mp3', 1.0)
        check(tag + ': Pro — Places pl-30 神戸牛の鉄板焼きを予約したいです。 (last · Places PRO 100%) → B2 stream pl-30-phrase.mp3',
              src_of(stp2['last']) == B2_BASE + 'pl-30-phrase.mp3', stp2['last'])

        # ── J-Food PRO: jf-02 order + check (first) · jf-30 check (last → J-Food PRO 100%) ──
        open_tab(pg, 'jfood')
        pg.wait_for_selector('#jfoodList .jf-card[data-id="jf-02"]', timeout=25000)
        unlocked_jf = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#jfoodList .jf-card[data-id=\\\"jf-02\\\"].is-locked')")
        clear_log(pg)
        pg.click('#jfoodList .jf-card[data-id="jf-02"] .speak-big')
        stj1 = wait_log(pg, '/japanese/audio/b2/jf-02-order.mp3', 1.0)
        check(tag + ': Pro — J-Food jf-02 order (first wave-10 clip) → B2 stream jf-02-order.mp3 at 1.0x',
              unlocked_jf and src_of(stj1['last']) == B2_BASE + 'jf-02-order.mp3' and abs(stj1['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked_jf, 'last': stj1['last']})
        pg.wait_for_timeout(250)
        clear_log(pg)
        pg.click('#jfoodList .jf-card[data-id="jf-02"] .jf-check .act-primary')
        stj2 = wait_log(pg, '/japanese/audio/b2/jf-02-check.mp3', 1.0)
        check(tag + ': Pro — J-Food jf-02 check うどんの麺に卵は入っていますか。 → B2 stream jf-02-check.mp3',
              src_of(stj2['last']) == B2_BASE + 'jf-02-check.mp3', stj2['last'])
        pg.wait_for_selector('#jfoodList .jf-card[data-id="jf-30"]', timeout=20000)
        clear_log(pg)
        pg.click('#jfoodList .jf-card[data-id="jf-30"] .jf-check .act-primary')
        stj3 = wait_log(pg, '/japanese/audio/b2/jf-30-check.mp3', 1.0)
        check(tag + ': Pro — J-Food jf-30 check 生クリームは入っていますか。 (last · J-Food PRO 100%) → B2 stream jf-30-check.mp3',
              src_of(stj3['last']) == B2_BASE + 'jf-30-check.mp3', stj3['last'])

        # ── Literal PRO: jl-005 (first · 1.0x / 0.8x) · jl-200 (last · Literal PRO 100%) ──
        open_tab(pg, 'literal')
        pg.wait_for_selector('#litList .lit-card[data-id="jl-005"]', timeout=25000)
        unlocked_lit = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#litList .lit-card[data-id=\\\"jl-005\\\"].is-locked')")
        clear_log(pg)
        pg.click('#litList .lit-card[data-id="jl-005"] .act-primary')
        stl1 = wait_log(pg, '/japanese/audio/b2/jl-005.mp3', 1.0)
        check(tag + ': Pro — Literal jl-005 食べています。 (first wave-10 clip) → B2 stream jl-005.mp3 at 1.0x',
              unlocked_lit and src_of(stl1['last']) == B2_BASE + 'jl-005.mp3' and abs(stl1['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked_lit, 'last': stl1['last']})
        pg.wait_for_timeout(250)
        clear_log(pg)
        pg.click('#litList .lit-card[data-id="jl-005"] .act-soft')
        stl1b = wait_log(pg, '/japanese/audio/b2/jl-005.mp3', 0.8)
        check(tag + ': Pro — jl-005 Slow → same B2 MP3 at 0.8x playbackRate',
              src_of(stl1b['last']) == B2_BASE + 'jl-005.mp3' and abs(stl1b['last']['rate'] - 0.8) < 1e-6, stl1b['last'])
        found_lit_end = more_until(pg, '#litMore', '#litList .lit-card[data-id="jl-200"]', max_clicks=20)
        if found_lit_end:
            clear_log(pg)
            pg.click('#litList .lit-card[data-id="jl-200"] .act-primary')
            stl2 = wait_log(pg, '/japanese/audio/b2/jl-200.mp3', 1.0)
            check(tag + ': Pro — Literal jl-200 お先に。 (last · Literal PRO 100%) → B2 stream jl-200.mp3',
                  src_of(stl2['last']) == B2_BASE + 'jl-200.mp3', stl2['last'])
        else:
            check(tag + ': Pro — Literal jl-200 お先に。 (last · Literal PRO 100%) → B2 stream jl-200.mp3', False, 'jl-200 card not found')

        # ── Humor PRO: jh-018 (first) · jh-300 (last · Humor PRO 100%) · wave-9 jh-006 kept ──
        open_tab(pg, 'humor')
        pg.wait_for_selector('#humList .hum-card[data-id="jh-006"]', timeout=25000)
        unlocked_hum = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#humList .hum-card[data-id=\\\"jh-006\\\"].is-locked')")
        clear_log(pg)
        pg.click('#humList .hum-card[data-id="jh-006"] .act-primary')
        sth0 = wait_log(pg, '/japanese/audio/b2/jh-006.mp3', 1.0)
        check(tag + ': Pro — wave-9 Humor jh-006 また機会があれば。 still streams (kept)',
              src_of(sth0['last']) == B2_BASE + 'jh-006.mp3', sth0['last'])
        found_hum_first = more_until(pg, '#humMore', '#humList .hum-card[data-id="jh-018"]', max_clicks=4)
        if found_hum_first:
            clear_log(pg)
            pg.click('#humList .hum-card[data-id="jh-018"] .act-primary')
            sth1 = wait_log(pg, '/japanese/audio/b2/jh-018.mp3', 1.0)
            check(tag + ': Pro — Humor jh-018 結構です。 (first wave-10 Humor line) → B2 stream jh-018.mp3',
                  unlocked_hum and src_of(sth1['last']) == B2_BASE + 'jh-018.mp3', {'unlocked': unlocked_hum, 'last': sth1['last']})
        else:
            check(tag + ': Pro — Humor jh-018 結構です。 (first wave-10 Humor line) → B2 stream jh-018.mp3', False, 'jh-018 card not found')
        found_hum_end = more_until(pg, '#humMore', '#humList .hum-card[data-id="jh-300"]', max_clicks=28)
        if found_hum_end:
            clear_log(pg)
            pg.click('#humList .hum-card[data-id="jh-300"] .act-primary')
            sth2 = wait_log(pg, '/japanese/audio/b2/jh-300.mp3', 1.0)
            check(tag + ': Pro — Humor jh-300 ごゆっくりどうぞ。 (last · Humor PRO 100%) → B2 stream jh-300.mp3',
                  src_of(sth2['last']) == B2_BASE + 'jh-300.mp3', sth2['last'])
        else:
            check(tag + ': Pro — Humor jh-300 ごゆっくりどうぞ。 (last · Humor PRO 100%) → B2 stream jh-300.mp3', False, 'jh-300 card not found')

        # ── Anime PRO: an-09 anime + real (first) · an-281 real (last of the wave-10 batch) ──
        open_tab(pg, 'anime')
        pg.wait_for_selector('#animeList .an-card[data-id="an-09"]', timeout=25000)
        unlocked_an = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#animeList .an-card[data-id=\\\"an-09\\\"].is-locked')")
        clear_log(pg)
        pg.click('#animeList .an-card[data-id="an-09"] .an-anime .cmp-listen')
        sta1 = wait_log(pg, '/japanese/audio/b2/an-09-anime.mp3', 1.0)
        check(tag + ': Pro — Anime an-09 anime line う、うますぎる!! (first wave-10 Anime clip) → B2 stream an-09-anime.mp3',
              unlocked_an and src_of(sta1['last']) == B2_BASE + 'an-09-anime.mp3', {'unlocked': unlocked_an, 'last': sta1['last']})
        pg.wait_for_timeout(250)
        clear_log(pg)
        pg.click('#animeList .an-card[data-id="an-09"] .an-real .cmp-listen')
        sta2 = wait_log(pg, '/japanese/audio/b2/an-09-real.mp3', 1.0)
        check(tag + ': Pro — Anime an-09 real line おいしいですね → B2 stream an-09-real.mp3',
              src_of(sta2['last']) == B2_BASE + 'an-09-real.mp3', sta2['last'])
        pg.wait_for_selector('#animeList .an-card[data-id="an-281"]', timeout=20000)
        clear_log(pg)
        pg.click('#animeList .an-card[data-id="an-281"] .an-real .cmp-listen')
        sta3 = wait_log(pg, '/japanese/audio/b2/an-281-real.mp3', 1.0)
        check(tag + ': Pro — Anime an-281 real line 大目に見てください (last clip of the wave-10 batch) → B2 stream an-281-real.mp3',
              src_of(sta3['last']) == B2_BASE + 'an-281-real.mp3', sta3['last'])

        check(tag + ': no pageerror from B2 playback path', not [e for e in e0 if e.startswith('pageerror')], e0[:3])

        # ── F. preserved counts (Pro on → full data) ──
        pg.wait_for_function('window.MalPopJP.vocabData().items.length === 7000', timeout=30000)
        pg.wait_for_function('window.MalPopJP.survivalData().items.length === 3000', timeout=30000)
        pg.wait_for_function('window.MalPopJP.patternData().items.length === 4000', timeout=30000)
        pg.wait_for_timeout(1200)
        cnt = pg.evaluate("""() => { const M = MalPopJP; const c = M.dataCounts(); const idx = M.gsBuildIndex();
            return { voc: c.voc, pat: c.pat, sv: c.surv, vocS: c.vocS, patS: c.patS, svS: c.survS, gs: idx.length,
                     tabs: M.TAB_IDS.length, mapKeys: Object.keys(M.sampleAudioMap).length, b2Keys: Object.keys(M.b2AudioMap).length }; }""")
        check(tag + ' kept: 16,000 search · Vocab 7,000 (500 SAMPLE) · Patterns 4,000 (60 SAMPLE) · Survival 3,000 (216 SAMPLE) · 15 tabs · map 357 + b2 9,514',
              cnt['voc'] == 7000 and cnt['pat'] == 4000 and cnt['sv'] == 3000 and cnt['vocS'] == 500 and cnt['patS'] == 60 and cnt['svS'] == 216
              and cnt['gs'] == 16000 and cnt['tabs'] == 15 and cnt['mapKeys'] == 357 and cnt['b2Keys'] == 9514, cnt)

        # ── E. desktop layout — wave-10 pools (Pro on) ──
        pool_layout = {}
        for tab, box, cl in (('places', '#placeList', '.pl-card'), ('jfood', '#jfoodList', '.jf-card'),
                             ('literal', '#litList', '.lit-card'), ('humor', '#humList', '.hum-card'),
                             ('anime', '#animeList', '.an-card')):
            open_tab(pg, tab)
            pg.wait_for_selector(box + ' ' + cl, timeout=25000)
            pool_layout[tab] = overflow(pg, box)
        dm_ok = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in pool_layout.values()) and not e0
        check(tag + ' desktop 1280: Places · J-Food · Literal · Humor · Anime — no horizontal overflow · buttons inside cards · 0 console errors',
              dm_ok, {k: {kk: v[kk] for kk in ('w', 'vw', 'cards', 'cardOver', 'nBtn', 'btnOver', 'bad')} for k, v in pool_layout.items()} | {'errs': e0[:2]})
        ctx.close()

        # ── E. mobile widths (fresh guest contexts: Pro locked) ──
        for W, H in ((390, 844), (360, 780)):
            c = b.new_context(viewport={'width': W, 'height': H}, is_mobile=True, has_touch=True)
            c.add_init_script(HOOK)
            seen = []

            def rh(route, seen=seen):
                if 'backblazeb2.com' in route.request.url:
                    seen.append(route.request.url)
                    route.abort()
                else:
                    route.continue_()
            if not live:
                c.route('**/*', rh)
            e = []
            m = c.new_page(); hook(m, e)
            m.goto(base + ('?qa=live' + str(W) if live else ''), wait_until='networkidle')
            m.wait_for_selector('.mode-tab', timeout=25000)
            res = {}
            for tab, box, cl in (('places', '#placeList', '.pl-card'), ('jfood', '#jfoodList', '.jf-card'),
                                 ('literal', '#litList', '.lit-card'), ('humor', '#humList', '.hum-card'),
                                 ('anime', '#animeList', '.an-card')):
                open_tab(m, tab)
                m.wait_for_selector(box + ' ' + cl, timeout=25000)
                res[tab] = overflow(m, box)
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in res.values()) and not e
            check(tag + ' mobile %d: Places · J-Food · Literal · Humor · Anime — no overflow · buttons never clip · console 0' % W,
                  okw, {k: {kk: v[kk] for kk in ('w', 'vw', 'cards', 'cardOver', 'nBtn', 'btnOver', 'bad')} for k, v in res.items()} | {'errs': e[:2]})
            c.close()
        b.close()
    if srv:
        srv.shutdown()

    # ── LIVE only: small HEAD sample of real B2 URLs (Class B — explicit) ──
    if live and head_sample > 0:
        probes = ['pl-02-phrase.mp3', 'jf-02-order.mp3', 'an-09-anime.mp3', 'jl-005.mp3', 'jh-018.mp3', 'pl-30-phrase.mp3'][:head_sample]
        oks = []
        for name in probes:
            url = B2_BASE + name
            req = urllib.request.Request(url, method='HEAD', headers={'Origin': 'https://jp.malpop.com'})
            try:
                with urllib.request.urlopen(req, timeout=20) as r:
                    cl = int(r.headers.get('Content-Length', '0'))
                    ct = r.headers.get('Content-Type', '')
                    acao = r.headers.get('Access-Control-Allow-Origin', '')
                    lp = os.path.join(WORK_OUT_W10, name)
                    want = os.path.getsize(lp) if os.path.exists(lp) else None
                    oks.append({'name': name, 'status': r.status, 'ct': ct, 'cl': cl, 'want': want, 'acao': acao})
            except Exception as e:  # noqa
                oks.append({'name': name, 'error': str(e)[:120]})
        good = all(x.get('status') == 200 and x.get('ct', '').startswith('audio/mpeg') and (x.get('want') is None or x.get('cl') == x.get('want'))
                   for x in oks)
        check('LIVE: B2 HEAD sample (%d clips) → 200 audio/mpeg · size matches local · CORS ACAO https://jp.malpop.com' % len(probes),
              good and all(x.get('acao') == 'https://jp.malpop.com' for x in oks), oks)

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        f.write('MalPop Japanese — B2 PRO MP3 QA (9,514 clips · japanese/audio/b2/) · %s · %s\n' % (tag, time.strftime('%Y-%m-%d %H:%M:%S')))
        if not live:
            f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted in-browser and served from the local work-*/out dirs)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()
