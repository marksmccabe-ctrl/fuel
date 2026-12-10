// node q105.test.mjs <null.html> [main null.html]   (cd into this folder first) -- item 105: Races, the share card.
// Every numbered point, QA line and decision (QUEUE.md item 105; DECISIONS.md "Item 105", Build):
//   cache    sw.js CACHE = APP_BUILD = fred-shell-v129 or later; the fred world bundle (both blocks) byte for byte main's (v9 unchanged)
//   button   105.1, where: a Share button (#rdShare, "Share image", a real button) on the race detail of every race whose race site
//            shows (rwWin: kitr3, kitr5, kitr7 a PR, kitr6 a place 1-3; a win the spreadsheet importer brought in, source csv: sharing
//            is the rider's own act), none for a race with neither (kitr1, kitr2, kitr4), a race to come (kitr8) or a podium with no
//            finish time; always with the site (#rdWin) and never without it; its place: right after the hero (the site the hero's
//            last part), before the Wins card, never over the arch, the banner or the figures; item 104's site keeps its place and
//            size (the hero and #rdWin laid out exactly as on main's page); a 44 px target, inside the screen and seen (nothing over
//            it) at 390 px (100% and 150%), 320 px / 200%, 430 px / 200%, the run's side and the computer layout's 760 px dialog;
//            titles only (the detail says what main's says plus the button's label); print hides it; forced colours keep it a
//            button with an edge
//   card     105.1, the card (Chromium): a tap shares one File, image/png, fred-race-2026-06-07.png (the race's date only), a 1080 x
//            1080 PNG; the share passes files only (no title, no text); what it draws (the canvas's own calls): the race's name, what
//            it won and its time as the banner says them (#rdWin), the date and "fred", each inside the card, in the app's --font, no
//            other word; two images only, each a data: SVG with xmlns and no var(), the rider exactly riderOutfit(rider, [], the medal,
//            both arms up) and fred exactly bird({champ:true}) through FW.plain, sized to their boxes on the art's foot (item 104's
//            figures, rwFig); no friend, no Coach Ashley, no scene drawn for it; no red but coral (none of the four reds near any
//            pixel); a long name wraps inside the card (three lines), the longest banner its parts over the time; the user's rider
//            (RIDER99) theirs, the default rider else; the same bytes with Show the crew off, Reduce Motion off, Animate the world off,
//            on the run's side, on the computer layout, at 320 px / 200%, on Dec 24 and on the race's own date (no holiday look)
//   pixels   the QA's pixel test (Chromium and WebKit, the default rider and RIDER99): the PNG against the same figures' live SVG (fresh
//            rwFig strings in the page, the page's CSS, Reduce Motion, DPR 1) laid on the card drawn without its figures at the same
//            boxes: inside the boxes at most 0.35% of pixels differ by more than 16, at most 150 by more than 48, none by more than
//            110 (measured 0.11-0.20%, 1-37 and 53-59); outside them none by more than 16
//   share    the share sheet and the download (decided): share called once per tap with the PNG where canShare takes it; a second tap
//            while the card is made or shared makes nothing more (one make, one share), a later tap shares the kept card at once; a
//            cancel (AbortError) shows nothing (no download, no toast, no error) and the button works again; NotAllowedError (or any
//            other refusal) downloads it; canShare false, or no navigator.share (Chromium's headless shell): a download named
//            fred-race-2026-06-07.png whose bytes are the PNG the share hands over, its blob: URL revoked after; the tap's activation
//            still on when share() is called, and how long after the click (Chromium 1x and 6x, WebKit; logged); WebKit: share and
//            download
//   offline  Chromium: the app served by its own service worker (sw.js, registered at a local http origin; the app registers it only on
//            https), the context offline, reloaded: the card made and shared (the stub) and downloaded, no request leaving the page
//            during either; WebKit (its setOffline breaks blob: loads in Playwright): every request aborted and navigator.onLine
//            false: the card made, shared and downloaded
//   motion   nothing of the card in the detail's first render or while its site plays (no make until the tap); the site plays once
//            with the button there (its figures move, the race's mark spent), a tap while it moves changes neither its motion nor its
//            mark; the tap mounts nothing (no fwMount call), adds no drawing, image or canvas to the page (only the download's <a>,
//            gone at once) and leaves nothing running; fred once on screen and in the page before and after it
//   budgets  the button adds no FW nodes and no running animation (the race detail on main's page and this one, at rest and after a
//            play, 390 px and the computer layout, the ride's and the run's side); the card at 6x (Chromium): its time (median of 5,
//            logged), no long task over 50 ms in it (read again on a busy host), no FW insert on the page while it is made
//   copy     nothing new saved, synced or reported: every localStorage key the same before and after a share and a download, the
//            troubleshooting copy and a backup the same (their times aside), the privacy note exactly main's
//   main     (with [main null.html]) main 26db949 (and any main before item 105): no Share button on a win's detail (kitr7), no
//            share card in its code; main with any part of item 105 (the .sc-btn rule, #rdShare, scMake) must have the button on kitr7's
//            detail sharing a 1080 px PNG named for the race's date, none on kitr1's
// Q105_ONLY=section,section runs some sections.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { chromium, webkit } from 'playwright';
import { checker, open, reload } from '../lib/open.mjs';
import { settle, seedStorage, RIDER99 } from '../lib/screens.mjs';

