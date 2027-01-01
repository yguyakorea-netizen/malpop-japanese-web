#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop Japanese — Backblaze B2 PRO MP3 QA (16,514 clips = wave 1 500 + wave 2 1,000 + wave 3 1,000 + wave 4 1,000 + wave 5 1,000 + wave 6 1,000 + wave 7 1,000 + wave 8 1,000 + glue words 14 + wave 9 1,000 + wave 10 1,000 + wave 11 1,000 + wave 12 1,000 + wave 13 1,000 + wave 14 1,000 + wave 15 1,000 + wave 16 1,000 + wave 17 1,000 · japanese/audio/b2/<id>.mp3).

wave 14 (2027-01-01): +1,000 PRO clips — Vocab PRO 1,000 (next vocabulary batch in pool order: 502 PRO items vc3-adj-16 … vc4-time-23 ×
word + example = 498 words + 502 examples · already-spoken lines across the pool (2,234) share an earlier clip · next cursor vc4-time-24 ·
4,874 words + 4,892 examples (4,904 items) left).
TTS reading = the data's `kana` guide where it differs from the displayed text (950 clips) · no retake · sample ASR 150: 106 raw ≥ 0.75 /
133 kana ≥ 0.80 (17 ASR-only artefacts kana-probed + base model).

wave 15 (2027-01-01): +1,000 PRO clips — Vocab PRO 1,000 (next vocabulary batch in pool order: 504 PRO items vc4-time-24 … vc5-home-32 ×
word + example = 496 words + 504 examples · already-spoken lines across the pool (3,234) share an earlier clip · next cursor vc5-home-33 ·
4,378 words + 4,388 examples (4,400 items) left). TTS reading = the data's `kana` guide where it differs from the displayed text (969 clips) ·
no retake · sample ASR 150: 110 raw ≥ 0.75 / 140 kana ≥ 0.80 (10 ASR-only artefacts kana-probed + base model).

wave 16 (2027-01-01): +1,000 PRO clips — Vocab PRO 1,000 (next vocabulary batch in pool order: 501 PRO items vc5-home-33 … vc6-health-40 ×
word + example = 501 words + 499 examples · already-spoken lines across the pool (4,234) share an earlier clip · next cursor vc6-health-40-ex ·
3,877 words + 3,889 examples (3,900 items) left). TTS reading = the data's `kana` guide where it differs from the displayed text (956 clips) ·
1 retake (vc6-shop-16 円高 — data kana typo えんたか → えんだか, re-synth + data-vocab-pack6.js kana/romaji fixed) ·
sample ASR 150: 109 raw ≥ 0.75 / 140 kana ≥ 0.80 (10 ASR-only artefacts kana-probed + base model · 1 retake).

wave 17 (2027-01-01): +1,000 PRO clips — Vocab PRO 1,000 (next vocabulary batch in pool order: 503 PRO items vc6-health-40 … vc7-beauty-27 ×
word + example = 499 words + 501 examples · already-spoken lines across the pool (5,234) share an earlier clip · next cursor vc7-beauty-28 ·
3,378 words + 3,388 examples (3,397 items) left). TTS reading = the data's `kana` guide where it differs from the displayed text (939 clips) ·
no retake (kana typo scan clean) · sample ASR 150: 110 raw ≥ 0.75 / 138 kana ≥ 0.80 (12 ASR-only artefacts kana-probed + base model on clip).

B2 CLASS-B SAFE in LOCAL mode: this script never HEADs or GETs a Backblaze URL. Every B2 request the page
makes is intercepted in the browser and answered from the local work dirs' out/<id>.mp3 body when present (else aborted)
— 0 network Class B transactions. --live runs the same UI checks against https://jp.malpop.com/ and optionally
HEAD-checks a few B2 URLs (--head-sample 3, default 3).

A. repo  : audio/sample still exactly 357 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 357 keys ·
           B2_AUDIO_MAP 16,514 keys / 16,514 unique ids / 0 overlap with the sample map · audio/b2_map.json mirror ·
           legacy + wave-1 … wave-17 keys intact · wave-17 keys point at japanese/audio/b2/<id> · index.html app.js?v=20270101b2pro16514
B. http  : all 357 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFor() = repo-local first → B2 URL second → null (smart ja-JP TTS) third · b2AudioFor()
D. ui    : guest Pro lock kept (anime an-282 · dialects dl-osaka-06 · vocab vc-food-06 + wave-17 vc6-health-41 + wave-16 vc5-home-33 · kept anime an-09 · places pl-02) ·
           Pro → Vocab vc6-health-40-ex (first wave-17 clip) · vc6-health-41 word + ex (1.0x / 0.8x) · vc6-people-06 · vc7-travel-06 · vc7-beauty-06 · vc7-beauty-27 word + ex (last wave-17 clip) · wave-16 vc5-home-33 word/ex ·
           kept wave-14 vc3-adj-16 / vc4-time-23 · kept wave-13 vc2-place-47 / vc3-adj-15 · kept wave-12 vc-shop-31 / vc2-food-06 / vc2-place-46 · kept wave-11 vc-food-06 / vc-shop-30 ex · Anime an-282 anime+real / an-300 real · Dialects dl-osaka-06 tokyo+dialect / dl-tohoku-40 dialect · Places pl-02
E. layout: desktop 1280 + mobile 390/360 · Anime · Dialects · Vocab · Places — no horizontal overflow ·
           buttons inside cards · console/pageerror 0
F. kept  : 16,000 search · Vocab 7,000 (500 SAMPLE) · Patterns 4,000 (60 SAMPLE) · Survival 3,000 (216 SAMPLE) ·
           15 tabs · sampleAudioMap 357 · b2AudioMap 16,514
G. HERMES: hermes v1.0 slim bar #hxBar · mode tabs 15 → core 5 visible + More ▾ (10 hidden .hx-x) · More opens the 10 extra tabs ·
           an extra tab (dialects) can be picked from the opened More panel · collapse returns to a core tab · 0 errors

Usage:
  python3 qa/verify_b2pro16514.py [--report qa/out/report_b2pro16514.txt]
  python3 qa/verify_b2pro16514.py --live --head-sample 3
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
WORK_OUT_W17 = '/workspace/work-jp-b2-wave17/out'
WORK_OUT_W16 = '/workspace/work-jp-b2-wave16/out'
WORK_OUT_W15 = '/workspace/work-jp-b2-wave15/out'
WORK_OUT_W13 = '/workspace/work-jp-b2-wave14/out'
WORK_OUT_W13OLD = '/workspace/work-jp-b2-wave13/out'
WORK_OUT_W12 = '/workspace/work-jp-b2-wave12/out'
WORK_OUT_W11 = '/workspace/work-jp-b2-wave11/out'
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
OUT_DIRS = [WORK_OUT_W17, WORK_OUT_W16, WORK_OUT_W15, WORK_OUT_W13, WORK_OUT_W13OLD, WORK_OUT_W12, WORK_OUT_W11, WORK_OUT_W10, WORK_OUT_W9, WORK_OUT_W8, WORK_OUT_W7, WORK_OUT_W6, WORK_OUT_W5,
            WORK_OUT_W4, WORK_OUT_W3, WORK_OUT_W2, WORK_OUT_W1, WORK_OUT_GLUE]
