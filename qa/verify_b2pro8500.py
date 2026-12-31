#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop Japanese — Backblaze B2 PRO MP3 QA (8,514 clips = wave 1 500 + wave 2 1,000 + wave 3 1,000 + wave 4 1,000 + wave 5 1,000 + wave 6 1,000 + wave 7 1,000 + wave 8 1,000 + glue words 14 + wave 9 1,000 · japanese/audio/b2/<id>.mp3).

wave 9 (2026-12-31): +1,000 PRO clips — Patterns 64 (every remaining unmapped PRO example → Patterns PRO 100%) ·
Rizz PRO 178 (Rizz PRO 100%) · Vibe PRO 231 (Vibe PRO 100%) · Glue PRO 399 (words 220 + examples 179 → Glue PRO 100%) ·
Business PRO 117 (Business PRO 100%) · Humor PRO 11 (first 11 unmapped PRO lines).

B2 CLASS-B SAFE in LOCAL mode: this script never HEADs or GETs a Backblaze URL. Every B2 request the page
makes is intercepted in the browser and answered from the local work-jp-b2-8500/out/<id>.mp3 body (older waves:
work-jp-b2-7500/out/ (w8), work-jp-b2-6500/out/ (w7), work-jp-b2-5500/out/ (w6), work-jp-b2-4500/out/ (w5), work-jp-b2-3500/out/ (w4), work-jp-b2-2500/out/ (w3), work-jp-b2-1000/out/ (w2), work-jp-b2-500/out/ (w1) · glue: work-polish4/jp_gl/out/)
when present (else aborted) — 0 network Class B transactions. --live runs the same UI checks against
https://jp.malpop.com/ and optionally HEAD-checks a few B2 URLs (--head-sample N, default 3).

A. repo  : audio/sample still exactly 357 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 357 keys ·
           B2_AUDIO_MAP 8,514 keys / 8,514 unique ids / 0 overlap with the sample map · audio/b2_map.json mirror ·
           legacy + wave-1 … wave-9 keys intact · wave-9 keys point at japanese/audio/b2/<id> · index.html app.js?v=20261231b2pro8500
B. http  : all 357 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFor() = repo-local first → B2 URL second → null (smart ja-JP TTS) third · b2AudioFor()
D. ui    : guest Pro lock kept (wave-8 pt-3943 · wave-9 pt-042-ex1 · rizz rz-005 · vibe vb-002 · glue cn-004 · business jb-005 · humor jh-006) ·
           Pro → wave-9 Patterns pt-042 ex1 (1.0x/0.8x) · pt-3944 · pt-4000 · Rizz rz-005 / rz-200 · Vibe vb-002 lv0 / vb-100 lv2 ·
           Glue cn-004 word + example · Business jb-005 · Humor jh-006 · wave-8 pt-2050 & pt-3943 kept
E. layout: desktop 1280 + mobile 390/360 · all 5 new tabs — no horizontal overflow · buttons inside cards · console/pageerror 0
F. kept  : 16,000 search · Vocab 7,000 (500 SAMPLE) · Patterns 4,000 (60 SAMPLE) · Survival 3,000 (216 SAMPLE) ·
           15 tabs · sampleAudioMap 357 · b2AudioMap 8,514