const PAGE = path.resolve(process.argv[2] || '../../fred105/null.html'), MAIN = process.argv[3] ? path.resolve(process.argv[3]) : path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../fred/null.html');
const ONLY = (process.env.Q105_ONLY || '').split(',').filter(Boolean);
const HERE = path.dirname(new URL(import.meta.url).pathname);
const REPO = process.env.Q105_REPO || path.resolve(HERE, '../../wt-q105');
const C = checker('q105 '), ok = C.ok, ERRS = [];
const SRC = fs.readFileSync(PAGE, 'utf8');
/* item 105 in a page: any one of its parts */
const has105 = s => s.includes('.sc-btn') || s.includes('id="rdShare"') || /\n(async )?function scMake\(/.test(s);
const HAS = has105(SRC) && /\nasync function scMake\(/.test(SRC);
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function until(fn, ms = 15000, step = 100) { const t = Date.now(); let v; while (Date.now() - t < ms) { try { v = await fn(); } catch (e) { v = null; } if (v) return v; await sleep(step); } return v; }
const J = v => JSON.stringify(v);
const browser = await chromium.launch(); let wk = null; const WK = async () => wk || (wk = await webkit.launch());

// the hooked copy: the app's own state handed out; scMake and fwMount counted (a make, an insert on the page)
const HOOK = "\nObject.defineProperty(window,'__q105',{configurable:true,get(){ return {SC, scMake, scText, scLay, scName, rwWin, rwLabels, riderNow, getRace, upsertRace, rfWins, openRaceDetail, rdClose, RW_KEY, dbgDump, backupData, rfDateLong, get races(){ return races; }, get settings(){ return settings; }, rwFig(c, r){ return rwFig(c, r); }, setFig(f){ const o=rwFig; rwFig=f; return o; }}; }});\n"
  + "{ const m0=scMake; scMake=function(){ window.__q105m=(window.__q105m||0)+1; return m0.apply(this, arguments); }; }\n"
  + "{ const f0=fwMount; fwMount=function(){ window.__q105fw=(window.__q105fw||0)+1; return f0.apply(this, arguments); }; }\n";
function hooked(page, name) { const src = fs.readFileSync(page, 'utf8'), k = src.indexOf("\n'use strict';\n"); if (k < 0) throw new Error("no 'use strict' line in " + page);
  const d = path.join(path.dirname(page), 'q105h'); fs.mkdirSync(d, { recursive: true }); const f = path.join(d, name); fs.writeFileSync(f, src.slice(0, k + "\n'use strict';".length) + HOOK + src.slice(k + "\n'use strict';".length)); return f; }
const HOOKED = HAS ? hooked(PAGE, 'null.html') : PAGE;

// in every page: navigator.share / canShare stood in for (mode: ok, abort, notallowed, slow, cannot (canShare false), none (no share at
// all), native (left as the engine has it)); each call recorded (its keys, files, the File's bytes, the tap's activation, ms since the
// click); the toast's words; the card's canvas calls (fillText, drawImage on a 1080 x 1080 canvas); canvases made; nodes the page gains
const STUB = mode => {
  const S = window.__sh = { mode, calls: [], t0: 0, toast: [], ft: [], di: [], cv: 0, added: [] };
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#rdShare')) S.t0 = performance.now(); }, true);
  const ce = Document.prototype.createElement; Document.prototype.createElement = function (t) { if (String(t).toLowerCase() === 'canvas') S.cv++; return ce.apply(this, arguments); };
  const ft = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function (t, x, y) { if (this.canvas.width === 1080 && this.canvas.height === 1080) S.ft.push({ t: String(t), x, y, w: this.measureText(t).width, align: this.textAlign, font: this.font }); return ft.apply(this, arguments); };
  const di = CanvasRenderingContext2D.prototype.drawImage; CanvasRenderingContext2D.prototype.drawImage = function (img) { if (this.canvas.width === 1080 && this.canvas.height === 1080) S.di.push({ src: img && img.src || '', a: [].slice.call(arguments, 1) }); return di.apply(this, arguments); };
  document.addEventListener('DOMContentLoaded', () => { const t = document.getElementById('toast'); if (t) new MutationObserver(() => { if (t.classList.contains('show')) S.toast.push(t.textContent); }).observe(t, { attributes: true, childList: true, characterData: true, subtree: true });
    new MutationObserver(rs => rs.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1 && (n.matches('canvas, img, svg, a[download]') || n.querySelector('canvas, img, a[download]'))) S.added.push(n.tagName + (n.closest && n.closest('.rd-modal') ? '@detail' : '') + (n.matches('a[download]') ? ':' + n.getAttribute('download') : '')); }))).observe(document.documentElement, { childList: true, subtree: true }); });
  if (mode === 'native') return;
  const P = Navigator.prototype, def = (k, v) => Object.defineProperty(P, k, { configurable: true, writable: true, value: v });
  if (mode === 'none') { def('share', undefined); def('canShare', undefined); return; }
  def('canShare', d => S.mode !== 'cannot' && !!(d && d.files && d.files.length && [...d.files].every(f => f instanceof File && f.type === 'image/png')));
  def('share', async function (d) { const t = performance.now(), f = (d && d.files) || [], rec = { dt: S.t0 ? Math.round(t - S.t0) : null, act: navigator.userActivation ? navigator.userActivation.isActive : null, keys: Object.keys(d || {}).sort(), n: f.length, name: f[0] && f[0].name, type: f[0] && f[0].type, size: f[0] && f[0].size, file: f[0] instanceof File, url: null };
    S.calls.push(rec); if (f[0]) rec.url = await new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(f[0]); });
    if (S.mode === 'slow') await new Promise(r => setTimeout(r, 800));
    if (S.mode === 'abort') throw new DOMException('Share canceled', 'AbortError'); if (S.mode === 'notallowed') throw new DOMException('Not allowed', 'NotAllowedError'); });
};

const NOW = '2026-10-29T15:00:00-07:00';
const SEED = await seedStorage({ seed: 'races' }, PAGE), RSET = SEED.__settings; delete SEED.__settings; /* the kit's races: kitr1-7 done, kitr8 to come */
const FRESH = { 'bluebird.raceSite.v1': { since: '2026-01-01T00:00:00.000Z', done: {} } }; /* this device's mark began before kitr6 and kitr7 were saved */
const quiet = e => !/Not allowed to load local resource|Failed to load resource|net::ERR/.test(e); /* (WebKit on file:// refuses the page's own fonts and icons: main's too) */
/* the page opened with the stub in place (it is added, then the page loaded again: open() seeds before the first load) */
async function openR(o = {}) {
  const x = await open(o.file || HOOKED, Object.assign({ athlete: 'A', browser: o.wk ? await WK() : browser, motion: false, repo: REPO, now: NOW, settle: 300 }, o, {
    settings: Object.assign({}, RSET, o.settings || {}), storage: Object.assign({}, SEED, FRESH, o.storage || {}), route: o.route || (() => null) }));
  await x.ctx.addInitScript(STUB, o.mode || 'ok'); await reload(x.p); await sleep(400);
  if (!o.noErrs) ERRS.push(x.errors); x.p.on('dialog', d => d.accept()); return x;
}
const tab = async (p, v) => { await p.click('nav.tabs button[data-view=' + v + ']'); await until(() => p.evaluate(v => document.getElementById('view-' + v).classList.contains('active'), v)); await settle(p, 150); };
const sport = async (p, s) => { await p.click('#sportBtn'); await p.click('#sportMenu [data-sport=' + s + ']'); await until(() => p.evaluate(s => document.documentElement.classList.contains('run-theme') === (s === 'run'), s)); await settle(p, 150); };
/* a race's detail opened from the Races list, its site drawn (n figures) where it has one */
async function race(p, id, n) {
  if (!(await p.evaluate(() => document.getElementById('view-races').classList.contains('active')))) await tab(p, 'races');
  await p.evaluate(id => document.querySelector('#raceList [data-race-open="' + id + '"]').click(), id);
  await until(() => p.evaluate(id => { const m = document.querySelector('.rd-modal'); return m && !m.hidden && !!document.querySelector('.rd-modal .rd-hero'); }, id), 8000);
  if (n) await until(() => p.evaluate(n => { const b = document.getElementById('rdWin'); return !!b && b.querySelectorAll('.rw-s svg').length === n; }, n), 15000);
  await sleep(200);
}
const back = async p => { await p.click('.rd-modal .rd-back'); await until(() => p.evaluate(() => document.querySelector('.rd-modal').hidden)); await sleep(150); };
const SH = p => p.evaluate(() => { const S = window.__sh; return { calls: S.calls.map(c => Object.assign({}, c, { url: undefined, len: c.url ? c.url.length : 0 })), toast: S.toast.slice(), cv: S.cv, added: S.added.slice(), makes: window.__q105m || 0, fw: window.__q105fw || 0 }; });
const lastUrl = p => p.evaluate(() => { const c = window.__sh.calls; return c.length ? c[c.length - 1].url : null; });
const tap = async (p, n = 1) => { const c0 = (await SH(p)).calls.length; await p.click('#rdShare'); return until(async () => { const s = await SH(p); return s.calls.length >= c0 + n && s.calls.slice(c0).every(c => c.len) ? s : null; }, 10000, 50); };
const b64 = u => Buffer.from(String(u).split(',')[1] || '', 'base64');
/* a PNG's size from its header */
const pngWH = b => b.length > 24 && b.slice(1, 4).toString() === 'PNG' ? [b.readUInt32BE(16), b.readUInt32BE(20)] : null;
/* the race's detail's button and site, laid out */
const geo = p => p.evaluate(() => { const b = document.getElementById('rdShare'), w = document.getElementById('rdWin'), h = document.querySelector('.rd-modal:not([hidden]) .rd-hero'), R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(v => Math.round(v * 10) / 10); };
  if (b) b.scrollIntoView({ block: 'nearest' }); const r = b ? b.getBoundingClientRect() : null, top = r ? document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) : null, sh = document.querySelector('.rd-modal .rd-shell');
  return { btn: R(b), site: R(w), hero: R(h), seen: !!(top && b && (top === b || b.contains(top))), vw: innerWidth, vh: innerHeight, text: b ? b.textContent.trim() : null, type: b ? b.type : null, tag: b ? b.tagName : null,
    after: !!(b && h && h.nextElementSibling === b.parentElement), beforeWins: !!(b && b.parentElement.nextElementSibling && /Wins/.test(b.parentElement.nextElementSibling.textContent || '')), siteInHero: !!(w && h && h.lastElementChild === w), shellRight: sh ? sh.getBoundingClientRect().right : innerWidth }; });
