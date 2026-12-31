#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""🎙️ MalPop Japanese — +200 core MP3 QA (Survival +100 · Patterns +100 → 357 sample clips · v2.7b).

Checks (local server by default · --live runs the same checks against https://jp.malpop.com/):
  A. Repo: audio/sample 357 MP3 files · SAMPLE_AUDIO_MAP 357 keys → 357 unique files · legacy 157 entries intact
           · new keys mapped (sv-conv-02 · sv-emg-02 · sv5-airport-04 · pt-003-ex1 · pt-019-ex2 · pt-139-ex1)
           · index.html app.js?v=20270101b2pro12514 · id="vipPass" · privacy.html kept · 357 md5 unique
  B. HTTP: all 357 sample MP3 return 200
  C. UI: Survival sv-conv-02 (new) Listen → sv-conv-02.mp3 · Slow 0.8x · 🔁 3x loop 1.0 → 0.8 → 1.0
         Survival dining sv-dining-02 · airport sv5-airport-02 · re-take sv5-airport-04
         Patterns pt-003 ex1/ex2 → pt-003-ex1/2.mp3 · travel pt-063 ex1 → pt-063-ex1.mp3
         PRO pt-009 locked for guest → unlocked with Pro record → pt-009-ex1.mp3
  D. Preserved: search index 16,000 · Vocab 7,000 · Patterns 4,000 (60 SAMPLE) · Survival 3,000 (216 SAMPLE) · 15 tabs · guest Pro lock
  E. Desktop 1280 + mobile 390/360/320: no horizontal overflow · .actions buttons never clip · console/page errors 0

Usage: python3 qa/verify_core200.py [--live] [--report qa/out/report_core200.txt]
"""
import argparse, functools, hashlib, http.server, json, os, re, socketserver, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LIVE = 'https://jp.malpop.com/'
VER = 'app.js?v=20270101b2pro12514'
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
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_core200.txt'))
    a = ap.parse_args()
    live = a.live
    tag = 'LIVE' if live else 'LOCAL'

    # ── A. repo-side ─────────────────────────────────────────────
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    mp = json.loads(re.search(r'var SAMPLE_AUDIO_MAP = (\{.*?\});', app, re.S).group(1))
    sample_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3'))
    check('repo: audio/sample = 357 MP3 files', len(sample_files) == 357, len(sample_files))
    check('repo: SAMPLE_AUDIO_MAP 357 keys → 357 unique files · all present on disk',
          len(mp) == 357 and len(set(mp.values())) == 357 and set(mp.values()) == set(s + '.mp3' for s in sample_files),
          {'keys': len(mp), 'files': len(sample_files), 'missing': sorted(set(s + '.mp3' for s in sample_files) - set(mp.values()))[:5]})
    vals = list(mp.values())
    man_legacy = json.load(open(os.path.join(HERE, 'sample_mp3_manifest.json'), encoding='utf-8'))['clips']
    legacy_ids = {c['id'] for c in man_legacy if c.get('batch') != 'core200-2026-12-30'}
    new_ids = {c['id'] for c in man_legacy if c.get('batch') == 'core200-2026-12-30'}
    new_vals = {v for v in vals if os.path.basename(v)[:-4] in new_ids}
    sv_new = sum(1 for v in new_vals if v.startswith('sv'))
    pt_new = sum(1 for v in new_vals if re.match(r'pt-\d+-ex\d\.mp3$', v))
    check('repo: legacy 157 + new 200 = 357 (new: Survival 100 · Patterns 100) · manifest 357 clips',
          len(legacy_ids) == 157 and len(new_ids) == 200 and sv_new == 100 and pt_new == 100 and len(man_legacy) == 357,
          {'legacy': len(legacy_ids), 'new': len(new_ids), 'sv_new': sv_new, 'pt_new': pt_new})
    legacy_probe = {'あ': 'kana-hira-01.mp3', 'ご飯': 'voc-food-01.mp3',
                    'すみません、トイレはどこですか。': 'sv-conv-01.mp3',
                    '私は学生です。': 'pt-001-ex1.mp3', '笑顔がかわいいね。': 'rz-cute-01.mp3',
                    'おおきに': 'dl-osaka-dial.mp3', 'お世話になっております。田中商事の山田です。': 'bz-email-01.mp3',
                    '考えておきます。': 'hm-softno-01.mp3'}
    check('repo: legacy 157 entries intact (spot-check 8 legacy keys · exact paths)',
          all(mp.get(k) == v for k, v in legacy_probe.items()), {k: mp.get(k) for k in legacy_probe})
    new_probe = {'これ、温めてもらえますか。': 'sv-conv-02.mp3', 'おはようございます。': 'sv-emg-02.mp3',
                 '荷物をここに預けます。': 'sv5-airport-04.mp3', 'トイレはどこですか。': 'pt-003-ex1.mp3',
                 '入場料はいくらですか。': 'pt-019-ex2.mp3', '明日は雨が降るかもしれません。': 'pt-139-ex1.mp3'}
    check('repo: new keys mapped (sv-conv-02 · sv-emg-02 · sv5-airport-04 · pt-003-ex1 · pt-019-ex2 · pt-139-ex1)',
          all(mp.get(k) == v for k, v in new_probe.items()), {k: mp.get(k) for k in new_probe})
    check('repo: index.html loads ' + VER + ' · id="vipPass" · privacy.html kept · styles.css kept',
          ('<script src="%s"></script>' % VER) in idx and 'id="vipPass"' in idx
          and os.path.exists(os.path.join(ROOT, 'privacy.html')) and os.path.exists(os.path.join(ROOT, 'styles.css')), '')
    new_files = ['sv-conv-02', 'sv5-airport-04', 'sv5-clinic-04', 'pt-003-ex1', 'pt-019-ex2', 'pt-079-ex2', 'pt-139-ex1']
    check('repo: new MP3 sizes ≥ 800 B (24 kHz mono 48 kbps)', all(os.path.getsize(os.path.join(ROOT, 'audio/sample', s + '.mp3')) >= 800 for s in new_files), new_files)
    md5s = [hashlib.md5(open(os.path.join(ROOT, 'audio/sample', s + '.mp3'), 'rb').read()).hexdigest() for s in sample_files]
    check('repo: 357 sample MP3 all distinct (md5 unique → 0 duplicate audio)', len(set(md5s)) == 357, {'files': len(md5s), 'unique': len(set(md5s))})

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
        return pg.evaluate("""() => { const s = window.MalPopJP._sampleAudioState();
            const log = (window.__audioLog || []); const last = log.length ? log[log.length - 1] : null;
            return { src: s.src, paused: s.paused, rate: s.playbackRate, last: last,
                     playing: (last && !s.paused) ? { file: last.src.split('/').pop(), src: last.src, rate: last.rate } : null,
                     logN: log.length }; }""")

    def wait_audio(pg, suffix, ms=6000):
        w = 0
        st = state(pg)
        while w < ms and not (st['last'] and st['last']['src'].split('?')[0].endswith(suffix)):
            pg.wait_for_timeout(150); w += 150
            st = state(pg)
        pg.wait_for_timeout(200)
        st = state(pg)
        if st['last'] and st['last']['src'].split('?')[0].endswith(suffix):
            st['playing'] = {'file': st['last']['src'].split('/').pop().split('?')[0], 'src': st['last']['src'], 'rate': st['last']['rate']}
        return st

    def overflow_metrics(pg, root):
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .card'));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button, .pat-ex .actions button')) {
              nBtn++;
              const r = b.getBoundingClientRect();
              if (r.right > cr.right + 1 || r.left < cr.left - 1) { btnOver++; if (bad.length < 3) bad.push(b.textContent.trim().slice(0, 12)); }
            }
          }
          return {w: document.documentElement.scrollWidth, vw: window.innerWidth, cards: cards.length, cardOver, nBtn, btnOver, bad};
        }""", root)

    def open_tab(pg, tab):
        pg.evaluate("(t) => window.MalPopJP.selectTab(t)", tab)
        pg.wait_for_timeout(350)

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])
        # ── B + C + D: desktop 1280 ─────────────────────────────
        c0 = b.new_context(viewport={'width': 1280, 'height': 900})
        c0.add_init_script(HOOK)
        e0 = []
        pg = c0.new_page(); hook(pg, e0)
        pg.goto(base + ('?qa=' + tag.lower() if live else ''), wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        script_src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check(tag + ': page loads ' + VER, script_src == VER, script_src)
        assets = pg.evaluate("""async () => {
          const M = MalPopJP.sampleAudioMap || {};
          const vals = Array.from(new Set(Object.values(M)));
          const bad = []; let ok = 0;
          for (let i = 0; i < vals.length; i += 40) {
            const res = await Promise.all(vals.slice(i, i + 40).map(f => fetch('audio/sample/' + f, {cache: 'no-store'}).then(r => [f, r.status]).catch(e => [f, 0])));
            res.forEach(([f, s]) => { if (s === 200) ok++; else bad.push(f + ':' + s); });
          }
          return {n: vals.length, ok, bad: bad.slice(0, 5), keys: Object.keys(M).length};
        }""")
        check(tag + ': all 357 sample MP3 HTTP 200 (incl. +200 new)', assets['n'] == 357 and assets['ok'] == 357 and not assets['bad'] and assets['keys'] == 357,
              {'ok': assets['ok'], 'n': assets['n'], 'keys': assets['keys'], 'bad': assets['bad']})

        # Survival: new SAMPLE card sv-conv-02 near the top of the list
        open_tab(pg, 'survival')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-conv-02"]', timeout=25000)
        pg.click('#survList .surv-card[data-id="sv-conv-02"] .actions .act-primary')
        st = wait_audio(pg, '/sv-conv-02.mp3')
        ok = bool(st['playing']) and st['playing']['file'] == 'sv-conv-02.mp3' and abs(st['playing']['rate'] - 1.0) < 1e-6
        check(tag + ': Survival sv-conv-02 Listen → <audio> audio/sample/sv-conv-02.mp3 1.0x playing', ok, st['playing'])
        pg.click('#survList .surv-card[data-id="sv-conv-02"] .actions .act-soft')
        pg.wait_for_timeout(200)
        st2 = wait_audio(pg, '/sv-conv-02.mp3')
        check(tag + ': Survival sv-conv-02 Slow → same MP3 at 0.8x playbackRate',
              bool(st2['playing']) and st2['playing']['file'] == 'sv-conv-02.mp3' and abs(st2['playing']['rate'] - 0.8) < 1e-6, st2['playing'])
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#survList .surv-card[data-id="sv-conv-02"] .actions .act-loop')
        pg.wait_for_function("() => window.__audioLog.length >= 3", timeout=15000)
        log3 = pg.evaluate("() => window.__audioLog.slice(0, 3)")
        rates = [round(x['rate'], 2) for x in log3]
        srcs = [x['src'].split('/')[-1].split('?')[0] for x in log3]
        check(tag + ': Survival sv-conv-02 🔁 3회 루프 → same MP3 1.0 → 0.8 → 1.0', rates == [1.0, 0.8, 1.0] and srcs == ['sv-conv-02.mp3'] * 3, {'rates': rates, 'srcs': srcs})
        pg.click('#survList .surv-card[data-id="sv-conv-02"] .actions .act-loop'); pg.wait_for_timeout(250)

        # Survival category dining: sv-dining-02 (new)
        pg.click('#survPills .pill[data-surv-cat="dining"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-dining-02"]', timeout=20000)
        pg.click('#survList .surv-card[data-id="sv-dining-02"] .actions .act-primary')
        st3 = wait_audio(pg, '/sv-dining-02.mp3')
        check(tag + ': Survival dining sv-dining-02 Listen → audio/sample/sv-dining-02.mp3 playing',
              bool(st3['playing']) and st3['playing']['file'] == 'sv-dining-02.mp3' and abs(st3['playing']['rate'] - 1.0) < 1e-6, st3['playing'])

        # Survival category airport (pack5): sv5-airport-02 new · sv5-airport-04 re-take
        pg.click('#survPills .pill[data-surv-cat="airport"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv5-airport-02"]', timeout=20000)
        pg.click('#survList .surv-card[data-id="sv5-airport-02"] .actions .act-primary')
        st4 = wait_audio(pg, '/sv5-airport-02.mp3')
        check(tag + ': Survival pack5 airport sv5-airport-02 Listen → audio/sample/sv5-airport-02.mp3 playing',
              bool(st4['playing']) and st4['playing']['file'] == 'sv5-airport-02.mp3', st4['playing'])
        pg.wait_for_selector('#survList .surv-card[data-id="sv5-airport-04"]', timeout=20000)
        pg.click('#survList .surv-card[data-id="sv5-airport-04"] .actions .act-primary')
        st4b = wait_audio(pg, '/sv5-airport-04.mp3')
        check(tag + ': Survival sv5-airport-04 (re-take 荷物をここに預けます) Listen → audio/sample/sv5-airport-04.mp3',
              bool(st4b['playing']) and st4b['playing']['file'] == 'sv5-airport-04.mp3', st4b['playing'])
        pg.click('#survPills .pill[data-surv-cat="all"]'); pg.wait_for_timeout(300)

        # Patterns: new SAMPLE pt-003 ex1/ex2
        open_tab(pg, 'patterns')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-003"]', timeout=25000)
        pg.click('#patList .pat-card[data-id="pt-003"] .pat-ex:nth-child(1) .act-primary')
        st5 = wait_audio(pg, '/pt-003-ex1.mp3')
        check(tag + ': Patterns pt-003 ex1 Listen → <audio> audio/sample/pt-003-ex1.mp3 playing (「トイレはどこですか。」)',
              bool(st5['playing']) and st5['playing']['file'] == 'pt-003-ex1.mp3' and abs(st5['playing']['rate'] - 1.0) < 1e-6, st5['playing'])
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-003"] .pat-ex:nth-child(2) .act-primary')
        st6 = wait_audio(pg, '/pt-003-ex2.mp3')
        check(tag + ': Patterns pt-003 ex2 Listen → audio/sample/pt-003-ex2.mp3 (「駅はどこですか。」)',
              bool(st6['playing']) and st6['playing']['file'] == 'pt-003-ex2.mp3', st6['playing'])
        # travel level: pt-063 ex1
        pg.click('#patPills .pill[data-pat-level="travel"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-063"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-063"] .pat-ex:nth-child(1) .act-primary')
        st7 = wait_audio(pg, '/pt-063-ex1.mp3')
        check(tag + ': Patterns travel pt-063 ex1 Listen → audio/sample/pt-063-ex1.mp3',
              bool(st7['playing']) and st7['playing']['file'] == 'pt-063-ex1.mp3', st7['playing'])
        # polite level: pt-123 ex1
        pg.click('#patPills .pill[data-pat-level="polite"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-123"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-123"] .pat-ex:nth-child(1) .act-primary')
        st8 = wait_audio(pg, '/pt-123-ex1.mp3')
        check(tag + ': Patterns polite pt-123 ex1 Listen → audio/sample/pt-123-ex1.mp3',
              bool(st8['playing']) and st8['playing']['file'] == 'pt-123-ex1.mp3', st8['playing'])

        # PRO pattern pt-009: locked for guest → unlock via Pro record → plays
        pg.click('#patPills .pill[data-pat-level="beginner"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-009"]', timeout=20000)
        locked09 = pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\"pt-009\"].is-locked')")
        check(tag + ': new PRO pattern pt-009 is locked for guests (guest Pro lock kept, isPro false)',
              locked09 and pg.evaluate("() => MalPopJP.isPro()") is False, {'locked09': locked09})
        pg.evaluate("(v) => { try { localStorage.setItem('malpop_jp_pro_v1', v); } catch (e) {} }", PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        open_tab(pg, 'patterns')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-009"]', timeout=25000)
        unlocked09 = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#patList .pat-card[data-id=\"pt-009\"].is-locked')")
        check(tag + ': pt-009 PRO card unlocked with Pro record', unlocked09, {'proUnlocked': unlocked09})
        pg.click('#patList .pat-card[data-id="pt-009"] .pat-ex:nth-child(1) .act-primary')
        st9 = wait_audio(pg, '/pt-009-ex1.mp3')
        check(tag + ': Patterns PRO pt-009 ex1 Listen → audio/sample/pt-009-ex1.mp3 playing',
              bool(st9['playing']) and st9['playing']['file'] == 'pt-009-ex1.mp3', st9['playing'])

        # Preserved counts (Pro record on → full data)
        pg.wait_for_function('window.MalPopJP.vocabData().items.length === 7000', timeout=30000)
        pg.wait_for_function('window.MalPopJP.survivalData().items.length === 3000', timeout=30000)
        pg.wait_for_function('window.MalPopJP.patternData().items.length === 4000', timeout=30000)
        pg.wait_for_timeout(1500)
        cnt = pg.evaluate("""() => { const M = MalPopJP; const c = M.dataCounts(); const idx = M.gsBuildIndex();
            return { voc: c.voc, pat: c.pat, sv: c.surv, vocS: c.vocS, patS: c.patS, svS: c.survS, gs: idx.length,
                     tabs: M.TAB_IDS.length, mapKeys: Object.keys(M.sampleAudioMap).length }; }""")
        check(tag + ' 보존: 16,000 — Vocab 7,000 (500 SAMPLE) · Patterns 4,000 (60 SAMPLE) · Survival 3,000 (216 SAMPLE) · search 16,000 · 15 tabs · map 357',
              cnt['voc'] == 7000 and cnt['pat'] == 4000 and cnt['sv'] == 3000 and cnt['vocS'] == 500 and cnt['patS'] == 60 and cnt['svS'] == 216
              and cnt['gs'] == 16000 and cnt['tabs'] == 15 and cnt['mapKeys'] == 357, cnt)

        # Desktop layout
        dm = overflow_metrics(pg, '#patList')
        check(tag + ' desktop 1280: Patterns — no horizontal overflow · buttons inside card · 0 console errors',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0 and not e0, {'m': dm, 'errs': e0[:2]})
        open_tab(pg, 'survival')
        pg.click('#survPills .pill[data-surv-cat="airport"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv5-airport-04"]', timeout=20000)
        dm2 = overflow_metrics(pg, '#survList')
        check(tag + ' desktop 1280: Survival — no horizontal overflow · buttons inside card',
              dm2['w'] <= dm2['vw'] + 1 and dm2['cardOver'] == 0 and dm2['btnOver'] == 0, dm2)
        c0.close()

        # ── E. mobile widths (fresh guest context: Pro locked) ──
        for W, H in ((390, 844), (360, 780), (320, 640)):
            ctx = b.new_context(viewport={'width': W, 'height': H}, is_mobile=True, has_touch=True)
            ctx.add_init_script(HOOK)
            e = []
            m = ctx.new_page(); hook(m, e)
            m.goto(base + ('?qa=' + tag.lower() + str(W) if live else ''), wait_until='networkidle')
            m.wait_for_selector('.mode-tab', timeout=25000)
            open_tab(m, 'survival')
            m.wait_for_selector('#survList .surv-card[data-id="sv-conv-02"]', timeout=25000)
            s1 = overflow_metrics(m, '#survList')
            m.click('#survPills .pill[data-surv-cat="airport"]')
            m.wait_for_selector('#survList .surv-card[data-id="sv5-airport-02"]', timeout=20000)
            s2 = overflow_metrics(m, '#survList')
            open_tab(m, 'patterns')
            m.wait_for_selector('#patList .pat-card[data-id="pt-003"]', timeout=25000)
            p1 = overflow_metrics(m, '#patList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2, p1)) and not e
            check(tag + ' mobile %d: new Survival + Patterns cards — no overflow · buttons never clip (n=%d/%d/%d) · console 0' % (W, s1['nBtn'], s2['nBtn'], p1['nBtn']),
                  okw, {'survival': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')},
                        'airport': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')},
                        'patterns': {k: p1[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')}, 'errs': e[:2]})
            if W == 390:
                open_tab(m, 'survival')
                m.click('#survPills .pill[data-surv-cat="all"]')
                m.wait_for_selector('#survList .surv-card[data-id="sv-conv-02"]', timeout=25000)
                m.click('#survList .surv-card[data-id="sv-conv-02"] .actions .act-primary')
                stm = wait_audio(m, '/sv-conv-02.mp3')
                check(tag + ' mobile 390: sv-conv-02 Listen → audio/sample/sv-conv-02.mp3 playing',
                      bool(stm['playing']) and stm['playing']['file'] == 'sv-conv-02.mp3', stm['playing'])
                open_tab(m, 'patterns')
                m.wait_for_selector('#patList .pat-card[data-id="pt-003"]', timeout=25000)
                m.click('#patList .pat-card[data-id="pt-003"] .pat-ex:nth-child(1) .act-primary')
                stm2 = wait_audio(m, '/pt-003-ex1.mp3')
                check(tag + ' mobile 390: pt-003 ex1 Listen → audio/sample/pt-003-ex1.mp3 playing',
                      bool(stm2['playing']) and stm2['playing']['file'] == 'pt-003-ex1.mp3', stm2['playing'])
            ctx.close()
        b.close()
    if srv:
        srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    head = 'MalPop Japanese · +200 core MP3 (357 clips) · %s QA — %d/%d PASS · %s' % (tag, ok, total, time.strftime('%Y-%m-%d %H:%M:%S'))
    lines = [head, ''] + [('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') for n, o, d in results]
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    open(a.report, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('\n' + head)
    return ok == total


if __name__ == '__main__':
    sys.exit(0 if main() else 1)