LIVE = 'https://jp.malpop.com/'
VER = 'app.js?v=20270101b2pro16514'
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
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro16514.txt'))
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
    check('repo: B2_AUDIO_MAP 16,514 keys / 16,514 unique ids / 0 shared key or id with the 357 local clips',
          len(bm) == 16514 and len(set(bm.values())) == 16514 and not (set(bm) & set(mp))
          and not (set(bm.values()) & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'key_overlap': len(set(bm) & set(mp))})
    check('repo: audio/b2_map.json = 16,514-key mirror of B2_AUDIO_MAP · prefix japanese/ · audio/b2/ · ja-JP-NanamiNeural · patterns 4,804 · wave10 1,000 · wave11 1,000 · wave12 1,000 · wave13 1,000 · wave14 1,000 · wave15 1,000 · wave16 1,000 · wave17 1,000',
          bool(clips) and clips['count'] == 16514 and clips['map'] == bm and clips['prefix'] == 'japanese/'
          and clips['dir'] == 'audio/b2/' and clips['voice'] == 'ja-JP-NanamiNeural'
          and len(clips.get('patterns', [])) == 4804 and len(clips.get('survival', [])) == 2760
          and clips.get('wave10', {}).get('count') == 1000 and clips.get('wave11', {}).get('count') == 1000
          and clips.get('wave12', {}).get('count') == 1000
          and clips.get('wave13', {}).get('count') == 1000
          and clips.get('wave14', {}).get('count') == 1000
          and clips.get('wave15', {}).get('count') == 1000
          and clips.get('wave16', {}).get('count') == 1000
          and clips.get('wave17', {}).get('count') == 1000
          and clips.get('wave9', {}).get('count') == 1000,
          {'count': clips and clips.get('count'), 'map_eq': bool(clips) and clips['map'] == bm,
           'patterns': clips and len(clips.get('patterns', [])), 'survival': clips and len(clips.get('survival', [])),
           'wave10': clips and clips.get('wave10', {}).get('count'), 'wave11': clips and clips.get('wave11', {}).get('count'),
           'wave12': clips and clips.get('wave12', {}).get('count'), 'wave13': clips and clips.get('wave13', {}).get('count'),
           'wave14': clips and clips.get('wave14', {}).get('count'),
           'wave15': clips and clips.get('wave15', {}).get('count'),
           'wave16': clips and clips.get('wave16', {}).get('count'),
           'wave17': clips and clips.get('wave17', {}).get('count')})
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
    w11_probe = {'許してくれ!': 'japanese/audio/b2/an-282-anime',
                 '完璧ですね': 'japanese/audio/b2/an-300-real',
                 'だめです': 'japanese/audio/b2/dl-osaka-06-tokyo',
                 'あかん': 'japanese/audio/b2/dl-osaka-06-dialect',
                 'んだべ': 'japanese/audio/b2/dl-tohoku-40-dialect',
                 'ビール': 'japanese/audio/b2/vc-food-06',
                 '冷たいビール': 'japanese/audio/b2/vc-food-06-ex',
                 '客が来る': 'japanese/audio/b2/vc-shop-30-ex'}
    w12_probe = {'商品': 'japanese/audio/b2/vc-shop-31',
                 '商品を並べる': 'japanese/audio/b2/vc-shop-31-ex',
                 '刺身': 'japanese/audio/b2/vc2-food-06',
                 '展望台': 'japanese/audio/b2/vc2-place-44',
                 '地元の銭湯で疲れを取ります。': 'japanese/audio/b2/vc2-place-46-ex'}
    w13_probe = {'案内所': 'japanese/audio/b2/vc2-place-47',
                 '観光案内所で地図をもらいました。': 'japanese/audio/b2/vc2-place-47-ex',
                 '俳優': 'japanese/audio/b2/vc2-people-34',
                 '天丼': 'japanese/audio/b2/vc3-food-06',
                 '天丼のタレを別にできますか。': 'japanese/audio/b2/vc3-food-06-ex',
                 'どきどき': 'japanese/audio/b2/vc3-adj-15',
                 '初めての一人旅で胸がどきどきします。': 'japanese/audio/b2/vc3-adj-15-ex'}
    w14_probe = {'わくわく': 'japanese/audio/b2/vc3-adj-16',
                 '明日の旅行がわくわくします。': 'japanese/audio/b2/vc3-adj-16-ex',
                 'バケツ': 'japanese/audio/b2/vc3-home-28',
                 'コード': 'japanese/audio/b2/vc4-time-23',
                 'この商品のコードを教えてください。': 'japanese/audio/b2/vc4-time-23-ex'}
    w15_probe = {'数字': 'japanese/audio/b2/vc4-time-24',
                 '大きな数字を見ると目が回ります。': 'japanese/audio/b2/vc4-time-24-ex',
                 'デコポン': 'japanese/audio/b2/vc5-food-50',
                 '火災報知器': 'japanese/audio/b2/vc5-home-31',
                 '地震保険': 'japanese/audio/b2/vc5-home-32',
                 '家を買うときに地震保険に入りました。': 'japanese/audio/b2/vc5-home-32-ex'}
    w16_probe = {'火の元': 'japanese/audio/b2/vc5-home-33',
                 '出かける前に火の元を確認します。': 'japanese/audio/b2/vc5-home-33-ex',
                 '添付ファイル': 'japanese/audio/b2/vc5-work-23',
                 'メールに添付ファイルを付けました。': 'japanese/audio/b2/vc5-work-23-ex',
                 '記念碑': 'japanese/audio/b2/vc6-place-14',
                 '春休み': 'japanese/audio/b2/vc6-time-06',
                 '心電図を取るためにベッドに寝ます。': 'japanese/audio/b2/vc6-health-39-ex',
                 '診断書': 'japanese/audio/b2/vc6-health-40',
                 '円高': 'japanese/audio/b2/vc6-shop-16'}
    w17_probe = {'会社に出す診断書をもらいました。': 'japanese/audio/b2/vc6-health-40-ex',
                 '休養': 'japanese/audio/b2/vc6-health-41',
                 'しばらく休養が必要と言われました。': 'japanese/audio/b2/vc6-health-41-ex',
                 '外国人': 'japanese/audio/b2/vc6-people-06',
                 'リマインド': 'japanese/audio/b2/vc6-work-06',
                 '夕食': 'japanese/audio/b2/vc7-daily-06',
                 'オプショナルツアー': 'japanese/audio/b2/vc7-travel-06',
                 '受注': 'japanese/audio/b2/vc7-biz-06',
                 'ブロック': 'japanese/audio/b2/vc7-sns-06',
                 '洗顔料': 'japanese/audio/b2/vc7-beauty-06',
                 'ヘアオイル': 'japanese/audio/b2/vc7-beauty-27',
                 'お風呂上がりにヘアオイルを付けます。': 'japanese/audio/b2/vc7-beauty-27-ex'}
    new_probe = {}
    for d in (w1_probe, w5_probe, w7_probe, w8_probe, w9_probe, w10_probe, w11_probe, w12_probe, w13_probe, w14_probe, w15_probe, w16_probe, w17_probe):
        new_probe.update(d)
    check('repo: 6 legacy keys intact · wave-1/5/7/8/9/10/11/12/13/14/15/16/17 probe keys point at japanese/audio/b2/<id>.mp3',
          all(mp.get(k) == v for k, v in legacy_probe.items())
          and all(bm.get(k) == v.split('/')[-1] and ('japanese/audio/b2/' + bm.get(k, '')) == v for k, v in new_probe.items()),
          {'missing_legacy': [k for k in legacy_probe if mp.get(k) != legacy_probe[k]],
           'bad_new': [k for k in new_probe if 'japanese/audio/b2/' + bm.get(k, '?') != new_probe[k]]})
    check('repo: wave-11 counts — Anime 38 · Dialects 822 · Vocab 140 (sum 1,000) · 10,514 total',
          clips.get('wave11', {}).get('anime') == 38 and clips.get('wave11', {}).get('dialects') == 822
          and clips.get('wave11', {}).get('vocab') == 140
          and 38 + 822 + 140 == 1000 and len(bm) == 16514,
          {k: clips.get('wave11', {}).get(k) for k in ('anime', 'dialects', 'vocab')})
    check('repo: wave-12 counts (kept) — Vocab 1,000 (510 items · 497 words + 503 examples) · next cursor vc2-place-47 · 5,915 vocab items left',
          clips.get('wave12', {}).get('vocab') == 1000 and clips.get('wave12', {}).get('vocab_items') == 510
          and clips.get('wave12', {}).get('vocab_words') == 497 and clips.get('wave12', {}).get('vocab_examples') == 503
          and clips.get('wave12', {}).get('vocab_next') == 'vc2-place-47'
          and clips.get('wave12', {}).get('vocab_left_pro_items') == 5915
          and clips.get('wave12', {}).get('vocab_left_pro_words') == 5871
          and clips.get('wave12', {}).get('vocab_left_pro_ex') == 5895
          and len(bm) == 16514,
          {k: clips.get('wave12', {}).get(k) for k in ('vocab', 'vocab_items', 'vocab_words', 'vocab_examples', 'vocab_next',
                                                       'vocab_left_pro_items', 'vocab_left_pro_words', 'vocab_left_pro_ex')})
    check('repo: wave-13 counts — Vocab 1,000 (509 items · 499 words + 501 examples) · 16,514 total · next cursor vc3-adj-16 · 5,406 vocab items left',
          clips.get('wave13', {}).get('vocab') == 1000 and clips.get('wave13', {}).get('vocab_items') == 509
          and clips.get('wave13', {}).get('vocab_words') == 499 and clips.get('wave13', {}).get('vocab_examples') == 501
          and clips.get('wave13', {}).get('vocab_next') == 'vc3-adj-16'
          and clips.get('wave13', {}).get('vocab_left_pro_items') == 5406
          and clips.get('wave13', {}).get('vocab_left_pro_words') == 5372
          and clips.get('wave13', {}).get('vocab_left_pro_ex') == 5394
          and clips.get('wave13', {}).get('tts_adjust', {}).get('kana_reading') == 966
          and clips.get('wave13', {}).get('tts_adjust', {}).get('何時→なんじ') == 0
          and len(bm) == 16514,
          {k: clips.get('wave13', {}).get(k) for k in ('vocab', 'vocab_items', 'vocab_words', 'vocab_examples', 'vocab_next',
                                                       'vocab_left_pro_items', 'vocab_left_pro_words', 'vocab_left_pro_ex')})
    check('repo: wave-14 counts — Vocab 1,000 (502 items · 498 words + 502 examples) · 16,514 total · next cursor vc4-time-24 · 4,904 vocab items left',
          clips.get('wave14', {}).get('vocab') == 1000 and clips.get('wave14', {}).get('vocab_items') == 502
          and clips.get('wave14', {}).get('vocab_words') == 498 and clips.get('wave14', {}).get('vocab_examples') == 502
          and clips.get('wave14', {}).get('vocab_next') == 'vc4-time-24'
          and clips.get('wave14', {}).get('vocab_left_pro_items') == 4904
          and clips.get('wave14', {}).get('vocab_left_pro_words') == 4874
          and clips.get('wave14', {}).get('vocab_left_pro_ex') == 4892
          and clips.get('wave14', {}).get('tts_adjust', {}).get('kana_reading') == 950
          and clips.get('wave14', {}).get('tts_adjust', {}).get('何時→なんじ') == 0
          and bm.get('わくわく') == 'vc3-adj-16' and bm.get('この商品のコードを教えてください。') == 'vc4-time-23-ex'
          and len(bm) == 16514,
          {k: clips.get('wave14', {}).get(k) for k in ('vocab', 'vocab_items', 'vocab_words', 'vocab_examples', 'vocab_next',
                                                       'vocab_left_pro_items', 'vocab_left_pro_words', 'vocab_left_pro_ex')})
    check('repo: wave-15 counts — Vocab 1,000 (504 items · 496 words + 504 examples) · 16,514 total · next cursor vc5-home-33 · 4,400 vocab items left',
          clips.get('wave15', {}).get('vocab') == 1000 and clips.get('wave15', {}).get('vocab_items') == 504
          and clips.get('wave15', {}).get('vocab_words') == 496 and clips.get('wave15', {}).get('vocab_examples') == 504
          and clips.get('wave15', {}).get('vocab_next') == 'vc5-home-33'
          and clips.get('wave15', {}).get('vocab_cursor') == 'vc5-home-32'
          and clips.get('wave15', {}).get('vocab_left_pro_items') == 4400
          and clips.get('wave15', {}).get('vocab_left_pro_words') == 4378
          and clips.get('wave15', {}).get('vocab_left_pro_ex') == 4388
          and clips.get('wave15', {}).get('tts_adjust', {}).get('kana_reading') == 969
          and clips.get('wave15', {}).get('tts_adjust', {}).get('何時→なんじ') == 0
          and bm.get('数字') == 'vc4-time-24' and bm.get('家を買うときに地震保険に入りました。') == 'vc5-home-32-ex'
          and len(bm) == 16514,
          {k: clips.get('wave15', {}).get(k) for k in ('vocab', 'vocab_items', 'vocab_words', 'vocab_examples', 'vocab_next',
                                                       'vocab_left_pro_items', 'vocab_left_pro_words', 'vocab_left_pro_ex')})
    check('repo: wave-16 counts — Vocab 1,000 (501 items · 501 words + 499 examples) · 16,514 total · next cursor vc6-health-40-ex · 3,900 vocab items left · 1 retake',
          clips.get('wave16', {}).get('vocab') == 1000 and clips.get('wave16', {}).get('vocab_items') == 501
          and clips.get('wave16', {}).get('vocab_words') == 501 and clips.get('wave16', {}).get('vocab_examples') == 499
          and clips.get('wave16', {}).get('vocab_next') == 'vc6-health-40-ex'
          and clips.get('wave16', {}).get('vocab_cursor') == 'vc6-health-40'
          and clips.get('wave16', {}).get('vocab_left_pro_items') == 3900
          and clips.get('wave16', {}).get('vocab_left_pro_words') == 3877
          and clips.get('wave16', {}).get('vocab_left_pro_ex') == 3889
          and clips.get('wave16', {}).get('tts_adjust', {}).get('kana_reading') == 956
          and clips.get('wave16', {}).get('tts_adjust', {}).get('何時→なんじ') == 0
          and clips.get('wave16', {}).get('retakes') == 1
          and bm.get('火の元') == 'vc5-home-33' and bm.get('診断書') == 'vc6-health-40'
          and len(bm) == 16514,
          {k: clips.get('wave16', {}).get(k) for k in ('vocab', 'vocab_items', 'vocab_words', 'vocab_examples', 'vocab_next',
                                                       'vocab_cursor', 'vocab_left_pro_items', 'vocab_left_pro_words', 'vocab_left_pro_ex', 'retakes')})
    check('repo: wave-17 counts — Vocab 1,000 (503 items · 499 words + 501 examples) · 16,514 total · next cursor vc7-beauty-28 · 3,397 vocab items left · 0 retake', 
          clips.get('wave17', {}).get('vocab') == 1000 and clips.get('wave17', {}).get('vocab_items') == 503
          and clips.get('wave17', {}).get('vocab_words') == 499 and clips.get('wave17', {}).get('vocab_examples') == 501
          and clips.get('wave17', {}).get('vocab_next') == 'vc7-beauty-28'
          and clips.get('wave17', {}).get('vocab_cursor') == 'vc7-beauty-27'
          and clips.get('wave17', {}).get('vocab_left_pro_items') == 3397
          and clips.get('wave17', {}).get('vocab_left_pro_words') == 3378
          and clips.get('wave17', {}).get('vocab_left_pro_ex') == 3388
          and clips.get('wave17', {}).get('tts_adjust', {}).get('kana_reading') == 939
          and clips.get('wave17', {}).get('tts_adjust', {}).get('何時→なんじ') == 0
          and clips.get('wave17', {}).get('retakes') == 0
          and clips.get('wave17', {}).get('vocab_cat_word_counts') == {'health': 10, 'people': 45, 'work': 45, 'daily': 94, 'travel': 95, 'biz': 93, 'sns': 95, 'beauty': 22}
          and bm.get('会社に出す診断書をもらいました。') == 'vc6-health-40-ex' and bm.get('ヘアオイル') == 'vc7-beauty-27'
          and len(bm) == 16514,
          {k: clips.get('wave17', {}).get(k) for k in ('vocab', 'vocab_items', 'vocab_words', 'vocab_examples', 'vocab_next',
                                                       'vocab_cursor', 'vocab_left_pro_items', 'vocab_left_pro_words', 'vocab_left_pro_ex', 'retakes')})
    # Literal wrong line stays silent by design · 何時 audio corrected (3) · Anime cut at an-281 (an-282 left)
    lit = open(os.path.join(ROOT, 'data-literal-200.js'), encoding='utf-8').read()
    lit_wrong = re.findall(r'"wrong"\s*:\s*"((?:[^"\\]|\\.)*)"', lit)
    check('repo: Literal "wrong" lines are NOT in B2_AUDIO_MAP (silent by design) · natural jl-005/jl-200 mapped · 3 何時→なんじ',
          len(lit_wrong) > 0 and sum(1 for w in lit_wrong if w in bm) == 0
          and bm.get('食べています。') == 'jl-005' and bm.get('お先に。') == 'jl-200'
          and bm.get('ロープウェイは何時まで動いていますか。') == 'pl-20-phrase',
          {'wrong_mapped': sum(1 for w in lit_wrong if w in bm)})
    # Anime PRO 100% : every PRO anime item (anime + real) mapped after wave 11
    import sys as _sys
    _sys.path.insert(0, '/workspace/work-jp-b2-wave17')
    from jsparse import load_after as _load_after
    an = _load_after(os.path.join(ROOT, 'data-anime.js'), 'window.MALPOP_JP_ANIME =')
    allmap = dict(mp); allmap.update(bm)
    an_left = [(it['id'], kind) for it in an['items'] if it.get('tier') == 'pro'
               for kind in ('anime', 'real') if it[kind]['jp'].replace('\n', ' ').strip() not in allmap]
    check('repo: Anime PRO 100% — every PRO anime + real line mapped (an-282 … an-300 included, an-300-real) · 0 left',
          len(an_left) == 0 and bm.get('許してくれ!') == 'an-282-anime' and bm.get('完璧だ!') == 'an-300-anime',
          {'left': an_left[:5], 'n_left': len(an_left)})
    dl = _load_after(os.path.join(ROOT, 'data-dialects.js'), 'window.MALPOP_JP_DIALECTS =')
    allmap = dict(mp); allmap.update(bm)
    dl_left = [(it['id'], kind) for it in dl['items'] if it.get('tier') == 'pro'
               for kind in ('tokyo', 'dialect') if it[kind]['jp'].replace('\n', ' ').strip() not in allmap]
    dl_pro_uniq = len({it[kind]['jp'].replace('\n', ' ').strip() for it in dl['items'] if it.get('tier') == 'pro'
                       for kind in ('tokyo', 'dialect')})
    dl_w11 = [v for v in bm.values() if v.startswith('dl-') and v not in ('dl-osaka-tokyo', 'dl-osaka-dial',
              'dl-kyoto-tokyo', 'dl-kyoto-dial', 'dl-hakata-tokyo', 'dl-hakata-dial', 'dl-hokkaido-tokyo',
              'dl-hokkaido-dial', 'dl-nagoya-tokyo', 'dl-nagoya-dial', 'dl-hiroshima-tokyo', 'dl-hiroshima-dial',
              'dl-okinawa-tokyo', 'dl-okinawa-dial', 'dl-tohoku-tokyo', 'dl-tohoku-dial')]
    check('repo: Dialects PRO 100% — every PRO tokyo + dialect line mapped · 822 wave-11 dialect clips (851 unique PRO keys)',
          len(dl_left) == 0 and len(dl_w11) == 822 and dl_pro_uniq == 851,
          {'left': dl_left[:5], 'n_left': len(dl_left), 'wave11_dl_ids': len(dl_w11), 'dl_pro_unique': dl_pro_uniq})
    vp = [('data-vocab.js', 'window.MALPOP_JP_VOCAB =')]
    from jsparse import load_packs as _load_packs
    vpacks = [_load_after(os.path.join(ROOT, 'data-vocab.js'), 'window.MALPOP_JP_VOCAB =')]
    for i in range(2, 8):
        vpacks += _load_packs(os.path.join(ROOT, 'data-vocab-pack%d.js' % i), 'MALPOP_JP_VOCAB_PACKS')
    for f in ('data-vocab-ext1k.js', 'data-vocab-ext2k.js', 'data-vocab-ext3k.js'):
        vpacks += _load_packs(os.path.join(ROOT, f), 'MALPOP_JP_VOCAB_PACKS')
    vitems = [it for pk in vpacks for it in pk['items']]
    v_all = [v for v in bm.values() if v.startswith('vc')]
    allmap = dict(mp); allmap.update(bm)
    _cw = lambda x: re.sub(r'\s+', ' ', str(x or '')).strip()
    v_left_words = v_left_ex = v_left_items = 0
    for it in vitems:
        if it.get('tier') != 'pro':
            continue
        lw = _cw(it['jp']) not in allmap
        le = _cw(it['ex']['jp']) not in allmap
        v_left_words += 1 if lw else 0
        v_left_ex += 1 if le else 0
        v_left_items += 1 if (lw or le) else 0
    v_wave12_ids = [v for v in bm.values() if v.startswith('vc')]
    check('repo: Vocab PRO wave-17 1,000 — vc6-health-40-ex … vc7-beauty-27 word + ex mapped (6,140 vocab clips total) · vc7-beauty-28 (next) not mapped yet · wave-16 vc5-home-33/vc6-health-40 kept', 
          len(v_wave12_ids) == 6140 and bm.get('会社に出す診断書をもらいました。') == 'vc6-health-40-ex'
          and bm.get('休養') == 'vc6-health-41' and bm.get('しばらく休養が必要と言われました。') == 'vc6-health-41-ex'
          and bm.get('外国人') == 'vc6-people-06' and bm.get('この町には外国人が多いです。') == 'vc6-people-06-ex'
          and bm.get('リマインド') == 'vc6-work-06' and bm.get('夕食') == 'vc7-daily-06'
          and bm.get('オプショナルツアー') == 'vc7-travel-06' and bm.get('受注') == 'vc7-biz-06'
          and bm.get('ブロック') == 'vc7-sns-06' and bm.get('洗顔料') == 'vc7-beauty-06'
          and bm.get('ヘアオイル') == 'vc7-beauty-27' and bm.get('お風呂上がりにヘアオイルを付けます。') == 'vc7-beauty-27-ex'
          and bm.get('火の元') == 'vc5-home-33' and bm.get('診断書') == 'vc6-health-40' and bm.get('円高') == 'vc6-shop-16'
          and bm.get('地震保険') == 'vc5-home-32' and bm.get('数字') == 'vc4-time-24'
          and not any(v.startswith('vc7-beauty-28') for v in bm.values())
          and v_left_items == 3397 and v_left_words == 3378 and v_left_ex == 3388,
          {'vocab_ids': len(v_wave12_ids), 'left_items': v_left_items, 'left_words': v_left_words, 'left_ex': v_left_ex,
           'next_mapped': [v for v in bm.values() if v.startswith('vc7-beauty-28')][:3]})
    check('repo: index.html loads ' + VER + ' · id="vipPass" · privacy.html + styles.css + stamp.js kept',
          ('<script src="%s"></script>' % VER) in idx and 'id="vipPass"' in idx
          and os.path.exists(os.path.join(ROOT, 'privacy.html')) and os.path.exists(os.path.join(ROOT, 'styles.css'))
          and os.path.exists(os.path.join(ROOT, 'stamp.js')) and 'stamp.js?' in idx and 'tab-polish.js' in idx
          and os.path.exists(os.path.join(ROOT, 'app-ads.txt')), '')
    check('repo: 16,514 B2 clip ids unique · 357 sample MP3 sizes not all identical',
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

    def overflow(pg, root, cardsel='.card'):
        return pg.evaluate("""([root, cardsel]) => {
          const cards = Array.from(document.querySelectorAll(root + ' ' + cardsel));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button, .pat-ex .actions button, .cmp-listen, .cmpr-dial .cmp-listen, .speak-big')) {
              const r = b.getBoundingClientRect();
              if (r.width === 0 && r.height === 0) continue;  /* collapsed card body (dialects toggle) */
              nBtn++;
              if (r.right > cr.right + 1 || r.left < cr.left - 1) { btnOver++; if (bad.length < 3) bad.push(b.textContent.trim().slice(12)); }
            }
          }
          return {w: document.documentElement.scrollWidth, vw: window.innerWidth, cards: cards.length, cardOver, nBtn, btnOver, bad};
        }""", [root, cardsel])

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
        check(tag + ': page loads ' + VER + ' · MalPopJP.b2AudioMap 16,514 keys · b2AudioBase japanese/',
              src == VER and pg.evaluate("() => Object.keys(MalPopJP.b2AudioMap || {}).length") == 16514
              and pg.evaluate("() => (MalPopJP.b2AudioBase || '').indexOf('/malpop-audio/japanese/') > 0"), src)

        # ── G. HERMES v1.0 regression (slim bar #hxBar · 15 tabs → core 5 + More ▾ 10) ──
        her = pg.evaluate("""() => {
            const nav = document.querySelector('.tabs-wrap .mode-tabs');
            const btn = document.getElementById('hxMoreBtn');
            const tabs = Array.from(document.querySelectorAll('.mode-tab'));
            const vis = (t) => !!(t.offsetWidth || t.offsetHeight || t.getClientRects().length);
            return { nav: !!nav, collapsed: !!(nav && nav.classList.contains('is-collapsed')),
                     btn: !!btn, aria: btn ? btn.getAttribute('aria-expanded') : null,
                     total: tabs.length, hx: tabs.filter(t => t.classList.contains('hx-x')).length,
                     visible: tabs.filter(vis).map(t => t.getAttribute('data-tab')),
                     bar: !!document.getElementById('hxBar'), bar_h: (document.getElementById('hxBar') || {}).offsetHeight || 0 };
        }""")
        check(tag + ': HERMES v1.0 — slim bar #hxBar present · 15 tabs = core 5 visible (kana·vocab·patterns·survival·anime) + More ▾ 10 hidden .hx-x',
              her['nav'] and her['collapsed'] and her['btn'] and her['aria'] == 'false' and her['total'] == 15
              and her['hx'] == 10 and her['visible'] == ['kana', 'vocab', 'patterns', 'survival', 'anime'] and her['bar'],
              her)
        pg.click('#hxMoreBtn')
        pg.wait_for_timeout(500)
        her2 = pg.evaluate("""() => {
            const nav = document.querySelector('.tabs-wrap .mode-tabs');
            const btn = document.getElementById('hxMoreBtn');
            const tabs = Array.from(document.querySelectorAll('.mode-tab'));
            const vis = (t) => !!(t.offsetWidth || t.offsetHeight || t.getClientRects().length);
            return { open: !!(nav && nav.classList.contains('is-open')), aria: btn.getAttribute('aria-expanded'),
                     visible: tabs.filter(vis).map(t => t.getAttribute('data-tab')),
                     label: (btn.querySelector('.hx-more-t') || {}).textContent };
        }""")
        check(tag + ': HERMES — More ▾ opens all 15 tabs (is-open · aria-expanded=true · label Less)',
              her2['open'] and her2['aria'] == 'true' and len(her2['visible']) == 15 and her2['visible'][5] == 'dialects'
              and her2['label'] == 'Less', her2)
        pg.click('.mode-tab[data-tab="dialects"]')
        pg.wait_for_timeout(400)
        her3 = pg.evaluate("""() => ({ tab: MalPopJP.state.tab, active: (document.querySelector('.mode-tab.is-active') || {}).getAttribute('data-tab'),
            panel: !document.getElementById('panel-dialects').hidden, cards: document.querySelectorAll('#dialList .cmp-card').length })""")
        check(tag + ': HERMES — a hidden group tab (dialects) can be picked from the opened More panel → panel-dialects visible',
              her3['tab'] == 'dialects' and her3['active'] == 'dialects' and her3['panel'] and her3['cards'] > 0, her3)
        pg.click('#hxMoreBtn')
        pg.wait_for_timeout(500)
        her4 = pg.evaluate("""() => { const nav = document.querySelector('.tabs-wrap .mode-tabs'); const btn = document.getElementById('hxMoreBtn');
            const tabs = Array.from(document.querySelectorAll('.mode-tab'));
            const vis = (t) => !!(t.offsetWidth || t.offsetHeight || t.getClientRects().length);
            return { collapsed: nav.classList.contains('is-collapsed'), aria: btn.getAttribute('aria-expanded'),
                     tab: MalPopJP.state.tab, visible: tabs.filter(vis).map(t => t.getAttribute('data-tab')) }; }""")
        check(tag + ': HERMES — collapse returns to a core tab · 5 tabs visible again · aria-expanded=false',
              her4['collapsed'] and her4['aria'] == 'false' and her4['tab'] == 'kana' and len(her4['visible']) == 5, her4)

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
            w11an: MalPopJP.sampleAudioFor('許してくれ!'),
            w11an2: MalPopJP.b2AudioFor('完璧ですね'),
            w11dl: MalPopJP.sampleAudioFor('だめです'),
            w11dl2: MalPopJP.b2AudioFor('あかん'),
            w11dl3: MalPopJP.b2AudioFor('んだべ'),
            w11vc: MalPopJP.sampleAudioFor('ビール'),
            w11vc2: MalPopJP.b2AudioFor('冷たいビール'),
            w11vc3: MalPopJP.b2AudioFor('客が来る'),
            w12vc0: MalPopJP.sampleAudioFor('商品'),
            w12vc1: MalPopJP.b2AudioFor('商品を並べる'),
            w12vc2: MalPopJP.b2AudioFor('刺身'),
            w12vc3: MalPopJP.sampleAudioFor('地元の銭湯で疲れを取ります。'),
            w12vc4: MalPopJP.b2AudioFor('展望台'),
            w12vc5: MalPopJP.b2AudioFor('銭湯'),
            w13vc0: MalPopJP.sampleAudioFor('案内所'),
            w13vc1: MalPopJP.b2AudioFor('観光案内所で地図をもらいました。'),
            w13vc2: MalPopJP.b2AudioFor('俳優'),
            w13vc3: MalPopJP.sampleAudioFor('天丼'),
            w13vc4: MalPopJP.b2AudioFor('天丼のタレを別にできますか。'),
            w13vc5: MalPopJP.b2AudioFor('どきどき'),
            w13vc6: MalPopJP.sampleAudioFor('初めての一人旅で胸がどきどきします。'),
            w14vc0: MalPopJP.sampleAudioFor('わくわく'),
            w14vc1: MalPopJP.b2AudioFor('明日の旅行がわくわくします。'),
            w14vc2: MalPopJP.b2AudioFor('バケツ'),
            w14vc3: MalPopJP.sampleAudioFor('この商品のコードを教えてください。'),
            w14vc4: MalPopJP.b2AudioFor('コード'),
            w15vc0: MalPopJP.sampleAudioFor('数字'),
            w15vc1: MalPopJP.b2AudioFor('大きな数字を見ると目が回ります。'),
            w15vc2: MalPopJP.b2AudioFor('デコポン'),
            w15vc3: MalPopJP.sampleAudioFor('家を買うときに地震保険に入りました。'),
            w15vc4: MalPopJP.b2AudioFor('火災報知器'),
            w17vc0: MalPopJP.b2AudioFor('会社に出す診断書をもらいました。'),
            w17vc1: MalPopJP.b2AudioFor('休養'),
            w17vc2: MalPopJP.b2AudioFor('しばらく休養が必要と言われました。'),
            w17vc3: MalPopJP.b2AudioFor('外国人'),
            w17vc4: MalPopJP.b2AudioFor('夕食'),
            w17vc5: MalPopJP.b2AudioFor('オプショナルツアー'),
            w17vc6: MalPopJP.b2AudioFor('受注'),
            w17vc7: MalPopJP.b2AudioFor('ブロック'),
            w17vc8: MalPopJP.b2AudioFor('洗顔料'),
            w17vc9: MalPopJP.b2AudioFor('ヘアオイル'),
            w17vc10: MalPopJP.b2AudioFor('お風呂上がりにヘアオイルを付けます。'),
            none: MalPopJP.sampleAudioFor('zzz not a mapped sentence zzz'),
            litWrong: MalPopJP.b2AudioFor('私は学生だ。')
        })""")
        check(tag + ': sampleAudioFor() = local file first → B2 URL second (whitespace-normalised) → null third · wave-10 … wave-17 keys resolve',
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
              and js['w11an'] == B2_BASE + 'an-282-anime.mp3' and js['w11an2'] == B2_BASE + 'an-300-real.mp3'
              and js['w11dl'] == B2_BASE + 'dl-osaka-06-tokyo.mp3' and js['w11dl2'] == B2_BASE + 'dl-osaka-06-dialect.mp3'
              and js['w11dl3'] == B2_BASE + 'dl-tohoku-40-dialect.mp3'
              and js['w11vc'] == B2_BASE + 'vc-food-06.mp3' and js['w11vc2'] == B2_BASE + 'vc-food-06-ex.mp3'
              and js['w11vc3'] == B2_BASE + 'vc-shop-30-ex.mp3'
              and js['w12vc0'] == B2_BASE + 'vc-shop-31.mp3' and js['w12vc1'] == B2_BASE + 'vc-shop-31-ex.mp3'
              and js['w12vc2'] == B2_BASE + 'vc2-food-06.mp3' and js['w12vc3'] == B2_BASE + 'vc2-place-46-ex.mp3'
              and js['w12vc4'] == B2_BASE + 'vc2-place-44.mp3' and js['w12vc5'] == B2_BASE + 'vc2-place-46.mp3'
              and js['w13vc0'] == B2_BASE + 'vc2-place-47.mp3' and js['w13vc1'] == B2_BASE + 'vc2-place-47-ex.mp3'
              and js['w13vc2'] == B2_BASE + 'vc2-people-34.mp3' and js['w13vc3'] == B2_BASE + 'vc3-food-06.mp3'
              and js['w13vc4'] == B2_BASE + 'vc3-food-06-ex.mp3' and js['w13vc5'] == B2_BASE + 'vc3-adj-15.mp3'
              and js['w13vc6'] == B2_BASE + 'vc3-adj-15-ex.mp3'
              and js['w14vc0'] == B2_BASE + 'vc3-adj-16.mp3' and js['w14vc1'] == B2_BASE + 'vc3-adj-16-ex.mp3'
              and js['w14vc2'] == B2_BASE + 'vc3-home-28.mp3' and js['w14vc3'] == B2_BASE + 'vc4-time-23-ex.mp3'
              and js['w14vc4'] == B2_BASE + 'vc4-time-23.mp3'
              and js['w15vc0'] == B2_BASE + 'vc4-time-24.mp3' and js['w15vc1'] == B2_BASE + 'vc4-time-24-ex.mp3'
              and js['w15vc2'] == B2_BASE + 'vc5-food-50.mp3' and js['w15vc3'] == B2_BASE + 'vc5-home-32-ex.mp3'
              and js['w15vc4'] == B2_BASE + 'vc5-home-31.mp3'
              and js['w17vc0'] == B2_BASE + 'vc6-health-40-ex.mp3' and js['w17vc1'] == B2_BASE + 'vc6-health-41.mp3'
              and js['w17vc2'] == B2_BASE + 'vc6-health-41-ex.mp3' and js['w17vc3'] == B2_BASE + 'vc6-people-06.mp3'
              and js['w17vc4'] == B2_BASE + 'vc7-daily-06.mp3' and js['w17vc5'] == B2_BASE + 'vc7-travel-06.mp3'
              and js['w17vc6'] == B2_BASE + 'vc7-biz-06.mp3' and js['w17vc7'] == B2_BASE + 'vc7-sns-06.mp3'
              and js['w17vc8'] == B2_BASE + 'vc7-beauty-06.mp3' and js['w17vc9'] == B2_BASE + 'vc7-beauty-27.mp3'
              and js['w17vc10'] == B2_BASE + 'vc7-beauty-27-ex.mp3'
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

        # ── guest: Pro lock keeps on the wave-11 pools (+ kept wave-10) ──
        open_tab(pg, 'anime')
        pg.wait_for_selector('#animeList .an-card[data-id="an-282"]', timeout=25000)
        locked_an = pg.evaluate("() => !!document.querySelector('#animeList .an-card[data-id=\\\"an-282\\\"].is-locked')")
        check(tag + ': guest — wave-11 PRO Anime card an-282 is locked (isPro false)', locked_an and pg.evaluate("() => MalPopJP.isPro()") is False, {'locked': locked_an})
        open_tab(pg, 'dialects')
        pg.wait_for_selector('#dialList .cmp-card[data-dial="dl-osaka-06"]', timeout=25000)
        locked_dl = pg.evaluate("() => !!document.querySelector('#dialList .cmp-card[data-dial=\\\"dl-osaka-06\\\"].is-locked')")
        check(tag + ': guest — wave-11 PRO Dialects card dl-osaka-06 is locked', locked_dl, {'locked': locked_dl})
        open_tab(pg, 'vocab')
        pg.wait_for_selector('#vocList .voc-card[data-id="vc-food-06"]', timeout=25000)
        locked_vc = pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\\\"vc-food-06\\\"].is-locked')")
        check(tag + ': guest — wave-11 PRO Vocab card vc-food-06 is locked', locked_vc, {'locked': locked_vc})
        found_g = more_until(pg, '#vocMore', '#vocList .voc-card[data-id="vc-shop-31"]', max_clicks=8)
        locked_vc12 = pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\\\"vc-shop-31\\\"].is-locked')") if found_g else False
        check(tag + ': guest — wave-12 PRO Vocab card vc-shop-31 is locked (first wave-12 item)', found_g and locked_vc12, {'found': found_g, 'locked': locked_vc12})
        pg.fill('#vocSearch', '案内所')
        pg.wait_for_timeout(500)
        locked_vc13 = pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\\\"vc2-place-47\\\"].is-locked')")
        check(tag + ': guest — wave-13 PRO Vocab card vc2-place-47 is locked (first wave-13 item)', locked_vc13, {'locked': locked_vc13})
        pg.fill('#vocSearch', 'わくわく')
        pg.wait_for_timeout(500)
        locked_vc14 = pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\\\"vc3-adj-16\\\"].is-locked')")
        check(tag + ': guest — wave-14 PRO Vocab card vc3-adj-16 is locked (first wave-14 item)', locked_vc14, {'locked': locked_vc14})
        pg.fill('#vocSearch', '数字')
        pg.wait_for_timeout(500)
        locked_vc15 = pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\\\"vc4-time-24\\\"].is-locked')")
        check(tag + ': guest — wave-15 PRO Vocab card vc4-time-24 is locked (first wave-15 item)', locked_vc15, {'locked': locked_vc15})
        pg.fill('#vocSearch', '火の元')
        pg.wait_for_timeout(500)
        locked_vc16 = pg.evaluate("(s) => { const e = document.querySelector(s); return !!(e && e.classList.contains('is-locked')); }", '#vocList .voc-card[data-id="vc5-home-33"]')
        check(tag + ': guest — wave-16 PRO Vocab card vc5-home-33 is locked (first wave-16 item)', locked_vc16, {'locked': locked_vc16})
        pg.fill('#vocSearch', '休養')
        pg.wait_for_timeout(500)
        locked_vc17 = pg.evaluate("(s) => { const e = document.querySelector(s); return !!(e && e.classList.contains('is-locked')); }", '#vocList .voc-card[data-id="vc6-health-41"]')
        check(tag + ': guest — wave-17 PRO Vocab card vc6-health-41 is locked (first new wave-17 word)', locked_vc17, {'locked': locked_vc17})
        pg.fill('#vocSearch', '')
        pg.wait_for_timeout(300)
        open_tab(pg, 'places')
        pg.wait_for_selector('#placeList .pl-card[data-id="pl-02"]', timeout=25000)
        locked_pl = pg.evaluate("() => !!document.querySelector('#placeList .pl-card[data-id=\\\"pl-02\\\"].is-locked')")
        check(tag + ': guest — kept wave-10 PRO Places card pl-02 is locked', locked_pl, {'locked': locked_pl})
        open_tab(pg, 'anime')
        pg.wait_for_selector('#animeList .an-card[data-id="an-09"]', timeout=25000)
        locked_an09 = pg.evaluate("() => !!document.querySelector('#animeList .an-card[data-id=\\\"an-09\\\"].is-locked')")
        check(tag + ': guest — kept wave-10 PRO Anime card an-09 is locked', locked_an09, {'locked': locked_an09})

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

        # ── Anime PRO (wave 11 first): an-282 anime + real · an-300 real (Anime PRO 100%) · kept an-09 ──
        open_tab(pg, 'anime')
        pg.wait_for_selector('#animeList .an-card[data-id="an-282"]', timeout=25000)
        unlocked_an = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#animeList .an-card[data-id=\\\"an-282\\\"].is-locked')")
        clear_log(pg)
        pg.click('#animeList .an-card[data-id="an-282"] .an-anime .cmp-listen')
        sta1 = wait_log(pg, '/japanese/audio/b2/an-282-anime.mp3', 1.0)
        check(tag + ': Pro — Anime an-282 anime line 許してくれ! (first wave-11 clip) → B2 stream an-282-anime.mp3 at 1.0x',
              unlocked_an and src_of(sta1['last']) == B2_BASE + 'an-282-anime.mp3' and abs(sta1['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked_an, 'last': sta1['last']})
        if not live:
            check(tag + ': the B2 URL really left the app (wave-11 an-282-anime intercepted in-browser · 0 network Class B calls)',
                  any('japanese/audio/b2/an-282-anime.mp3' in u for u in b2_reqs), b2_reqs[-2:])
        pg.wait_for_timeout(250)
        clear_log(pg)
        pg.click('#animeList .an-card[data-id="an-282"] .an-real .cmp-listen')
        sta2 = wait_log(pg, '/japanese/audio/b2/an-282-real.mp3', 1.0)
        check(tag + ': Pro — Anime an-282 real line 許してください → B2 stream an-282-real.mp3',
              src_of(sta2['last']) == B2_BASE + 'an-282-real.mp3', sta2['last'])
        pg.wait_for_selector('#animeList .an-card[data-id="an-300"]', timeout=20000)
        clear_log(pg)
        pg.click('#animeList .an-card[data-id="an-300"] .an-real .cmp-listen')
        sta3 = wait_log(pg, '/japanese/audio/b2/an-300-real.mp3', 1.0)
        check(tag + ': Pro — Anime an-300 real line 完璧ですね (last · Anime PRO 100%) → B2 stream an-300-real.mp3',
              src_of(sta3['last']) == B2_BASE + 'an-300-real.mp3', sta3['last'])
        clear_log(pg)
        pg.click('#animeList .an-card[data-id="an-09"] .an-anime .cmp-listen')
        sta0 = wait_log(pg, '/japanese/audio/b2/an-09-anime.mp3', 1.0)
        check(tag + ': Pro — kept wave-10 Anime an-09 anime line still streams (an-09-anime.mp3)',
              src_of(sta0['last']) == B2_BASE + 'an-09-anime.mp3', sta0['last'])

        # ── Dialects PRO (wave 11): dl-osaka-06 tokyo + dialect · dl-tohoku-40 dialect (Dialects PRO 100%) ──
        open_tab(pg, 'dialects')
        pg.wait_for_selector('#dialList .cmp-card[data-dial="dl-osaka-06"]', timeout=25000)
        unlocked_dl = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#dialList .cmp-card[data-dial=\\\"dl-osaka-06\\\"].is-locked')")
        pg.evaluate("() => { const c = document.querySelector('#dialList .cmp-card[data-dial=\\\"dl-osaka-06\\\"]'); if (c && !c.classList.contains('is-open')) c.querySelector('.cmp-head').click(); }")
        pg.wait_for_timeout(250)
        clear_log(pg)
        pg.click('#dialList .cmp-card[data-dial="dl-osaka-06"] .cmpr-tokyo .cmp-listen')
        std1 = wait_log(pg, '/japanese/audio/b2/dl-osaka-06-tokyo.mp3', 1.0)
        check(tag + ': Pro — Dialects dl-osaka-06 Tokyo だめです (first wave-11 Dialects clip) → B2 stream dl-osaka-06-tokyo.mp3 at 1.0x',
              unlocked_dl and src_of(std1['last']) == B2_BASE + 'dl-osaka-06-tokyo.mp3' and abs(std1['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked_dl, 'last': std1['last']})
        pg.wait_for_timeout(250)
        clear_log(pg)
        pg.click('#dialList .cmp-card[data-dial="dl-osaka-06"] .cmpr-dial .cmp-listen')
        std2 = wait_log(pg, '/japanese/audio/b2/dl-osaka-06-dialect.mp3', 1.0)
        check(tag + ': Pro — Dialects dl-osaka-06 Osaka あかん → B2 stream dl-osaka-06-dialect.mp3',
              src_of(std2['last']) == B2_BASE + 'dl-osaka-06-dialect.mp3', std2['last'])
        pg.evaluate("() => { const c = document.querySelector('#dialList .cmp-card[data-dial=\\\"dl-tohoku-40\\\"]'); if (c) { if (!c.classList.contains('is-open')) c.querySelector('.cmp-head').click(); c.scrollIntoView({block: 'center'}); } }")
        pg.wait_for_timeout(300)
        clear_log(pg)
        pg.click('#dialList .cmp-card[data-dial="dl-tohoku-40"] .cmpr-dial .cmp-listen')
        std3 = wait_log(pg, '/japanese/audio/b2/dl-tohoku-40-dialect.mp3', 1.0)
        check(tag + ': Pro — Dialects dl-tohoku-40 Tohoku んだべ (last · Dialects PRO 100%) → B2 stream dl-tohoku-40-dialect.mp3',
              src_of(std3['last']) == B2_BASE + 'dl-tohoku-40-dialect.mp3', std3['last'])

        # ── Vocab PRO wave 12 (1,000 clips): vc-shop-31 word + ex (1.0x / 0.8x) · vc2-food-06 word · vc2-place-46 ex (last) · kept wave-11 vc-food-06 / vc-shop-30 ──
        open_tab(pg, 'vocab')
        pg.wait_for_selector('#vocList .voc-card[data-id="vc-food-06"]', timeout=25000)
        unlocked_vc = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#vocList .voc-card[data-id=\\\"vc-food-06\\\"].is-locked')")
        clear_log(pg)
        pg.click('#vocList .voc-card[data-id="vc-food-06"] .speak-big')
        stv1 = wait_log(pg, '/japanese/audio/b2/vc-food-06.mp3', 1.0)
        check(tag + ': Pro — kept wave-11 Vocab vc-food-06 word ビール still streams (vc-food-06.mp3 · Pro unlocked)',
              unlocked_vc and src_of(stv1['last']) == B2_BASE + 'vc-food-06.mp3' and abs(stv1['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked_vc, 'last': stv1['last']})
        pg.wait_for_timeout(250)
        found_vc_end = more_until(pg, '#vocMore', '#vocList .voc-card[data-id="vc-shop-30"]', max_clicks=8)
        if found_vc_end:
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc-shop-30"] .voc-ex .act-primary')
            stv3 = wait_log(pg, '/japanese/audio/b2/vc-shop-30-ex.mp3', 1.0)
            check(tag + ': Pro — kept wave-11 Vocab vc-shop-30 example 客が来る still streams (vc-shop-30-ex.mp3)',
                  src_of(stv3['last']) == B2_BASE + 'vc-shop-30-ex.mp3', stv3['last'])
        else:
            check(tag + ': Pro — kept wave-11 Vocab vc-shop-30 example 客が来る still streams (vc-shop-30-ex.mp3)', False, 'vc-shop-30 card not found')
        found_31 = more_until(pg, '#vocMore', '#vocList .voc-card[data-id="vc-shop-31"]', max_clicks=8)
        if found_31:
            unlocked_v12 = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#vocList .voc-card[data-id=\\\"vc-shop-31\\\"].is-locked')")
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc-shop-31"] .speak-big')
            stw1 = wait_log(pg, '/japanese/audio/b2/vc-shop-31.mp3', 1.0)
            check(tag + ': Pro — Vocab vc-shop-31 word 商品 (first wave-12 clip) → B2 stream vc-shop-31.mp3 at 1.0x',
                  unlocked_v12 and src_of(stw1['last']) == B2_BASE + 'vc-shop-31.mp3' and abs(stw1['last']['rate'] - 1.0) < 1e-6,
                  {'unlocked': unlocked_v12, 'last': stw1['last']})
            pg.wait_for_timeout(250)
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc-shop-31"] .voc-ex .act-primary')
            stw2 = wait_log(pg, '/japanese/audio/b2/vc-shop-31-ex.mp3', 1.0)
            check(tag + ': Pro — Vocab vc-shop-31 example 商品を並べる → B2 stream vc-shop-31-ex.mp3 at 1.0x',
                  src_of(stw2['last']) == B2_BASE + 'vc-shop-31-ex.mp3' and abs(stw2['last']['rate'] - 1.0) < 1e-6, stw2['last'])
            pg.wait_for_timeout(250)
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc-shop-31"] .voc-ex .act-soft')
            stw2b = wait_log(pg, '/japanese/audio/b2/vc-shop-31-ex.mp3', 0.8)
            check(tag + ': Pro — Vocab vc-shop-31 example Slow → same B2 MP3 at 0.8x playbackRate',
                  src_of(stw2b['last']) == B2_BASE + 'vc-shop-31-ex.mp3' and abs(stw2b['last']['rate'] - 0.8) < 1e-6, stw2b['last'])
        else:
            check(tag + ': Pro — Vocab vc-shop-31 word 商品 (first wave-12 clip) → B2 stream vc-shop-31.mp3 at 1.0x', False, 'vc-shop-31 card not found')
            check(tag + ': Pro — Vocab vc-shop-31 example 商品を並べる → B2 stream vc-shop-31-ex.mp3 at 1.0x', False, 'vc-shop-31 card not found')
            check(tag + ': Pro — Vocab vc-shop-31 example Slow → same B2 MP3 at 0.8x playbackRate', False, 'vc-shop-31 card not found')
        # wave-12 vocab via the search box (real UI path): 刺身 → vc2-food-06 word · 銭湯 → vc2-place-46 ex (last clip)
        pg.fill('#vocSearch', '刺身')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc2-food-06"]'):
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc2-food-06"] .speak-big')
            stw3 = wait_log(pg, '/japanese/audio/b2/vc2-food-06.mp3', 1.0)
            check(tag + ': Pro — Vocab vc2-food-06 word 刺身 (pack2 start) → B2 stream vc2-food-06.mp3',
                  src_of(stw3['last']) == B2_BASE + 'vc2-food-06.mp3', stw3['last'])
        else:
            check(tag + ': Pro — Vocab vc2-food-06 word 刺身 (pack2 start) → B2 stream vc2-food-06.mp3', False, 'search 刺身 → card not found')
        pg.fill('#vocSearch', '銭湯')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc2-place-46"]'):
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc2-place-46"] .voc-ex .act-primary')
            stw4 = wait_log(pg, '/japanese/audio/b2/vc2-place-46-ex.mp3')
            check(tag + ': Pro — Vocab vc2-place-46 example 地元の銭湯で疲れを取ります。 (last wave-12 clip) → B2 stream vc2-place-46-ex.mp3',
                  src_of(stw4['last']) == B2_BASE + 'vc2-place-46-ex.mp3', stw4['last'])
        else:
            check(tag + ': Pro — Vocab vc2-place-46 example 地元の銭湯で疲れを取ります。 (last wave-12 clip) → B2 stream vc2-place-46-ex.mp3', False, 'search 銭湯 → card not found')
        # wave-13 vocab via the search box: 案内所 → vc2-place-47 word + ex (1.0x / 0.8x) · 天丼 → vc3-food-06 word · どきどき → vc3-adj-15 ex (last clip)
        pg.fill('#vocSearch', '案内所')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc2-place-47"]'):
            unlocked_v13 = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#vocList .voc-card[data-id=\\\"vc2-place-47\\\"].is-locked')")
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc2-place-47"] .speak-big')
            stx1 = wait_log(pg, '/japanese/audio/b2/vc2-place-47.mp3', 1.0)
            check(tag + ': Pro — Vocab vc2-place-47 word 案内所 (first wave-13 clip) → B2 stream vc2-place-47.mp3 at 1.0x',
                  unlocked_v13 and src_of(stx1['last']) == B2_BASE + 'vc2-place-47.mp3' and abs(stx1['last']['rate'] - 1.0) < 1e-6,
                  {'unlocked': unlocked_v13, 'last': stx1['last']})
            pg.wait_for_timeout(250)
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc2-place-47"] .voc-ex .act-primary')
            stx2 = wait_log(pg, '/japanese/audio/b2/vc2-place-47-ex.mp3', 1.0)
            check(tag + ': Pro — Vocab vc2-place-47 example 観光案内所で地図をもらいました。 → B2 stream vc2-place-47-ex.mp3 at 1.0x',
                  src_of(stx2['last']) == B2_BASE + 'vc2-place-47-ex.mp3' and abs(stx2['last']['rate'] - 1.0) < 1e-6, stx2['last'])
            pg.wait_for_timeout(250)
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc2-place-47"] .voc-ex .act-soft')
            stx2b = wait_log(pg, '/japanese/audio/b2/vc2-place-47-ex.mp3', 0.8)
            check(tag + ': Pro — Vocab vc2-place-47 example Slow → same B2 MP3 at 0.8x playbackRate',
                  src_of(stx2b['last']) == B2_BASE + 'vc2-place-47-ex.mp3' and abs(stx2b['last']['rate'] - 0.8) < 1e-6, stx2b['last'])
        else:
            check(tag + ': Pro — Vocab vc2-place-47 word 案内所 (first wave-13 clip) → B2 stream vc2-place-47.mp3 at 1.0x', False, 'search 案内所 → card not found')
            check(tag + ': Pro — Vocab vc2-place-47 example 観光案内所で地図をもらいました。 → B2 stream vc2-place-47-ex.mp3 at 1.0x', False, 'search 案内所 → card not found')
            check(tag + ': Pro — Vocab vc2-place-47 example Slow → same B2 MP3 at 0.8x playbackRate', False, 'search 案内所 → card not found')
        pg.fill('#vocSearch', '天丼')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc3-food-06"]'):
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc3-food-06"] .speak-big')
            stx3 = wait_log(pg, '/japanese/audio/b2/vc3-food-06.mp3', 1.0)
            check(tag + ': Pro — Vocab vc3-food-06 word 天丼 (pack3 start) → B2 stream vc3-food-06.mp3',
                  src_of(stx3['last']) == B2_BASE + 'vc3-food-06.mp3', stx3['last'])
        else:
            check(tag + ': Pro — Vocab vc3-food-06 word 天丼 (pack3 start) → B2 stream vc3-food-06.mp3', False, 'search 天丼 → card not found')
        pg.fill('#vocSearch', 'どきどき')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc3-adj-15"]'):
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc3-adj-15"] .voc-ex .act-primary')
            stx4 = wait_log(pg, '/japanese/audio/b2/vc3-adj-15-ex.mp3')
            check(tag + ': Pro — Vocab vc3-adj-15 example 初めての一人旅で胸がどきどきします。 (last wave-13 clip) → B2 stream vc3-adj-15-ex.mp3',
                  src_of(stx4['last']) == B2_BASE + 'vc3-adj-15-ex.mp3', stx4['last'])
        else:
            check(tag + ': Pro — Vocab vc3-adj-15 example 初めての一人旅で胸がどきどきします。 (last wave-13 clip) → B2 stream vc3-adj-15-ex.mp3', False, 'search どきどき → card not found')
        pg.fill('#vocSearch', '')
        pg.wait_for_timeout(400)

        # ── wave-14 vocab via the search box: わくわく → vc3-adj-16 word + ex (1.0x / 0.8x) · バケツ → vc3-home-28 word · コード → vc4-time-23 ex (last clip) ──
        pg.fill('#vocSearch', 'わくわく')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc3-adj-16"]'):
            unlocked_v14 = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#vocList .voc-card[data-id=\\\"vc3-adj-16\\\"].is-locked')")
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc3-adj-16"] .speak-big')
            sty1 = wait_log(pg, '/japanese/audio/b2/vc3-adj-16.mp3', 1.0)
            check(tag + ': Pro — Vocab vc3-adj-16 word わくわく (first wave-14 clip) → B2 stream vc3-adj-16.mp3 at 1.0x',
                  unlocked_v14 and src_of(sty1['last']) == B2_BASE + 'vc3-adj-16.mp3' and abs(sty1['last']['rate'] - 1.0) < 1e-6,
                  {'unlocked': unlocked_v14, 'last': sty1['last']})
            pg.wait_for_timeout(250)
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc3-adj-16"] .voc-ex .act-primary')
            sty2 = wait_log(pg, '/japanese/audio/b2/vc3-adj-16-ex.mp3', 1.0)
            check(tag + ': Pro — Vocab vc3-adj-16 example 明日の旅行がわくわくします。 → B2 stream vc3-adj-16-ex.mp3 at 1.0x',
                  src_of(sty2['last']) == B2_BASE + 'vc3-adj-16-ex.mp3' and abs(sty2['last']['rate'] - 1.0) < 1e-6, sty2['last'])
            pg.wait_for_timeout(250)
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc3-adj-16"] .voc-ex .act-soft')
            sty2b = wait_log(pg, '/japanese/audio/b2/vc3-adj-16-ex.mp3', 0.8)
            check(tag + ': Pro — Vocab vc3-adj-16 example Slow → same B2 MP3 at 0.8x playbackRate',
                  src_of(sty2b['last']) == B2_BASE + 'vc3-adj-16-ex.mp3' and abs(sty2b['last']['rate'] - 0.8) < 1e-6, sty2b['last'])
        else:
            check(tag + ': Pro — Vocab vc3-adj-16 word わくわく (first wave-14 clip) → B2 stream vc3-adj-16.mp3 at 1.0x', False, 'search わくわく → card not found')
            check(tag + ': Pro — Vocab vc3-adj-16 example 明日の旅行がわくわくします。 → B2 stream vc3-adj-16-ex.mp3 at 1.0x', False, 'search わくわく → card not found')
            check(tag + ': Pro — Vocab vc3-adj-16 example Slow → same B2 MP3 at 0.8x playbackRate', False, 'search わくわく → card not found')
        pg.fill('#vocSearch', 'バケツ')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc3-home-28"]'):
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc3-home-28"] .speak-big')
            sty3 = wait_log(pg, '/japanese/audio/b2/vc3-home-28.mp3', 1.0)
            check(tag + ': Pro — Vocab vc3-home-28 word バケツ (mid wave-14) → B2 stream vc3-home-28.mp3',
                  src_of(sty3['last']) == B2_BASE + 'vc3-home-28.mp3', sty3['last'])
        else:
            check(tag + ': Pro — Vocab vc3-home-28 word バケツ (mid wave-14) → B2 stream vc3-home-28.mp3', False, 'search バケツ → card not found')
        pg.fill('#vocSearch', 'コード')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc4-time-23"]'):
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc4-time-23"] .voc-ex .act-primary')
            sty4 = wait_log(pg, '/japanese/audio/b2/vc4-time-23-ex.mp3')
            check(tag + ': Pro — Vocab vc4-time-23 example この商品のコードを教えてください。 (last wave-14 clip) → B2 stream vc4-time-23-ex.mp3',
                  src_of(sty4['last']) == B2_BASE + 'vc4-time-23-ex.mp3', sty4['last'])
        else:
            check(tag + ': Pro — Vocab vc4-time-23 example この商品のコードを教えてください。 (last wave-14 clip) → B2 stream vc4-time-23-ex.mp3', False, 'search コード → card not found')
        pg.fill('#vocSearch', '')
        pg.wait_for_timeout(400)

        # ── wave-15 vocab via the search box: 数字 → vc4-time-24 word + ex (1.0x / 0.8x) · デコポン → vc5-food-50 word · 地震保険 → vc5-home-32 ex (last clip) ──
        pg.fill('#vocSearch', '数字')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc4-time-24"]'):
            unlocked_v15 = pg.evaluate("() => MalPopJP.isPro() && !document.querySelector('#vocList .voc-card[data-id=\\\"vc4-time-24\\\"].is-locked')")
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc4-time-24"] .speak-big')
            stz1 = wait_log(pg, '/japanese/audio/b2/vc4-time-24.mp3', 1.0)
            check(tag + ': Pro — Vocab vc4-time-24 word 数字 (first wave-15 clip) → B2 stream vc4-time-24.mp3 at 1.0x',
                  unlocked_v15 and src_of(stz1['last']) == B2_BASE + 'vc4-time-24.mp3' and abs(stz1['last']['rate'] - 1.0) < 1e-6,
                  {'unlocked': unlocked_v15, 'last': stz1['last']})
            pg.wait_for_timeout(250)
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc4-time-24"] .voc-ex .act-primary')
            stz2 = wait_log(pg, '/japanese/audio/b2/vc4-time-24-ex.mp3', 1.0)
            check(tag + ': Pro — Vocab vc4-time-24 example 大きな数字を見ると目が回ります。 → B2 stream vc4-time-24-ex.mp3 at 1.0x',
                  src_of(stz2['last']) == B2_BASE + 'vc4-time-24-ex.mp3' and abs(stz2['last']['rate'] - 1.0) < 1e-6, stz2['last'])
            pg.wait_for_timeout(250)
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc4-time-24"] .voc-ex .act-soft')
            stz2b = wait_log(pg, '/japanese/audio/b2/vc4-time-24-ex.mp3', 0.8)
            check(tag + ': Pro — Vocab vc4-time-24 example Slow → same B2 MP3 at 0.8x playbackRate',
                  src_of(stz2b['last']) == B2_BASE + 'vc4-time-24-ex.mp3' and abs(stz2b['last']['rate'] - 0.8) < 1e-6, stz2b['last'])
        else:
            check(tag + ': Pro — Vocab vc4-time-24 word 数字 (first wave-15 clip) → B2 stream vc4-time-24.mp3 at 1.0x', False, 'search 数字 → card not found')
            check(tag + ': Pro — Vocab vc4-time-24 example 大きな数字を見ると目が回ります。 → B2 stream vc4-time-24-ex.mp3 at 1.0x', False, 'search 数字 → card not found')
            check(tag + ': Pro — Vocab vc4-time-24 example Slow → same B2 MP3 at 0.8x playbackRate', False, 'search 数字 → card not found')
        pg.fill('#vocSearch', 'デコポン')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc5-food-50"]'):
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc5-food-50"] .speak-big')
            stz3 = wait_log(pg, '/japanese/audio/b2/vc5-food-50.mp3', 1.0)
            check(tag + ': Pro — Vocab vc5-food-50 word デコポン (mid wave-15) → B2 stream vc5-food-50.mp3',
                  src_of(stz3['last']) == B2_BASE + 'vc5-food-50.mp3', stz3['last'])
        else:
            check(tag + ': Pro — Vocab vc5-food-50 word デコポン (mid wave-15) → B2 stream vc5-food-50.mp3', False, 'search デコポン → card not found')
        pg.fill('#vocSearch', '地震保険')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc5-home-32"]'):
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc5-home-32"] .voc-ex .act-primary')
            stz4 = wait_log(pg, '/japanese/audio/b2/vc5-home-32-ex.mp3')
            check(tag + ': Pro — Vocab vc5-home-32 example 家を買うときに地震保険に入りました。 (last wave-15 clip) → B2 stream vc5-home-32-ex.mp3',
                  src_of(stz4['last']) == B2_BASE + 'vc5-home-32-ex.mp3', stz4['last'])
        else:
            check(tag + ': Pro — Vocab vc5-home-32 example 家を買うときに地震保険に入りました。 (last wave-15 clip) → B2 stream vc5-home-32-ex.mp3', False, 'search 地震保険 → card not found')
        pg.fill('#vocSearch', '')
        pg.wait_for_timeout(400)

        # ── wave-16 vocab via the search box: 火の元 → vc5-home-33 word + ex (1.0x / 0.8x) · 添付ファイル → vc5-work-23 word · 春休み → vc6-time-06 word · 診断書 → vc6-health-40 word (last clip) · 円高 → vc6-shop-16 (retake) ──
        pg.fill('#vocSearch', '火の元')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc5-home-33"]'):
            unlocked_v16 = pg.evaluate("(s) => MalPopJP.isPro() && (() => { const e = document.querySelector(s); return !!(e && !e.classList.contains('is-locked')); })()", '#vocList .voc-card[data-id="vc5-home-33"]')
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc5-home-33"] .speak-big')
            stA1 = wait_log(pg, '/japanese/audio/b2/vc5-home-33.mp3', 1.0)
            check(tag + ': Pro — Vocab vc5-home-33 word 火の元 (first wave-16 clip) → B2 stream vc5-home-33.mp3 at 1.0x',
                  unlocked_v16 and src_of(stA1['last']) == B2_BASE + 'vc5-home-33.mp3' and abs(stA1['last']['rate'] - 1.0) < 1e-6,
                  {'unlocked': unlocked_v16, 'last': stA1['last']})
            pg.wait_for_timeout(250)
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc5-home-33"] .voc-ex .act-primary')
            stA2 = wait_log(pg, '/japanese/audio/b2/vc5-home-33-ex.mp3', 1.0)
            check(tag + ': Pro — Vocab vc5-home-33 example 出かける前に火の元を確認します。 → B2 stream vc5-home-33-ex.mp3 at 1.0x',
                  src_of(stA2['last']) == B2_BASE + 'vc5-home-33-ex.mp3' and abs(stA2['last']['rate'] - 1.0) < 1e-6, stA2['last'])
            pg.wait_for_timeout(250)
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc5-home-33"] .voc-ex .act-soft')
            stA2b = wait_log(pg, '/japanese/audio/b2/vc5-home-33-ex.mp3', 0.8)
            check(tag + ': Pro — Vocab vc5-home-33 example Slow → same B2 MP3 at 0.8x playbackRate',
                  src_of(stA2b['last']) == B2_BASE + 'vc5-home-33-ex.mp3' and abs(stA2b['last']['rate'] - 0.8) < 1e-6, stA2b['last'])
        else:
            check(tag + ': Pro — Vocab vc5-home-33 word 火の元 (first wave-16 clip) → B2 stream vc5-home-33.mp3 at 1.0x', False, 'search 火の元 → card not found')
            check(tag + ': Pro — Vocab vc5-home-33 example 出かける前に火の元を確認します。 → B2 stream vc5-home-33-ex.mp3 at 1.0x', False, 'search 火の元 → card not found')
            check(tag + ': Pro — Vocab vc5-home-33 example Slow → same B2 MP3 at 0.8x playbackRate', False, 'search 火の元 → card not found')
        pg.fill('#vocSearch', '添付ファイル')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc5-work-23"]'):
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc5-work-23"] .speak-big')
            stA3 = wait_log(pg, '/japanese/audio/b2/vc5-work-23.mp3', 1.0)
            check(tag + ': Pro — Vocab vc5-work-23 word 添付ファイル (mid wave-16) → B2 stream vc5-work-23.mp3',
                  src_of(stA3['last']) == B2_BASE + 'vc5-work-23.mp3', stA3['last'])
        else:
            check(tag + ': Pro — Vocab vc5-work-23 word 添付ファイル (mid wave-16) → B2 stream vc5-work-23.mp3', False, 'search 添付ファイル → card not found')
        pg.fill('#vocSearch', '春休み')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc6-time-06"]'):
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc6-time-06"] .speak-big')
            stA4 = wait_log(pg, '/japanese/audio/b2/vc6-time-06.mp3', 1.0)
            check(tag + ': Pro — Vocab vc6-time-06 word 春休み (pack6 · mid wave-16) → B2 stream vc6-time-06.mp3',
                  src_of(stA4['last']) == B2_BASE + 'vc6-time-06.mp3', stA4['last'])
        else:
            check(tag + ': Pro — Vocab vc6-time-06 word 春休み (pack6 · mid wave-16) → B2 stream vc6-time-06.mp3', False, 'search 春休み → card not found')
        pg.fill('#vocSearch', '診断書')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc6-health-40"]'):
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc6-health-40"] .speak-big')
            stA5 = wait_log(pg, '/japanese/audio/b2/vc6-health-40.mp3', 1.0)
            check(tag + ': Pro — Vocab vc6-health-40 word 診断書 (last wave-16 clip) → B2 stream vc6-health-40.mp3',
                  src_of(stA5['last']) == B2_BASE + 'vc6-health-40.mp3', stA5['last'])
        else:
            check(tag + ': Pro — Vocab vc6-health-40 word 診断書 (last wave-16 clip) → B2 stream vc6-health-40.mp3', False, 'search 診断書 → card not found')
        pg.fill('#vocSearch', '円高')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc6-shop-16"]'):
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc6-shop-16"] .speak-big')
            stA6 = wait_log(pg, '/japanese/audio/b2/vc6-shop-16.mp3', 1.0)
            check(tag + ': Pro — Vocab vc6-shop-16 word 円高 (wave-16 retake, えんだか) → B2 stream vc6-shop-16.mp3',
                  src_of(stA6['last']) == B2_BASE + 'vc6-shop-16.mp3', stA6['last'])
        else:
            check(tag + ': Pro — Vocab vc6-shop-16 word 円高 (wave-16 retake, えんだか) → B2 stream vc6-shop-16.mp3', False, 'search 円高 → card not found')
        pg.fill('#vocSearch', '')
        pg.wait_for_timeout(400)

        # ── wave-17 vocab via the search box: 診断書 → vc6-health-40-ex (first wave-17 clip) · 休養 → vc6-health-41 word + ex (1.0x / 0.8x) · 外国人 → vc6-people-06 word · オプショナルツアー → vc7-travel-06 word · 洗顔料 → vc7-beauty-06 word · ヘアオイル → vc7-beauty-27 word + ex (last clip) ──
        pg.fill('#vocSearch', '診断書')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc6-health-40"]'):
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc6-health-40"] .voc-ex .act-primary')
            stB0 = wait_log(pg, '/japanese/audio/b2/vc6-health-40-ex.mp3', 1.0)
            check(tag + ': Pro — Vocab vc6-health-40 example 会社に出す診断書をもらいました。 (first wave-17 clip) → B2 stream vc6-health-40-ex.mp3 at 1.0x',
                  src_of(stB0['last']) == B2_BASE + 'vc6-health-40-ex.mp3' and abs(stB0['last']['rate'] - 1.0) < 1e-6, stB0['last'])
        else:
            check(tag + ': Pro — Vocab vc6-health-40 example 会社に出す診断書をもらいました。 (first wave-17 clip) → B2 stream vc6-health-40-ex.mp3 at 1.0x', False, 'search 診断書 → card not found')
        pg.fill('#vocSearch', '休養')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc6-health-41"]'):
            unlocked_v17 = pg.evaluate("(s) => MalPopJP.isPro() && (() => { const e = document.querySelector(s); return !!(e && !e.classList.contains('is-locked')); })()", '#vocList .voc-card[data-id="vc6-health-41"]')
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc6-health-41"] .speak-big')
            stB1 = wait_log(pg, '/japanese/audio/b2/vc6-health-41.mp3', 1.0)
            check(tag + ': Pro — Vocab vc6-health-41 word 休養 (first new wave-17 word) → B2 stream vc6-health-41.mp3 at 1.0x',
                  unlocked_v17 and src_of(stB1['last']) == B2_BASE + 'vc6-health-41.mp3' and abs(stB1['last']['rate'] - 1.0) < 1e-6,
                  {'unlocked': unlocked_v17, 'last': stB1['last']})
            pg.wait_for_timeout(250)
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc6-health-41"] .voc-ex .act-primary')
            stB2 = wait_log(pg, '/japanese/audio/b2/vc6-health-41-ex.mp3', 1.0)
            check(tag + ': Pro — Vocab vc6-health-41 example しばらく休養が必要と言われました。 → B2 stream vc6-health-41-ex.mp3 at 1.0x',
                  src_of(stB2['last']) == B2_BASE + 'vc6-health-41-ex.mp3' and abs(stB2['last']['rate'] - 1.0) < 1e-6, stB2['last'])
            pg.wait_for_timeout(250)
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc6-health-41"] .voc-ex .act-soft')
            stB2b = wait_log(pg, '/japanese/audio/b2/vc6-health-41-ex.mp3', 0.8)
            check(tag + ': Pro — Vocab vc6-health-41 example Slow → same B2 MP3 at 0.8x playbackRate',
                  src_of(stB2b['last']) == B2_BASE + 'vc6-health-41-ex.mp3' and abs(stB2b['last']['rate'] - 0.8) < 1e-6, stB2b['last'])
        else:
            check(tag + ': Pro — Vocab vc6-health-41 word 休養 (first new wave-17 word) → B2 stream vc6-health-41.mp3 at 1.0x', False, 'search 休養 → card not found')
            check(tag + ': Pro — Vocab vc6-health-41 example しばらく休養が必要と言われました。 → B2 stream vc6-health-41-ex.mp3 at 1.0x', False, 'search 休養 → card not found')
            check(tag + ': Pro — Vocab vc6-health-41 example Slow → same B2 MP3 at 0.8x playbackRate', False, 'search 休養 → card not found')
        pg.fill('#vocSearch', '外国人')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc6-people-06"]'):
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc6-people-06"] .speak-big')
            stB3 = wait_log(pg, '/japanese/audio/b2/vc6-people-06.mp3', 1.0)
            check(tag + ': Pro — Vocab vc6-people-06 word 外国人 (mid wave-17) → B2 stream vc6-people-06.mp3',
                  src_of(stB3['last']) == B2_BASE + 'vc6-people-06.mp3', stB3['last'])
        else:
            check(tag + ': Pro — Vocab vc6-people-06 word 外国人 (mid wave-17) → B2 stream vc6-people-06.mp3', False, 'search 外国人 → card not found')
        pg.fill('#vocSearch', 'オプショナルツアー')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc7-travel-06"]'):
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc7-travel-06"] .speak-big')
            stB4 = wait_log(pg, '/japanese/audio/b2/vc7-travel-06.mp3', 1.0)
            check(tag + ': Pro — Vocab vc7-travel-06 word オプショナルツアー (pack7 · mid wave-17) → B2 stream vc7-travel-06.mp3',
                  src_of(stB4['last']) == B2_BASE + 'vc7-travel-06.mp3', stB4['last'])
        else:
            check(tag + ': Pro — Vocab vc7-travel-06 word オプショナルツアー (pack7 · mid wave-17) → B2 stream vc7-travel-06.mp3', False, 'search オプショナルツアー → card not found')
        pg.fill('#vocSearch', '洗顔料')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc7-beauty-06"]'):
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc7-beauty-06"] .speak-big')
            stB5 = wait_log(pg, '/japanese/audio/b2/vc7-beauty-06.mp3', 1.0)
            check(tag + ': Pro — Vocab vc7-beauty-06 word 洗顔料 (last category beauty · wave-17) → B2 stream vc7-beauty-06.mp3',
                  src_of(stB5['last']) == B2_BASE + 'vc7-beauty-06.mp3', stB5['last'])
        else:
            check(tag + ': Pro — Vocab vc7-beauty-06 word 洗顔料 (last category beauty · wave-17) → B2 stream vc7-beauty-06.mp3', False, 'search 洗顔料 → card not found')
        pg.fill('#vocSearch', 'ヘアオイル')
        pg.wait_for_timeout(500)
        if pg.query_selector('#vocList .voc-card[data-id="vc7-beauty-27"]'):
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc7-beauty-27"] .speak-big')
            stB6 = wait_log(pg, '/japanese/audio/b2/vc7-beauty-27.mp3', 1.0)
            check(tag + ': Pro — Vocab vc7-beauty-27 word ヘアオイル (last wave-17 word) → B2 stream vc7-beauty-27.mp3',
                  src_of(stB6['last']) == B2_BASE + 'vc7-beauty-27.mp3', stB6['last'])
            pg.wait_for_timeout(250)
            clear_log(pg)
            pg.click('#vocList .voc-card[data-id="vc7-beauty-27"] .voc-ex .act-primary')
            stB7 = wait_log(pg, '/japanese/audio/b2/vc7-beauty-27-ex.mp3', 1.0)
            check(tag + ': Pro — Vocab vc7-beauty-27 example お風呂上がりにヘアオイルを付けます。 (last wave-17 clip) → B2 stream vc7-beauty-27-ex.mp3',
                  src_of(stB7['last']) == B2_BASE + 'vc7-beauty-27-ex.mp3', stB7['last'])
        else:
            check(tag + ': Pro — Vocab vc7-beauty-27 word ヘアオイル (last wave-17 word) → B2 stream vc7-beauty-27.mp3', False, 'search ヘアオイル → card not found')
            check(tag + ': Pro — Vocab vc7-beauty-27 example お風呂上がりにヘアオイルを付けます。 (last wave-17 clip) → B2 stream vc7-beauty-27-ex.mp3', False, 'search ヘアオイル → card not found')
        pg.fill('#vocSearch', '')
        pg.wait_for_timeout(400)

        # ── kept wave-10 pool: Places pl-02 phrase ──
        open_tab(pg, 'places')
        pg.wait_for_selector('#placeList .pl-card[data-id="pl-02"]', timeout=25000)
        clear_log(pg)
        pg.click('#placeList .pl-card[data-id="pl-02"] .speak-big')
        stp1 = wait_log(pg, '/japanese/audio/b2/pl-02-phrase.mp3', 1.0)
        check(tag + ': Pro — kept wave-10 Places pl-02 phrase still streams (pl-02-phrase.mp3)',
              src_of(stp1['last']) == B2_BASE + 'pl-02-phrase.mp3', stp1['last'])

        check(tag + ': no pageerror from B2 playback path', not [e for e in e0 if e.startswith('pageerror')], e0[:3])

        # ── F. preserved counts (Pro on → full data) ──
        pg.wait_for_function('window.MalPopJP.vocabData().items.length === 7000', timeout=30000)
        pg.wait_for_function('window.MalPopJP.survivalData().items.length === 3000', timeout=30000)
        pg.wait_for_function('window.MalPopJP.patternData().items.length === 4000', timeout=30000)
        pg.wait_for_timeout(1200)
        cnt = pg.evaluate("""() => { const M = MalPopJP; const c = M.dataCounts(); const idx = M.gsBuildIndex();
            return { voc: c.voc, pat: c.pat, sv: c.surv, vocS: c.vocS, patS: c.patS, svS: c.survS, gs: idx.length,
                     tabs: M.TAB_IDS.length, mapKeys: Object.keys(M.sampleAudioMap).length, b2Keys: Object.keys(M.b2AudioMap).length }; }""")
        check(tag + ' kept: 16,000 search · Vocab 7,000 (500 SAMPLE) · Patterns 4,000 (60 SAMPLE) · Survival 3,000 (216 SAMPLE) · 15 tabs · map 357 + b2 16,514',
              cnt['voc'] == 7000 and cnt['pat'] == 4000 and cnt['sv'] == 3000 and cnt['vocS'] == 500 and cnt['patS'] == 60 and cnt['svS'] == 216
              and cnt['gs'] == 16000 and cnt['tabs'] == 15 and cnt['mapKeys'] == 357 and cnt['b2Keys'] == 16514, cnt)

        # ── E. desktop layout — wave-10 pools (Pro on) ──
        pool_layout = {}
        for tab, box, cl in (('anime', '#animeList', '.an-card'), ('dialects', '#dialList', '.cmp-card'),
                             ('vocab', '#vocList', '.voc-card'), ('places', '#placeList', '.pl-card')):
            open_tab(pg, tab)
            pg.wait_for_selector(box + ' ' + cl, timeout=25000)
            pool_layout[tab] = overflow(pg, box, cl)
        dm_ok = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in pool_layout.values()) and not e0
        check(tag + ' desktop 1280: Anime · Dialects · Vocab · Places — no horizontal overflow · buttons inside cards · 0 console errors',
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
            for tab, box, cl in (('anime', '#animeList', '.an-card'), ('dialects', '#dialList', '.cmp-card'),
                                 ('vocab', '#vocList', '.voc-card'), ('places', '#placeList', '.pl-card')):
                open_tab(m, tab)
                m.wait_for_selector(box + ' ' + cl, timeout=25000)
                res[tab] = overflow(m, box, cl)
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in res.values()) and not e
            check(tag + ' mobile %d: Anime · Dialects · Vocab · Places — no overflow · buttons never clip · console 0' % W,
                  okw, {k: {kk: v[kk] for kk in ('w', 'vw', 'cards', 'cardOver', 'nBtn', 'btnOver', 'bad')} for k, v in res.items()} | {'errs': e[:2]})
            c.close()
        b.close()
    if srv:
        srv.shutdown()

    # ── LIVE only: small HEAD sample of real B2 URLs (Class B — explicit) ──
    if live and head_sample > 0:
        probes = ['vc6-health-40-ex.mp3', 'vc6-health-41.mp3', 'vc6-people-06.mp3', 'vc7-daily-06.mp3', 'vc7-beauty-27.mp3', 'vc7-beauty-27-ex.mp3'][:head_sample]
        oks = []
        for name in probes:
            url = B2_BASE + name
            req = urllib.request.Request(url, method='HEAD', headers={'Origin': 'https://jp.malpop.com'})
            try:
                with urllib.request.urlopen(req, timeout=20) as r:
                    cl = int(r.headers.get('Content-Length', '0'))
                    ct = r.headers.get('Content-Type', '')
                    acao = r.headers.get('Access-Control-Allow-Origin', '')
                    lp = next((os.path.join(d, name) for d in OUT_DIRS if os.path.exists(os.path.join(d, name))), None)
                    want = os.path.getsize(lp) if lp else None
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
        f.write('MalPop Japanese — B2 PRO MP3 QA (16,514 clips · japanese/audio/b2/) · %s · %s\n' % (tag, time.strftime('%Y-%m-%d %H:%M:%S')))
        if not live:
            f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted in-browser and served from the local work-*/out dirs)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()