const overlaps = (a, b) => !!(a && b) && a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];

const sections = [];
const section = (name, fn) => sections.push([name, fn]);

/* ---------------------------------------------------------------- cache, bundle */
section('cache', async () => {
  const sw = fs.readFileSync(path.join(path.dirname(PAGE), 'sw.js'), 'utf8'), cache = (/const CACHE = '([^']+)'/.exec(sw) || [])[1], build = (/const APP_BUILD='([^']+)'/.exec(SRC) || [])[1], v = s => +((/v(\d+)$/.exec(s || '') || [])[1] || 0);
  ok(cache && cache === build && v(build) >= 129, 'cache: sw.js CACHE = APP_BUILD, v129 or later (' + build + ')', { cache, build });
  const blk = s => [(/<style id="fwCss">[\s\S]*?<\/style>/.exec(s) || [''])[0], (/<script id="fwJs">[\s\S]*?<\/script>/.exec(s) || [''])[0]], m = fs.readFileSync(MAIN, 'utf8'), a = blk(SRC), b = blk(m);
  ok(a[0].length > 1000 && a[1].length > 1000 && a[0] === b[0] && a[1] === b[1] && /fred world v9 start/.test(a[1]), 'cache: the fred world bundle, both blocks, byte for byte main’s (v9 unchanged)', { css: a[0] === b[0], js: a[1] === b[1] });
});

/* ---------------------------------------------------------------- the button: which races, where */
section('button', async () => {
  { const x = await openR(), p = x.p;
    /* more races, saved now: a win the spreadsheet importer brought in (source csv), a podium with no finish time */
    await p.evaluate(() => { const Q = window.__q105, k7 = Q.getRace('kitr7'); Q.upsertRace(Object.assign(JSON.parse(JSON.stringify(k7)), { id: 'csv1', date: '2026-09-20', name: 'Harvest 70.3', source: 'csv', wins: null, overall: Object.assign({}, k7.overall, { agPlace: 2, agFinishers: 90 }) }));
      Q.upsertRace({ id: 'nt1', date: '2026-09-27', name: 'No clock sprint', type: 'sprint', status: 'done', overall: { agPlace: 1, agFinishers: 30 } }); });
    const R = {}; for (const id of ['kitr1', 'kitr2', 'kitr3', 'kitr4', 'kitr5', 'kitr6', 'kitr7', 'kitr8', 'csv1', 'nt1']) { await race(p, id); R[id] = await p.evaluate(() => ({ btn: !!document.getElementById('rdShare'), site: !!document.getElementById('rdWin'), rows: document.querySelectorAll('.rd-modal .sc-row').length })); await back(p); }
    const want = { kitr1: 0, kitr2: 0, kitr3: 1, kitr4: 0, kitr5: 1, kitr6: 1, kitr7: 1, kitr8: 0, csv1: 1, nt1: 0 };
    ok(Object.keys(want).every(k => R[k].btn === !!want[k] && R[k].site === R[k].btn && R[k].rows === want[k]), 'button: on every race whose site shows (kitr3, kitr5, kitr7: a PR; kitr6: a place 1-3; an imported win, source csv) and on no other (a first race at a distance with no podium, a race to come, a podium with no finish time): always with the site, never without it', R);
    await x.close(); }
  /* its place, size and look at each width and text size, the ride's and the run's side; the site laid out as on main's page */
  const LOOKS = [['390', 390, 844, 1], ['390-150', 390, 844, 1.5], ['320-200', 320, 568, 2], ['430-200', 430, 932, 2], ['run', 390, 844, 1, 'run'], ['1280', 1280, 800, 1]];
  for (const [name, w, h, scale, sp] of LOOKS) {
    const G = []; for (const f of [HOOKED, MAIN]) { const x = await openR({ file: f, width: w, height: h, scale }), p = x.p; if (sp) await sport(p, sp); await race(p, 'kitr7', w >= 1100 ? 6 : 4); await settle(p, 200);
      const g = await geo(p), top = await p.evaluate(() => { const s = document.querySelector('.rd-modal .rd-shell'); s.scrollTop = 0; return 0; }); await sleep(100);
      g.atTop = await p.evaluate(() => { const w = document.getElementById('rdWin'), h = document.querySelector('.rd-modal .rd-hero'), R = e => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(v => Math.round(v * 10) / 10); }; return { site: R(w), hero: R(h) }; });
      g.text0 = await p.evaluate(() => { const b = document.querySelector('.rd-modal .rd-body').cloneNode(true); b.querySelectorAll('#rdShare').forEach(e => e.remove()); /* (the button only: anything else in its row is words the detail gained) */ return b.innerText.replace(/\s+/g, ' ').trim(); });
      G.push(g); await x.close(); }
    const [g, m] = G;
    ok(!!g.btn && g.tag === 'BUTTON' && g.type === 'button' && g.text === 'Share image' && g.btn[2] >= 44 && g.btn[3] >= 44 && g.seen && g.btn[0] >= 0 && g.btn[0] + g.btn[2] <= Math.min(g.vw, g.shellRight) + .5 && g.btn[1] >= 0 && g.btn[1] + g.btn[3] <= g.vh,
      `button: ${name}: “Share image”, a button, 44 px or more each way, inside the screen and seen (nothing over it)`, g);
    ok(g.after && g.beforeWins && g.siteInHero && !overlaps(g.btn, g.site) && !overlaps(g.btn, g.hero), `button: ${name}: right after the hero (the site its last part), before the Wins card: never over the arch, the banner or the figures`, { after: g.after, beforeWins: g.beforeWins, siteInHero: g.siteInHero, btn: g.btn, site: g.site, hero: g.hero });
    ok(!m.btn && J(g.atTop) === J(m.atTop), `button: ${name}: item 104’s site keeps its place and size (the hero and #rdWin laid out exactly as on main’s page)`, { mine: g.atTop, main: m.atTop });
    ok(g.text0 === m.text0, `button: ${name}: titles only: the detail says exactly what main’s says, the button’s label aside`, { mine: g.text0.slice(0, 200), main: m.text0.slice(0, 200) });
  }
  /* print and forced colours */
  { const x = await openR(), p = x.p; await race(p, 'kitr7', 4);
    await p.emulateMedia({ media: 'print' }); const pr = await p.evaluate(() => { const r = document.querySelector('.sc-row'), b = document.getElementById('rdShare'); return { row: getComputedStyle(r).display, rects: b.getClientRects().length }; }); await p.emulateMedia({ media: 'screen' });
    ok(pr.row === 'none' && pr.rects === 0, 'button: print hides it', pr);
    await p.emulateMedia({ forcedColors: 'active' }); await sleep(200); const fc = await p.evaluate(() => { const b = document.getElementById('rdShare'), c = getComputedStyle(b), r = b.getBoundingClientRect(); return { fc: matchMedia('(forced-colors: active)').matches, disp: c.display, vis: c.visibility, bw: parseFloat(c.borderTopWidth), bs: c.borderTopStyle, bl: parseFloat(c.borderLeftWidth), w: r.width, h: r.height, text: b.textContent.trim() }; });
    ok(fc.fc && fc.disp !== 'none' && fc.vis === 'visible' && fc.bw >= 1 && fc.bl >= 1 && fc.bs === 'solid' && fc.w >= 44 && fc.h >= 44 && fc.text === 'Share image', 'button: forced colours keep it a button with an edge', fc);
    await x.close(); }
});

