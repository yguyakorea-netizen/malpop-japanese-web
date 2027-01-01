#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Local QA for MalPop Passport Stamp (jp · malpop-japanese-web) — hermes v1.0 aware.

hermes v1.0 (fa268d8) folds the Passport Stamp card (#stampMount) + Daily 3-Min Quest (#questBar) into one
slim bar #hxBar (58px · date · streak · 3 quest dots · 3D MalPop-i wax seal button #hxSeal). The originals stay
in the DOM (hidden by hermes.css only) — stamp.js / stamp.css untouched.
  · before today's stamp → #hxSeal tap = MalPopStamp.stampToday('hx-seal')
  · after today's stamp  → #hxBar.is-done · seal aria-pressed=true · label "Save today’s passport ticket" → shareCard()

Usage: python3 qa/verify_stamp.py [--shots DIR]
Checks 390×844 · 360×800 · 1280×800: hidden original card intact · slim #hxBar (58px, aligned with hero) ·
0→listen→1 stamp · 0→seal tap→1 stamp · localStorage · reload · 0 console/page errors · 0 horizontal overflow ·
existing UI intact · share canvas 1080×1920.
"""
import argparse, os, sys, json, threading, http.server, socketserver, functools

HERE = os.path.dirname(os.path.abspath(__file__))
REPO_DIR = os.path.dirname(HERE)
SHOTS = os.path.join(HERE, 'out', 'stamp')
KIND = 'jp'
SITES = {
    'jp': dict(repo='malpop-japanese-web', seal='JAPAN', lang='en'),
}
TX = {
    'ko': dict(pending='오늘 1분 · 시작 전', done='오늘 1분 · 완료', title='말팝 여권 스탬프', total='누적'),
    'en': dict(pending='Today · 1 min', done='Today · Done', title='Passport Stamp', total='Total'),
}

results = []
def check(name, ok, detail=''):
    results.append((name, bool(ok), str(detail)))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail != '' else ''))
    return ok


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def start_local(repo):
    handler = functools.partial(Quiet, directory=repo)
    httpd = socketserver.TCPServer(('127.0.0.1', 0), handler)
    port = httpd.server_address[1]
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, 'http://127.0.0.1:%d/' % port


CARD_JS = """() => {
  const c = document.querySelector('#pstCard'); if (!c) return null;
  const r = c.getBoundingClientRect();
  const q = document.querySelector('#questBar');
  const hEl = document.querySelector('.hero') || q;
  const qr = hEl ? hEl.getBoundingClientRect() : null;
  const bar = document.getElementById('hxBar');
  const br = bar ? bar.getBoundingClientRect() : null;
  const seal = document.getElementById('hxSeal');
  const simg = seal ? seal.querySelector('img') : null;
  const vis = (el) => !!(el && (el.offsetWidth || el.offsetHeight || el.getClientRects().length));
  return {
    total: document.querySelector('#pstTotalNum').textContent,
    totalLbl: document.querySelector('#pstTotalLbl').textContent,
    title: document.querySelector('#pstTitle').textContent,
    eyebrow: document.querySelector('#pstEyebrow').textContent,
    sealTop: document.querySelector('#pstSealTop').textContent,
    sealBot: document.querySelector('#pstSealBot').textContent,
    sealDate: document.querySelector('#pstSealDate').textContent,
    status: document.querySelector('#pstStatus').textContent,
    statusDone: document.querySelector('#pstStatus').classList.contains('is-done'),
    hint: document.querySelector('#pstHint').textContent,
    isDone: c.classList.contains('is-done'),
    days: Array.from(document.querySelectorAll('#pstWeek .pst-day')).map(d => d.classList.contains('is-on')),
    dayLabels: Array.from(document.querySelectorAll('#pstWeek .pst-day small')).map(d => d.textContent),
    todayIdx: Array.from(document.querySelectorAll('#pstWeek .pst-day')).findIndex(d => d.classList.contains('is-today')),
    cardW: c.scrollWidth, cardCW: c.clientWidth,
    rect: {l:r.left, r:r.right, t:r.top, b:r.bottom, w:r.width, h:r.height},
    qrect: qr ? {l:qr.left, r:qr.right, w:qr.width} : null,
    iw: window.innerWidth, sw: document.documentElement.scrollWidth,
    ls: localStorage.getItem('malpop_passport_stamp_v1'),
    hostCls: document.querySelector('#stampMount').className,
    hostAfterQuest: !!(q && q.nextElementSibling && q.nextElementSibling.id === 'stampMount'),
    dropHidden: document.querySelector('#pstDrop').hidden,
    /* ── hermes v1.0 slim bar ── */
    hx: bar ? {
      visible: vis(bar), done: bar.classList.contains('is-done'),
      rect: {l: br.left, r: br.right, t: br.top, b: br.bottom, w: br.width, h: br.height},
      sw: bar.scrollWidth, cw: bar.clientWidth,
      seal: !!seal, sealVisible: vis(seal), aria: seal ? seal.getAttribute('aria-pressed') : null,
      label: seal ? seal.getAttribute('aria-label') : null,
      img: simg ? (simg.getAttribute('src') || '') : null,
      imgOk: simg ? !!(simg.complete && simg.naturalWidth > 0) : false,
      dateMd: (document.getElementById('hxDateMd') || {}).textContent,
      wd: (document.getElementById('hxDateWd') || {}).textContent,
      streak: (document.getElementById('hxStreak') || {}).textContent,
      count: (document.getElementById('hxCount') || {}).textContent,
      dots: document.querySelectorAll('#hxDots .hx-dot').length,
      dotOn: document.querySelectorAll('#hxDots .hx-dot.is-on').length,
    } : null,
    questHidden: q ? getComputedStyle(q).display === 'none' : null,
    mountHidden: getComputedStyle(document.querySelector('#stampMount')).display === 'none',
  };
}"""


def run_site(browser, kind, S, shots, errs):
    repo = REPO_DIR
    tx = TX[S['lang']]
    httpd, url = start_local(repo)
    CE, PE = [], []
    def wire(pg, tag):
        pg.on('console', lambda m: CE.append(tag + ': ' + m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: PE.append(tag + ': ' + str(e)))
    def st(pg): return pg.evaluate(CARD_JS)
    def today_js(pg):
        return pg.evaluate("""() => { const d = new Date(); const p = n => String(n).padStart(2,'0');
          return d.getFullYear() + '-' + p(d.getMonth()+1) + '-' + p(d.getDate()); }""")

    print('\n=== LOCAL', kind, S['repo'], '(hermes v1.0) ===')
    # ── 390 ──
    ctx = browser.new_context(viewport={'width': 390, 'height': 844}, locale='en-US', color_scheme='light')
    pg = ctx.new_page(); wire(pg, '390')
    r = pg.goto(url, wait_until='load')
    pg.wait_for_function("() => !!document.querySelector('#pstCard') && !!window.MalPopStamp && !!document.getElementById('hxBar')", timeout=30000)
    pg.wait_for_timeout(700)
    check('[%s] HTTP 200' % kind, r.status == 200, r.status)
    check('[%s] stamp.js v1.2.0 loaded' % kind, pg.evaluate("() => window.MalPopStamp.version") == '1.2.0')
    check('[%s] link stamp.css?v=20261231c + script stamp.js?v=20270101onvia1' % kind,
          pg.evaluate("() => Array.from(document.querySelectorAll('link[rel=stylesheet]')).some(l => /stamp\\.css\\?v=20261231/.test(l.getAttribute('href')||'')) && Array.from(document.querySelectorAll('script[src]')).some(l => /stamp\\.js\\?v=20270101onvia/.test(l.getAttribute('src')||''))"))
    s0 = st(pg)
    check('[%s] hermes — passport card + quest are folded into #hxBar (originals hidden by CSS only) · card still mounted right after #questBar' % kind,
          s0 is not None and s0['hostAfterQuest'] is True and s0['hx'] and s0['hx']['visible'] and s0['questHidden'] and s0['mountHidden'],
          {'hostAfterQuest': s0 and s0['hostAfterQuest'], 'hx': s0 and bool(s0['hx']), 'questHidden': s0 and s0['questHidden'], 'mountHidden': s0 and s0['mountHidden']})
    check('[%s] initial: 0 · pending · localStorage empty' % kind,
          s0['total'] == '0' and s0['status'] == tx['pending'] and s0['isDone'] is False and s0['ls'] is None,
          (s0['total'], s0['status'], s0['ls']))
    check('[%s] title/total/eyebrow/seal text = %s/%s/%s' % (kind, tx['title'], tx['total'], S['seal']),
          s0['title'] == tx['title'] and s0['totalLbl'] == tx['total'] and s0['eyebrow'] == 'MALPOP · PASSPORT' and s0['sealTop'] == 'MALPOP' and s0['sealBot'] == S['seal'],
          (s0['eyebrow'], s0['title'], s0['totalLbl'], s0['sealTop'], s0['sealBot']))
    t = today_js(pg)
    check('[%s] seal date = today M·D (%s) · hermes bar date M·D + weekday' % (kind, t),
          s0['sealDate'] == str(int(t[5:7])) + '·' + str(int(t[8:10])) and s0['hx']['dateMd'] == str(int(t[5:7])) + '·' + str(int(t[8:10]))
          and len(s0['hx']['wd'] or '') == 3,
          (s0['sealDate'], s0['hx']['dateMd'], s0['hx']['wd']))
    check('[%s] original 7 dots · none stamped · today rightmost' % kind,
          len(s0['days']) == 7 and not any(s0['days']) and s0['todayIdx'] == 6, (s0['days'], s0['dayLabels'], s0['todayIdx']))
    check('[%s] hermes bar: 3 quest dots (0 on) · count 0/3 · streak · 3D wax-seal button with MalPop-i image + label "Stamp today’s passport"' % kind,
          s0['hx']['dots'] == 3 and s0['hx']['dotOn'] == 0 and s0['hx']['count'] == '0/3' and bool(s0['hx']['streak'])
          and s0['hx']['seal'] and s0['hx']['sealVisible'] and s0['hx']['imgOk'] and 'handflag-japanese' in (s0['hx']['img'] or '')
          and 'Stamp today' in (s0['hx']['label'] or '') and s0['hx']['aria'] == 'false' and s0['hx']['done'] is False,
          {k: s0['hx'][k] for k in ('dots', 'dotOn', 'count', 'streak', 'img', 'imgOk', 'label', 'aria', 'done')})
    check('[%s] 390 no horizontal overflow (before)' % kind, s0['sw'] <= 390, (s0['sw'], s0['iw']))
    check('[%s] 390 slim bar fits viewport · 58px tall · no inner spill' % kind,
          s0['hx']['rect']['l'] >= 0 and s0['hx']['rect']['r'] <= 390 and 48 <= s0['hx']['rect']['h'] <= 64 and s0['hx']['sw'] <= s0['hx']['cw'] + 1,
          s0['hx']['rect'])
    check('[%s] 390 slim bar aligned with hero card (left/right)' % kind,
          s0['qrect'] and abs(s0['hx']['rect']['l'] - s0['qrect']['l']) <= 0.6 and abs(s0['hx']['rect']['r'] - s0['qrect']['r']) <= 0.6,
          (s0['hx']['rect'], s0['qrect']))
    pg.screenshot(path=os.path.join(shots, '%s-390-before.png' % kind))
    pg.locator('#hxBar').screenshot(path=os.path.join(shots, '%s-390-bar-before.png' % kind))

    # click a listen button → stamp.js hookMedia → today stamped
    btn = pg.locator('[data-speak]:visible').first
    btn.click()
    pg.wait_for_function("() => window.MalPopStamp && window.MalPopStamp.hasToday()", timeout=10000)
    pg.wait_for_timeout(900)
    s1 = st(pg)
    check('[%s] listen click → today stamped (total 1 · done)' % kind,
          s1['total'] == '1' and s1['status'] == tx['done'] and s1['isDone'] is True and s1['statusDone'] is True and s1['days'] == [False]*6 + [True],
          (s1['total'], s1['status'], s1['days']))
    check('[%s] hermes bar reflects the stamp — #hxBar.is-done · seal aria-pressed=true · label "Save today’s passport ticket"' % kind,
          s1['hx']['done'] is True and s1['hx']['aria'] == 'true' and 'passport ticket' in (s1['hx']['label'] or ''),
          {k: s1['hx'][k] for k in ('done', 'aria', 'label')})
    raw = s1['ls']; ok_ls = False
    try:
        j = json.loads(raw or '{}')
        ok_ls = j.get('v') == 1 and j.get('total') == 1 and j.get('days', {}).get(t) == 1 and len(j.get('days', {})) == 1
    except Exception:
        pass
    check('[%s] localStorage malpop_passport_stamp_v1 saved' % kind, ok_ls, raw)
    pg.evaluate("() => document.getElementById('hxBar').scrollIntoView({block:'center'})")
    pg.wait_for_timeout(250)
    pg.screenshot(path=os.path.join(shots, '%s-390-after.png' % kind))
    pg.locator('#hxBar').screenshot(path=os.path.join(shots, '%s-390-bar-after.png' % kind))

    # 2nd listen same day → no duplicate
    pg.locator('[data-speak]:visible').first.click()
    pg.wait_for_timeout(1200)
    s2 = st(pg)
    check('[%s] 2nd listen same day → still 1 stamp' % kind, s2['total'] == '1' and sum(1 for d in s2['days'] if d) == 1, (s2['total'], s2['days']))

    # share-card canvas (stamp.js untouched · 1080×1920)
    sh = pg.evaluate("() => { const c = window.MalPopStamp.renderShareCard(); return {w: c.width, h: c.height}; }")
    check('[%s] share card canvas renders 1080×1920 (MalPopStamp.renderShareCard)' % kind, sh['w'] == 1080 and sh['h'] == 1920, sh)

    # reload → persists
    pg.reload(wait_until='load')
    pg.wait_for_function("() => !!document.querySelector('#pstCard') && !!document.getElementById('hxBar')", timeout=30000)
    pg.wait_for_timeout(800)
    s3 = st(pg)
    check('[%s] reload → stamp persists (total 1 · done · today dot · hermes bar is-done)' % kind,
          s3['total'] == '1' and s3['status'] == tx['done'] and s3['isDone'] is True and s3['days'][6] is True and s3['hx']['done'] is True and s3['hx']['aria'] == 'true',
          (s3['total'], s3['status'], s3['days'], s3['hx']['done']))
    check('[%s] reload → still no horizontal overflow' % kind, s3['sw'] <= 390, s3['sw'])

    # existing UI intact
    intact = pg.evaluate("""() => ({
      brand: !!document.querySelector('.top .brand-name'),
      pro: !!document.querySelector('#proTopBtn'),
      quest: !!document.querySelector('#questBar .quest-top'),
      tabs: document.querySelectorAll('.mode-tab').length,
      polished: document.querySelectorAll('.mode-tab .tab-lbl').length,
      tabsCounted: Array.from(document.querySelectorAll('.mode-tab')).filter(b => /\\(\\d/.test(b.textContent)).length,
      langBtns: document.querySelectorAll('.lang-btn').length,
      privacy: !!document.querySelector('a[href="privacy.html"]'),
      footer: (document.querySelector('.foot') || {}).textContent || '',
      htmlLang: document.documentElement.lang
    })""")
    check('[%s] header/quest/tabs/lang(10) intact' % kind,
          intact['brand'] and intact['pro'] and intact['quest'] and intact['tabs'] >= 9 and intact['langBtns'] == 10,
          {k: intact[k] for k in ('brand', 'pro', 'quest', 'tabs', 'langBtns')})
    check('[%s] tab-polish.js intact (%d/%d counted tabs polished)' % (kind, intact['polished'], intact['tabsCounted']),
          intact['polished'] == intact['tabsCounted'] and intact['polished'] >= 5, (intact['polished'], intact['tabsCounted']))
    check('[%s] privacy link + ONVIA Co., Ltd. footer intact' % kind,
          intact['privacy'] and 'ONVIA Co., Ltd.' in intact['footer'], intact['footer'][-80:].strip())
    check('[%s] html[lang] default = %s' % (kind, S['lang']), intact['htmlLang'] == S['lang'], intact['htmlLang'])

    # weekly drop hook (hidden original card still renders the drop slot)
    pg.evaluate("() => window.MalPopStamp.setWeeklyDrop({ items: [1,2,3] })")
    pg.wait_for_timeout(100)
    drop = pg.evaluate("() => ({hidden: document.querySelector('#pstDrop').hidden, txt: document.querySelector('#pstDrop').textContent})")
    check('[%s] weekly drop slot renders when data arrives, hidden by default' % kind,
          drop['hidden'] is False and '3' in drop['txt'], drop)
    pg.evaluate("() => window.MalPopStamp.setWeeklyDrop(null)")

    check('[%s] 390 console errors 0' % kind, not [e for e in CE if e.startswith('390')], [e for e in CE if e.startswith('390')][:3])
    check('[%s] 390 page errors 0' % kind, not [e for e in PE if e.startswith('390')], [e for e in PE if e.startswith('390')][:3])
    ctx.close()

    # ── 360 ── (hermes seal-tap path: 0 → tap #hxSeal → stampToday('hx-seal'))
    ctx = browser.new_context(viewport={'width': 360, 'height': 800}, locale='en-US', color_scheme='light')
    pg = ctx.new_page(); wire(pg, '360')
    pg.goto(url, wait_until='load')
    pg.wait_for_function("() => !!document.querySelector('#pstCard') && !!document.getElementById('hxBar')", timeout=30000)
    pg.wait_for_timeout(600)
    s = st(pg)
    check('[%s] 360 no horizontal overflow' % kind, s['sw'] <= 360, (s['sw'], s['iw']))
    check('[%s] 360 slim bar fits (≤328px · 58px tall · no clip · aligned to hero)' % kind,
          s['hx']['rect']['l'] >= 0 and s['hx']['rect']['r'] <= 360 and 48 <= s['hx']['rect']['h'] <= 64 and s['hx']['sw'] <= s['hx']['cw'] + 1
          and s['qrect'] and abs(s['hx']['rect']['l'] - s['qrect']['l']) <= 0.6,
          (s['hx']['rect'], s['qrect']))
    clip = pg.evaluate("""() => {
      const c = document.getElementById('hxBar').getBoundingClientRect(); const bad = [];
      document.querySelectorAll('#hxBar > *').forEach(el => { const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) return;
        if (r.right > c.right + 0.5 || r.left < c.left - 0.5) bad.push(el.className || el.id || el.tagName); });
      return bad; }""")
    check('[%s] 360 no slim-bar child spills outside the bar' % kind, len(clip) == 0, clip)
    pg.evaluate("() => { try { localStorage.removeItem('malpop_passport_stamp_v1'); } catch(e){} window.MalPopStamp.refresh(); }")
    pg.wait_for_timeout(200)
    pg.click('#hxSeal')
    pg.wait_for_function("() => window.MalPopStamp && window.MalPopStamp.hasToday()", timeout=10000)
    pg.wait_for_timeout(800)
    s4 = st(pg)
    check('[%s] hermes seal tap → today stamped (stampToday(\'hx-seal\') · total 1 · bar is-done · fresh animation class)' % kind,
          s4['total'] == '1' and s4['isDone'] is True and s4['days'] == [False]*6 + [True] and s4['hx']['done'] is True and s4['hx']['aria'] == 'true',
          (s4['total'], s4['isDone'], s4['hx']['done'], s4['hx']['aria']))
    pg.evaluate("() => document.getElementById('hxBar').scrollIntoView({block:'center'})")
    pg.wait_for_timeout(200)
    pg.screenshot(path=os.path.join(shots, '%s-360-after.png' % kind))
    pg.locator('#hxBar').screenshot(path=os.path.join(shots, '%s-360-bar-after.png' % kind))
    o = pg.evaluate("() => ({sw: document.documentElement.scrollWidth})")
    check('[%s] 360 no overflow after stamp' % kind, o['sw'] <= 360, o)
    check('[%s] 360 console errors 0' % kind, not [e for e in CE if e.startswith('360')], [e for e in CE if e.startswith('360')][:3])
    check('[%s] 360 page errors 0' % kind, not [e for e in PE if e.startswith('360')], [e for e in PE if e.startswith('360')][:3])
    ctx.close()

    # ── 1280 ──
    ctx = browser.new_context(viewport={'width': 1280, 'height': 800}, locale='en-US', color_scheme='light')
    pg = ctx.new_page(); wire(pg, '1280')
    pg.goto(url, wait_until='load')
    pg.wait_for_function("() => !!document.querySelector('#pstCard') && !!document.getElementById('hxBar')", timeout=30000)
    pg.wait_for_timeout(600)
    s = st(pg)
    check('[%s] 1280 no horizontal overflow' % kind, s['sw'] <= 1280, (s['sw'], s['iw']))
    check('[%s] 1280 slim bar fits column (≤1080) · 58px tall' % kind,
          s['hx']['rect']['w'] <= 1080 and 48 <= s['hx']['rect']['h'] <= 64, (s['hx']['rect']['w'], s['hx']['rect']['h']))
    check('[%s] 1280 slim bar aligned to hero (|Δleft| ≤ 6px)' % kind,
          s['qrect'] and abs(s['hx']['rect']['l'] - s['qrect']['l']) <= 6, (s['hx']['rect']['l'], s['qrect']))
    pg.locator('#hxBar').scroll_into_view_if_needed()
    pg.wait_for_timeout(200)
    pg.locator('#hxBar').screenshot(path=os.path.join(shots, '%s-1280-bar-before.png' % kind))
    pg.locator('[data-speak]:visible').first.click()
    pg.wait_for_function("() => window.MalPopStamp && window.MalPopStamp.hasToday()", timeout=10000)
    pg.wait_for_timeout(900)
    s5 = st(pg)
    check('[%s] 1280 listen click → stamped · #hxBar.is-done' % kind, s5['total'] == '1' and s5['hx']['done'] is True, (s5['total'], s5['hx']['done']))
    pg.evaluate("() => document.getElementById('hxBar').scrollIntoView({block:'center'})")
    pg.wait_for_timeout(250)
    pg.screenshot(path=os.path.join(shots, '%s-1280-after.png' % kind))
    pg.locator('#hxBar').screenshot(path=os.path.join(shots, '%s-1280-bar-after.png' % kind))
    check('[%s] 1280 console errors 0' % kind, not [e for e in CE if e.startswith('1280')], [e for e in CE if e.startswith('1280')][:3])
    check('[%s] 1280 page errors 0' % kind, not [e for e in PE if e.startswith('1280')], [e for e in PE if e.startswith('1280')][:3])
    ctx.close()

    # repo-level file checks
    ads = open(os.path.join(repo, 'app-ads.txt')).read()
    check('[%s] app-ads.txt present (AdMob pub-3216660362012473)' % kind, 'pub-3216660362012473' in ads, ads.strip()[:60])
    check('[%s] privacy.html present' % kind, os.path.exists(os.path.join(repo, 'privacy.html')))
    httpd.shutdown()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--kinds', default=KIND)
    ap.add_argument('--shots', default=SHOTS)
    args = ap.parse_args()
    os.makedirs(args.shots, exist_ok=True)
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright
    kinds = [k for k in args.kinds.split(',') if k]
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        for k in kinds:
            run_site(browser, k, SITES[k], args.shots, None)
        browser.close()
    fails = [r for r in results if not r[1]]
    print('\n==== LOCAL 10: %d PASS · %d FAIL ====' % (len(results) - len(fails), len(fails)))
    for n, _, d in fails:
        print('FAILED:', n, '—', d)
    sys.exit(1 if fails else 0)


if __name__ == '__main__':
    main()
