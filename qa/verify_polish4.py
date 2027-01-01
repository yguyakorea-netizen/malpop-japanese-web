#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""🔧 MalPop polish4 QA — jp (literal 탭 이름 · Glue SAMPLE 한 단어 B2 재생) · en (교과서 vs 현실 🐢 0.8x → real).

SITE inferred from the script's repo folder (repos/malpop-japanese-web → jp · repos/malpop-english-web → en).
  LOCAL : python3 qa/verify_polish4.py            (B2 requests intercepted, 0 Class B calls · served from work-polish4)
  LIVE  : python3 qa/verify_polish4.py --live     (https://jp.malpop.com / https://en.malpop.com · B2 HEAD 200 실재생)
"""
import argparse
import functools
import http.server
import json
import os
import socketserver
import sys
import threading
import time
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SITE = 'jp' if 'japanese' in ROOT else ('en' if 'english' in ROOT else '?')
WD = '/workspace/work-polish4'
LIVE = {'jp': 'https://jp.malpop.com/', 'en': 'https://en.malpop.com/'}[SITE]
VER = 'app.js?v=20270101b2pro15514'
B2_BASE = {'jp': 'https://f004.backblazeb2.com/file/malpop-audio/japanese/audio/b2/',
           'en': 'https://f004.backblazeb2.com/file/malpop-audio/english/audio/b2/'}[SITE]
PRO_KEY = {'jp': 'malpop_jp_pro_v1', 'en': 'malpop_en_pro_v1'}[SITE]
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


HOOK = """
  window.__lastAudio = null;
  (function(){
    var orig = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function(){ window.__lastAudio = this; return orig.apply(this, arguments); };
  })();
"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    a = ap.parse_args()
    live = a.live
    tag = 'LIVE' if live else 'LOCAL'

    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    check('repo: index.html loads ' + VER + ' · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and 'id="vipPass"' in idx and os.path.exists(os.path.join(ROOT, 'privacy.html')))

    if SITE == 'jp':
        i = app.index('var I18N_V2 = ') + len('var I18N_V2 = ')
        j = app.index('\n', i)
        obj = json.loads(app[i:j].strip().rstrip(';'))
        check('repo: literal tab 10 UI languages = Literal→Natural (ko 직역→자연)', obj['ko']['tabLiteral'] == '🔄 직역→자연 (200)'
              and all('Natural' in obj[l]['tabLiteral'] or '→' in obj[l]['tabLiteral'] or '→' in obj[l]['tabLiteral'] for l in obj),
              obj['ko']['tabLiteral'])
        check('repo: ko srcLiteral 직역→자연', obj['ko']['srcLiteral'] == '직역→자연', obj['ko']['srcLiteral'])
        check('repo: glue word button (glue-wrow · glue-word-btn · speak-big)', 'glue-wrow' in app and 'glue-word-btn' in app and '.glue-wrow' in open(os.path.join(ROOT, 'styles.css'), encoding='utf-8').read())
        check('repo: B2_AUDIO_MAP 15,514 · ですけど → gl-word-001', 'gl-word-001' in app and len(json.loads(
            __import__('re').search(r'var B2_AUDIO_MAP = (\{.*?\n  \});', app, __import__('re').S).group(1))) == 15514)
    else:
        check('repo: textbook 0.8x speaks it.real (not it.textbook)',
              "esc(it.textbook) + '\" data-lang=\"en-US\" data-rate=\"0.8\"" not in app
              and "esc(it.real) + '\" data-lang=\"en-US\" data-rate=\"0.8\"" in app)
        check('repo: B2 map 3,519 · Totally. / For sure. → tb-09-real', '"Totally. / For sure.": "tb-09-real"' in app)
    check('repo: audio/sample MP3 count unchanged', len([f for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3')]) == (357 if SITE == 'jp' else 355))

    # B2 HEAD probes (live mode: real HEAD 200 · local mode: served from work-polish4 out)
    if SITE == 'jp':
        probes = ['gl-word-001', 'gl-word-003', 'gl-word-041', 'gl-word-082-polite', 'gl-word-083-polite']
        outdirs = [os.path.join(WD, 'jp_gl', 'out')]
    else:
        probes = ['tb-09-real', 'tb-03-textbook', 'tb-11-textbook', 'tb-12-real']
        outdirs = [os.path.join(WD, 'en_tb', 'out')]
    if live:
        for fid in probes:
            url = B2_BASE + fid + '.mp3'
            want = os.path.getsize(os.path.join(outdirs[0], fid + '.mp3'))
            try:
                req = urllib.request.Request(url, method='HEAD', headers={'Origin': LIVE.rstrip('/')})
                with urllib.request.urlopen(req, timeout=30) as r:
                    ct = r.headers.get('Content-Type', '')
                    cl = int(r.headers.get('Content-Length', '0'))
                    check(tag + ' B2 HEAD ' + fid + '.mp3 → 200 audio/mpeg · cl=' + str(cl),
                          r.status == 200 and ct.startswith('audio/mpeg') and cl == want,
                          {'ct': ct, 'cl': cl, 'want': want})
            except Exception as e:  # noqa
                check(tag + ' B2 HEAD ' + fid + '.mp3', False, str(e)[:160])

    sync_playwright = load_playwright()
    srv = None
    if live:
        base = LIVE
    else:
        srv, port = start_server()
        base = 'http://127.0.0.1:%d/' % port

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])
        ctx = b.new_context(viewport={'width': 1280, 'height': 900})
        ctx.add_init_script(HOOK)
        if not live:
            # Class-B-safe: answer every B2 request from work-polish4 out/ (abort if missing)
            def handle(route):
                u = route.request.url
                fid = u.rsplit('/', 1)[-1].replace('.mp3', '')
                for od in outdirs:
                    fp = os.path.join(od, fid + '.mp3')
                    if os.path.exists(fp):
                        route.fulfill(status=200, content_type='audio/mpeg', body=open(fp, 'rb').read())
                        return
                if 'backblazeb2.com' in u:
                    route.abort()
                    return
                route.continue_()
            ctx.route('**/*', handle)
        errors = []
        pg = ctx.new_page()
        pg.on('console', lambda m: errors.append('console: ' + m.text[:200]) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errors.append('pageerror: ' + str(e)[:200]))
        pg.goto(base, wait_until='domcontentloaded', timeout=60000)
        pg.wait_for_selector('.mode-tab', timeout=30000)
        # Korean UI
        pg.evaluate("(k) => { try { localStorage.setItem(k, JSON.stringify({pro:true, plan:'vip', checkedAt: Date.now()})); } catch(e){} }", PRO_KEY)
        pg.evaluate("() => { try { localStorage.setItem('malpop_jp_lang_v1', 'ko'); localStorage.setItem('malpop_en_lang_v1', 'ko'); } catch(e){} }")
        pg.reload(wait_until='domcontentloaded')
        pg.wait_for_selector('.mode-tab', timeout=30000)
        pg.wait_for_timeout(600)

        def open_tab(tab):
            # hermes v1.0: the 10 tabs outside the core 5 live behind the More ▾ button (#hxMoreBtn)
            pg.evaluate("""(t) => { const nav = document.querySelector('.tabs-wrap .mode-tabs');
                const btn = document.getElementById('hxMoreBtn');
                const b = document.querySelector('.mode-tab[data-tab="' + t + '"]');
                if (b && b.classList.contains('hx-x') && nav && !nav.classList.contains('is-open') && btn) btn.click(); }""", tab)
            pg.wait_for_timeout(420)
            pg.click('.mode-tab[data-tab="%s"]' % tab)
            pg.wait_for_timeout(250)

        if SITE == 'jp':
            # 1) literal tab label (hermes: the literal tab is behind More ▾ — open the panel so innerText renders)
            pg.evaluate("() => { const nav = document.querySelector('.tabs-wrap .mode-tabs'); const btn = document.getElementById('hxMoreBtn'); if (btn && nav && !nav.classList.contains('is-open')) btn.click(); }")
            pg.wait_for_timeout(450)
            tabtxt = pg.evaluate("() => { const t = document.querySelector('.mode-tab[data-tab=\"literal\"]'); return t ? t.innerText.trim() : null; }")
            # tab-polish.js (2026-12-31 mobile keep-all) splits the label into .tab-lbl + .tab-n, so
            # innerText now carries a line break between label and count - compare on whitespace-normalised text.
            check(tag + ' literal tab label = 🔄 직역→자연 (200)',
                  bool(tabtxt) and ' '.join(tabtxt.split()) == '🔄 직역→자연 (200)', tabtxt)
            # 2) glue tab: #001 word button → B2 gl-word-001
            open_tab('connectors')
            pg.wait_for_selector('#glueList .glue-card[data-id="cn-001"]', timeout=20000)
            pg.wait_for_timeout(400)
            wb = pg.evaluate("() => { const c = document.querySelector('#glueList .glue-card[data-id=\"cn-001\"]'); const b = c.querySelector('.glue-wrow [data-speak]'); return b ? {text: b.getAttribute('data-speak'), cls: b.className} : null; }")
            check(tag + ' glue #001 word button: data-speak=ですけど', bool(wb) and wb['text'] == 'ですけど', wb)
            pg.evaluate("() => document.querySelector('#glueList .glue-card[data-id=\"cn-001\"] .glue-wrow [data-speak]').click()")
            info = None
            for _ in range(30):
                time.sleep(0.15)
                info = pg.evaluate("() => { const a = window.__lastAudio; return a ? {src: a.src, rate: a.playbackRate, t: a.currentTime, dur: a.duration, paused: a.paused, err: a.error ? a.error.code : null} : null; }")
                if info and info['t'] > 0.05:
                    break
            check(tag + ' glue #001 word plays B2 japanese/audio/b2/gl-word-001.mp3', bool(info) and 'japanese/audio/b2/gl-word-001.mp3' in info['src'], info)
            check(tag + ' glue #001 word audio really playing (t>0.05 & rate 1)', bool(info) and info['t'] > 0.05 and abs(info['rate'] - 1) < 0.01, info)
            # 3) pair card polite word → gl-word-082-polite
            pg.click('[data-glue-cat="pair"]')
            pg.wait_for_selector('#glueList .glue-card[data-id="cn-082"]', timeout=20000)
            pg.wait_for_timeout(300)
            pg.evaluate("() => document.querySelector('#glueList .glue-card[data-id=\"cn-082\"] .glue-pair-polite [data-speak]').click()")
            info2 = None
            for _ in range(30):
                time.sleep(0.15)
                info2 = pg.evaluate("() => { const a = window.__lastAudio; return a ? {src: a.src, rate: a.playbackRate, t: a.currentTime} : null; }")
                if info2 and info2['t'] > 0.05:
                    break
            check(tag + ' glue pair cn-082 polite ですから → gl-word-082-polite.mp3', bool(info2) and 'gl-word-082-polite.mp3' in info2['src'], info2)
            # 4) literal card 0.8x still it.ja (natural)
            open_tab('literal')
            pg.wait_for_timeout(700)
            lt = pg.evaluate("() => { const c = document.querySelector('#litList .lit-card:not(.is-locked)'); if (!c) return null; const slow = c.querySelector('.parity-acts [data-rate=\"0.8\"]'); const ja = c.querySelector('.lit-right .lit-jp'); return slow && ja ? {speak: slow.getAttribute('data-speak'), ja: ja.innerText.trim()} : null; }")
            check(tag + ' literal card 🐢 0.8x data-speak = natural it.ja', bool(lt) and lt['speak'] == lt['ja'], lt)
        else:
            # 1) textbook tab: #09 0.8x → real
            pg.click('.mode-tab[data-tab="textbook"]')
            pg.wait_for_selector('#textbookList .tb-card[data-id="tb-09"]', timeout=20000)
            pg.wait_for_timeout(400)
            det = pg.evaluate("""() => { const c = document.querySelector('#textbookList .tb-card[data-id="tb-09"]');
                const slow = c.querySelector('.actions [data-rate="0.8"]'); const real = c.querySelector('.tb-real .tb-jp'); const tb = c.querySelector('.tb-textbook .tb-jp');
                return {slow: slow ? slow.getAttribute('data-speak') : null, real: real ? (real.textContent || '').trim() : null, tb: tb ? (tb.textContent || '').trim() : null}; }""")
            check(tag + ' textbook #09 0.8x data-speak = real 문장 (not textbook)', bool(det) and det['slow'] == det['real'] and det['slow'] != det['tb'], det)
            pg.evaluate("() => document.querySelector('#textbookList .tb-card[data-id=\"tb-09\"] .actions [data-rate=\"0.8\"]').click()")
            info = None
            for _ in range(40):
                time.sleep(0.15)
                info = pg.evaluate("() => { const a = window.__lastAudio; return a ? {src: a.src, rate: a.playbackRate, t: a.currentTime, dur: a.duration, paused: a.paused, err: a.error ? a.error.code : null} : null; }")
                if info and info['t'] > 0.05:
                    break
            check(tag + ' textbook #09 0.8x plays B2 english/audio/b2/tb-09-real.mp3', bool(info) and 'english/audio/b2/tb-09-real.mp3' in info['src'], info)
            check(tag + ' textbook #09 0.8x audio playing at playbackRate 0.8', bool(info) and info['t'] > 0.05 and abs(info['rate'] - 0.8) < 0.01, info)
            # 2) textbook text row 🔊 still textbook
            rbtn = pg.evaluate("() => { const c = document.querySelector('#textbookList .tb-card[data-id=\"tb-09\"]'); const b = c.querySelector('.tb-textbook [data-speak]'); return b ? b.getAttribute('data-speak') : null; }")
            check(tag + ' textbook #09 교과서 줄 🔊 = textbook 문장 (변경 없음)', rbtn == 'I quite agree with you.', rbtn)
            # 3) loop3 still real
            l3 = pg.evaluate("() => { const c = document.querySelector('#textbookList .tb-card[data-id=\"tb-09\"]'); const b = c.querySelector('.actions [data-loop3]'); return b ? b.getAttribute('data-loop3') : null; }")
            check(tag + ' textbook #09 🔁 3회 = real 문장', l3 == 'Totally. / For sure.', l3)

        # layout: no horizontal overflow in the checked tabs
        ow = pg.evaluate("() => ({w: document.documentElement.scrollWidth, vw: window.innerWidth})")
        check(tag + ' desktop 1280: no horizontal overflow', ow['w'] <= ow['vw'], ow)
        check(tag + ' console/pageerror 0', len([e for e in errors if 'net::ERR' not in e]) == 0, errors[:4])
        b.close()

    if srv:
        srv.shutdown()
    fails = [x for x in results if not x[1]]
    print('\n%d/%d PASS' % (len(results) - len(fails), len(results)))
    os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
    out = os.path.join(HERE, 'out', 'report_polish4_%s.txt' % ('live' if live else 'local'))
    with open(out, 'w', encoding='utf-8') as f:
        f.write('MalPop %s — 🔧 polish4 QA · %s · %s\n' % (SITE, tag, time.strftime('%Y-%m-%d %H:%M:%S')))
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)[:300]) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (len(results) - len(fails), len(results)))
    print('report', out)
    return 1 if fails else 0


if __name__ == '__main__':
    raise SystemExit(main())