/* ---------------------------------------------------------------- the card */
const figSvg = (p, rider) => p.evaluate(rider => { const F = window.FW, Q = window.__q105, n = s => s.replace(/fw-([pb])\d+/g, 'fw-$1#'), rd = rider || Q.riderNow();
  return { r: n(F.plain(F.riderOutfit(rd, [], { medal: true, armL: 'up', armR: 'up' }))), f: n(F.plain(F.bird({ champ: true }))) }; }, rider || null);
const drawn = p => p.evaluate(() => { const S = window.__sh, n = s => s.replace(/fw-([pb])\d+/g, 'fw-$1#'); return { ft: S.ft.slice(), di: S.di.map(d => { const svg = d.src.startsWith('data:image/svg+xml') ? decodeURIComponent(d.src.slice(d.src.indexOf(',') + 1)) : null; return { data: d.src.startsWith('data:image/svg+xml'), svg: svg && n(svg), a: d.a }; }) }; });
section('card', async () => {
  const x = await openR({ settings: { holidayLooks: true } }), p = x.p; await race(p, 'kitr7', 4);
  await p.evaluate(() => { window.__sh.ft.length = 0; window.__sh.di.length = 0; window.__q105fr = 0; window.__q105wr = ['friend', 'ashley', 'scene'].map(k => { const f = FW[k]; FW[k] = function () { window.__q105fr++; return f.apply(this, arguments); }; return FW[k] !== f; }); });
  const s = await tap(p), c = s && s.calls[0], bytes = b64(await lastUrl(p)), wh = pngWH(bytes), d = await drawn(p), want = await figSvg(p);
  const fr = await p.evaluate(() => window.__q105wr.every(Boolean) ? window.__q105fr : -1); /* (-1: FW could not be watched) */
  ok(!!c && s.calls.length === 1 && c.n === 1 && c.file && c.type === 'image/png' && c.name === 'fred-race-2026-06-07.png' && J(c.keys) === J(['files']) && J(wh) === J([1080, 1080]) && bytes.length === c.size,
    'card: a tap shares one File: image/png, fred-race-2026-06-07.png (the race’s date only), a 1080 x 1080 PNG; files only (no title, no text)', { c, wh, len: bytes.length });
  /* what it draws: the words, each inside the card in the app's font; the two figures */
  const ui = await p.evaluate(() => ({ name: document.querySelector('.rd-modal .rd-name').textContent.trim(), label: document.querySelector('#rdWin .rw-l').textContent, time: document.querySelector('#rdWin .rw-t').textContent, date: window.__q105.rfDateLong('2026-06-07'), font: getComputedStyle(document.documentElement).getPropertyValue('--font').trim() }));
  const words = d.ft.map(f => f.t), inside = d.ft.every(f => { const l = f.align === 'center' ? f.x - f.w / 2 : f.align === 'right' ? f.x - f.w : f.x; return l >= 40 && l + f.w <= 1040 && f.y >= 0 && f.y <= 1080; });
  const fam = f => f.font.replace(/^.*?\d+px\s*/, '').replace(/["']/g, '').replace(/\s*,\s*/g, ',');
  ok(J(words) === J([ui.name, ui.label, ui.time, ui.date, 'fred']) && inside && d.ft.every(f => fam(f) === ui.font.replace(/["']/g, '').replace(/\s*,\s*/g, ',') || /system-ui/.test(fam(f))),
    'card: its words are the race’s name, what it won and its time as the banner says them, the date and “fred”, each inside the card in the app’s font; no other word', { words, ui, inside, fonts: [...new Set(d.ft.map(f => f.font))] });
  const [dr, df] = d.di, okFig = (g, w) => !!g && g.data && !!g.svg && /^<svg width="\d+" height="\d+" xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(g.svg) && !g.svg.includes('var(--') && g.svg.replace(/^<svg width="\d+" height="\d+" /, '<svg ') === w && g.a.length === 4 && +g.svg.match(/width="(\d+)"/)[1] === g.a[2] && +g.svg.match(/height="(\d+)"/)[1] === g.a[3];
  const L = await p.evaluate(async () => { const Q = window.__q105, m = await Q.scMake(Q.getRace('kitr7')); return { box: m.box, G: m.L.G }; });
  ok(d.di.length === 2 && okFig(dr, want.r) && okFig(df, want.f) && J(dr.a) === J(L.box.r) && J(df.a) === J(L.box.f) && dr.a[1] + dr.a[3] === L.G && df.a[1] + df.a[3] === L.G && fr === 0,
    'card: two images only, each a data: SVG with xmlns and no var(): the rider exactly riderOutfit(rider, [], the medal, both arms up) and fred exactly bird({champ:true}) through FW.plain, each sized to its box on the art’s foot; no friend, Coach Ashley or scene drawn for it', { n: d.di.length, r: dr && { a: dr.a, same: dr.svg && dr.svg.replace(/^<svg width="\d+" height="\d+" /, '<svg ') === want.r }, f: df && { a: df.a, same: df.svg && df.svg.replace(/^<svg width="\d+" height="\d+" /, '<svg ') === want.f }, box: L.box, fr });
  /* no red but coral: no pixel near the reds the round swapped out (#E2463F, #FF4D5E), the app's warning red (#EA233A) or pure red */
  const red = await p.evaluate(async u => { const i = new Image(); i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = 1080; c.height = 1080; const g = c.getContext('2d'); g.drawImage(i, 0, 0); const D = g.getImageData(0, 0, 1080, 1080).data, R = [[0xE2, 0x46, 0x3F], [0xFF, 0x4D, 0x5E], [0xEA, 0x23, 0x3A], [0xFF, 0, 0]];
    let n = 0, coral = 0; for (let k = 0; k < D.length; k += 4) { if (R.some(r => Math.max(Math.abs(D[k] - r[0]), Math.abs(D[k + 1] - r[1]), Math.abs(D[k + 2] - r[2])) <= 12)) n++; if (Math.max(Math.abs(D[k] - 0xF2), Math.abs(D[k + 1] - 0x6B), Math.abs(D[k + 2] - 0x5B)) <= 10) coral++; } return { n, coral }; }, 'data:image/png;base64,' + bytes.toString('base64'));
  const reds = [dr, df].map(g => g && (g.svg.match(/#(E2463F|FF4D5E|EA233A|F00|FF0000)\b|\bred\b/gi) || []).length);
  ok(red.n <= 20 && red.coral > 500 && reds.every(n => n === 0), 'card: no red but coral (the medal’s ribbon): no red in either drawing, no pixel within 12 of a red but a few edge blends (20 allowed)', { red, reds });
  await x.close();
  /* the same bytes whatever the switches, the side, the layout, the text size or the day (no holiday look) */
  const V = [['crew off', { settings: { crewShow: false } }], ['motion on', { motion: true }], ['Animate the world off', { motion: true, settings: { worldMotion: false } }], ['run side', { sp: 'run' }], ['computer layout', { width: 1280, height: 800, n: 6 }],
    ['320 px / 200%', { width: 320, height: 568, scale: 2 }], ['Dec 24', { now: '2026-12-24T10:00:00-08:00', settings: { holidayLooks: true } }], ['the race’s own date', { now: '2026-06-07T10:00:00-07:00', settings: { holidayLooks: true } }]];
  const same = {}; for (const [k, o] of V) { const y = await openR(o), q = y.p; if (o.sp) await sport(q, o.sp); await race(q, 'kitr7', o.n || 4); const t = await tap(q); same[k] = t ? b64(await lastUrl(q)).equals(bytes) : 'no share'; await y.close(); }
  ok(Object.values(same).every(v => v === true), 'card: the same PNG, byte for byte, with Show the crew off, motion on, Animate the world off, on the run’s side, on the computer layout, at 320 px / 200%, on Dec 24 and on the race’s own date (no holiday look)', same);
  /* the user's own rider; a long name; the longest banner */
  { const y = await openR({ settings: { rider: RIDER99 } }), q = y.p; await race(q, 'kitr7', 4); await q.evaluate(() => { window.__sh.di.length = 0; }); const t = await tap(q), w = await figSvg(q, RIDER99), dd = await drawn(q), b = b64(await lastUrl(q));
    ok(!!t && !b.equals(bytes) && !!dd.di[0] && dd.di[0].svg.replace(/^<svg width="\d+" height="\d+" /, '<svg ') === w.r && w.r.includes('#D94F92'), 'card: Your rider (RIDER99) drawn as built; the default rider otherwise', { t: !!t, differs: !b.equals(bytes) });
    await y.close(); }
  { const y = await openR(), q = y.p;
    await q.evaluate(() => { const Q = window.__q105, k7 = Q.getRace('kitr7'); Q.upsertRace(Object.assign(JSON.parse(JSON.stringify(k7)), { id: 'long1', date: '2026-09-22', name: 'IRONMAN 70.3 Oceanside presented by Kit Lake Health and the Southern California Triathletes', run: Object.assign({}, k7.run, { sec: k7.run.sec - 110 }), overall: { sec: 18100, place: 3, finishers: 2200, genderPlace: 2, genderFinishers: 600, agPlace: 1, agFinishers: 170 } })); });
    await race(q, 'long1', 4); await q.evaluate(() => { window.__sh.ft.length = 0; }); const t = await tap(q), dd = await drawn(q), ban = await q.evaluate(() => document.querySelector('#rdWin .rw-ban').textContent.replace(/\s+/g, ' ').trim());
    const words = dd.ft.map(f => f.t), inside = dd.ft.every(f => { const l = f.align === 'center' ? f.x - f.w / 2 : f.align === 'right' ? f.x - f.w : f.x; return l >= 40 && l + f.w <= 1040; });
    ok(!!t && t.calls[t.calls.length - 1].name === 'fred-race-2026-09-22.png' && words.length === 3 + 3 + 2 && words.slice(0, 3).join(' ') === 'IRONMAN 70.3 Oceanside presented by Kit Lake Health and the Southern California Triathletes' && words.slice(3, 5).join(' · ') === 'PR · #1 of 170 AG · #2 of 600 gender · #3 of 2200 overall' && words[5] === '5:01:40' && ban === 'PR · #1 of 170 AG · #2 of 600 gender · #3 of 2200 overall 5:01:40' && inside,
      'card: a long name wraps inside the card (three lines, never clipped), the longest banner’s parts over its time', { words, ban, inside });
    await y.close(); }
});

/* ---------------------------------------------------------------- the QA's pixel test */
section('pixels', async () => {
  for (const eng of ['chromium', 'webkit']) for (const rider of [null, RIDER99]) {
    const x = await openR({ wk: eng === 'webkit', width: 1080, height: 1080, settings: rider ? { rider } : {} }), p = x.p;
    const a = await p.evaluate(async () => { const Q = window.__q105, r = Q.getRace('kitr7'), url = b => new Promise(ok => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(b); }), rider = Q.riderNow();
      const full = await Q.scMake(r), orig = Q.setFig((c, rd) => { const s = orig(c, rd); return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + /viewBox="([^"]+)"/.exec(s)[1] + '"></svg>'; }); /* the card without its figures (the same boxes) */
      let bg; try { bg = await Q.scMake(r); } finally { Q.setFig(orig); }
      const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:0;top:0;width:1080px;height:1080px;z-index:2147483647;background:url(' + await url(bg.blob) + ') 0 0/1080px 1080px no-repeat';
      for (const t of ['r', 'f']) { const [X, Y, W, H] = full.box[t], s = document.createElement('div'); s.style.cssText = `position:absolute;left:${X}px;top:${Y}px;width:${W}px;height:${H}px`; s.innerHTML = Q.rwFig({ t }, rider); s.firstElementChild.style.cssText = 'display:block;width:100%;height:100%'; d.append(s); }
      document.body.append(d); window.scrollTo(0, 0); return { png: await url(full.blob), box: full.box, same: J0(full.box) === J0(bg.box) }; function J0(v) { return JSON.stringify(v); } });
    await sleep(300); const shot = (await p.screenshot({ clip: { x: 0, y: 0, width: 1080, height: 1080 } })).toString('base64');
    const c = await p.evaluate(async ([png, shot, box]) => { const px = async u => { const i = new Image(); i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = 1080; c.height = 1080; const g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, 1080, 1080).data; };
      const A = await px(png), B = await px('data:image/png;base64,' + shot); let n = 0, n16 = 0, n48 = 0, mx = 0, out = 0; const inBox = (x, y) => Object.values(box).some(([X, Y, W, H]) => x >= X && x < X + W && y >= Y && y < Y + H);
      for (let y = 0; y < 1080; y++) for (let x = 0; x < 1080; x++) { const i = (y * 1080 + x) * 4, d = Math.max(Math.abs(A[i] - B[i]), Math.abs(A[i + 1] - B[i + 1]), Math.abs(A[i + 2] - B[i + 2])); if (!inBox(x, y)) { if (d > 16) out++; continue; } n++; if (d > 16) n16++; if (d > 48) n48++; if (d > mx) mx = d; }
      return { n, pct16: +(100 * n16 / n).toFixed(3), n48, max: mx, out }; }, [a.png, shot, a.box]);
    ok(a.same && c.n > 300000 && c.pct16 <= 0.35 && c.n48 <= 150 && c.max <= 110 && c.out === 0, `pixels: ${eng}, ${rider ? 'RIDER99' : 'the default rider'}: the PNG’s rider and fred against the same figures’ live SVG at the same boxes (DPR 1): ${c.pct16}% over 16, ${c.n48} over 48, max ${c.max} (0.35%, 150, 110 allowed); nothing else differs`, c);
    await x.close(); }
});

/* ---------------------------------------------------------------- share, download, cancel */
section('share', async () => {
  /* one tap, one share; two taps at once, or one while the sheet is open: one make, one share; a later tap shares the kept card */
  { const x = await openR({ mode: 'slow' }), p = x.p; await race(p, 'kitr7', 4);
    await p.evaluate(() => { const b = document.getElementById('rdShare'); b.click(); b.click(); }); await sleep(200); await p.click('#rdShare'); await sleep(1500); const s1 = await SH(p);
    await p.evaluate(() => { window.__sh.mode = 'ok'; }); await p.click('#rdShare'); await sleep(600); const s2 = await SH(p); await p.click('#rdShare'); await sleep(600); const s3 = await SH(p);
    const u = await p.evaluate(() => window.__sh.calls.map(c => c.url));
    ok(s1.calls.length === 1 && s1.makes === 1 && s2.calls.length === 2 && s3.calls.length === 3 && s3.makes === 1 && u.every(v => v === u[0]) && s3.calls.slice(1).every(c => c.act === true), /* (the first two clicks are the page's own, no gesture) */
      'share: a tap shares once; a second tap while the card is made, and a third while the sheet is open, make nothing more (one make, one share); later taps share the kept card at once (the same bytes), each within the tap’s activation', { s1: [s1.calls.length, s1.makes], s2: s2.calls.length, s3: [s3.calls.length, s3.makes], dt: s3.calls.map(c => c.dt) });
    await x.close(); }
  /* a cancel shows nothing */
  { const x = await openR({ mode: 'abort' }), p = x.p; await race(p, 'kitr7', 4); let dl = 0; p.on('download', () => dl++);
    const t = await tap(p); await sleep(1500); const s = await SH(p), vis = await p.evaluate(() => { const t = document.getElementById('toast'); return t.classList.contains('show'); });
    await p.evaluate(() => { window.__sh.mode = 'ok'; }); const t2 = await tap(p);
    ok(!!t && s.calls.length === 1 && dl === 0 && !s.toast.length && !vis && !s.added.some(a => /^A/.test(a)) && !!t2 && t2.calls.length === 2, 'share: the rider cancelling the sheet (AbortError) shows nothing: no download, no toast, no error; the button shares again after', { calls: s.calls.length, dl, toast: s.toast, added: s.added });
    await x.close(); }
  /* any other refusal, canShare false, no share at all: the download, its bytes the PNG */
  const ref = await (async () => { const x = await openR(), p = x.p; await race(p, 'kitr7', 4); await tap(p); const b = b64(await lastUrl(p)); await x.close(); return b; })();
  for (const mode of ['notallowed', 'cannot', 'none', 'native']) {
    const x = await openR({ mode }), p = x.p; await race(p, 'kitr7', 4);
    await p.evaluate(() => { const c = URL.createObjectURL, r = URL.revokeObjectURL; window.__urls = { made: [], gone: [] }; URL.createObjectURL = function (b) { const u = c.apply(this, arguments); window.__urls.made.push(u); return u; }; URL.revokeObjectURL = function (u) { window.__urls.gone.push(u); return r.apply(this, arguments); }; });
    const has = await p.evaluate(() => ({ share: typeof navigator.share, canShare: typeof navigator.canShare }));
    if (mode === 'native' && has.share === 'function') { ok(true, 'share: native: this Chromium has navigator.share (the stubs cover it)', has); await x.close(); continue; }
    const [d] = await Promise.all([p.waitForEvent('download', { timeout: 10000 }).catch(() => null), p.click('#rdShare')]);
    const f = d ? fs.readFileSync(await d.path()) : null, s = await SH(p); await sleep(10500); const u = await p.evaluate(() => window.__urls);
    ok(!!d && d.suggestedFilename() === 'fred-race-2026-06-07.png' && !!f && f.equals(ref) && J(pngWH(f)) === J([1080, 1080]) && s.calls.length === (mode === 'notallowed' ? 1 : 0) && !s.toast.length && u.made.length === 1 && J(u.gone) === J(u.made) && s.added.filter(a => /^A:/.test(a)).length === 1,
      `share: ${mode === 'notallowed' ? 'share refused (NotAllowedError)' : mode === 'cannot' ? 'canShare false' : mode === 'none' ? 'no navigator.share' : 'Chromium’s headless shell, as it is (no navigator.share)'}: a download named fred-race-2026-06-07.png whose bytes are the PNG the share hands over, its blob: URL revoked after`, { file: d && d.suggestedFilename(), same: !!f && f.equals(ref), calls: s.calls.length, toast: s.toast, urls: u, has, added: s.added });
    await x.close(); }
  /* the tap's activation when share() is called, and how long after the click: Chromium 1x and 6x, WebKit (share and download) */
  const act = {};
  for (const [k, o, rate] of [['chromium 1x', {}, 1], ['chromium 6x', {}, 6], ['webkit', { wk: true }, 1]]) {
    const x = await openR(o), p = x.p; if (rate > 1) { const s = await x.ctx.newCDPSession(p); await s.send('Emulation.setCPUThrottlingRate', { rate }); } await race(p, 'kitr7', 4);
    const t = await tap(p), c = t && t.calls[0]; act[k] = c ? { dt: c.dt, act: c.act, name: c.name, type: c.type, png: J(pngWH(b64(await lastUrl(p)))) } : null; await x.close(); }
  console.log('  note: share: the click to share() ' + Object.entries(act).map(([k, v]) => k + ' ' + (v && v.dt) + ' ms').join(', ') + ' (the tap’s activation lasts about 5 s in both engines)');
  ok(Object.values(act).every(v => v && v.act === true && v.dt != null && v.dt < 2000 && v.name === 'fred-race-2026-06-07.png' && v.type === 'image/png' && v.png === '[1080,1080]'), 'share: made on the tap and shared inside its activation (navigator.userActivation still on; under 2 s after the click, Chromium at 1x and 6x, WebKit)', act);
  { const x = await openR({ wk: true, mode: 'cannot' }), p = x.p; await race(p, 'kitr7', 4);
    const [d] = await Promise.all([p.waitForEvent('download', { timeout: 10000 }).catch(() => null), p.click('#rdShare')]); const f = d ? fs.readFileSync(await d.path()) : null;
    ok(!!d && d.suggestedFilename() === 'fred-race-2026-06-07.png' && J(pngWH(f)) === J([1080, 1080]), 'share: WebKit, canShare false: the download, a 1080 px PNG', { file: d && d.suggestedFilename(), wh: f && pngWH(f) });
    await x.close(); }
});

/* ---------------------------------------------------------------- offline */
section('offline', async () => {
  /* Chromium: the app's own service worker serving it from a local http origin (registered by the test: the app registers it only on https),
     the context offline, the app loaded again from the worker */
  const FILES = { '/': PAGE, '/index.html': PAGE, '/sw.js': path.join(path.dirname(PAGE), 'sw.js'), '/manifest.webmanifest': path.join(REPO, 'manifest.webmanifest'), '/icon-192.png': path.join(REPO, 'icon-192.png'), '/icon-512.png': path.join(REPO, 'icon-512.png'),
    '/assets/fonts/permanent-marker-latin-400-normal.woff2': path.join(REPO, 'assets/fonts/permanent-marker-latin-400-normal.woff2'), '/assets/fonts/caveat-brush-latin-400-normal.woff2': path.join(REPO, 'assets/fonts/caveat-brush-latin-400-normal.woff2') };
  const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript', webmanifest: 'application/manifest+json', png: 'image/png', woff2: 'font/woff2' };
  const srv = http.createServer((q, s) => { const f = FILES[q.url.split('?')[0]]; if (!f || !fs.existsSync(f)) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': TYPES[f.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-cache' }); s.end(fs.readFileSync(f)); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const O = 'http://127.0.0.1:' + srv.address().port;
  try { for (const mode of ['ok', 'cannot']) {
    const ctx = await browser.newContext({ serviceWorkers: 'allow', viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', timezoneId: 'America/Los_Angeles', locale: 'en-US', acceptDownloads: true });
    const st = Object.assign({}, SEED, FRESH, { 'bluebird.settings.v2': Object.assign({}, RSET, { disclaimerSeen: true, profileSeen: true, setupDone: true }) });
    await ctx.addInitScript(st => { if (!localStorage.getItem('__q105k')) { for (const [k, v] of Object.entries(st)) localStorage.setItem(k, JSON.stringify(v)); localStorage.setItem('__q105k', '1'); } }, st); await ctx.addInitScript(STUB, mode);
    await ctx.route('**/*', r => r.request().url().startsWith(O) || /^(data|blob):/.test(r.request().url()) ? r.continue() : r.abort()); /* (no forecast or anything else off the page's origin) */
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(O + '/'); const reg = await p.evaluate(async () => { await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready; return true; }).catch(e => String(e));
    await sleep(600); await p.reload(); await sleep(600); const ctl = await p.evaluate(() => !!navigator.serviceWorker.controller);
    await ctx.setOffline(true); await p.reload(); await sleep(900); const st0 = await p.evaluate(() => ({ online: navigator.onLine, ctl: !!navigator.serviceWorker.controller, app: !!document.querySelector('nav.tabs') }));
    await tab(p, 'races'); await race(p, 'kitr7', 4); const req = []; const onReq = r => { if (!/^(data|blob):/.test(r.url())) req.push(r.url()); }; p.on('request', onReq);
    let ok1 = false, info = {};
    if (mode === 'ok') { const t = await tap(p); const b = t ? b64(await lastUrl(p)) : null; ok1 = !!t && J(pngWH(b)) === J([1080, 1080]) && t.calls[0].name === 'fred-race-2026-06-07.png'; info = { calls: t && t.calls.length }; }
    else { const [d] = await Promise.all([p.waitForEvent('download', { timeout: 10000 }).catch(() => null), p.click('#rdShare')]); const f = d ? fs.readFileSync(await d.path()) : null; ok1 = !!d && d.suggestedFilename() === 'fred-race-2026-06-07.png' && J(pngWH(f)) === J([1080, 1080]); info = { file: d && d.suggestedFilename() }; }
    await sleep(300); p.off('request', onReq); const online = await p.evaluate(() => navigator.onLine);
    ok(reg === true && ctl && !st0.online && st0.ctl && st0.app && ok1 && !req.length && !online && !errs.length, `offline: Chromium, the app served by its service worker, the context offline: the card made and ${mode === 'ok' ? 'shared' : 'downloaded'}, no request leaving the page`, { reg, ctl, st0, info, req, online, errs });
    await ctx.close(); } }
  finally { srv.close(); }
  /* WebKit: every request aborted (the kit's open()) and navigator.onLine false */
  for (const mode of ['ok', 'cannot']) {
    const x = await openR({ wk: true, mode }), p = x.p; await x.ctx.addInitScript(() => { Object.defineProperty(Navigator.prototype, 'onLine', { configurable: true, get: () => false }); }); await reload(p); await sleep(400);
    await race(p, 'kitr7', 4); let r;
    if (mode === 'ok') { const t = await tap(p); r = !!t && J(pngWH(b64(await lastUrl(p)))) === J([1080, 1080]); }
    else { const [d] = await Promise.all([p.waitForEvent('download', { timeout: 10000 }).catch(() => null), p.click('#rdShare')]); r = !!d && J(pngWH(fs.readFileSync(await d.path()))) === J([1080, 1080]); }
    const on = await p.evaluate(() => navigator.onLine);
    ok(r && on === false, `offline: WebKit, no network (every request aborted, navigator.onLine false): the card made and ${mode === 'ok' ? 'shared' : 'downloaded'}`, { r, on }); await x.close(); }
});

/* ---------------------------------------------------------------- motion, mounting */
const freds = p => p.evaluate(() => { const all = [...document.querySelectorAll('svg.fw-bird-svg')], vis = all.filter(s => { const r = s.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; }); return { page: all.length, screen: vis.length }; });
section('motion', async () => {
  const x = await openR({ motion: true }), p = x.p; await race(p, 'kitr7', 4);
  const S0 = () => p.evaluate(() => { const sp = [...document.querySelectorAll('#rdWin .rw-s')], A = document.getAnimations().filter(a => String(a.animationName || '').startsWith('fw-') && a.playState === 'running'); let mark = {}; try { mark = JSON.parse(localStorage.getItem('bluebird.raceSite.v1')).done || {}; } catch (e) {}
    return { go: sp.filter(s => s.classList.contains('fwm-go')).length, run: A.length, nodes: document.querySelectorAll('.fwm *').length, mark: mark.kitr7 || null, imgs: document.querySelectorAll('.rd-modal img, .rd-modal canvas').length }; });
  const first = await SH(p), mv = await until(async () => (await S0(p)).go > 0 ? S0(p) : null, 4000, 50);
  await sleep(600); const s0 = await S0(p), f0 = await freds(p), h0 = await SH(p); await p.click('#rdShare'); await until(async () => (await SH(p)).calls.length > 0, 8000); const s1 = await S0(p), h1 = await SH(p), f1 = await freds(p);
  ok(first.makes === 0 && first.cv === 0 && h0.makes === 0, 'motion: nothing of the card in the detail’s first render or while its site plays (no make, no canvas, until the tap)', { first, h0: [h0.makes, h0.cv] });
  ok(!!mv && typeof s0.mark === 'string' && s0.mark !== 'old' && s1.go > 0 && s1.run > 0 && s1.mark === s0.mark, 'motion: the site plays once with the button there (its figures move, the mark spent); a tap while it moves changes neither its motion nor its mark', { mv, s0, s1 });
  ok(h1.fw === h0.fw && s1.nodes === s0.nodes && s1.imgs === 0 && !h1.added.slice(h0.added.length).filter(a => !/^A:/.test(a)).length && f0.screen === 1 && f0.page === 1 && f1.screen === 1 && f1.page === 1, 'motion: the tap mounts nothing (no fwMount call), adds no drawing, image or canvas to the page, fred once on screen and in the page before and after it', { fw: [h0.fw, h1.fw], nodes: [s0.nodes, s1.nodes], imgs: s1.imgs, added: h1.added.slice(h0.added.length), f0, f1 });
  const end = await until(async () => { const s = await S0(p); return s.go === 0 && s.run === 0 ? s : null; }, 12000, 200); await sleep(400); const h2 = await SH(p); await p.click('#rdShare'); await sleep(800); const s2 = await S0(p), h3 = await SH(p);
  ok(!!end && s2.run === 0 && s2.go === 0 && s2.mark === s0.mark && h3.calls.length === h2.calls.length + 1 && h3.fw === h2.fw && s2.nodes === end.nodes, 'motion: settled, a tap (the kept card shared) leaves nothing running and mounts nothing, the mark as it was', { end, s2, fw: [h2.fw, h3.fw], calls: [h2.calls.length, h3.calls.length] });
  await x.close();
});

/* ---------------------------------------------------------------- budgets */
section('budgets', async () => {
  const look = async (f, o) => { const x = await openR(Object.assign({ file: f }, o)), p = x.p; if (o.sp) await sport(p, o.sp); await race(p, 'kitr7', o.width >= 1100 ? 6 : 4); if (o.motion) await sleep(11500); else await sleep(400);
    const r = await p.evaluate(() => ({ nodes: document.querySelectorAll('.fwm *').length, run: document.getAnimations().filter(a => String(a.animationName || '').startsWith('fw-') && a.playState === 'running').length })); await x.close(); return r; };
  const B = {}; for (const [k, o] of [['390', {}], ['390 run', { sp: 'run' }], ['1280', { width: 1280, height: 800 }], ['390 played', { motion: true }], ['1280 played', { motion: true, width: 1280, height: 800 }]]) B[k] = { mine: await look(HOOKED, o), main: await look(MAIN, o) };
  ok(Object.values(B).every(v => v.mine.nodes === v.main.nodes && v.mine.nodes > 0 && v.mine.run === v.main.run && v.mine.run === 0), 'budgets: the button adds no FW nodes and no running animation (the race detail as on main’s page: 390 px, the run’s side, the computer layout, at rest and after a play)', B);
  /* the card at 6x: its time, its longest task, no FW insert while it is made */
  let R = null; for (let i = 0; i < 3 && !(R && R.long <= 50); i++) {
    const x = await openR(), p = x.p; await race(p, 'kitr7', 4); const cdp = await x.ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 });
    R = await p.evaluate(async () => { const Q = window.__q105, lt = []; const o = new PerformanceObserver(l => l.getEntries().forEach(e => lt.push(Math.round(e.duration)))); o.observe({ type: 'longtask' }); const fw0 = window.__q105fw || 0, n0 = document.querySelectorAll('.fwm *').length, ms = [];
      for (let i = 0; i < 5; i++) { const t0 = performance.now(); await Q.scMake(Q.getRace(i % 2 ? 'kitr6' : 'kitr7')); ms.push(Math.round(performance.now() - t0)); await new Promise(r => setTimeout(r, 120)); }
      o.disconnect(); ms.sort((a, b) => a - b); return { ms, median: ms[2], long: Math.max(0, ...lt), lt, fw: (window.__q105fw || 0) - fw0, nodes: document.querySelectorAll('.fwm *').length - n0 }; });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }); await x.close(); if (R.long > 50) console.log('  note: budgets: a long task of ' + R.long + ' ms in the card at 6x (read ' + (i + 1) + '): read again'); }
  console.log('  note: budgets: the card at 6x: ' + R.median + ' ms (median of 5: ' + R.ms.join(', ') + '), its longest task ' + R.long + ' ms');
  ok(R.long <= 50 && R.fw === 0 && R.nodes === 0 && R.median < 1000, 'budgets: the card at 6x: no long task over 50 ms, no FW insert on the page while it is made, the page’s drawings unchanged (its time logged)', R);
});

/* ---------------------------------------------------------------- nothing saved, synced or reported */
section('copy', async () => {
  const x = await openR(), p = x.p; await race(p, 'kitr7', 4); await sleep(300); await back(p); await race(p, 'kitr7', 4); await sleep(300);
  const snap = () => p.evaluate(() => { const Q = window.__q105, T = v => String(v).replace(/\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?(Z|[+-]\d\d:\d\d)?/g, '<t>').replace(/\b1\d{12}\b/g, '<t>').replace(/[A-Z][a-z]{2} [A-Z][a-z]{2} \d\d \d{4} \d\d:\d\d:\d\d GMT[+-]\d{4}( \([^)]*\))?/g, '<t>'), d = Q.dbgDump(), ls = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); ls[k] = localStorage.getItem(k); } return { ls, dbg: T(typeof d === 'string' ? d : JSON.stringify(d)), bk: T(JSON.stringify(Q.backupData())) }; });
  const a = await snap(); await tap(p); await sleep(300); const b = await snap(); await p.evaluate(() => { window.__sh.mode = 'cannot'; }); await Promise.all([p.waitForEvent('download', { timeout: 10000 }).catch(() => null), p.click('#rdShare')]); await sleep(500); const c = await snap();
  const keys = [a, b, c].map(s => Object.keys(s.ls).sort().join(','));
  ok(J(a.ls) === J(b.ls) && J(b.ls) === J(c.ls) && a.dbg === b.dbg && b.dbg === c.dbg && a.bk === b.bk && b.bk === c.bk, 'copy: nothing new saved, synced or reported: every localStorage key the same before and after a share and a download, the troubleshooting copy and a backup the same (their times aside)', { keys, ls: J(a.ls) === J(c.ls), dbg: a.dbg === c.dbg, bk: a.bk === c.bk });
  await x.close();
  const priv = async f => { const y = await open(f, { athlete: 'A', browser, motion: false, now: NOW, settings: RSET, storage: SEED, route: () => null }); const h = await y.p.evaluate(() => document.getElementById('privacyBody').innerHTML); await y.close(); return h; };
  const pm = await priv(PAGE), pr = await priv(MAIN); ok(pm === pr && pm.length > 500, 'copy: the privacy note exactly main’s (the card leaves the device only by the rider’s own share or download)', { same: pm === pr });
});

/* ---------------------------------------------------------------- main */
section('main', async () => {
  if (!fs.existsSync(MAIN)) { ok(false, 'main: no main page (' + MAIN + ')'); return; }
  const m = fs.readFileSync(MAIN, 'utf8'), with105 = has105(m), sw = path.join(path.dirname(MAIN), 'sw.js'), build = (/const APP_BUILD='([^']+)'/.exec(m) || [])[1];
  const x = await open(MAIN, { athlete: 'A', browser, motion: false, now: NOW, settings: RSET, storage: Object.assign({}, SEED, FRESH), route: () => null }), p = x.p; await x.ctx.addInitScript(STUB, 'ok'); await reload(p); await sleep(400); ERRS.push(x.errors);
  await race(p, 'kitr7', 4); const r7 = await p.evaluate(() => ({ btn: !!document.getElementById('rdShare'), row: document.querySelectorAll('.rd-modal .sc-row').length, site: !!document.getElementById('rdWin') }));
  if (!with105) {
    ok(r7.site && !r7.btn && !r7.row && !/\nasync function scMake\(/.test(m), 'main: main’s page (' + build + ') has no Share button: kitr7’s detail (a PR, its race site there) has none, its code no share card', r7);
    await x.close(); return; }
  /* main with any part of item 105 must have the rest */
  const t = r7.btn ? await tap(p) : null, b = t ? b64(await lastUrl(p)) : null; await back(p); await race(p, 'kitr1'); const r1 = await p.evaluate(() => !!document.getElementById('rdShare'));
  const cache = fs.existsSync(sw) ? (/const CACHE = '([^']+)'/.exec(fs.readFileSync(sw, 'utf8')) || [])[1] : null;
  ok(r7.btn && r7.site && !!t && t.calls.length === 1 && t.calls[0].name === 'fred-race-2026-06-07.png' && J(pngWH(b)) === J([1080, 1080]) && !r1 && cache === build && +((/v(\d+)$/.exec(build || '') || [])[1] || 0) >= 129,
    'main: main with item 105 (' + build + '): kitr7’s detail has the Share button, sharing a 1080 px PNG named for the race’s date; kitr1’s has none', { r7, calls: t && t.calls.length, r1, build, cache });
  await x.close();
});

for (const [name, fn] of sections) {
  if (ONLY.length && !ONLY.includes(name)) continue;
  if (!HAS && name !== 'main') { ok(false, name + ': this page has no share card (no scMake, no .sc-btn rule)'); continue; }
  try { await fn(); } catch (e) { ok(false, name + ': threw ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
}
const errs = ERRS.flat().filter(quiet);
ok(!errs.length, 'no page errors or console errors', errs.slice(0, 5));
await browser.close(); if (wk) await wk.close();
try { if (HOOKED !== PAGE) fs.unlinkSync(HOOKED); } catch (e) {}
C.done('item 105: Races, the share card');