Usage:
  python3 qa/verify_b2pro8500.py [--report qa/out/report_b2pro8500.txt]
  python3 qa/verify_b2pro8500.py --live --head-sample 3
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
WORK_OUT = '/workspace/work-jp-b2-8500/out'
WORK_OUT_W8 = '/workspace/work-jp-b2-7500/out'
WORK_OUT_W7 = '/workspace/work-jp-b2-6500/out'
WORK_OUT_W6 = '/workspace/work-jp-b2-5500/out'
WORK_OUT_W5 = '/workspace/work-jp-b2-4500/out'
WORK_OUT_W4 = '/workspace/work-jp-b2-3500/out'
WORK_OUT_W3 = '/workspace/work-jp-b2-2500/out'
WORK_OUT_W2 = '/workspace/work-jp-b2-1000/out'
WORK_OUT_W1 = '/workspace/work-jp-b2-500/out'
WORK_OUT_GLUE = '/workspace/work-polish4/jp_gl/out'
LIVE = 'https://jp.malpop.com/'
VER = 'app.js?v=20261231b2pro8500'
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
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro7500.txt'))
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
    check('repo: B2_AUDIO_MAP 8,514 keys / 8,514 unique ids / 0 shared key or id with the 357 local clips',
          len(bm) == 8514 and len(set(bm.values())) == 8514 and not (set(bm) & set(mp))
          and not (set(bm.values()) & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'key_overlap': len(set(bm) & set(mp))})
    check('repo: audio/b2_map.json = 8,514-key mirror of B2_AUDIO_MAP · prefix japanese/ · audio/b2/ · ja-JP-NanamiNeural · patterns 4,804',
          bool(clips) and clips['count'] == 8514 and clips['map'] == bm and clips['prefix'] == 'japanese/'
          and clips['dir'] == 'audio/b2/' and clips['voice'] == 'ja-JP-NanamiNeural'
          and len(clips.get('patterns', [])) == 4804 and len(clips.get('survival', [])) == 2760 and clips.get('wave9', {}).get('count') == 1000,
          {'count': clips and clips.get('count'), 'map_eq': bool(clips) and clips['map'] == bm,
           'patterns': clips and len(clips.get('patterns', [])), 'survival': clips and len(clips.get('survival', []))})
    legacy_probe = {'あ': 'kana-hira-01.mp3', 'ご飯': 'voc-food-01.mp3',
                    'すみません、トイレはどこですか。': 'sv-conv-01.mp3', '私は学生です。': 'pt-001-ex1.mp3',
                    'おおきに': 'dl-osaka-dial.mp3', '明日は雨が降るかもしれません。': 'pt-139-ex1.mp3'}
    w1_probe = {'これは何ですか。': 'japanese/audio/b2/pt-020-ex1',
                '豚肉は入っていますか。': 'japanese/audio/b2/pt-080-ex1',
                '明日は晴れるでしょう。': 'japanese/audio/b2/pt-140-ex1',
                'お箸をください。': 'japanese/audio/b2/sv-conv-05',
                '京都駅から清水寺まで歩いて何分ですか。': 'japanese/audio/b2/sv3-train-20'}
    w2_probe = {'この町は静かで便利です。': 'japanese/audio/b2/pt-187-ex1',
                'クレジットカードで払いたいです。': 'japanese/audio/b2/pt-227-ex1',
                '今夜は大雨のおそれがあります。': 'japanese/audio/b2/pt-265-ex1',
                '写真を撮るのにいい駅はどこですか。': 'japanese/audio/b2/sv3-train-21',
                '朝風呂は何時から入れますか。': 'japanese/audio/b2/sv3-hotel-17',
                '胃薬はありますか。': 'japanese/audio/b2/sv5-clinic-30'}
    w3_probe = {'来週から新しい部署で働くことになりました。': 'japanese/audio/b2/pt-355-ex1',
                'このお皿は壊れやすいですか。': 'japanese/audio/b2/pt-456-ex1',
                '休みなのだから、ゆっくり休んでください。': 'japanese/audio/b2/pt-552-ex1',
                'この近くに薬局はありますか。': 'japanese/audio/b2/sv5-clinic-31',
                'ロッカーの鍵をなくしました。': 'japanese/audio/b2/sv6-onsen-15'}
    w4_probe = {'先生が教えてくださる。': 'japanese/audio/b2/pt-644-ex1',
                'これを注文していません。': 'japanese/audio/b2/pt-778-ex1',
                'こちらに座ってもよろしいでしょうか。': 'japanese/audio/b2/pt-906-ex1',
                '服を掛けるところはどこですか。': 'japanese/audio/b2/sv6-onsen-16',
                'もう少し広い部屋はありますか。': 'japanese/audio/b2/sv6-moving-40'}
    w5_probe = {'友達と話します。': 'japanese/audio/b2/pt-728-ex1',
                'このシャツは小さいサイズがありますか。': 'japanese/audio/b2/pt-861-ex1',
                '入金があることを確認できました。': 'japanese/audio/b2/pt-989-ex1',
                'おはようございます。今日もよろしくお願いします。': 'japanese/audio/b2/pt-1001-ex1',
                'もう少し安い部屋はありますか。': 'japanese/audio/b2/sv6-moving-41',
                '目やにが増えました。': 'japanese/audio/b2/sv7-pets-65'}
    w6_probe = {'日本語が少しだけ話せます。よろしくお願いします。': 'japanese/audio/b2/pt-1153-ex1',
                '店は向かいのビルです。この道を渡ってください。': 'japanese/audio/b2/pt-1953-ex1',
                'じゃ、よろしく。': 'japanese/audio/b2/pt-1347-ex1',
                '耳をよく振ります。': 'japanese/audio/b2/sv7-pets-66',
                'お風呂はありますか。': 'japanese/audio/b2/sv7-camp-90'}
    w7_probe = {'食べきれなかったので、これ、お持ち帰りできますか。': 'japanese/audio/b2/pt-1520-ex1',
                '新幹線のチケットを取りました。': 'japanese/audio/b2/pt-2520-ex1',
                '資料をお送りしました。ご不明な点がございましたら、お知らせください。': 'japanese/audio/b2/pt-2713-ex1',
                '温泉は近くにありますか。': 'japanese/audio/b2/sv7-camp-91',
                '夜の見回りはありますか。': 'japanese/audio/b2/sv7-camp-100'}
    w8_probe = {'問題が解決してほっとしています。': 'japanese/audio/b2/pt-2050-ex1',
                '商品券が使えるお店を聞きました。': 'japanese/audio/b2/pt-3450-ex1',
                'スケジュールを修正した版を添付しました。': 'japanese/audio/b2/pt-3044-ex1',
                'インターネット代を止めてもらう手続きをしました。': 'japanese/audio/b2/pt-3943-ex1'}
    w9_probe = {'生ビールを一つお願いします。': 'japanese/audio/b2/pt-042-ex1',
                'この荷物を預かってもらえますか。': 'japanese/audio/b2/pt-102-ex2',
                '税金の納付書を再発行してもらいました。': 'japanese/audio/b2/pt-4000-ex1',
                'センスいいね、その写真。': 'japanese/audio/b2/rz-cute-05',
                'これからも、ずっと一緒だよ。': 'japanese/audio/b2/rz-couple-40',
                'おはよう！': 'japanese/audio/b2/vb-002-lv0',
                'それに': 'japanese/audio/b2/gl-word-004',
                'この部屋は広いです。それに、駅にも近いです。': 'japanese/audio/b2/gl-ex-004',
                '何時？': 'japanese/audio/b2/gl-word-198',
                'お忙しいところ恐れ入りますが、ご確認のほどよろしくお願いいたします。': 'japanese/audio/b2/jb-005',
                'また機会があれば。': 'japanese/audio/b2/jh-006',
                'その気持ちだけでも嬉しいです。': 'japanese/audio/b2/jh-016'}
    new_probe = dict(w1_probe); new_probe.update(w2_probe); new_probe.update(w3_probe); new_probe.update(w4_probe); new_probe.update(w5_probe); new_probe.update(w6_probe); new_probe.update(w7_probe); new_probe.update(w8_probe); new_probe.update(w9_probe)
    bm_all = dict(bm)
    check('repo: 6 legacy keys intact · 5 wave-1 + 6 wave-2 + 5 wave-3 + 5 wave-4 + 6 wave-5 + 5 wave-6 + 5 wave-7 + 4 wave-8 + 12 wave-9 keys point at japanese/audio/b2/<id>.mp3',
          all(mp.get(k) == v for k, v in legacy_probe.items())
          and all(bm.get(k) == v.split('/')[-1] and ('japanese/audio/b2/' + bm.get(k, '')) == v for k, v in new_probe.items()),
          {'missing_legacy': [k for k in legacy_probe if mp.get(k) != legacy_probe[k]],
           'bad_w1': [k for k in w1_probe if 'japanese/audio/b2/' + bm.get(k, '?') != w1_probe[k]],
           'bad_w2': [k for k in w2_probe if 'japanese/audio/b2/' + bm.get(k, '?') != w2_probe[k]],
           'bad_w3': [k for k in w3_probe if 'japanese/audio/b2/' + bm.get(k, '?') != w3_probe[k]],
           'bad_w4': [k for k in w4_probe if 'japanese/audio/b2/' + bm.get(k, '?') != w4_probe[k]],
           'bad_w5': [k for k in w5_probe if 'japanese/audio/b2/' + bm.get(k, '?') != w5_probe[k]],
           'bad_w6': [k for k in w6_probe if 'japanese/audio/b2/' + bm.get(k, '?') != w6_probe[k]],
           'bad_w7': [k for k in w7_probe if 'japanese/audio/b2/' + bm.get(k, '?') != w7_probe[k]],
           'bad_w8': [k for k in w8_probe if 'japanese/audio/b2/' + bm.get(k, '?') != w8_probe[k]],
           'bad_w9': [k for k in w9_probe if 'japanese/audio/b2/' + bm.get(k, '?') != w9_probe[k]]})
    check('repo: index.html loads ' + VER + ' · id="vipPass" · privacy.html + styles.css kept',
          ('<script src="%s"></script>' % VER) in idx and 'id="vipPass"' in idx
          and os.path.exists(os.path.join(ROOT, 'privacy.html')) and os.path.exists(os.path.join(ROOT, 'styles.css')), '')
    check('repo: 8,514 B2 clip ids unique · 357 sample MP3 sizes not all identical',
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
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button, .pat-ex .actions button')) {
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
                    lp = next((q for q in (os.path.join(WORK_OUT, name), os.path.join(WORK_OUT_W8, name), os.path.join(WORK_OUT_W7, name), os.path.join(WORK_OUT_W6, name), os.path.join(WORK_OUT_W5, name), os.path.join(WORK_OUT_W4, name), os.path.join(WORK_OUT_W3, name), os.path.join(WORK_OUT_W2, name), os.path.join(WORK_OUT_W1, name), os.path.join(WORK_OUT_GLUE, name)) if os.path.exists(q)), None)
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
        check(tag + ': page loads ' + VER + ' · MalPopJP.b2AudioMap 8,514 keys · b2AudioBase japanese/',
              src == VER and pg.evaluate("() => Object.keys(MalPopJP.b2AudioMap || {}).length") == 8514
              and pg.evaluate("() => (MalPopJP.b2AudioBase || '').indexOf('/malpop-audio/japanese/') > 0"), src)

        # ── C: JS resolution ──
        js = pg.evaluate("""() => ({
            b2: MalPopJP.sampleAudioFor('この近くに薬局はありますか。'),
            local: MalPopJP.sampleAudioFor('すみません、トイレはどこですか。'),
            w1: MalPopJP.sampleAudioFor('お箸をください。'),
            b2slow: MalPopJP.sampleAudioFor('  この町は静かで便利です。 '),
            none: MalPopJP.sampleAudioFor('zzz not a mapped sentence zzz'),
            w4: MalPopJP.sampleAudioFor('服を掛けるところはどこですか。'),
            w5: MalPopJP.sampleAudioFor('もう少し安い部屋はありますか。'),
            w5pt: MalPopJP.sampleAudioFor('友達と話します。'),
            w5one: MalPopJP.sampleAudioFor('おはようございます。今日もよろしくお願いします。'),
            w6pt: MalPopJP.sampleAudioFor('日本語が少しだけ話せます。よろしくお願いします。'),
            w6sv: MalPopJP.sampleAudioFor('耳をよく振ります。'),
            fn: MalPopJP.b2AudioFor('お風呂はありますか。'),
            w7pt: MalPopJP.sampleAudioFor('食べきれなかったので、これ、お持ち帰りできますか。'),
            w7pt2: MalPopJP.sampleAudioFor('新幹線のチケットを取りました。'),
            w7pt3: MalPopJP.sampleAudioFor('資料をお送りしました。ご不明な点がございましたら、お知らせください。'),
            w7sv: MalPopJP.sampleAudioFor('温泉は近くにありますか。'),
            fn2: MalPopJP.b2AudioFor('夜の見回りはありますか。'),
            w8a: MalPopJP.sampleAudioFor('問題が解決してほっとしています。'),
            w8b: MalPopJP.sampleAudioFor('商品券が使えるお店を聞きました。'),
            w8c: MalPopJP.sampleAudioFor('スケジュールを修正した版を添付しました。'),
            w8d: MalPopJP.b2AudioFor('インターネット代を止めてもらう手続きをしました。'),
            w9pat: MalPopJP.sampleAudioFor('生ビールを一つお願いします。'),
            w9pat2: MalPopJP.sampleAudioFor('税金の納付書を再発行してもらいました。'),
            w9rz: MalPopJP.sampleAudioFor('センスいいね、その写真。'),
            w9rz2: MalPopJP.sampleAudioFor('これからも、ずっと一緒だよ。'),
            w9vb: MalPopJP.sampleAudioFor('おはよう！'),
            w9vb2: MalPopJP.sampleAudioFor('おかげさまで、すっかり回復いたしました。ご丁寧な診察に感謝申し上げます。'),
            w9gl: MalPopJP.sampleAudioFor('それに'),
            w9gl2: MalPopJP.sampleAudioFor('この部屋は広いです。それに、駅にも近いです。'),
            w9gl3: MalPopJP.sampleAudioFor('何時？'),
            w9jb: MalPopJP.sampleAudioFor('お忙しいところ恐れ入りますが、ご確認のほどよろしくお願いいたします。'),
            w9jh: MalPopJP.sampleAudioFor('また機会があれば。'),
            w9jh2: MalPopJP.sampleAudioFor('その気持ちだけでも嬉しいです。'),
            w9share: MalPopJP.sampleAudioFor('恐れ入りますが、もう一度ご説明いただけますでしょうか。')
        })""")
        check(tag + ': sampleAudioFor() = local file first → B2 URL second (whitespace-normalised) → null third',
              js['local'] == 'audio/sample/sv-conv-01.mp3' and js['b2'] == B2_BASE + 'sv5-clinic-31.mp3'
              and js['w1'] == B2_BASE + 'sv-conv-05.mp3'
              and js['b2slow'] == B2_BASE + 'pt-187-ex1.mp3' and js['none'] is None
              and js['w4'] == B2_BASE + 'sv6-onsen-16.mp3'
              and js['w5'] == B2_BASE + 'sv6-moving-41.mp3' and js['w5pt'] == B2_BASE + 'pt-728-ex1.mp3'
              and js['w5one'] == B2_BASE + 'pt-1001-ex1.mp3'
              and js['w6pt'] == B2_BASE + 'pt-1153-ex1.mp3' and js['w6sv'] == B2_BASE + 'sv7-pets-66.mp3'
              and js['fn'] == B2_BASE + 'sv7-camp-90.mp3'
              and js['w7pt'] == B2_BASE + 'pt-1520-ex1.mp3' and js['w7pt2'] == B2_BASE + 'pt-2520-ex1.mp3'
              and js['w7pt3'] == B2_BASE + 'pt-2713-ex1.mp3' and js['w7sv'] == B2_BASE + 'sv7-camp-91.mp3'
              and js['fn2'] == B2_BASE + 'sv7-camp-100.mp3'
              and js['w8a'] == B2_BASE + 'pt-2050-ex1.mp3' and js['w8b'] == B2_BASE + 'pt-3450-ex1.mp3'
              and js['w8c'] == B2_BASE + 'pt-3044-ex1.mp3' and js['w8d'] == B2_BASE + 'pt-3943-ex1.mp3'
              and js['w9pat'] == B2_BASE + 'pt-042-ex1.mp3' and js['w9pat2'] == B2_BASE + 'pt-4000-ex1.mp3'
              and js['w9rz'] == B2_BASE + 'rz-cute-05.mp3' and js['w9rz2'] == B2_BASE + 'rz-couple-40.mp3'
              and js['w9vb'] == B2_BASE + 'vb-002-lv0.mp3'
              and js['w9vb2'] == B2_BASE + 'vb-100-lv2.mp3'
              and js['w9gl'] == B2_BASE + 'gl-word-004.mp3' and js['w9gl2'] == B2_BASE + 'gl-ex-004.mp3'
              and js['w9gl3'] == B2_BASE + 'gl-word-198.mp3'
              and js['w9jb'] == B2_BASE + 'jb-005.mp3' and js['w9jh'] == B2_BASE + 'jh-006.mp3'
              and js['w9jh2'] == B2_BASE + 'jh-016.mp3'
              and js['w9share'] == B2_BASE + 'vb-024-lv2.mp3', js)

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

        # ── guest: Pro lock kept on the new wave-5 PRO cards ──
        open_tab(pg, 'survival')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-conv-01"]', timeout=25000)
        pg.click('#survPills .pill[data-surv-cat="pets"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv7-pets-01"]', timeout=20000)
        found_g = more_until(pg, '#survMore', '#survList .surv-card[data-id="sv7-pets-66"]', max_clicks=12)
        pg.wait_for_timeout(200)
        locked_sv = found_g and pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\"sv7-pets-66\"].is-locked')")
        check(tag + ': guest — new wave-6 PRO clip sv7-pets-66 is locked (guest Pro lock kept, isPro false)',
              found_g and locked_sv and pg.evaluate("() => MalPopJP.isPro()") is False, {'found': found_g, 'locked': locked_sv})
        # guest: new wave-7 PRO clip sv7-camp-91 (last 10 Survival PRO) also locked
        pg.click('#survPills .pill[data-surv-cat="camp"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv7-camp-01"]', timeout=20000)
        found_g7 = more_until(pg, '#survMore', '#survList .surv-card[data-id="sv7-camp-91"]', max_clicks=18)
        pg.wait_for_timeout(200)
        locked_sv7 = found_g7 and pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\"sv7-camp-91\"].is-locked')")
        check(tag + ': guest — new wave-7 PRO clip sv7-camp-91 is locked (guest Pro lock kept, isPro false)',
              found_g7 and locked_sv7 and pg.evaluate("() => MalPopJP.isPro()") is False, {'found': found_g7, 'locked': locked_sv7})
        pg.click('#survPills .pill[data-surv-cat="all"]'); pg.wait_for_timeout(300)
        pg.wait_for_selector('#survList .surv-card[data-id="sv-conv-01"]', timeout=25000)

        # local-first: repo-local sample card still plays audio/sample
        clear_log(pg)
        pg.click('#survList .surv-card[data-id="sv-conv-01"] .actions .act-primary')
        st = wait_log(pg, '/sv-conv-01.mp3')
        check(tag + ': local-first kept — sv-conv-01 Listen → audio/sample/sv-conv-01.mp3 (not B2)',
              bool(src_of(st['last'])) and src_of(st['last']).endswith('/audio/sample/sv-conv-01.mp3')
              and 'backblazeb2' not in src_of(st['last']) and abs(st['last']['rate'] - 1.0) < 1e-6, st['last'])

        # guest: new wave-6 PRO pattern pt-1153 also stays locked (search box jumps to the card)
        open_tab(pg, 'patterns')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-003"]', timeout=25000)
        pg.fill('#patSearch', '日本語が少しだけ話せます')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-1153"]', timeout=20000)
        found_p = True
        pg.wait_for_timeout(200)
        locked_pt = pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\"pt-1153\"].is-locked')")
        check(tag + ': guest — new wave-6 PRO pattern pt-1153 is locked for guests', found_p and locked_pt, {'found': found_p, 'locked': locked_pt})
        pg.fill('#patSearch', '食べきれなかったので')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-1520"]', timeout=20000)
        pg.wait_for_timeout(200)
        locked_pt7 = pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\"pt-1520\"].is-locked')")
        check(tag + ': guest — new wave-7 PRO pattern pt-1520 is locked for guests', locked_pt7, {'locked': locked_pt7})
        pg.fill('#patSearch', '問題が解決してほっとしています')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-2050"]', timeout=20000)
        pg.wait_for_timeout(200)
        locked_pt8 = pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\"pt-2050\"].is-locked')")
        check(tag + ': guest — new wave-8 PRO pattern pt-2050 is locked for guests', locked_pt8, {'locked': locked_pt8})
        pg.fill('#patSearch', ''); pg.wait_for_timeout(250)

        # ── guest: wave-9 PRO cards stay locked across the 5 pools (Business · Humor · Glue · Vibe · Rizz) ──
        open_tab(pg, 'business')
        pg.wait_for_selector('#bizList .biz-card[data-id="jb-005"]', timeout=25000)
        locked_biz = pg.evaluate("() => !!document.querySelector('#bizList .biz-card[data-id=\"jb-005\"].is-locked')")
        check(tag + ': guest — new wave-9 PRO Business line jb-005 is locked for guests', locked_biz and pg.evaluate("() => MalPopJP.isPro()") is False, {'locked': locked_biz})
        open_tab(pg, 'humor')
        pg.wait_for_selector('#humList .hum-card[data-id="jh-006"]', timeout=25000)
        locked_hum = pg.evaluate("() => !!document.querySelector('#humList .hum-card[data-id=\"jh-006\"].is-locked')")
        check(tag + ': guest — new wave-9 PRO Humor line jh-006 is locked for guests', locked_hum, {'locked': locked_hum})
        open_tab(pg, 'connectors')
        pg.wait_for_selector('#glueList .glue-card[data-id="cn-004"]', timeout=25000)
        locked_gl = pg.evaluate("() => !!document.querySelector('#glueList .glue-card[data-id=\"cn-004\"].is-locked')")
        check(tag + ': guest — new wave-9 PRO Glue word cn-004 is locked for guests', locked_gl, {'locked': locked_gl})
        open_tab(pg, 'vibe')
        pg.wait_for_selector('#vibeList .vb-card[data-id="vb-002"]', timeout=25000)
        locked_vb = pg.evaluate("() => !!document.querySelector('#vibeList .vb-card[data-id=\"vb-002\"].is-locked')")
        check(tag + ': guest — new wave-9 PRO Vibe set vb-002 is locked for guests', locked_vb, {'locked': locked_vb})
        pg.click('#vibeSeg .seg-btn[data-vibe-mode="rizz"]')
        pg.wait_for_selector('#rizzList .rz-card[data-id="rz-005"]', timeout=25000)
        pg.wait_for_timeout(200)
        locked_rz = pg.evaluate("() => !!document.querySelector('#rizzList .rz-card[data-id=\"rz-005\"].is-locked')")
        check(tag + ': guest — new wave-9 PRO Rizz line rz-005 is locked for guests', locked_rz, {'locked': locked_rz})
        pg.click('#vibeSeg .seg-btn[data-vibe-mode="slider"]'); pg.wait_for_timeout(150)

        # ── Pro context ──
        pg.evaluate("(v) => { try { localStorage.setItem('%s', v); } catch (e) {} }" % PRO_KEY, PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        open_tab(pg, 'survival')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-conv-05"]', timeout=25000)
        unlocked_w1 = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#survList .surv-card[data-id=\"sv-conv-05\"].is-locked')")
        clear_log(pg)
        pg.click('#survList .surv-card[data-id="sv-conv-05"] .actions .act-primary')
        st0 = wait_log(pg, '/japanese/audio/b2/sv-conv-05.mp3', 1.0)
        check(tag + ': Pro — wave-1 clip sv-conv-05 still streams from B2 japanese/audio/b2/sv-conv-05.mp3 (kept)',
              unlocked_w1 and src_of(st0['last']) == B2_BASE + 'sv-conv-05.mp3', {'unlocked': unlocked_w1, 'last': st0['last']})

        # wave-3 first survival clip sv5-clinic-31 (clinic pill → more)
        pg.click('#survPills .pill[data-surv-cat="clinic"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv5-clinic-01"]', timeout=20000)
        found = more_until(pg, '#survMore', '#survList .surv-card[data-id="sv5-clinic-31"]', max_clicks=16)
        if found:
            pg.wait_for_timeout(200)
            unlocked_sv = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#survList .surv-card[data-id=\"sv5-clinic-31\"].is-locked')")
            clear_log(pg)
            pg.click('#survList .surv-card[data-id="sv5-clinic-31"] .actions .act-primary')
            st1 = wait_log(pg, '/japanese/audio/b2/sv5-clinic-31.mp3', 1.0)
            check(tag + ': Pro — wave-3 sv5-clinic-31 Listen → B2 URL japanese/audio/b2/sv5-clinic-31.mp3 at 1.0x',
                  unlocked_sv and src_of(st1['last']) == B2_BASE + 'sv5-clinic-31.mp3' and abs(st1['last']['rate'] - 1.0) < 1e-6,
                  {'unlocked': unlocked_sv, 'last': st1['last']})
            pg.wait_for_timeout(250)
            clear_log(pg)
            pg.click('#survList .surv-card[data-id="sv5-clinic-31"] .actions .act-soft')
            st2 = wait_log(pg, '/japanese/audio/b2/sv5-clinic-31.mp3', 0.8)
            check(tag + ': Pro — sv5-clinic-31 Slow → same B2 MP3 at 0.8x playbackRate',
                  src_of(st2['last']) == B2_BASE + 'sv5-clinic-31.mp3' and abs(st2['last']['rate'] - 0.8) < 1e-6, st2['last'])
            if not live:
                check(tag + ': the B2 URL really left the app (intercepted in-browser · 0 network Class B calls)',
                      any('japanese/audio/b2/sv5-clinic-31.mp3' in u for u in b2_reqs), b2_reqs[-2:])
        else:
            check(tag + ': Pro — wave-3 sv5-clinic-31 Listen → B2 URL japanese/audio/b2/sv5-clinic-31.mp3 at 1.0x', False, 'sv5-clinic-31 card not found')
            check(tag + ': Pro — sv5-clinic-31 Slow → same B2 MP3 at 0.8x playbackRate', False, 'sv5-clinic-31 card not found')

        # wave-6 first survival clip sv7-pets-66 (pets pill → more)
        pg.click('#survPills .pill[data-surv-cat="pets"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv7-pets-01"]', timeout=20000)
        found_w5 = more_until(pg, '#survMore', '#survList .surv-card[data-id="sv7-pets-66"]', max_clicks=12)
        if found_w5:
            pg.wait_for_timeout(200)
            unlocked_w5 = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#survList .surv-card[data-id=\"sv7-pets-66\"].is-locked')")
            clear_log(pg)
            pg.click('#survList .surv-card[data-id="sv7-pets-66"] .actions .act-primary')
            st3 = wait_log(pg, '/japanese/audio/b2/sv7-pets-66.mp3', 1.0)
            check(tag + ': Pro — wave-6 sv7-pets-66 Listen → B2 URL japanese/audio/b2/sv7-pets-66.mp3 at 1.0x',
                  unlocked_w5 and src_of(st3['last']) == B2_BASE + 'sv7-pets-66.mp3' and abs(st3['last']['rate'] - 1.0) < 1e-6,
                  {'unlocked': unlocked_w5, 'last': st3['last']})
            pg.wait_for_timeout(250)
            clear_log(pg)
            pg.click('#survList .surv-card[data-id="sv7-pets-66"] .actions .act-soft')
            st3b = wait_log(pg, '/japanese/audio/b2/sv7-pets-66.mp3', 0.8)
            check(tag + ': Pro — sv7-pets-66 Slow → same B2 MP3 at 0.8x playbackRate',
                  src_of(st3b['last']) == B2_BASE + 'sv7-pets-66.mp3' and abs(st3b['last']['rate'] - 0.8) < 1e-6, st3b['last'])
            if not live:
                check(tag + ': the B2 URL really left the app (wave-6 sv7-pets-66 intercepted in-browser · 0 network Class B calls)',
                      any('japanese/audio/b2/sv7-pets-66.mp3' in u for u in b2_reqs), b2_reqs[-2:])
        else:
            check(tag + ': Pro — wave-6 sv7-pets-66 Listen → B2 URL japanese/audio/b2/sv7-pets-66.mp3 at 1.0x', False, 'sv7-pets-66 card not found')
            check(tag + ': Pro — sv7-pets-66 Slow → same B2 MP3 at 0.8x playbackRate', False, 'sv7-pets-66 card not found')

        # wave-6 last survival clip sv7-camp-90 (camp pill → more)
        pg.click('#survPills .pill[data-surv-cat="camp"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv7-camp-01"]', timeout=20000)
        found_last = more_until(pg, '#survMore', '#survList .surv-card[data-id="sv7-camp-90"]', max_clicks=16)
        if found_last:
            pg.wait_for_timeout(200)
            clear_log(pg)
            pg.click('#survList .surv-card[data-id="sv7-camp-90"] .actions .act-primary')
            st3c = wait_log(pg, '/japanese/audio/b2/sv7-camp-90.mp3', 1.0)
            check(tag + ': Pro — sv7-camp-90 (last clip of the wave-6 batch) Listen → B2 stream 1.0x',
                  src_of(st3c['last']) == B2_BASE + 'sv7-camp-90.mp3', st3c['last'])
        else:
            check(tag + ': Pro — sv7-camp-90 (last clip of the wave-6 batch, kept) Listen → B2 stream 1.0x', False, 'sv7-camp-90 card not found')

        # wave-7 survival: first sv7-camp-91 (1.0x / 0.8x) + last sv7-camp-100 (Survival PRO 100% · last clip of the wave-7 batch)
        found_w7 = more_until(pg, '#survMore', '#survList .surv-card[data-id="sv7-camp-91"]', max_clicks=10)
        if found_w7:
            pg.wait_for_timeout(200)
            unlocked_w7 = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#survList .surv-card[data-id=\"sv7-camp-91\"].is-locked')")
            clear_log(pg)
            pg.click('#survList .surv-card[data-id="sv7-camp-91"] .actions .act-primary')
            st8 = wait_log(pg, '/japanese/audio/b2/sv7-camp-91.mp3', 1.0)
            check(tag + ': Pro — wave-7 sv7-camp-91 (first of the last 10 Survival PRO) Listen → B2 URL japanese/audio/b2/sv7-camp-91.mp3 at 1.0x',
                  unlocked_w7 and src_of(st8['last']) == B2_BASE + 'sv7-camp-91.mp3' and abs(st8['last']['rate'] - 1.0) < 1e-6,
                  {'unlocked': unlocked_w7, 'last': st8['last']})
            pg.wait_for_timeout(250)
            clear_log(pg)
            pg.click('#survList .surv-card[data-id="sv7-camp-91"] .actions .act-soft')
            st8b = wait_log(pg, '/japanese/audio/b2/sv7-camp-91.mp3', 0.8)
            check(tag + ': Pro — sv7-camp-91 Slow → same B2 MP3 at 0.8x playbackRate',
                  src_of(st8b['last']) == B2_BASE + 'sv7-camp-91.mp3' and abs(st8b['last']['rate'] - 0.8) < 1e-6, st8b['last'])
            if not live:
                check(tag + ': the B2 URL really left the app (wave-7 sv7-camp-91 intercepted in-browser · 0 network Class B calls)',
                      any('japanese/audio/b2/sv7-camp-91.mp3' in u for u in b2_reqs), b2_reqs[-2:])
        else:
            check(tag + ': Pro — wave-7 sv7-camp-91 Listen → B2 URL japanese/audio/b2/sv7-camp-91.mp3 at 1.0x', False, 'sv7-camp-91 card not found')
            check(tag + ': Pro — sv7-camp-91 Slow → same B2 MP3 at 0.8x playbackRate', False, 'sv7-camp-91 card not found')
        found_w7e = more_until(pg, '#survMore', '#survList .surv-card[data-id="sv7-camp-100"]', max_clicks=10)
        if found_w7e:
            pg.wait_for_timeout(200)
            clear_log(pg)
            pg.click('#survList .surv-card[data-id="sv7-camp-100"] .actions .act-primary')
            st8c = wait_log(pg, '/japanese/audio/b2/sv7-camp-100.mp3', 1.0)
            check(tag + ': Pro — sv7-camp-100 (last clip of the wave-7 batch · Survival PRO 100%) Listen → B2 stream 1.0x',
                  src_of(st8c['last']) == B2_BASE + 'sv7-camp-100.mp3', st8c['last'])
        else:
            check(tag + ': Pro — sv7-camp-100 (last clip of the wave-7 batch · Survival PRO 100%) Listen → B2 stream 1.0x', False, 'sv7-camp-100 card not found')
        pg.click('#survPills .pill[data-surv-cat="all"]'); pg.wait_for_timeout(300)

        # ── Patterns: wave-6 pt-1153 (beginner) · pt-1953 (travel) · pt-1347 (polite) — single-example PRO patterns ──
        open_tab(pg, 'patterns')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-003"]', timeout=25000)
        pg.fill('#patSearch', '日本語が少しだけ話せます')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-1153"]', timeout=20000)
        unlocked_pt = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#patList .pat-card[data-id=\"pt-1153\"].is-locked')")
        pg.wait_for_timeout(200)
        clear_log(pg)
        pg.click('#patList .pat-card[data-id="pt-1153"] .pat-ex:nth-child(1) .act-primary')
        st4 = wait_log(pg, '/japanese/audio/b2/pt-1153-ex1.mp3', 1.0)
        check(tag + ': Pro — Patterns beginner pt-1153 ex1 (single-example PRO pattern, first of wave-6) → B2 stream pt-1153-ex1.mp3',
              unlocked_pt and src_of(st4['last']) == B2_BASE + 'pt-1153-ex1.mp3',
              {'unlocked': unlocked_pt, 'ex1': st4['last']})

        pg.fill('#patSearch', '店は向かいのビルです')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-1953"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-1953"] .pat-ex:nth-child(1) .act-primary')
        st6 = wait_log(pg, '/japanese/audio/b2/pt-1953-ex1.mp3', 1.0)
        pg.fill('#patSearch', 'じゃ、よろしく')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-1347"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-1347"] .pat-ex:nth-child(1) .act-primary')
        st7 = wait_log(pg, '/japanese/audio/b2/pt-1347-ex1.mp3', 1.0)
        check(tag + ': Pro — Patterns travel pt-1953 ex1 + polite pt-1347 ex1 → B2 stream',
              src_of(st6['last']) == B2_BASE + 'pt-1953-ex1.mp3' and src_of(st7['last']) == B2_BASE + 'pt-1347-ex1.mp3',
              {'travel': st6['last'], 'polite': st7['last']})

        # ── wave-7 Patterns: pt-1520 (beginner) · pt-2520 (travel) · pt-2713 (polite) — single-example PRO patterns ──
        pg.fill('#patSearch', '食べきれなかったので')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-1520"]', timeout=20000)
        unlocked_pt7 = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#patList .pat-card[data-id=\"pt-1520\"].is-locked')")
        pg.wait_for_timeout(200)
        clear_log(pg)
        pg.click('#patList .pat-card[data-id="pt-1520"] .pat-ex:nth-child(1) .act-primary')
        st9 = wait_log(pg, '/japanese/audio/b2/pt-1520-ex1.mp3', 1.0)
        check(tag + ': Pro — Patterns beginner pt-1520 ex1 (single-example PRO pattern, first of wave-7) → B2 stream pt-1520-ex1.mp3',
              unlocked_pt7 and src_of(st9['last']) == B2_BASE + 'pt-1520-ex1.mp3',
              {'unlocked': unlocked_pt7, 'ex1': st9['last']})

        pg.fill('#patSearch', '新幹線のチケットを取りました')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-2520"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-2520"] .pat-ex:nth-child(1) .act-primary')
        st10 = wait_log(pg, '/japanese/audio/b2/pt-2520-ex1.mp3', 1.0)
        pg.fill('#patSearch', '資料をお送りしました')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-2713"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-2713"] .pat-ex:nth-child(1) .act-primary')
        st11 = wait_log(pg, '/japanese/audio/b2/pt-2713-ex1.mp3', 1.0)
        check(tag + ': Pro — Patterns travel pt-2520 ex1 + polite pt-2713 ex1 → B2 stream',
              src_of(st10['last']) == B2_BASE + 'pt-2520-ex1.mp3' and src_of(st11['last']) == B2_BASE + 'pt-2713-ex1.mp3',
              {'travel': st10['last'], 'polite': st11['last']})

        # ── wave-8 Patterns: pt-2050 (beginner · 1.0x / 0.8x) · pt-3450 (travel) · pt-3044 (polite) · pt-3943 (last clip) ──
        pg.fill('#patSearch', '問題が解決してほっとしています')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-2050"]', timeout=20000)
        unlocked_pt8 = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#patList .pat-card[data-id=\"pt-2050\"].is-locked')")
        pg.wait_for_timeout(200)
        clear_log(pg)
        pg.click('#patList .pat-card[data-id="pt-2050"] .pat-ex:nth-child(1) .act-primary')
        st12 = wait_log(pg, '/japanese/audio/b2/pt-2050-ex1.mp3', 1.0)
        check(tag + ': Pro — Patterns beginner pt-2050 ex1 (first clip of wave-8) → B2 stream pt-2050-ex1.mp3 at 1.0x',
              unlocked_pt8 and src_of(st12['last']) == B2_BASE + 'pt-2050-ex1.mp3' and abs(st12['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked_pt8, 'ex1': st12['last']})
        pg.wait_for_timeout(250)
        clear_log(pg)
        pg.click('#patList .pat-card[data-id="pt-2050"] .pat-ex:nth-child(1) .act-soft')
        st12b = wait_log(pg, '/japanese/audio/b2/pt-2050-ex1.mp3', 0.8)
        check(tag + ': Pro — pt-2050 ex1 Slow → same B2 MP3 at 0.8x playbackRate',
              src_of(st12b['last']) == B2_BASE + 'pt-2050-ex1.mp3' and abs(st12b['last']['rate'] - 0.8) < 1e-6, st12b['last'])
        if not live:
            check(tag + ': the B2 URL really left the app (wave-8 pt-2050-ex1 intercepted in-browser · 0 network Class B calls)',
                  any('japanese/audio/b2/pt-2050-ex1.mp3' in u for u in b2_reqs), b2_reqs[-2:])

        pg.fill('#patSearch', '商品券が使えるお店を聞きました')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-3450"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-3450"] .pat-ex:nth-child(1) .act-primary')
        st13 = wait_log(pg, '/japanese/audio/b2/pt-3450-ex1.mp3', 1.0)
        pg.fill('#patSearch', 'スケジュールを修正した版を添付しました')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-3044"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-3044"] .pat-ex:nth-child(1) .act-primary')
        st14 = wait_log(pg, '/japanese/audio/b2/pt-3044-ex1.mp3', 1.0)
        check(tag + ': Pro — Patterns travel pt-3450 ex1 + polite pt-3044 ex1 → B2 stream',
              src_of(st13['last']) == B2_BASE + 'pt-3450-ex1.mp3' and src_of(st14['last']) == B2_BASE + 'pt-3044-ex1.mp3',
              {'travel': st13['last'], 'polite': st14['last']})

        pg.fill('#patSearch', 'インターネット代を止めてもらう手続きをしました')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-3943"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-3943"] .pat-ex:nth-child(1) .act-primary')
        st15 = wait_log(pg, '/japanese/audio/b2/pt-3943-ex1.mp3', 1.0)
        check(tag + ': Pro — Patterns pt-3943 ex1 (last clip of the wave-8 batch) → B2 stream',
              src_of(st15['last']) == B2_BASE + 'pt-3943-ex1.mp3', st15['last'])
        pg.fill('#patSearch', ''); pg.wait_for_timeout(250)

        # ── wave-9 Patterns: pt-042 ex1 (first clip · 1.0x / 0.8x) · pt-3944 · pt-4000 (last → Patterns PRO 100%) ──
        pg.fill('#patSearch', '生ビールを一つお願いします')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-042"]', timeout=20000)
        unlocked_pt9 = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#patList .pat-card[data-id=\"pt-042\"].is-locked')")
        pg.wait_for_timeout(200)
        clear_log(pg)
        pg.click('#patList .pat-card[data-id="pt-042"] .pat-ex:nth-child(1) .act-primary')
        st16 = wait_log(pg, '/japanese/audio/b2/pt-042-ex1.mp3', 1.0)
        check(tag + ': Pro — Patterns pt-042 ex1 (first clip of wave-9 · fills the wave-1 pt-042 gap) → B2 stream at 1.0x',
              unlocked_pt9 and src_of(st16['last']) == B2_BASE + 'pt-042-ex1.mp3' and abs(st16['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked_pt9, 'ex1': st16['last']})
        pg.wait_for_timeout(250)
        clear_log(pg)
        pg.click('#patList .pat-card[data-id="pt-042"] .pat-ex:nth-child(1) .act-soft')
        st16b = wait_log(pg, '/japanese/audio/b2/pt-042-ex1.mp3', 0.8)
        check(tag + ': Pro — pt-042 ex1 Slow → same B2 MP3 at 0.8x playbackRate',
              src_of(st16b['last']) == B2_BASE + 'pt-042-ex1.mp3' and abs(st16b['last']['rate'] - 0.8) < 1e-6, st16b['last'])
        if not live:
            check(tag + ': the B2 URL really left the app (wave-9 pt-042-ex1 intercepted in-browser · 0 network Class B calls)',
                  any('japanese/audio/b2/pt-042-ex1.mp3' in u for u in b2_reqs), b2_reqs[-2:])
        pg.fill('#patSearch', '携帯代を止めてもらう手続きをしました')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-3944"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-3944"] .pat-ex:nth-child(1) .act-primary')
        st17 = wait_log(pg, '/japanese/audio/b2/pt-3944-ex1.mp3', 1.0)
        check(tag + ': Pro — Patterns pt-3944 ex1 (first of the last 57 PRO patterns) → B2 stream',
              src_of(st17['last']) == B2_BASE + 'pt-3944-ex1.mp3', st17['last'])
        pg.fill('#patSearch', '税金の納付書を再発行してもらいました')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-4000"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-4000"] .pat-ex:nth-child(1) .act-primary')
        st18 = wait_log(pg, '/japanese/audio/b2/pt-4000-ex1.mp3', 1.0)
        check(tag + ': Pro — Patterns pt-4000 ex1 (last pattern · Patterns PRO 100%) → B2 stream',
              src_of(st18['last']) == B2_BASE + 'pt-4000-ex1.mp3', st18['last'])
        pg.fill('#patSearch', ''); pg.wait_for_timeout(250)

        # ── wave-9 Rizz PRO: rz-005 (cute · first) → rz-cute-05 · rz-200 (couple · last · Rizz PRO 100%) → rz-couple-40 ──
        open_tab(pg, 'vibe')
        pg.wait_for_selector('#vibeList .vb-card[data-id="vb-001"]', timeout=25000)
        pg.click('#vibeSeg .seg-btn[data-vibe-mode="rizz"]')
        pg.wait_for_selector('#rizzList .rz-card[data-id="rz-005"]', timeout=25000)
        unlocked_rz = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#rizzList .rz-card[data-id=\"rz-005\"].is-locked')")
        pg.wait_for_timeout(200)
        clear_log(pg)
        pg.click('#rizzList .rz-card[data-id="rz-005"] .actions .act-primary')
        st19 = wait_log(pg, '/japanese/audio/b2/rz-cute-05.mp3', 1.0)
        check(tag + ': Pro — Rizz rz-005 (cute · first wave-9 Rizz clip) → B2 stream rz-cute-05.mp3',
              unlocked_rz and src_of(st19['last']) == B2_BASE + 'rz-cute-05.mp3', {'unlocked': unlocked_rz, 'last': st19['last']})
        pg.click('#rizzPills .pill[data-rizz-group="couple"]')
        pg.wait_for_selector('#rizzList .rz-card[data-id="rz-161"]', timeout=20000)
        found_rz_end = more_until(pg, '#rizzMore', '#rizzList .rz-card[data-id="rz-200"]', max_clicks=6)
        if found_rz_end:
            clear_log(pg)
            pg.click('#rizzList .rz-card[data-id="rz-200"] .actions .act-primary')
            st20 = wait_log(pg, '/japanese/audio/b2/rz-couple-40.mp3', 1.0)
            check(tag + ': Pro — Rizz rz-200 (couple · last line · Rizz PRO 100%) → B2 stream rz-couple-40.mp3',
                  src_of(st20['last']) == B2_BASE + 'rz-couple-40.mp3', st20['last'])
        else:
            check(tag + ': Pro — Rizz rz-200 (couple · last line · Rizz PRO 100%) → B2 stream rz-couple-40.mp3', False, 'rz-200 card not found')
        pg.click('#rizzPills .pill[data-rizz-group="all"]'); pg.wait_for_timeout(250)

        # ── wave-9 Vibe PRO: vb-002 lv0 (casual · first) → vb-002-lv0 · vb-100 lv2 (clinic · last · Vibe PRO 100%) → vb-100-lv2 ──
        pg.click('#vibeSeg .seg-btn[data-vibe-mode="slider"]')
        pg.wait_for_selector('#vibeList .vb-card[data-id="vb-002"]', timeout=25000)
        pg.click('#vibeList .vb-card[data-id="vb-002"] .vb-stop[data-vb-lv="0"]')
        pg.wait_for_timeout(250)
        unlocked_vb = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#vibeList .vb-card[data-id=\"vb-002\"].is-locked')")
        clear_log(pg)
        pg.click('#vibeList .vb-card[data-id="vb-002"] .vb-stage .act-primary')
        st21 = wait_log(pg, '/japanese/audio/b2/vb-002-lv0.mp3', 1.0)
        check(tag + ': Pro — Vibe vb-002 casual (lv0 · first wave-9 Vibe clip) → B2 stream vb-002-lv0.mp3',
              unlocked_vb and src_of(st21['last']) == B2_BASE + 'vb-002-lv0.mp3', {'unlocked': unlocked_vb, 'last': st21['last']})
        pg.click('#vibePills .pill[data-vb-cat="clinic"]')
        pg.wait_for_selector('#vibeList .vb-card', timeout=20000)
        found_vb_end = more_until(pg, '#vibeMore', '#vibeList .vb-card[data-id="vb-100"]', max_clicks=8)
        if found_vb_end:
            pg.click('#vibeList .vb-card[data-id="vb-100"] .vb-stop[data-vb-lv="2"]')
            pg.wait_for_timeout(250)
            clear_log(pg)
            pg.click('#vibeList .vb-card[data-id="vb-100"] .vb-stage .act-primary')
            st22 = wait_log(pg, '/japanese/audio/b2/vb-100-lv2.mp3', 1.0)
            check(tag + ': Pro — Vibe vb-100 keigo (lv2 · last set · Vibe PRO 100%) → B2 stream vb-100-lv2.mp3',
                  src_of(st22['last']) == B2_BASE + 'vb-100-lv2.mp3', st22['last'])
        else:
            check(tag + ': Pro — Vibe vb-100 keigo (lv2 · last set · Vibe PRO 100%) → B2 stream vb-100-lv2.mp3', False, 'vb-100 card not found')
        pg.click('#vibePills .pill[data-vb-cat="all"]'); pg.wait_for_timeout(250)

        # ── wave-9 Glue PRO: cn-004 word → gl-word-004 · example → gl-ex-004 · cn-200 pair (last · Glue PRO 100%) → gl-word-200 ──
        open_tab(pg, 'connectors')
        pg.wait_for_selector('#glueList .glue-card[data-id="cn-004"]', timeout=25000)
        unlocked_gl = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#glueList .glue-card[data-id=\"cn-004\"].is-locked')")
        pg.wait_for_timeout(200)
        clear_log(pg)
        pg.click('#glueList .glue-card[data-id="cn-004"] .speak-big')
        st23 = wait_log(pg, '/japanese/audio/b2/gl-word-004.mp3', 1.0)
        check(tag + ': Pro — Glue cn-004 word それに (first wave-9 Glue clip) → B2 stream gl-word-004.mp3',
              unlocked_gl and src_of(st23['last']) == B2_BASE + 'gl-word-004.mp3', {'unlocked': unlocked_gl, 'last': st23['last']})
        pg.wait_for_timeout(250)
        clear_log(pg)
        pg.click('#glueList .glue-card[data-id="cn-004"] .parity-acts .act-primary')
        st24 = wait_log(pg, '/japanese/audio/b2/gl-ex-004.mp3', 1.0)
        check(tag + ': Pro — Glue cn-004 example → B2 stream gl-ex-004.mp3',
              src_of(st24['last']) == B2_BASE + 'gl-ex-004.mp3', st24['last'])
        pg.click('#gluePills .pill[data-glue-cat="pair"]')
        pg.wait_for_selector('#glueList .glue-card[data-id="cn-081"]', timeout=20000)
        found_gl_end = more_until(pg, '#glueMore', '#glueList .glue-card[data-id="cn-200"]', max_clicks=6)
        if found_gl_end:
            clear_log(pg)
            pg.click('#glueList .glue-card[data-id="cn-200"] .glue-pair-casual .glue-word-btn')
            st25 = wait_log(pg, '/japanese/audio/b2/gl-word-200.mp3', 1.0)
            check(tag + ': Pro — Glue pair cn-200 また電話するね (last card · Glue PRO 100%) → B2 stream gl-word-200.mp3',
                  src_of(st25['last']) == B2_BASE + 'gl-word-200.mp3', st25['last'])
        else:
            check(tag + ': Pro — Glue pair cn-200 また電話するね (last card · Glue PRO 100%) → B2 stream gl-word-200.mp3', False, 'cn-200 card not found')
        pg.click('#gluePills .pill[data-glue-cat="all"]'); pg.wait_for_timeout(250)

        # ── wave-9 Business PRO: jb-005 (email · first) → jb-005 · jb-140 (last · Business PRO 100%) → jb-140 ──
        open_tab(pg, 'business')
        pg.wait_for_selector('#bizList .biz-card[data-id="jb-005"]', timeout=25000)
        unlocked_jb = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#bizList .biz-card[data-id=\"jb-005\"].is-locked')")
        pg.wait_for_timeout(200)
        clear_log(pg)
        pg.click('#bizList .biz-card[data-id="jb-005"] .act-primary')
        st26 = wait_log(pg, '/japanese/audio/b2/jb-005.mp3', 1.0)
        check(tag + ': Pro — Business jb-005 (email · first wave-9 Business line) → B2 stream jb-005.mp3',
              unlocked_jb and src_of(st26['last']) == B2_BASE + 'jb-005.mp3', {'unlocked': unlocked_jb, 'last': st26['last']})
        pg.click('#bizPills .pill[data-biz-cat="titles"]')
        pg.wait_for_selector('#bizList .biz-card', timeout=20000)
        found_jb_end = more_until(pg, '#bizMore', '#bizList .biz-card[data-id="jb-140"]', max_clicks=6)
        if found_jb_end:
            clear_log(pg)
            pg.click('#bizList .biz-card[data-id="jb-140"] .act-primary')
            st27 = wait_log(pg, '/japanese/audio/b2/jb-140.mp3', 1.0)
            check(tag + ': Pro — Business jb-140 (last line · Business PRO 100%) → B2 stream jb-140.mp3',
                  src_of(st27['last']) == B2_BASE + 'jb-140.mp3', st27['last'])
        else:
            check(tag + ': Pro — Business jb-140 (last line · Business PRO 100%) → B2 stream jb-140.mp3', False, 'jb-140 card not found')
        pg.click('#bizPills .pill[data-biz-cat="all"]'); pg.wait_for_timeout(250)

        # ── wave-9 Humor PRO: jh-006 (first) → jh-006 · jh-016 (last clip of the batch) → jh-016 ──
        open_tab(pg, 'humor')
        pg.wait_for_selector('#humList .hum-card[data-id="jh-006"]', timeout=25000)
        unlocked_jh = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#humList .hum-card[data-id=\"jh-006\"].is-locked')")
        pg.wait_for_timeout(200)
        clear_log(pg)
        pg.click('#humList .hum-card[data-id="jh-006"] .act-primary')
        st28 = wait_log(pg, '/japanese/audio/b2/jh-006.mp3', 1.0)
        check(tag + ': Pro — Humor jh-006 また機会があれば。 (first wave-9 Humor line) → B2 stream jh-006.mp3',
              unlocked_jh and src_of(st28['last']) == B2_BASE + 'jh-006.mp3', {'unlocked': unlocked_jh, 'last': st28['last']})
        found_jh_end = more_until(pg, '#humMore', '#humList .hum-card[data-id="jh-016"]', max_clicks=4)
        if found_jh_end:
            clear_log(pg)
            pg.click('#humList .hum-card[data-id="jh-016"] .act-primary')
            st29 = wait_log(pg, '/japanese/audio/b2/jh-016.mp3', 1.0)
            check(tag + ': Pro — Humor jh-016 その気持ちだけでも嬉しいです。 (last clip of wave-9) → B2 stream jh-016.mp3',
                  src_of(st29['last']) == B2_BASE + 'jh-016.mp3', st29['last'])
        else:
            check(tag + ': Pro — Humor jh-016 (last clip of wave-9) → B2 stream jh-016.mp3', False, 'jh-016 card not found')

        check(tag + ': no pageerror from B2 playback path', not [e for e in e0 if e.startswith('pageerror')], e0[:3])

        # ── F. preserved counts (Pro on → full data) ──
        pg.wait_for_function('window.MalPopJP.vocabData().items.length === 7000', timeout=30000)
        pg.wait_for_function('window.MalPopJP.survivalData().items.length === 3000', timeout=30000)
        pg.wait_for_function('window.MalPopJP.patternData().items.length === 4000', timeout=30000)
        pg.wait_for_timeout(1200)
        cnt = pg.evaluate("""() => { const M = MalPopJP; const c = M.dataCounts(); const idx = M.gsBuildIndex();
            return { voc: c.voc, pat: c.pat, sv: c.surv, vocS: c.vocS, patS: c.patS, svS: c.survS, gs: idx.length,
                     tabs: M.TAB_IDS.length, mapKeys: Object.keys(M.sampleAudioMap).length, b2Keys: Object.keys(M.b2AudioMap).length }; }""")
        check(tag + ' kept: 16,000 search · Vocab 7,000 (500 SAMPLE) · Patterns 4,000 (60 SAMPLE) · Survival 3,000 (216 SAMPLE) · 15 tabs · map 357 + b2 8,514',
              cnt['voc'] == 7000 and cnt['pat'] == 4000 and cnt['sv'] == 3000 and cnt['vocS'] == 500 and cnt['patS'] == 60 and cnt['svS'] == 216
              and cnt['gs'] == 16000 and cnt['tabs'] == 15 and cnt['mapKeys'] == 357 and cnt['b2Keys'] == 8514, cnt)

        # ── E. desktop layout ──
        dm = overflow(pg, '#patList')
        check(tag + ' desktop 1280: Patterns — no horizontal overflow · buttons inside cards · 0 console errors',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0 and not e0, {'m': dm, 'errs': e0[:2]})
        open_tab(pg, 'survival')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-conv-05"]', timeout=20000)
        dm2 = overflow(pg, '#survList')
        check(tag + ' desktop 1280: Survival — no horizontal overflow · buttons inside cards',
              dm2['w'] <= dm2['vw'] + 1 and dm2['cardOver'] == 0 and dm2['btnOver'] == 0, dm2)

        # ── E. desktop layout — wave-9 pools (Pro on) ──
        pool_layout = {}
        open_tab(pg, 'vibe')
        pg.wait_for_selector('#vibeList .vb-card', timeout=25000)
        pool_layout['vibe'] = overflow(pg, '#vibeList')
        pg.click('#vibeSeg .seg-btn[data-vibe-mode="rizz"]')
        pg.wait_for_selector('#rizzList .rz-card', timeout=25000)
        pool_layout['rizz'] = overflow(pg, '#rizzList')
        pg.click('#vibeSeg .seg-btn[data-vibe-mode="slider"]'); pg.wait_for_timeout(200)
        for tab, box, cl in (('connectors', '#glueList', '.glue-card'), ('business', '#bizList', '.biz-card'), ('humor', '#humList', '.hum-card')):
            open_tab(pg, tab)
            pg.wait_for_selector(box + ' ' + cl, timeout=25000)
            pool_layout[tab] = overflow(pg, box)
        dm3_ok = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in pool_layout.values()) and not e0
        check(tag + ' desktop 1280: Vibe · Rizz · Glue · Business · Humor — no horizontal overflow · buttons inside cards · 0 console errors',
              dm3_ok, {k: {kk: v[kk] for kk in ('w', 'vw', 'cards', 'cardOver', 'nBtn', 'btnOver', 'bad')} for k, v in pool_layout.items()} | {'errs': e0[:2]})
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
            open_tab(m, 'survival')
            m.wait_for_selector('#survList .surv-card[data-id="sv-conv-01"]', timeout=25000)
            s1 = overflow(m, '#survList')
            open_tab(m, 'patterns')
            m.wait_for_selector('#patList .pat-card[data-id="pt-003"]', timeout=25000)
            p1 = overflow(m, '#patList')
            open_tab(m, 'vibe')
            m.wait_for_selector('#vibeList .vb-card', timeout=25000)
            v1 = overflow(m, '#vibeList')
            m.click('#vibeSeg .seg-btn[data-vibe-mode="rizz"]')
            m.wait_for_selector('#rizzList .rz-card', timeout=25000)
            r1 = overflow(m, '#rizzList')
            m.click('#vibeSeg .seg-btn[data-vibe-mode="slider"]')
            open_tab(m, 'connectors')
            m.wait_for_selector('#glueList .glue-card', timeout=25000)
            g1 = overflow(m, '#glueList')
            open_tab(m, 'business')
            m.wait_for_selector('#bizList .biz-card', timeout=25000)
            b1 = overflow(m, '#bizList')
            open_tab(m, 'humor')
            m.wait_for_selector('#humList .hum-card', timeout=25000)
            h1 = overflow(m, '#humList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, p1, v1, r1, g1, b1, h1)) and not e
            check(tag + ' mobile %d: Survival · Patterns · Vibe · Rizz · Glue · Business · Humor — no overflow · buttons never clip · console 0' % W,
                  okw, {k: {kk: v[kk] for kk in ('w', 'vw', 'cards', 'cardOver', 'nBtn', 'btnOver', 'bad')}
                        for k, v in (('survival', s1), ('patterns', p1), ('vibe', v1), ('rizz', r1), ('glue', g1), ('business', b1), ('humor', h1))} | {'errs': e[:2]})
            c.close()
        b.close()
    if srv:
        srv.shutdown()

    # ── LIVE only: small HEAD sample of real B2 URLs (Class B — explicit) ──
    if live and head_sample > 0:
        probes = ['pt-042-ex1.mp3', 'rz-cute-05.mp3', 'vb-002-lv0.mp3', 'gl-word-004.mp3', 'jb-005.mp3', 'jh-006.mp3', 'pt-4000-ex1.mp3'][:head_sample]
        oks = []
        for name in probes:
            url = B2_BASE + name
            req = urllib.request.Request(url, method='HEAD', headers={'Origin': 'https://jp.malpop.com'})
            try:
                with urllib.request.urlopen(req, timeout=20) as r:
                    cl = int(r.headers.get('Content-Length', '0'))
                    ct = r.headers.get('Content-Type', '')
                    acao = r.headers.get('Access-Control-Allow-Origin', '')
                    want = os.path.getsize(os.path.join(WORK_OUT, name)) if os.path.exists(os.path.join(WORK_OUT, name)) else None
                    oks.append({'name': name, 'status': r.status, 'ct': ct, 'cl': cl, 'want': want, 'acao': acao})
            except Exception as e:  # noqa
                oks.append({'name': name, 'error': str(e)[:120]})
        good = all(x.get('status') == 200 and x.get('ct', '').startswith('audio/mpeg') and (x.get('want') is None or x.get('cl') == x.get('want'))
                   for x in oks)
        check('LIVE: B2 HEAD sample (%d clips) → 200 audio/mpeg · size matches local · CORS ACAO https://jp.malpop.com' % len(probes),
              good and all(x.get('acao') for x in oks), oks)

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        f.write('MalPop Japanese — B2 PRO MP3 QA (8,514 clips · japanese/audio/b2/) · %s · %s\n' % (tag, time.strftime('%Y-%m-%d %H:%M:%S')))
        if not live:
            f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted in-browser and served from work-jp-b2-7500/out · wave-7 from work-jp-b2-6500/out · wave-6 from work-jp-b2-5500/out · wave-5 from work-jp-b2-4500/out · wave-4 from work-jp-b2-3500/out · wave-3 from work-jp-b2-2500/out · wave-2 from work-jp-b2-1000/out · wave-1 from work-jp-b2-500/out · glue from work-polish4/jp_gl/out)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()
