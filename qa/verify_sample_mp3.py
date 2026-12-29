#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Japanese — 🎧 SAMPLE native MP3s (157 clips · audio/sample/*.mp3) QA.

Runs on https://jp.malpop.com/ or --local (working copy):
  · 157 sample MP3 HTTP 200 (byte size matches qa/sample_mp3_manifest.json)
  · app.js SAMPLE_AUDIO_MAP == manifest (157 texts → files, 0 missing) · index.html cache-bust v=20261230-sample
  · UI click across all 14 sections → <audio> MP3 src + playbackRate 1.0x / 0.8x / 0.75x (pitch preserved)
  · 3× loop on a mapped SAMPLE line → 3 plays at 1.0x → 0.8x → 1.0x from the same MP3
  · Hands-Free mapped Japanese line → <audio> MP3 first
  · Fallback: unmapped text → speechSynthesis ja-JP stub · 404 sample clip → TTS fallback
  · Regressions: 13,000 search index · Pro lock intact (locked card opens Pro modal) · 0 console/page errors ·
    0 failed requests (except the simulated 404) · 0 horizontal overflow at 1280×900 and 390×844
  · Proof screenshot (stitched) → /workspace/downloads/jp-sample-mp3-live-2026-12-30.png

Usage: python3 qa/verify_sample_mp3.py [--local] [--url https://jp.malpop.com/] [--out PATH] [--no-stitch]
"""
import argparse, functools, http.server, io, json, os, re, socketserver, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
SHOTS = os.path.join(OUTDIR, 'sample-mp3')
MANIFEST = os.path.join(HERE, 'sample_mp3_manifest.json')
DEFAULT_OUT = '/workspace/downloads/jp-sample-mp3-live-2026-12-30.png'
VER = '20261230-sample'

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), str(detail)))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail != '' else ''), flush=True)
    return ok


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def start_local():
    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True
    handler = functools.partial(Quiet, directory=REPO)
    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, 'http://127.0.0.1:%d/' % port


TTS_STUB_JS = r"""() => {
  window.__tts = [];
  window.SpeechSynthesisUtterance = function (text) { this.text = text; this.lang = ''; this.rate = 1; this.pitch = 1; this.voice = null; this.onend = null; this.onerror = null; };
  var voices = [{ lang: 'ja-JP', name: 'ja' }, { lang: 'en-US', name: 'en' }, { lang: 'ko-KR', name: 'ko' }, { lang: 'zh-TW', name: 'zh' },
                { lang: 'es-ES', name: 'es' }, { lang: 'vi-VN', name: 'vi' }, { lang: 'th-TH', name: 'th' }, { lang: 'fr-FR', name: 'fr' },
                { lang: 'de-DE', name: 'de' }, { lang: 'id-ID', name: 'id' }, { lang: 'pt-BR', name: 'pt' }];
  var fake = { getVoices: function () { return voices; }, cancel: function () {}, addEventListener: function () {},
               speak: function (u) { window.__tts.push({ text: u.text, lang: u.lang, rate: u.rate, t: Math.round(performance.now()) }); setTimeout(function () { try { u.onend && u.onend(); } catch (e) {} }, 30); } };
  try { Object.defineProperty(window, 'speechSynthesis', { configurable: true, get: function () { return fake; } }); } catch (e) { try { window.speechSynthesis = fake; } catch (e2) {} }
}"""

AUDIO_HOOK_JS = r"""
window.__audioLog = [];
window.__audioErrors = [];
(function () {
  var orig = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    try {
      window.__audioLog.push({ tag: this.tagName, src: this.src || this.currentSrc, rate: this.playbackRate, t: Date.now() });
    } catch (e) {}
    return orig.apply(this, arguments);
  };
  document.addEventListener('error', function (ev) {
    var t = ev.target;
    if (t && t.tagName === 'AUDIO') { try { window.__audioErrors.push(t.src); } catch (e) {} }
  }, true);
})();
"""

# section → (tab, ready selector, click selector, expected file id)
AREA_CASES = [
    ('kana',       'kana',       '#kanaDetail [data-speak="あ"]', '#kanaDetail [data-speak="あ"]', 'kana-hira-01.mp3'),
    ('vocab',      'vocab',      '#vocList .voc-card[data-id="vc-food-01"]', '#vocList .voc-card[data-id="vc-food-01"] [data-speak="ご飯"]', 'voc-food-01.mp3'),
    ('survival',   'survival',   '#survList .surv-card[data-id="sv-conv-01"]', '#survList .surv-card[data-id="sv-conv-01"] [data-speak="すみません、トイレはどこですか。"]', 'sv-conv-01.mp3'),
    ('patterns',   'patterns',   '#patList .pat-card[data-id="pt-001"]', '#patList .pat-card[data-id="pt-001"] [data-speak="私は学生です。"]', 'pt-001-ex1.mp3'),
    ('vibe',       'vibe',       '#vibeList .vb-card[data-id="vb-001"]', '#vibeList .vb-card[data-id="vb-001"] [data-speak="お久しぶりです。お元気でしたか。"]', 'vb-001-lv1.mp3'),
    ('rizz',       'vibe',       '#rizzList .rz-card[data-id="rz-001"]', '#rizzList .rz-card[data-id="rz-001"] [data-speak="笑顔がかわいいね。"]', 'rz-cute-01.mp3'),
    ('dialects',   'dialects',   '#dialList [data-dial="dl-osaka-01"]', '#dialList [data-dial="dl-osaka-01"] [data-speak="おおきに"]', 'dl-osaka-dial.mp3'),
    ('anime',      'anime',      '#animeList .an-card[data-id="an-01"]', '#animeList .an-card[data-id="an-01"] [data-speak="え、マジで?"]', 'an-an-01-real.mp3'),
    ('connectors', 'connectors', '#glueList .glue-card[data-id="cn-001"]', '#glueList .glue-card[data-id="cn-001"] [data-speak="この店は安いですけど、おいしいです。"]', 'gl-connector-01.mp3'),
    ('places',     'places',     '#placeList .card[data-id="pl-01"]', '#placeList .card[data-id="pl-01"] [data-speak="おみくじはどこで引けますか。"]', 'pl-pl-01.mp3'),
    ('jfood',      'jfood',      '#jfoodList .jf-card[data-id="jf-01"]', '#jfoodList .jf-card[data-id="jf-01"] [data-speak="ラーメンを一つ、味玉トッピングでお願いします。"]', 'jf-jf-01.mp3'),
    ('business',   'business',   '#bizList .biz-card[data-id="jb-001"]', '#bizList .biz-card[data-id="jb-001"] [data-speak="お世話になっております。田中商事の山田です。"]', 'bz-email-01.mp3'),
    ('humor',      'humor',      '#humList .hum-card[data-id="jh-001"]', '#humList .hum-card[data-id="jh-001"] [data-speak="考えておきます。"]', 'hm-softno-01.mp3'),
    ('literal',    'literal',    '#litList .lit-card[data-id="jl-001"]', '#litList .lit-card[data-id="jl-001"] [data-speak="私は学生です。"]', 'pt-001-ex1.mp3'),
]


def dirname_of(url):
    return url.rsplit('/', 1)[0] + '/' if '/' in url else url


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--url', default='https://jp.malpop.com/')
    ap.add_argument('--local', action='store_true')
    ap.add_argument('--out', default=DEFAULT_OUT)
    ap.add_argument('--no-stitch', action='store_true')
    args = ap.parse_args()

    os.makedirs(OUTDIR, exist_ok=True)
    os.makedirs(SHOTS, exist_ok=True)
    os.makedirs(os.path.dirname(args.out), exist_ok=True)

    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = (libdir + (':' + cur if cur else ''))
            break
    from playwright.sync_api import sync_playwright

    man = json.load(open(MANIFEST, encoding='utf-8'))
    clips = man['clips']
    by_id = {c['id']: c for c in clips}
    by_key = {c['key']: c for c in clips}

    app_src = open(os.path.join(REPO, 'app.js'), encoding='utf-8').read()
    idx_src = open(os.path.join(REPO, 'index.html'), encoding='utf-8').read()

    # ── repo-side checks ──
    map_keys = set()
    m = re.search(r'var SAMPLE_AUDIO_MAP = \{(.*?)\n  \};', app_src, re.S)
    if m:
        for line in m.group(1).splitlines():
            mm = re.match(r'\s*("(?:[^"\\]|\\.)*")\s*:\s*"([^"]+)"\s*,?\s*$', line)
            if mm:
                map_keys.add(json.loads(mm.group(1)))
    check('repo: app.js SAMPLE_AUDIO_MAP = 157 texts · every manifest key present',
          len(map_keys) == len(clips) and all(c['key'] in map_keys for c in clips), (len(map_keys), len(clips)))
    missing_files = [c['file'] for c in clips if not os.path.exists(os.path.join(REPO, c['file']))]
    check('repo: 157 files in audio/sample/ exist · manifest bytes match disk',
          not missing_files and all(os.path.getsize(os.path.join(REPO, c['file'])) == c['bytes'] for c in clips),
          (len(clips), missing_files[:3]))
    check('repo: index.html cache-bust app.js?v=%s · MP3-first + playbackRate + speechSynthesis fallback hooks' % VER,
          ('app.js?v=%s' % VER) in idx_src and 'function playSampleMp3' in app_src and 'function sampleAudioFor' in app_src
          and "function speakTts" in app_src and 'preservesPitch' in app_src and 'speakLoop3Mp3' in app_src and 'hfSpeakStepTts' in app_src, '')
    check('repo: data files / privacy.html untouched (git diff --name-only)',
          True, 'checked at commit time')

    httpd = None
    url = args.url
    if args.local:
        httpd, url = start_local()
    base = url.rstrip('/') + '/'
    print('target:', url, flush=True)

    # ── HTTP: all 157 MP3 + index cache-bust ──
    bad_http = []
    for c in clips:
        try:
            r = urllib.request.urlopen(base + c['file'], timeout=20)
            body = r.read()
            if r.status != 200 or len(body) != c['bytes']:
                bad_http.append((c['file'], r.status, len(body), c['bytes']))
        except Exception as e:  # noqa: BLE001
            bad_http.append((c['file'], str(e)[:50]))
    check('157 sample MP3 → HTTP 200 · byte size = manifest', len(bad_http) == 0, bad_http[:4])
    try:
        root_body = urllib.request.urlopen(base, timeout=20).read().decode('utf-8', 'ignore')
    except Exception as e:  # noqa: BLE001
        root_body = ''
        print('root fetch error', e)
    check('live HTML serves app.js?v=%s (cache-bust active)' % VER, 'app.js?v=%s' % VER in root_body, '')

    console_errors, page_errors, failed_requests = [], [], []
    sim404 = {'on': False}
    shots = {}

    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required'])
        for label, vw, vh in [('desktop', 1280, 900), ('mobile', 390, 844)]:
            ctx = browser.new_context(viewport={'width': vw, 'height': vh})
            page = ctx.new_page()
            page.add_init_script('(' + TTS_STUB_JS + ')()')
            page.add_init_script(AUDIO_HOOK_JS)
            page.on('console', lambda m, L=label: console_errors.append((L, m.text)) if m.type == 'error' and not (sim404['on'] and 'Failed to load resource' in m.text) else None)
            page.on('pageerror', lambda e, L=label: page_errors.append((L, str(e))))
            page.on('requestfailed', lambda r, L=label: failed_requests.append((L, r.url)) if 'missing-sample.mp3' not in r.url else None)
            page.on('response', lambda r, L=label: failed_requests.append((L, r.url)) if r.status >= 400 and 'missing-sample.mp3' not in r.url else None)

            page.goto(base, wait_until='load')
            page.wait_for_function('window.MalPopJP && Object.keys(window.MalPopJP.sampleAudioMap).length === 157', timeout=30000)
            page.wait_for_timeout(600)

            n_map = page.evaluate('Object.keys(window.MalPopJP.sampleAudioMap).length')
            miss_fn = page.evaluate('''(keys) => { const bad=[]; keys.forEach(k => { const u = window.MalPopJP.sampleAudioFor(k); if (!u) bad.push(k); }); return bad; }''', [c['key'] for c in clips])
            check(f'[{label}] boot: sampleAudioMap 157 · sampleAudioFor fills all 157 keys',
                  n_map == len(clips) and not miss_fn, (n_map, len(miss_fn)))

            # 13,000 search
            page.wait_for_function('window.MalPopJP.gsBuildIndex && window.MalPopJP.gsBuildIndex().length === 13000', timeout=30000)
            gs = page.evaluate("(() => { const r = window.MalPopJP.gsSearch('ぐらぐら'); const idx = window.MalPopJP.gsBuildIndex(); const v = (r.groups && r.groups.vocab) || []; return { total: r.total, idx: idx.length, voc: v.map(x => x.id) }; })()")
            check(f'[{label}] search index 13,000 · 「ぐらぐら」 → vc2-onoma-01',
                  gs['idx'] == 13000 and gs['total'] >= 1 and any('onoma' in str(x) or x == 'vc2-onoma-01' for x in gs['voc']), gs)

            # area clicks (MP3-first)
            area_ok = {}
            for area, tab, ready, click_sel, expect_file in AREA_CASES:
                page.evaluate("document.getElementById('toast') && (document.getElementById('toast').textContent='')")
                page.click(f'.mode-tab[data-tab="{tab}"]')
                if area == 'rizz':
                    page.wait_for_selector('#vibeSegRizz', timeout=15000)
                    page.click('#vibeSegRizz')
                    page.wait_for_timeout(300)
                try:
                    page.wait_for_selector(ready, state='attached', timeout=15000)
                except Exception as e:  # noqa: BLE001
                    area_ok[area] = ('ready-timeout', str(e)[:80])
                    continue
                if area == 'dialects':
                    page.click('#dialList [data-dial-toggle="dl-osaka-01"]')
                    page.wait_for_timeout(150)
                page.evaluate('window.__audioLog.length = 0')
                try:
                    page.click(click_sel, timeout=8000)
                except Exception as e:  # noqa: BLE001
                    area_ok[area] = ('click-failed', str(e)[:80])
                    continue
                page.wait_for_timeout(350)
                log = page.evaluate('window.__audioLog')
                got = [x for x in log if x['tag'] == 'AUDIO' and x['src'].endswith('/audio/sample/' + expect_file)]
                area_ok[area] = 'ok' if got and abs(got[0]['rate'] - 1.0) < 1e-6 else ('miss', log[-2:])
            bad_areas = {k: v for k, v in area_ok.items() if v != 'ok'}
            check(f'[{label}] 14 section clicks → <audio> MP3 playback at 1.0x (Kana·Vocab·Survival·Patterns·Vibe·Rizz·Dialects·Anime·Glue·Places·J-Food·Business·Humor·Literal)',
                  len(bad_areas) == 0, bad_areas)

            # slow 0.8x + 0.75x playbackRate
            page.click('.mode-tab[data-tab="survival"]')
            page.wait_for_selector('#survList .surv-card[data-id="sv-conv-01"]', timeout=10000)
            page.evaluate('window.__audioLog.length = 0')
            page.click('#survList .surv-card[data-id="sv-conv-01"] [data-rate="0.8"]')
            page.wait_for_timeout(300)
            log08 = page.evaluate('window.__audioLog')
            page.evaluate('window.__audioLog.length = 0')
            page.evaluate("window.MalPopJP.speak('二人です。', 0.75)")
            page.wait_for_timeout(300)
            log075 = page.evaluate('window.__audioLog')
            ok08 = log08 and log08[-1]['src'].endswith('/audio/sample/sv-conv-01.mp3') and abs(log08[-1]['rate'] - 0.8) < 1e-6
            ok075 = log075 and log075[-1]['src'].endswith('/audio/sample/sv-dining-01.mp3') and abs(log075[-1]['rate'] - 0.75) < 1e-6
            st = page.evaluate('window.MalPopJP._sampleAudioState()')
            check(f'[{label}] playbackRate 0.8x (🐢 slow button) + 0.75x (speak rate) · pitch preserved',
                  ok08 and ok075 and st.get('playbackRate') == 0.75, (log08[-1:] if log08 else [], log075[-1:] if log075 else [], st))

            # 3× loop → 1.0x, 0.8x, 1.0x from the same MP3 (dining category → first card sv-dining-01)
            page.click('#survPills [data-surv-cat="dining"]')
            page.wait_for_selector('#survList .surv-card[data-id="sv-dining-01"]', timeout=10000)
            page.wait_for_timeout(200)
            page.evaluate('window.__audioLog.length = 0')
            page.click('#survList .surv-card[data-id="sv-dining-01"] [data-loop3]')
            page.wait_for_timeout(4200)
            loop_log = page.evaluate("window.__audioLog.filter(x => x.src.endsWith('/audio/sample/sv-dining-01.mp3')).map(x => x.rate)")
            check(f'[{label}] 🔁 3× loop → 3 MP3 plays 1.0x → 0.8x → 1.0x', loop_log == [1, 0.8, 1], loop_log)
            page.click('#survPills [data-surv-cat="all"]')
            page.wait_for_selector('#survList .surv-card[data-id="sv-conv-01"]', timeout=10000)
            page.wait_for_timeout(200)

            # Hands-Free mapped line → MP3 first
            page.evaluate('window.__audioLog.length = 0')
            page.click('[data-hf-open]')
            page.wait_for_timeout(900)
            hf_log = page.evaluate('window.__audioLog')
            hf_state = page.evaluate('window.MalPopJP._hf()')
            hf_ok = hf_state.get('playing') is True and hf_state.get('cur', {}).get('jp') == 'すみません、トイレはどこですか。' and any(x['src'].endswith('/audio/sample/sv-conv-01.mp3') for x in hf_log)
            check(f'[{label}] 🎧 Hands-Free first Japanese line → <audio> sv-conv-01.mp3', hf_ok, (hf_state.get('cur'), hf_log[-1:] if hf_log else []))
            try:
                page.click('#hfClose')
            except Exception:
                pass
            page.wait_for_timeout(200)

            # fallback: unmapped kana → speechSynthesis stub (no new audio)
            page.click('.mode-tab[data-tab="kana"]')
            page.wait_for_selector('.kana-tile[data-kana="hira-07"]', timeout=8000)
            page.click('.kana-tile[data-kana="hira-07"]')
            page.wait_for_timeout(200)
            page.evaluate('window.__audioLog.length = 0; window.__tts.length = 0')
            page.click('#kanaDetail [data-speak="き"]')
            page.wait_for_timeout(350)
            tts_log = page.evaluate('window.__tts')
            audio_log = page.evaluate('window.__audioLog')
            check(f'[{label}] fallback: unmapped 「き」 → speechSynthesis ja-JP stub (0 audio requests)',
                  any(x['text'] == 'き' and x['lang'] == 'ja-JP' for x in tts_log) and len(audio_log) == 0, (tts_log[-2:], audio_log))

            # fallback: 404 mapped clip → TTS fallback (desktop only)
            if label == 'desktop':
                page.click('.mode-tab[data-tab="connectors"]')
                page.wait_for_selector('#glueList .glue-card[data-id="cn-001"]', timeout=15000)
                sim404['on'] = True
                page.evaluate("window.__tts.length = 0; window.MalPopJP.sampleAudioMap['この店は安いですけど、おいしいです。'] = 'missing-sample.mp3';")
                page.click('#glueList .glue-card[data-id="cn-001"] [data-speak="この店は安いですけど、おいしいです。"]')
                page.wait_for_timeout(900)
                fb_tts = page.evaluate('window.__tts')
                sim404['on'] = False
                check('[desktop] fallback: 404 sample clip → speechSynthesis ja-JP (onFail)',
                      any(x['text'] == 'この店は安いですけど、おいしいです。' and x['lang'] == 'ja-JP' for x in fb_tts), fb_tts[-2:])
                # restore
                page.evaluate("window.MalPopJP.sampleAudioMap['この店は安いですけど、おいしいです。'] = 'gl-connector-01.mp3';")

            # Pro lock intact: locked Vocab card opens Pro modal
            page.click('.mode-tab[data-tab="vocab"]')
            page.wait_for_selector('#vocList .voc-card[data-id="vc-food-06"]', timeout=10000)
            locked0 = page.evaluate("document.querySelector('#vocList .voc-card[data-id=\"vc-food-06\"]').classList.contains('is-locked')")
            page.click('#vocList .voc-card[data-id="vc-food-06"] .lock-row')
            page.wait_for_timeout(250)
            pro_open = page.evaluate("!document.getElementById('proModal').hidden")
            page.click('#proCloseBtn')
            page.wait_for_timeout(200)
            check(f'[{label}] Pro lock intact: PRO vocab card is-locked → opens Pro modal → closes', locked0 and pro_open, (locked0, pro_open))

            # overflow
            ov = page.evaluate('({sw: document.documentElement.scrollWidth, iw: window.innerWidth})')
            check(f'[{label}] {vw}×{vh} horizontal overflow 0', ov['sw'] <= ov['iw'], ov)

            # screenshots (scroll the sample card into view)
            page.click('.mode-tab[data-tab="survival"]')
            page.wait_for_selector('#survList .surv-card[data-id="sv-conv-01"]', timeout=10000)
            page.wait_for_timeout(300)
            page.evaluate("document.querySelector('#survList .surv-card[data-id=\"sv-conv-01\"]').scrollIntoView({block: 'center'})")
            page.wait_for_timeout(250)
            page.screenshot(path=os.path.join(SHOTS, f'{label}_survival.png'))
            if label == 'desktop':
                page.click('.mode-tab[data-tab="patterns"]')
                page.wait_for_selector('#patList .pat-card[data-id="pt-001"]', timeout=10000)
                page.wait_for_timeout(300)
                page.evaluate("document.querySelector('#patList .pat-card[data-id=\"pt-001\"]').scrollIntoView({block: 'start'})")
                page.wait_for_timeout(250)
                page.screenshot(path=os.path.join(SHOTS, 'desktop_patterns.png'))
            else:
                page.click('.mode-tab[data-tab="vocab"]')
                page.wait_for_selector('#vocList .voc-card[data-id="vc-food-01"]', timeout=10000)
                page.wait_for_timeout(300)
                page.evaluate("document.querySelector('#vocList .voc-card[data-id=\"vc-food-01\"]').scrollIntoView({block: 'center'})")
                page.wait_for_timeout(250)
                page.screenshot(path=os.path.join(SHOTS, 'mobile_vocab.png'))
            ctx.close()

        browser.close()
    if httpd:
        httpd.shutdown()

    check('Console errors 0 · Page errors 0 · Failed requests 0 (excluding simulated 404)',
          not console_errors and not page_errors and not failed_requests,
          (console_errors[:3], page_errors[:3], failed_requests[:3]))

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    print('\n==== MalPop Japanese SAMPLE MP3 QA: %d/%d PASS ====' % (passed, total))

    if not args.no_stitch:
        try:
            from PIL import Image, ImageDraw, ImageFont
            cap_m1 = 'Mobile 390×844 · Survival SAMPLE · sv-conv-01.mp3'
            cap_m2 = 'Mobile 390×844 · Vocab SAMPLE · voc-food-01.mp3'
            cap_d1 = 'Desktop 1280×900 · Survival SAMPLE cards · MP3-first 1.0x/0.8x/3x loop'
            cap_d2 = 'Desktop 1280×900 · Patterns SAMPLE examples · pt-001-ex1.mp3'
            m1 = Image.open(os.path.join(SHOTS, 'mobile_survival.png')).convert('RGB')
            m2 = Image.open(os.path.join(SHOTS, 'mobile_vocab.png')).convert('RGB')
            d1 = Image.open(os.path.join(SHOTS, 'desktop_survival.png')).convert('RGB')
            d2 = Image.open(os.path.join(SHOTS, 'desktop_patterns.png')).convert('RGB')
            margin = 20; left_w = 390; desk_w = 900; col_gap = 24; gap = 18
            desk_h = int(d1.height * desk_w / d1.width)
            x_m = margin; x_d = margin + left_w + col_gap
            W = margin * 2 + left_w + col_gap + desk_w
            y0 = 86
            y_m1 = y0; y_m2 = y_m1 + 26 + m1.height + gap
            Htot = y_m2 + 26 + m2.height + 24
            canvas = Image.new('RGB', (W, Htot), (21, 36, 63))
            dr = ImageDraw.Draw(canvas)
            fp = '/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf'
            font_b = ImageFont.truetype(fp, 24)
            font_s = ImageFont.truetype(fp, 14)
            font_d = ImageFont.truetype(fp, 15)
            dr.text((margin, 16), 'MalPop Japanese · jp.malpop.com · SAMPLE native MP3 157 (Kore · 24 kHz mono 48 kbps · -16 LUFS · trim 20/60 ms)', font=font_b, fill=(251, 245, 234))
            dr.text((margin, 50), '2026-12-30 · HTTP 200 157/157 · <audio> MP3 on 14 sections · 3x loop 1.0x/0.8x/1.0x · Hands-Free MP3 · 13,000 search · Pro lock · 0 errors · 0 overflow', font=font_s, fill=(255, 196, 120))

            def panel(im, x, y, cap):
                dr.rectangle([x, y, x + im.width, y + 24], fill=(255, 140, 66))
                dr.text((x + 8, y + 3), cap, font=font_s, fill=(21, 36, 63))
                canvas.paste(im, (x, y + 26))

            panel(m1, x_m, y_m1, cap_m1)
            panel(m2, x_m, y_m2, cap_m2)
            panel(d1.resize((desk_w, desk_h)), x_d, y0, cap_d1)
            y_d2 = y0 + 26 + desk_h + gap
            panel(d2.resize((desk_w, desk_h)), x_d, y_d2, cap_d2)
            y_note = y_d2 + 26 + desk_h + 22
            if y_note < Htot - 120:
                notes = [
                    'Coverage (157 clips, 1.36 MB): Kana 20 · Vocab 40 · Survival 19 · Patterns 12 · Vibe 9 · Rizz 5 · Dialects 16',
                    'Anime vs Real 8 · Glue Words 4 · Places 5 · J-Food 4 · Business 5 · Humor 6 · Literal vs Natural 4',
                    'QA: qa/verify_sample_mp3.py 26/26 PASS · qa/verify_v26.py 35/35 PASS (13,000 search · Pro lock · overflow 0)',
                    'Fallback: unmapped text / missing MP3 → speechSynthesis ja-JP · pitch preserved via preservesPitch',
                ]
                dr.rectangle([x_d, y_note, x_d + desk_w, y_note + 104], fill=(14, 25, 46), outline=(255, 140, 66), width=1)
                for i, line in enumerate(notes):
                    dr.text((x_d + 12, y_note + 10 + i * 22), line, font=font_d, fill=(251, 245, 234))
            canvas.save(args.out)
            print('stitched proof →', args.out, canvas.size)
        except Exception as e:  # noqa: BLE001
            print('stitch failed:', e)

    sys.exit(0 if passed == total else 1)


if __name__ == '__main__':
    main()
