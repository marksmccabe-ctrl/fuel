// node q103.test.mjs <null.html> [main null.html]   (cd into this folder first) -- item 103: the Journal header, the World.
// Every numbered point, QA line and decision (QUEUE.md item 103; DECISIONS.md "Item 103", Build):
//   cache    sw.js CACHE = APP_BUILD = fred-shell-v127 or later; the fred world bundle (both blocks) byte for byte main's (v9 unchanged)
//   styles   103.1: 'world' the fourth of JHP_STYLES (stripes, photo, photo-stripes, world); jhpNorm keeps a World with no photo (the no-photo
//            reset sends every other look to the stripes, never the World), drops an unknown look to the stripes; the sheet's four looks
//            (Photo · Photo + stripes · Stripes · World: titles only); World with no photo opens no file picker and is saved; a reload
//            keeps it; the four looks with and without a photo: World keeps the photo (this device's copy, the setting's photoAt), Photo
//            and Photo + stripes come back with no new pick; Remove photo on the World keeps the World; Choose photo on the World shows
//            the photo (Photo); Show the crew off: the stripes drawn, the sheet checking Stripes and the World off (the choice kept), on
//            again: the World; titles only: the sheet's note empty on the World (no photo, a kept photo); Remove photo's question on the
//            World never says the header goes back to the stripes; Move and zoom frames a kept photo at the photo header's 230 px
//   cut      103.2: FW.scene cut by opt.crop (jwCrop of the art band's measured size: the slice trims nothing), what is outside the cut not
//            in the SVG: every figure, fan, stalk and icon group in it meets the drawing's box, Coach Ashley not in it, the back row's
//            four and the front row's two, fred once; fred world's own sky see-through, its fog out, no sparkles; the band at the
//            header's foot (200 px, the whole width on a phone, at most 440 px at the right end on the computer layout, cut from 70 there:
//            the first stalk's stem out of its fade); a resize (390 to 430 px): cut again to the new band, its shape the band's
//   sky      103.2: today's sky from the forecast cache: each kind the weather card picks (sun, partly cloudy as sun, heat, freeze, wind,
//            clouds, fog, rain, snow, a clear night) and the day sky with none saved today (yesterday's ignored); of today's, the ride
//            nearest now (a tie: the newest saved); a clear night only from 2 h before its ride (an evening ride looked up in the day:
//            not the sky); the layer item 87's (wxSkySet: .rwx-scene's data-k), unmasked and filling the header, the same as the app's
//            wxSkyOf; the night's own gradient; the sky changing while the Journal shows: the layer cross-fades, the art drawn again (a
//            new key) only then (the same sky saved again: kept)
//   aa       103.3: "My Journal" (and the day's line) white on its scrim 4.5:1 or more against the brightest of what is under its letters;
//            the camera's and the +'s glyphs 3:1 on their circles, and each circle (or its white edge) 3:1 against the sky round it; on
//            every sky (sun, heat, freeze, wind, snow, fog, clouds, rain, night, day) at 320, 390 and 430 px with 100, 150 and 200% text,
//            on the run's side, and on the computer layout; 44 px targets kept; the title (and the day's line) in the sky above the art
//            band, no crew head under them; 256 px at 100% text, taller at 150 and 200% (the band unchanged); winter and Halloween
//   once     fred at most once on screen: the World's fred, no other fred drawn and shown (the Plan's parked), phone and computer layout
//   media    103.4: print and forced colours: the stripes header (200 px, the stripes shown), the art, the sky and the scrim out; in
//            forced colours the title and the camera as Stripes draws them (no scrim box, no halo fill)
//   desk     103.4: the computer layout (1280, 1440): the sky across the timeline column, the art at its right end (440 px), one fred,
//            its top (16 px) and left (64 px) edges fading; the compact bar keeps item 90's stripes
//   motion   the World moves 5.5-9.5 s when first seen in an app open, at most 30 fred world animations; a re-render, the app
//            back in front, Plan and back: still; a new sky: moves again; a new app open: once more; still under Reduce Motion and with
//            Animate the world off; nothing of it running while the Journal is not shown or the page is hidden, nor the sky's loops
//            (item 87's rwx-) while the page is hidden or the compact bar covers the header; a resize after it settled: cut again,
//            still; back to the Journal after a new sky meanwhile: one insert (the parked drawing let go, not put back); built after
//            the first paint (a page opening on the Journal)
//   park     while the World is chosen the views not showing hold no art (Plan's sky fred, crew, card fred and Closet strip parked), and
//            come back as they were (still when seen in this app open); the World not chosen: nothing parked
//   budgets  on the Journal with the World (after a Crunch, the crew on; the computer layout; signed in with a built rider): at most
//            1,200 FW nodes on the page and 30 running FW animations (winter, the busiest look); the World's insert at 6x at most 50 ms
//   sync     two devices (q91's Firebase stand-in): the World reaches the other device (its own sky), the header key alone; the older
//            build (main's page, v126) receiving 'world': keeps it as it came, shows the stripes, writes nothing back (pulls, the sheet
//            opened and closed); a look its rider then picks there is the newest edit and wins on both (logged); the World with a photo
//            on the older build: the stripes, the photo kept; the older build's rider removed the photo offline, then the newer device
//            chose a new photo and the World: back online, the older build's copy (the stripes, the World's own stamp) never undoes the
//            World (jhpMerge), and both devices settle
//   backup   Back up / Restore carry the World (with and without a photo)
//   copy     the troubleshooting copy leaves the header out (item 91's journalHeader in DBG_DROP_SET)
//   main     (with [main null.html]) main's page: three looks, no World
// Q103_ONLY=section,section runs some sections.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { checker, open, reload } from '../lib/open.mjs';
import { settle } from '../lib/screens.mjs';
import { Backend } from '../q91/fbmock.mjs';
import { buildPages, openSync, header, idbPhoto, choose } from '../q91/lib.mjs';

const PAGE = path.resolve(process.argv[2] || '../../fred103/null.html'), MAIN = process.argv[3] ? path.resolve(process.argv[3]) : null;
const ONLY = (process.env.Q103_ONLY || '').split(',').filter(Boolean);
const HERE = path.dirname(new URL(import.meta.url).pathname);
const REPO = process.env.Q103_REPO || path.resolve(HERE, '../../wt-q103');
const C = checker('q103 '), ok = C.ok, ERRS = [];
const SRC = fs.readFileSync(PAGE, 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function until(fn, ms = 15000, step = 100) { const t = Date.now(); let v; while (Date.now() - t < ms) { try { v = await fn(); } catch (e) { v = null; } if (v) return v; await sleep(step); } return v; }
const J = v => JSON.stringify(v);
const browser = await chromium.launch();
const PHOTO = path.join(HERE, '../q91/photos/land.jpg'), PHOTO2 = path.join(HERE, '../q91/photos/bright.jpg');

// the hooked copy: the app's own state handed out (as q97-q102 do); every fwMount call into #jWorld noted (its time, the paint entries then,
// its length with the build and a forced layout of the spot); with window.__q103first (an init script) the page opens on the Journal
const HOOK = "\nObject.defineProperty(window,'__q103',{configurable:true,get(){ return {FWM, FWP, fwMount, JHP_STYLES, jhpNorm, jhpMerge, jhpGet, jwCrop, jwSky, jwSkyNow, jwRender, wxCachePut, wxSkyOf, WX_CACHE_KEY, dbgDump, backupData, restoreAll, goTo, fwOn, get settings(){ return settings; }}; }});\n"
  + "{ const m0=fwMount; fwMount=function(el, draw, key, o){ if(!el || el.id!=='jWorld' || !draw) return m0.apply(this, arguments); const t0=performance.now(), r=m0.apply(this, arguments); el.getBoundingClientRect(); const t1=performance.now(); (window.__q103m||(window.__q103m=[])).push({key:String(key), t0, ms:+(t1-t0).toFixed(2), paint:performance.getEntriesByType('paint').map(e=>e.name), drew:!!(FWM.get(el) && FWM.get(el).k===String(key))}); return r; }; }\n";
function hooked(page, name) { const src = fs.readFileSync(page, 'utf8'), k = src.indexOf("\n'use strict';\n"); if (k < 0) throw new Error("no 'use strict' line in " + page);
  let out = src.slice(0, k + "\n'use strict';".length) + HOOK + src.slice(k + "\n'use strict';".length);
  const w = "window.__jhp=1; jhpBoot();"; if (out.split(w).length === 2) out = out.replace(w, () => "if(window.__q103first) document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active', v.id==='view-journal')); " + w); /* (the Journal shown in the first render: before any frame) */
  const f = path.join(path.dirname(page), name); fs.writeFileSync(f, out); return f; }
const HOOKED = hooked(PAGE, 'q103-hook.html');
const HAS = /\nfunction jwRender\(/.test(SRC) && SRC.includes('id="jWorld"');

const NOW = '2026-10-29T15:00:00-07:00', DAY = '2026-10-29';
const WORLD = { journalHeader: { style: 'world', updatedAt: 1 } };
/* a forecast saved in the cache (fetchWeather's shape: wxLast without its points, with its hours) for a ride on date at start (minutes; a
   morning ride, a clear night at 16:00: NOW is 15:00); kind: what the weather card's picker (wxSkyPick) makes of it */
const KINDS = { sun: { sky: 'clear', cond: 'Sunny' }, partly: { sky: 'clear', cond: 'Partly cloudy' }, heat: { sky: 'clear', cond: 'Sunny', maxF: 96 }, freeze: { sky: 'clear', cond: 'Sunny', minF: 25 },
  wind: { sky: 'clear', cond: 'Sunny', wind: 22 }, clouds: { sky: 'cloudy', cond: 'Cloudy' }, fog: { sky: 'cloudy', cond: 'Fog' }, rain: { sky: 'rain', cond: 'Rain' }, snow: { sky: 'snow', cond: 'Snow', minF: 30 }, night: { sky: 'night', cond: 'Clear' } };
const WANT = { sun: 'sun', partly: 'sun', heat: 'heat', freeze: 'freeze', wind: 'wind', clouds: 'clouds', fog: 'fog', rain: 'rain', snow: 'snow', night: 'night' };
function entry(kind, ts, at) { const k = KINDS[kind], night = kind === 'night', st = at != null ? at : night ? 960 : 480, h = m => ({ min: m, temp: 60, kind: 'clear', isDay: night ? 0 : 1 });
  return { ts, wxAccepted: { wbgtF: 60 }, tempF: 60, wxLast: Object.assign({ place: 'Carmel, IN', startMin: st, endMin: st + 120, maxF: 70, minF: 50, avgF: 60, wind: 5, gust: 8, hours: [h(st), h(st + 60), h(st + 120)] }, k) }; }
const cacheKey = (date, start = '08:00', place = 'Carmel, IN') => place + '|' + date + '|' + start + '|120';
const cacheOf = (kind, date = DAY) => kind === 'day' ? {} : { 'bluebird.wxcache.v1': { [cacheKey(date, kind === 'night' ? '16:00' : '08:00')]: entry(kind, Date.parse(date + 'T07:00:00-07:00')) } };

const openW = (o = {}) => open(o.file || HOOKED, Object.assign({ athlete: 'A', browser, motion: false, repo: REPO, now: NOW, settle: 600 }, o, {
  settings: Object.assign({}, o.world === false ? {} : WORLD, o.settings || {}), storage: Object.assign({}, cacheOf(o.sky || 'sun', o.date), o.storage || {}), route: o.route || (() => null) }))
  .then(x => { if (!o.noErrs) ERRS.push(x.errors); x.p.on('dialog', d => d.accept()); return x; });
const tab = async (p, v) => { await p.click('nav.tabs button[data-view=' + v + ']'); await until(() => p.evaluate(v => document.getElementById('view-' + v).classList.contains('active'), v)); await settle(p, 150); };
const sheet = async p => { if (!(await p.$eval('#jHdr', m => m.classList.contains('open')))) { await tab(p, 'journal'); await p.click('#jhCam'); await until(() => p.$eval('#jHdr', m => m.classList.contains('open'))); await sleep(350); } };
const sheetDone = async p => { await p.click('#jhpDone'); await until(() => p.$eval('#jHdr', m => !m.classList.contains('open'))); await sleep(150); };
const pick = async (p, v) => { await sheet(p); await p.click('#jHdr label[data-jhp-st="' + v + '"]'); await sleep(350); };
/* the World as it stands: the view's class and sky, the layer, the spot's drawing and key */
const W = p => p.evaluate(() => { const V = document.getElementById('view-journal'), H = document.getElementById('jHero'), S = document.getElementById('jWorld'), Q = window.__q103, r = Q && Q.FWM.get(S), svg = S && S.querySelector('svg');
  const L = [...H.querySelectorAll(':scope>.rwx-scene>.rwx-layer')];
  return { on: V.classList.contains('jh-world'), photo: V.classList.contains('jh-photo'), sky: V.dataset.jwSky || null, heroSky: H.dataset.sky || null, layers: L.map(l => l.dataset.k + (l.classList.contains('rwx-out') ? ':out' : '')), drawn: !!svg, vb: svg ? svg.getAttribute('viewBox') : null,
    key: r ? r.k : Q && Q.FWP.has(S) ? Q.FWP.get(S).k : null, parked: !!(Q && Q.FWP.has(S)), go: !!(S && S.classList.contains('fwm-go')), nodes: S ? S.querySelectorAll('*').length : 0, spotSky: S ? S.dataset.sky || null : null, hh: Math.round(H.getBoundingClientRect().height), stripes: getComputedStyle(H.querySelector('.jh-stripes')).display }; });
const ready = (p, sky, ms = 15000) => until(async () => { const w = await W(p); return w.on && w.drawn && w.sky === sky && !w.layers.some(x => x.endsWith(':out')) ? w : null; }, ms);
const hidePage = (p, hidden) => p.evaluate(h => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => h ? 'hidden' : 'visible' }); document.dispatchEvent(new Event('visibilitychange')); }, hidden);
const appOpen = async p => { await hidePage(p, true); await p.evaluate(() => { const D = Date.now; window.__q103now = D; Date.now = () => D() + 31 * 60e3; }); await hidePage(p, false); await p.evaluate(() => { Date.now = window.__q103now; }); };
const running = p => p.evaluate(() => document.getAnimations().filter(a => String(a.animationName || '').startsWith('fw-') && a.playState === 'running').length);
const rwxIn = p => p.evaluate(() => document.getAnimations().filter(a => /^rwx-/.test(String(a.animationName || '')) && a.playState === 'running' && a.effect && a.effect.target && a.effect.target.closest('#jHero')).length);
const runningIn = (p, sel) => p.evaluate(s => document.getAnimations().filter(a => String(a.animationName || '').startsWith('fw-') && a.playState === 'running' && a.effect && a.effect.target && a.effect.target.closest(s)).length, sel);

/* the contrast of white text over what is under it (q91's textContrast): two shots of the text's box (as shown, the letters invisible); the
   letters' pixels (lighter with the letters, as white letters are; grown by 4 px); there, the brightest 3 x 3 mean of what is under them. The page's running loops are held still for the two
   shots (one moment of the sky: a raindrop or snowflake falling past the scrim's corner between them would read as a letter) */
const decode = `async b64 => { const im = await createImageBitmap(await (await fetch('data:image/png;base64,' + b64)).blob()), c = new OffscreenCanvas(im.width, im.height), x = c.getContext('2d'); x.drawImage(im, 0, 0); return { w: im.width, h: im.height, d: x.getImageData(0, 0, im.width, im.height).data }; }`;
async function textAA(p, sel) {
  const box = await p.$eval(sel, t => { const b = t.getBoundingClientRect(), H = document.querySelector('body>header').getBoundingClientRect().bottom; return { x: Math.max(0, b.left - 2), y: Math.max(H, b.top - 2), width: b.width + 4, height: Math.min(b.bottom + 2, innerHeight) - Math.max(H, b.top - 2) }; });
  if (!(box.height > 4)) return null;
  await p.evaluate(() => { window.__q103pz = document.getAnimations().filter(a => a.playState === 'running'); window.__q103pz.forEach(a => a.pause()); });
  const a = await p.screenshot({ clip: box });
  await p.$eval(sel, t => { t.dataset.q103 = t.getAttribute('style') || ''; t.style.setProperty('color', 'transparent', 'important'); t.style.setProperty('text-shadow', 'none', 'important'); });
  await sleep(60); const b = await p.screenshot({ clip: box });
  await p.$eval(sel, t => { const s = t.dataset.q103; if (s) t.setAttribute('style', s); else t.removeAttribute('style'); delete t.dataset.q103; });
  await p.evaluate(() => { (window.__q103pz || []).forEach(a => { try { a.play(); } catch (e) {} }); window.__q103pz = null; });
  const max = await p.evaluate(async ([A, B, dec]) => { const px = eval(dec); const s = await px(A), u = await px(B), w = u.w, h = u.h, ink = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) { const j = i * 4; if ((s.d[j] - u.d[j]) + (s.d[j + 1] - u.d[j + 1]) + (s.d[j + 2] - u.d[j + 2]) > 90) ink[i] = 1; } /* (the letters are white on the scrim: 300 or more lighter at their cores, 90 at a quarter-covered edge; the scrim's own anti-aliased corner, drawn a shade differently once the letters go (40-50 lighter at its bottom-left corner at 390 px: build check round 1), is not a letter) */
    const f = v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; let m = 0, n = 0;
    for (let y = 1; y < h - 1; y++) for (let x0 = 1; x0 < w - 1; x0++) { let near = 0; for (let v = -4; v <= 4 && !near; v++) for (let q = -4; q <= 4; q++) { const yy = y + v, xx = x0 + q; if (yy >= 0 && yy < h && xx >= 0 && xx < w && ink[yy * w + xx]) { near = 1; break; } } if (!near) continue; n++;
      let r = 0, g = 0, bb = 0; for (let v = -1; v <= 1; v++) for (let q = -1; q <= 1; q++) { const i = ((y + v) * w + x0 + q) * 4; r += u.d[i]; g += u.d[i + 1]; bb += u.d[i + 2]; } const L = .2126 * f(r / 9) + .7152 * f(g / 9) + .0722 * f(bb / 9); if (L > m) m = L; }
    return n ? m : -1; }, [a.toString('base64'), b.toString('base64'), decode]);
  return max < 0 ? null : +(1.05 / (max + .05)).toFixed(2);
}
/* a button on the World: its white glyph against its circle (the brightest of the circle under the glyph, the glyph hidden), and its edge
   against the sky round it: at each of 24 angles, the sky 8 px outside the circle (a 3 x 3 mean; an angle whose point lies at the other
   button is left out) against the best of the button's own pixels on that line, from 60% of its radius to 4.5 px outside it (its fill, its
   white edge, its dark halo: whichever is drawn), the worst angle */
async function btnAA(p, sel) {
  const g = await p.$eval(sel, b => { const c = e => { const r = e.getBoundingClientRect(); return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, rad: r.width / 2 }; }, o = [...document.querySelectorAll('#jHero :is(.jh-cam,.jh-add)')].filter(x => x !== b).map(x => c(x.querySelector('span')));
    return Object.assign(c(b.querySelector('span')), { o, w: Math.round(b.getBoundingClientRect().width), h: Math.round(b.getBoundingClientRect().height) }); });
  await p.$eval(sel, b => { b.querySelector('svg').style.visibility = 'hidden'; }); await sleep(60); const shot = await p.screenshot(); await p.$eval(sel, b => { b.querySelector('svg').style.visibility = ''; });
  return p.evaluate(async ([b64, g, dec]) => { const px = eval(dec), I = await px(b64), f = v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };
    const at = (x, y) => { let r = 0, gg = 0, b = 0; for (let v = -1; v <= 1; v++) for (let q = -1; q <= 1; q++) { const i = ((Math.round(y) + v) * I.w + Math.round(x) + q) * 4; r += I.d[i]; gg += I.d[i + 1]; b += I.d[i + 2]; } return .2126 * f(r / 9) + .7152 * f(gg / 9) + .0722 * f(b / 9); };
    const one = (x, y) => { const i = (Math.round(y) * I.w + Math.round(x)) * 4; return .2126 * f(I.d[i]) + .7152 * f(I.d[i + 1]) + .0722 * f(I.d[i + 2]); };
    const cr = (a, b) => (Math.max(a, b) + .05) / (Math.min(a, b) + .05); let glyphMax = 0;
    for (let y = -g.rad * .5; y <= g.rad * .5; y += 2) for (let x = -g.rad * .5; x <= g.rad * .5; x += 2) glyphMax = Math.max(glyphMax, at(g.cx + x, g.cy + y));
    let edge = 99, n = 0; for (let k = 0; k < 24; k++) { const t = k * Math.PI / 12, c = Math.cos(t), s = Math.sin(t), ox = g.cx + c * (g.rad + 8), oy = g.cy + s * (g.rad + 8);
      if (g.o.some(q => Math.hypot(ox - q.cx, oy - q.cy) < q.rad + 8)) continue; n++; const out = at(ox, oy); let best = 0;
      for (let d = -g.rad * .4; d <= 4.5; d += .5) best = Math.max(best, cr(one(g.cx + c * (g.rad + d), g.cy + s * (g.rad + d)), out)); edge = Math.min(edge, best); }
    return { glyph: +(1.05 / (glyphMax + .05)).toFixed(2), edge: +edge.toFixed(2), n, w: g.w, h: g.h }; }, [shot.toString('base64'), g, decode]);
}

const sections = [];
const section = (name, fn) => sections.push([name, fn]);

/* ---------------------------------------------------------------- cache, bundle */
section('cache', async () => {
  const sw = fs.readFileSync(path.join(path.dirname(PAGE), 'sw.js'), 'utf8'), c = (sw.match(/const CACHE = '([^']+)'/) || [])[1], a = (SRC.match(/const APP_BUILD='([^']+)'/) || [])[1];
  const v = s => +((s || '').match(/v(\d+)$/) || [0, 0])[1];
  ok(c && c === a && v(c) >= 127, 'cache: sw.js CACHE = APP_BUILD, v127 or later', { c, a });
  if (MAIN) { const M = fs.readFileSync(MAIN, 'utf8'), blk = (s, id) => (s.match(new RegExp('<' + (id === 'fwJs' ? 'script' : 'style') + ' id="' + id + '">[\\s\\S]*?</' + (id === 'fwJs' ? 'script' : 'style') + '>')) || [''])[0];
    ok(blk(SRC, 'fwJs').length > 1000 && blk(SRC, 'fwJs') === blk(M, 'fwJs') && blk(SRC, 'fwCss') === blk(M, 'fwCss'), 'bundle: both fred world blocks byte for byte main’s (v9 unchanged)', { js: blk(SRC, 'fwJs').length, css: blk(SRC, 'fwCss').length }); }
});

/* ---------------------------------------------------------------- 103.1: the fourth look */
section('styles', async () => {
  const o = await openW({ world: false }); const p = o.p;
  const pure = await p.evaluate(() => { const Q = window.__q103; return { list: Q.JHP_STYLES.slice(), w0: Q.jhpNorm({ style: 'world' }), w1: Q.jhpNorm({ style: 'world', x: 20, y: 30, zoom: 2, photoAt: 5, updatedAt: 6 }), w2: Q.jhpNorm({ style: 'world', photoAt: 5, goneAt: 9, x: 20 }),
    p0: Q.jhpNorm({ style: 'photo' }), ps0: Q.jhpNorm({ style: 'photo-stripes' }), u: Q.jhpNorm({ style: 'scene', photoAt: 4 }), m1: Q.jhpMerge({ style: 'stripes', updatedAt: 5 }, { style: 'world', updatedAt: 7 }), m2: Q.jhpMerge({ style: 'world', updatedAt: 9 }, { style: 'photo', photoAt: 3, updatedAt: 4 }) }; });
  ok(J(pure.list) === J(['stripes', 'photo', 'photo-stripes', 'world']), 'JHP_STYLES: the World the fourth look', pure.list);
  ok(pure.w0.style === 'world' && pure.w0.photoAt === 0 && pure.w0.x === 50 && pure.w0.zoom === 1, 'jhpNorm: a World with no photo stays the World (exempt from the no-photo reset)', pure.w0);
  ok(pure.w1.style === 'world' && pure.w1.photoAt === 5 && pure.w1.x === 20 && pure.w1.zoom === 2, 'jhpNorm: a World with a photo keeps the photo and its framing', pure.w1);
  ok(pure.w2.style === 'world' && pure.w2.photoAt === 0 && pure.w2.x === 50, 'jhpNorm: a World whose photo was removed: the World, no photo', pure.w2);
  ok(pure.p0.style === 'stripes' && pure.ps0.style === 'stripes' && pure.u.style === 'stripes' && pure.u.photoAt === 4, 'jhpNorm: Photo and Photo + stripes with no photo go back to the stripes (item 91), an unknown look too', [pure.p0.style, pure.ps0.style, pure.u]);
  ok(pure.m1.style === 'world' && pure.m2.style === 'photo' && pure.m2.photoAt === 3, 'jhpMerge: the newer edit, the newer photo (item 91’s rule, the World a look like the others)', [pure.m1, pure.m2]);
  // the sheet
  await sheet(p);
  const sh = await p.evaluate(() => [...document.querySelectorAll('#jHdr .jhp-th')].map(l => ({ v: l.dataset.jhpSt, name: l.querySelector('.jhp-tl').textContent, dis: l.querySelector('input').disabled, chk: l.querySelector('input').checked, text: l.textContent.replace(/\s+/g, ''), art: !!l.querySelector('.fwm, .fw-world') })));
  ok(J(sh.map(x => x.name)) === J(['Photo', 'Photo + stripes', 'Stripes', 'World']) && sh.every(x => x.text === x.name.replace(/\s+/g, '')) && !sh[3].dis && sh[2].chk && !sh.some(x => x.art), 'the sheet: four looks, titles only, the World offered with no photo (its own little picture, not fred world’s art)', sh);
  let chooser = 0; p.on('filechooser', () => chooser++);
  await p.click('#jHdr label[data-jhp-st="world"]'); await sleep(1200);
  let h = await header(p), w = await ready(p, 'sun');
  ok(chooser === 0 && h && h.style === 'world' && h.photoAt === 0 && !!w, 'World with no photo: no file picker, saved (no photo) and drawn', { chooser, h, w });
  const note = () => p.$eval('#jhpNote', n => n.textContent.trim());
  ok((await note()) === '', 'titles only: the sheet says nothing more on the World (no photo): its note empty', await note());
  await sheetDone(p);
  await reload(p); await tab(p, 'journal'); w = await ready(p, 'sun'); h = await header(p);
  ok(!!w && h.style === 'world', 'a reload keeps the World', { h, w });
  // the looks with no photo: Stripes, the World again, Photo (item 91: choose a photo first)
  await pick(p, 'stripes'); w = await W(p); ok(!w.on && !w.drawn && w.stripes === 'block' && (await header(p)).style === 'stripes', 'no photo: Stripes from the World (the art let go)', w);
  await pick(p, 'world'); ok(!!(await ready(p, 'sun')) && (await header(p)).style === 'world', 'no photo: the World again', await W(p));
  await sheetDone(p);
  // with a photo
  await choose(p, PHOTO); h = await until(async () => { const x = await header(p); return x && x.photoAt > 0 ? x : null; }, 30000);
  ok(h && h.style === 'photo' && (await W(p)).photo, 'Choose photo on the World: the photo is the header (Photo)', h);
  const at = h.photoAt; await until(() => p.evaluate(() => !document.getElementById('toast').classList.contains('show')), 5000);
  await pick(p, 'world'); w = await ready(p, 'sun'); h = await header(p); let idb = await idbPhoto(p);
  ok(!!w && !w.photo && h.style === 'world' && h.photoAt === at && idb && idb.at === at && !(await p.$eval('#jhpRmBox', b => b.hidden)), 'with a photo: the World keeps the photo (this device’s copy, the setting’s photoAt, Remove photo still offered), the header shows no photo', { h, idb: idb && idb.at, w });
  ok((await note()) === '', 'titles only: the sheet says nothing more on the World with a kept photo: its note empty', await note());
  await p.click('#jhpMoveBtn'); await until(() => p.$eval('#jHdrMove', m => m.classList.contains('open'))); await sleep(400);
  const mz = await p.evaluate(() => ({ stage: document.getElementById('jhpStage').offsetHeight, hero: Math.round(document.getElementById('jHero').getBoundingClientRect().height) }));
  await p.click('#jhpMCancel'); await until(() => p.$eval('#jHdrMove', m => !m.classList.contains('open'))); await sleep(300);
  ok(mz.stage === 230 && mz.hero >= 256, 'Move and zoom on the World frames the kept photo at the photo header’s 230 px (not the World’s ' + mz.hero + ')', mz);
  chooser = 0; await pick(p, 'photo'); h = await header(p); w = await W(p);
  ok(chooser === 0 && h.style === 'photo' && h.photoAt === at && w.photo && !w.on, 'Photo again from the World: no new pick, the same photo', { chooser, h });
  await pick(p, 'photo-stripes'); h = await header(p); ok(h.style === 'photo-stripes' && h.photoAt === at && (await p.$eval('#view-journal', v => v.className)).includes('jh-pst'), 'Photo + stripes from there', h);
  await pick(p, 'world'); await ready(p, 'sun'); await pick(p, 'stripes'); h = await header(p); ok(h.style === 'stripes' && h.photoAt === at, 'Stripes from the World keeps the photo', h);
  await pick(p, 'world'); await ready(p, 'sun');
  const asked = []; p.on('dialog', d => asked.push(d.message()));
  await p.click('#jhpRemove'); await sleep(800); h = await header(p); w = await W(p); idb = await idbPhoto(p);
  ok(h.style === 'world' && h.photoAt === 0 && h.goneAt >= at && !idb && w.on && w.drawn, 'Remove photo on the World: the photo gone, the World kept', { h, idb: !!idb, w });
  ok(asked.length === 1 && /Remove your header photo/.test(asked[0]) && !/stripes/i.test(asked[0]), 'Remove photo on the World: its question never says the header goes back to the stripes', asked);
  await sheetDone(p);
  // Show the crew off: the stripes, the World choice off (kept), on again: the World
  await p.evaluate(() => { window.__q103.settings.crewShow = false; localStorage.setItem('bluebird.settings.v2', JSON.stringify(window.__q103.settings)); window.__q103.jwRender(); });
  await sleep(300); w = await W(p); await sheet(p); const dis = await p.evaluate(() => ({ dis: document.querySelector('#jHdr label[data-jhp-st="world"] input').disabled, chk: [...document.querySelectorAll('#jhpStyles input:checked')].map(i => i.value), foc: document.activeElement && document.activeElement.value }));
  ok(!w.on && !w.drawn && w.stripes === 'block' && dis.dis && J(dis.chk) === J(['stripes']) && dis.foc === 'stripes' && (await header(p)).style === 'world', 'Show the crew off: the stripes (no crew drawn), the sheet checks the look drawn (Stripes, focused) and the World off, the choice kept', { w, dis });
  const u0 = (await header(p)).updatedAt; await p.click('#jHdr label[data-jhp-st="stripes"]'); await sleep(300); await p.click('#jHdr label[data-jhp-st="world"]', { force: true }); await sleep(300); /* (its input is disabled: a tap on its look) */
  { const h2 = await header(p), w2 = await W(p), c2 = await p.evaluate(() => [...document.querySelectorAll('#jhpStyles input:checked')].map(i => i.value));
    ok(h2.style === 'world' && h2.updatedAt === u0 && !w2.on && J(c2) === J(['stripes']), 'Show the crew off: a tap on Stripes (the look drawn) or on the World changes nothing (the World can’t be drawn, the choice kept)', { h2, c2 }); }
  await sheetDone(p);
  await p.evaluate(() => { window.__q103.settings.crewShow = true; window.__q103.jwRender(); }); await pick(p, 'world'); ok(!!(await ready(p, 'sun')), 'Show the crew on: the World again', await W(p));
  await sheetDone(p); await o.close();
});

/* ---------------------------------------------------------------- 103.2: the cut */
const cutOf = p => p.evaluate(() => { const Q = window.__q103, S = document.getElementById('jWorld'), svg = S.querySelector('svg'), R = svg.getBoundingClientRect(), H = document.getElementById('jHero').getBoundingClientRect(), vb = svg.getAttribute('viewBox').split(/\s+/).map(Number);
  const meets = e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 && b.right > R.left + .5 && b.left < R.right - .5 && b.bottom > R.top + .5 && b.top < R.bottom - .5; };
  const L = i => svg.querySelector(':scope>g.fw-L[style*="--fw-i:' + i + ';"], :scope>g.fw-L[style$="--fw-i:' + i + '"]');
  const parts = []; [4, 7, 9, 11, 13, 14, 15].forEach(i => svg.querySelectorAll(':scope>g.fw-L').forEach(g => { if (g.style.getPropertyValue('--fw-i').trim() === String(i)) [...g.children].forEach(c => parts.push({ i, cls: c.getAttribute('class') || c.tagName, meets: meets(c) })); }));
  const lay = i => [...svg.querySelectorAll(':scope>g.fw-L')].filter(g => g.style.getPropertyValue('--fw-i').trim() === String(i));
  const fog = svg.querySelector('.fw-fog'), stop = svg.querySelector('linearGradient stop');
  const whole = Q.jwCrop(Math.round(S.offsetWidth / 10) * 10, S.offsetHeight, S.offsetWidth < S.parentNode.offsetWidth);
  return { vb, want: whole, box: [Math.round(R.width), Math.round(R.height)], spot: [S.offsetWidth, S.offsetHeight], right: Math.round(H.right - R.right), bottom: Math.round(H.bottom - R.bottom), aspect: [+(vb[2] / vb[3]).toFixed(3), +(R.width / R.height).toFixed(3)],
    parts, outside: parts.filter(x => !x.meets).map(x => x.i + ':' + x.cls), back: lay(9).reduce((n, g) => n + g.children.length, 0), front: lay(14).reduce((n, g) => n + [...g.children].filter(c => /fw-vm/.test(c.getAttribute('class') || '')).length, 0),
    l13: lay(13).flatMap(g => [...g.children].map(c => c.getAttribute('class'))), freds: svg.querySelectorAll('g.fw-hover').length, sparkles: svg.querySelectorAll('.fw-sparkles,.fw-tw').length, sun: svg.querySelectorAll('.fw-sun,.fw-bunting').length,
    fog: fog ? getComputedStyle(fog).display : 'none', skyStop: stop ? getComputedStyle(stop).stopColor : null, nodes: S.querySelectorAll('*').length, fwhole: (() => { const d = document.createElement('div'); d.innerHTML = FW.scene('q', '', {}); return d.querySelectorAll('*').length; })(),
    fcut: (() => { const d = document.createElement('div'); d.innerHTML = FW.scene('q', '', { crop: vb }); return d.querySelectorAll('*').length; })() }; });
section('cut', async () => {
  for (const [w, h] of [[320, 568], [390, 844], [430, 932], [1280, 800], [1440, 900]]) {
    const o = await openW({ width: w, height: h }); const p = o.p; await tab(p, 'journal'); await ready(p, 'sun'); const c = await cutOf(p), desk = w >= 1100;
    ok(J(c.vb) === J(c.want) && Math.abs(c.aspect[0] - c.aspect[1]) / c.aspect[1] < .01, w + ' px: the cut is jwCrop of the band’s measured size, its shape the band’s (the slice trims nothing)', c);
    ok(c.vb[0] + c.vb[2] === 920 && c.vb[1] === 510 && c.vb[0] >= (desk ? 70 : 0), w + ' px: the cut’s right edge at 920, its top at 510, inside the scene' + (desk ? ', from 70 (the band’s left edge fades: the first stalk’s stem, 40-54, left out of it)' : ''), c.vb);
    ok(!c.outside.length && c.parts.length > 8, w + ' px: what is outside the cut is left out of the SVG: every figure, fan, stalk and icon in it meets the drawing (none hidden by the viewBox)', { outside: c.outside, n: c.parts.length });
    ok(c.back === 4 && c.front === 2 && J(c.l13) === J(['fw-hover fw-p1']) && c.freds === 1, w + ' px: the back row’s four, the front row’s two, fred; Coach Ashley not in the SVG', { back: c.back, front: c.front, l13: c.l13 });
    ok(c.nodes === c.fcut && c.nodes < c.fwhole * .55, w + ' px: the drawing is FW.scene cut (' + c.nodes + ' nodes; the whole scene ' + c.fwhole + ')', c);
    ok(c.fog === 'none' && /rgba\(0, 0, 0, 0\)|transparent/.test(c.skyStop) && !c.sparkles && !c.sun, w + ' px: fred world’s own sky see-through, its fog out, no sparkles, sun or bunting (the sky is the app’s)', { fog: c.fog, stop: c.skyStop, sp: c.sparkles });
    ok(c.box[1] === 200 && c.right === 0 && c.bottom === 0 && (desk ? c.box[0] === 440 : c.box[0] === w), w + ' px: the art a 200 px band at the header’s foot, ' + (desk ? 'at the right end of the timeline column, 440 px' : 'the whole width'), c);
    await o.close();
  }
  // a resize: the band cut again to its new shape (390 to 430 px: jwCrop(430, 200)), a new key
  { const o = await openW({ width: 390, height: 844 }); const p = o.p; await tab(p, 'journal'); const w0 = await ready(p, 'sun');
    await p.setViewportSize({ width: 430, height: 932 });
    const w1 = await until(async () => { const w = await W(p); return w.drawn && w.vb !== w0.vb ? w : null; }, 8000); const c = w1 ? await cutOf(p) : null;
    ok(w0.vb === '140 510 780 400' && !!w1 && w1.vb === '60 510 860 400' && w1.key !== w0.key && !!c && J(c.vb) === J(c.want) && Math.abs(c.aspect[0] - c.aspect[1]) / c.aspect[1] < .01 && c.box[0] === 430, 'a resize (390 to 430 px): the World cut again to the band’s new shape, a new key', { w0: w0 && w0.vb, w1, c: c && { vb: c.vb, want: c.want, aspect: c.aspect, box: c.box } });
    await o.close(); }
});

/* ---------------------------------------------------------------- 103.2: the sky */
section('sky', async () => {
  for (const k of Object.keys(KINDS)) {
    const o = await openW({ sky: k }); const p = o.p; await tab(p, 'journal'); const w = await ready(p, WANT[k]);
    const app = await p.evaluate(() => { const Q = window.__q103, all = JSON.parse(localStorage.getItem(Q.WX_CACHE_KEY) || '{}'), e = Object.values(all)[0]; return Q.wxSkyOf(e.wxLast) || 'night'; });
    const wantL = k === 'night' ? [] : [WANT[k]];
    const look = await p.evaluate(() => { const H = document.getElementById('jHero'), sc = H.querySelector(':scope>.rwx-scene'), hr = H.getBoundingClientRect(), r = sc && sc.getBoundingClientRect(), cs = sc && getComputedStyle(sc);
      return { bg: getComputedStyle(H).backgroundImage, sc: sc ? { mask: cs.maskImage, wmask: cs.webkitMaskImage, top: Math.round(r.top - hr.top), bottom: Math.round(hr.bottom - r.bottom), left: Math.round(r.left - hr.left), width: Math.round(r.width - hr.width) } : null }; });
    const scOK = k === 'night' ? !look.sc || look.sc.top === 0 : !!look.sc && look.sc.mask === 'none' && /^none$|^$/.test(look.sc.wmask || 'none') && look.sc.top === 0 && look.sc.bottom === 0 && look.sc.left === 0 && look.sc.width === 0;
    const bgOK = k === 'night' ? /rgb\(27, 42, 85\).*rgb\(61, 82, 136\)/.test(look.bg) : true;
    ok(!!w && J(w.layers) === J(wantL) && app === WANT[k] && (k === 'night' ? w.spotSky === 'night' : !w.spotSky) && scOK && bgOK, k + ': the sky as the weather card picks it (' + WANT[k] + '), item 87’s layer' + (k === 'night' ? ' (none: a clear night, its night-blue gradient, fred world’s night ground)' : ' unmasked, filling the header'), { w, app, look });
    await o.close();
  }
  { const o = await openW({ sky: 'day' }); const p = o.p; await tab(p, 'journal'); const w = await ready(p, 'day'); const bg = await p.$eval('#jHero', h => getComputedStyle(h).backgroundImage);
    ok(!!w && !w.layers.length && !w.heroSky && /gradient/.test(bg), 'none saved today: the day sky (no layer, the header’s own day blue)', { w, bg }); await o.close(); }
  { const st = { 'bluebird.wxcache.v1': { [cacheKey('2026-10-28')]: entry('rain', Date.parse('2026-10-28T07:00:00-07:00')), [cacheKey(DAY, '06:00', 'Fishers, IN')]: entry('snow', Date.parse(DAY + 'T05:00:00-07:00')), [cacheKey(DAY, '09:00', 'Zionsville, IN') + '|39.95,-86.26']: entry('fog', Date.parse(DAY + 'T08:00:00-07:00')), [cacheKey('2026-10-30')]: entry('rain', Date.parse(DAY + 'T09:00:00-07:00')) } };
    const o = await openW({ sky: 'day', storage: st }); const p = o.p; await tab(p, 'journal'); const w = await ready(p, 'fog');
    ok(!!w, 'today’s newest saved forecast wins (yesterday’s and tomorrow’s ignored; a picked place’s key too)', await W(p)); await o.close(); }
  // the ride nearest now (15:00): a 14:00 ride saved early beats an 08:00 one saved later; an evening's clear night (20:00) is not the sky
  // at 15:00 (more than 2 h before it), the morning's sun is; one at 16:00 is (within 2 h); at 21:00 the 20:00 night is
  { const at = (k, st, hh) => [cacheKey(DAY, String(Math.floor(st / 60)).padStart(2, '0') + ':00'), entry(k, Date.parse(DAY + 'T' + hh + ':00:00-07:00'), st)];
    const C = (...e) => ({ 'bluebird.wxcache.v1': Object.fromEntries(e) });
    const cases = [['nearest', C(at('rain', 840, '06'), at('snow', 480, '12')), NOW, 'rain'], ['evening', C(at('sun', 480, '07'), at('night', 1200, '12')), NOW, 'sun'],
      ['evening only', C(at('night', 1200, '12')), NOW, 'day'], ['soon', C(at('sun', 480, '07'), at('night', 960, '12')), NOW, 'night'], ['after dark', C(at('sun', 480, '07'), at('night', 1200, '12')), DAY + 'T21:00:00-07:00', 'night']];
    for (const [lab, st, now, want] of cases) { const o = await openW({ sky: 'day', storage: st, now }); const p = o.p; await tab(p, 'journal'); const w = await ready(p, want, 8000);
      ok(!!w, 'the sky now: ' + lab + ' (' + now.slice(11, 16) + '): ' + want, await W(p)); await o.close(); } }
  // the forecast changing while the Journal shows: the sky cross-fades, the art drawn again only then
  { const o = await openW({ sky: 'sun', motion: true }); const p = o.p; await tab(p, 'journal'); await ready(p, 'sun'); await sleep(400);
    await p.evaluate(() => { window.__q103s = document.querySelector('#jWorld svg'); });
    const put = (kind, hh) => p.evaluate(([e, k]) => window.__q103.wxCachePut(k, e), [entry(kind, Date.now() + hh * 1000), cacheKey(DAY, '1' + hh + ':00')]);
    await put('rain', 1); const fade = await until(async () => { const w = await W(p); return w.layers.includes('sun:out') && w.layers.includes('rain') ? w : null; }, 3000, 30);
    const w1 = await ready(p, 'rain'); const re = await p.evaluate(() => document.querySelector('#jWorld svg') !== window.__q103s);
    ok(!!fade && !!w1 && re && /^world:rain:/.test(w1.key), 'a new forecast saved while the Journal shows: the sky cross-fades in place (sun out, rain in), the art drawn again (keyed on the sky)', { fade, w1 });
    await p.evaluate(() => { window.__q103s = document.querySelector('#jWorld svg'); }); await put('rain', 2); await sleep(800);
    const kept = await p.evaluate(() => document.querySelector('#jWorld svg') === window.__q103s); const w2 = await W(p);
    ok(kept && w2.sky === 'rain' && J(w2.layers) === J(['rain']), 'the same sky saved again: nothing drawn again (the drawing kept)', w2);
    await o.close(); }
});

/* ---------------------------------------------------------------- 103.3: AA over every sky */
/* where the words stand: the title's (and the day's line's) box, scrim included, against the art band and each crew head's drawing (.fw-ch-head) */
const place = p => p.evaluate(() => { const H = document.getElementById('jHero'), A = document.getElementById('jWorld').getBoundingClientRect(), hr = H.getBoundingClientRect(), bx = e => e.getBoundingClientRect();
  const words = [H.querySelector('.jh-t'), H.querySelector('.jw-hol')].filter(e => e && !e.hidden && e.getClientRects().length).map(bx);
  const heads = [...document.querySelectorAll('#jWorld .fw-ch-head')].map(bx).filter(b => b.width > 0);
  const under = heads.map(h => Math.max(0, ...words.map(t => Math.max(0, Math.min(h.right, t.right) - Math.max(h.left, t.left)) * Math.max(0, Math.min(h.bottom, t.bottom) - Math.max(h.top, t.top)) / (h.width * h.height))));
  return { hh: Math.round(hr.height), art: [Math.round(A.top - hr.top), Math.round(A.height), Math.round(hr.bottom - A.bottom)], low: Math.max(...words.map(t => t.bottom)) - A.top, heads: heads.length, under: +Math.max(0, ...under).toFixed(3) }; });
section('aa', async () => {
  const skies = ['sun', 'heat', 'freeze', 'wind', 'snow', 'fog', 'clouds', 'rain', 'night', 'day'], bad = [], badP = [];
  let n = 0;
  for (const [w, h] of [[320, 568], [390, 844], [430, 932]]) for (const sc of [1, 1.5, 2]) {
    const o = await openW({ width: w, height: h, scale: sc, sky: 'day' }); const p = o.p; await tab(p, 'journal'); await ready(p, 'day');
    for (const k of skies) {
      if (k !== 'day') { await p.evaluate(([e, key]) => { localStorage.setItem(window.__q103.WX_CACHE_KEY, JSON.stringify({ [key]: e })); window.__q103.jwRender(); }, [entry(k === 'night' ? 'night' : k, Date.now()), cacheKey(DAY, k === 'night' ? '16:00' : '08:00')]); }
      else await p.evaluate(() => { localStorage.removeItem(window.__q103.WX_CACHE_KEY); window.__q103.jwRender(); });
      await p.evaluate(() => window.scrollTo(0, 0)); await ready(p, k); await settle(p, 120);
      const t = await textAA(p, '#jHero .jh-t'), cam = await btnAA(p, '#jhCam'), add = await btnAA(p, '#jNoteAdd'); n++;
      const r = { w, sc, k, t, cam, add };
      if (!(t >= 4.5 && cam.glyph >= 3 && cam.edge >= 3 && add.glyph >= 3 && add.edge >= 3 && cam.w >= 44 && cam.h >= 44 && add.w >= 44 && add.h >= 44)) bad.push(r);
      const pl = await place(p); if (!(pl.heads === 6 && pl.under === 0 && pl.low <= .5 && pl.art[1] === 200 && pl.art[2] === 0 && (sc === 1 ? pl.hh === 256 : pl.hh > 256))) badP.push({ w, sc, k, pl });
    }
    await o.close();
  }
  ok(!bad.length && n === 90, 'the title 4.5:1 on its scrim, the camera’s and the +’s glyphs and circles 3:1, 44 px targets: 10 skies at 320 / 390 / 430 px and 100 / 150 / 200% text (' + n + ' cases)', bad.slice(0, 6));
  ok(!badP.length && n === 90, 'the title in the sky above the art band, no crew head under it; 256 px at 100% text, taller at 150 and 200% (the band 200 px at the foot): ' + n + ' cases', badP.slice(0, 6));
  // the run's side (no graphite on the Journal: the run's theme is Plan's), the computer layout, the day's line (winter)
  { const o = await openW({ sky: 'sun', query: '?sky=sun', settings: { sport: 'run' } }); const p = o.p; await tab(p, 'journal'); await ready(p, 'sun');
    const r = { run: await p.evaluate(() => [document.documentElement.classList.contains('sport-run'), document.documentElement.classList.contains('run-theme')]), t: await textAA(p, '#jHero .jh-t'), cam: await btnAA(p, '#jhCam'), add: await btnAA(p, '#jNoteAdd') };
    ok(r.run[0] && !r.run[1] && r.t >= 4.5 && r.cam.edge >= 3 && r.add.edge >= 3 && r.cam.glyph >= 3 && r.add.glyph >= 3, 'the run’s side: AA as on the ride (the Journal has no graphite)', r); await o.close(); }
  for (const [w, h, k, sc] of [[1280, 800, 'sun', 1], [1440, 900, 'snow', 1], [1280, 800, 'night', 1], [1280, 800, 'sun', 2]]) { const o = await openW({ width: w, height: h, sky: k, scale: sc }); const p = o.p; await tab(p, 'journal'); await ready(p, k);
    const r = { dk: await p.evaluate(() => document.documentElement.classList.contains('dk')), t: await textAA(p, '#jHero .jh-t'), cam: await btnAA(p, '#jhCam'), add: await btnAA(p, '#jNoteAdd'), pl: await place(p) };
    ok((sc > 1 || r.dk) && r.t >= 4.5 && r.cam.edge >= 3 && r.add.edge >= 3 && r.cam.glyph >= 3 && r.add.glyph >= 3 && r.pl.under === 0 && r.pl.low <= .5, w + ' px (' + (sc > 1 ? 'at 200% text: html.dk off there' : 'the computer layout') + '), ' + k + ': AA, the title above the art', r); await o.close(); }
  for (const [sea, day, line, sc, w0] of [['winter', '2026-12-24', 'Happy holidays', 1, 390], ['winter', '2026-12-24', 'Happy holidays', 2, 320], ['winter', '2026-12-24', 'Happy holidays', 2, 375], ['halloween', '2026-10-31', 'Happy Halloween', 1, 390], ['halloween', '2026-10-31', 'Happy Halloween', 2, 320]]) {
    const o = await openW({ sky: 'snow', now: day + 'T10:00:00' + (sea === 'winter' ? '-08:00' : '-07:00'), date: day, width: w0, height: w0 === 320 ? 568 : 844, scale: sc }); const p = o.p; await tab(p, 'journal'); await ready(p, 'snow');
    const L = await p.evaluate(() => { const e = document.querySelector('#jHero .jw-hol'); return e ? { t: e.textContent, shown: !e.hidden && e.getClientRects().length > 0, aria: !e.closest('[aria-hidden="true"]') } : { t: null, shown: false }; });
    const t = L.shown ? await textAA(p, '#jHero .jw-hol') : null, tt = await textAA(p, '#jHero .jh-t');
    const k = (await W(p)).key, pl = await place(p);
    ok(L.t === line && L.shown && L.aria && t >= 4.5 && tt >= 4.5 && new RegExp('^world:snow:' + sea + ':').test(k) && pl.under === 0 && pl.low <= .5 && pl.hh > 256, sea + ' (' + day + ', ' + w0 + ' px / ' + sc * 100 + '%): the scene in its ' + sea + ' dress, the day named in real text under the title, 4.5:1, both above the art (the header grows)', { L, t, tt, k, pl }); await o.close(); }
});

/* ---------------------------------------------------------------- fred once; titles only */
section('once', async () => {
  for (const [w, h] of [[390, 844], [1280, 800]]) {
    const o = await openW({ width: w, height: h }); const p = o.p;
    await p.click('#calcBtn'); await until(() => p.evaluate(() => getComputedStyle(document.getElementById('results')).display !== 'none'), 30000); await sleep(1500);
    await tab(p, 'journal'); await ready(p, 'sun');
    const r = await p.evaluate(() => { const shown = e => e.getClientRects().length > 0 && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden';
      const spots = [...document.querySelectorAll('.fwm')].filter(e => e.querySelector('svg') && shown(e)).map(e => e.id || e.className.split(' ')[0]);
      const H = document.getElementById('jHero'), T = []; const tw = document.createTreeWalker(H, NodeFilter.SHOW_TEXT); for (let t; (t = tw.nextNode());) { if (t.parentElement.closest('svg,[hidden]')) continue; if (t.data.trim()) T.push(t.data.trim()); }
      return { spots, text: T, inPage: document.querySelectorAll('.fwm g.fw-hover').length }; });
    ok(J(r.spots) === J(['jWorld']) && r.inPage === 1, w + ' px: the World’s fred the one fred on the page (the Plan’s parked)', r);
    ok(J(r.text) === J(['My Journal']), w + ' px: titles only: the header’s words are "My Journal"', r.text);
    await o.close();
  }
});

/* ---------------------------------------------------------------- 103.4: print and forced colours; the computer layout */
const mediaLook = p => p.evaluate(() => { const H = document.getElementById('jHero'), S = document.getElementById('jWorld'), sc = H.querySelector(':scope>.rwx-scene'), t = H.querySelector('.jh-t');
  return { h: Math.round(H.getBoundingClientRect().height), stripes: getComputedStyle(H.querySelector('.jh-stripes')).display, art: getComputedStyle(S).display, svg: S.querySelector('svg') ? getComputedStyle(S.querySelector('svg')).display : 'none', sky: sc ? getComputedStyle(sc).display : 'none', fog: H.querySelector(':scope>.rwx-fog') ? getComputedStyle(H.querySelector(':scope>.rwx-fog')).display : 'none', bg: getComputedStyle(t).backgroundColor, shadow: getComputedStyle(t).textShadow }; });
section('media', async () => {
  for (const [w, h] of [[390, 844], [1280, 800]]) {
    const o = await openW({ width: w, height: h, sky: 'rain', query: '?sky=rain' }); const p = o.p; await tab(p, 'journal'); await ready(p, 'rain'); const scr = await mediaLook(p);
    await p.emulateMedia({ media: 'print' }); await sleep(200); const pr = await mediaLook(p);
    await p.emulateMedia({ media: 'screen', forcedColors: 'active' }); await sleep(200); const fc = await mediaLook(p);
    await p.emulateMedia({ media: 'screen', forcedColors: 'none' }); await sleep(150); const back = await mediaLook(p);
    ok(scr.stripes === 'none' && scr.art === 'block' && scr.sky === 'block' && scr.h === 256, w + ' px, the screen: the World (no stripes, the art and the sky, 256 px)', scr);
    ok(pr.stripes === 'block' && pr.art === 'none' && pr.sky === 'none' && pr.fog === 'none' && pr.h === 200 && /rgba\(0, 0, 0, 0\)/.test(pr.bg), w + ' px, print: the stripes header (200 px, the stripes, the title’s halo; no art, sky or scrim)', pr);
    ok(fc.stripes === 'block' && fc.art === 'none' && fc.sky === 'none' && fc.fog === 'none' && fc.h === 200, w + ' px, forced colours: the stripes header (the art and the sky out)', fc);
    ok(J(back) === J(scr), w + ' px: back on the screen as before', back); await o.close();
    // forced colours: the title and the camera as the stripes header draws them (none of the World's scrim box or halo fill)
    const fcLook = async world => { const x = await openW({ width: w, height: h, sky: 'rain', world }); await tab(x.p, 'journal'); if (world) await ready(x.p, 'rain'); await x.p.emulateMedia({ media: 'screen', forcedColors: 'active' }); await sleep(200);
      const r = await x.p.evaluate(() => { const t = getComputedStyle(document.querySelector('#jHero .jh-t')), c = getComputedStyle(document.querySelector('#jhCam>span')), a = getComputedStyle(document.querySelector('#jNoteAdd>span'));
        return { t: [t.backgroundColor, t.padding, t.margin, t.boxShadow, t.borderRadius], cam: [c.backgroundColor, c.boxShadow], add: [a.backgroundColor, a.boxShadow], hh: Math.round(document.getElementById('jHero').getBoundingClientRect().height) }; }); await x.close(); return r; };
    const fw = await fcLook(true), fs0 = await fcLook(false);
    ok(J(fw) === J(fs0), w + ' px, forced colours: the World’s title and buttons drawn as the stripes header’s (no scrim box, no halo fill)', { world: fw, stripes: fs0 });
  }
});
section('desk', async () => {
  for (const [w, h] of [[1280, 800], [1440, 900]]) {
    const o = await openW({ width: w, height: h, query: '?sky=sun' }); const p = o.p; await tab(p, 'journal'); await ready(p, 'sun');
    const r = await p.evaluate(() => { const H = document.getElementById('jHero').getBoundingClientRect(), S = document.getElementById('jWorld').getBoundingClientRect(), sc = document.querySelector('#jHero>.rwx-scene').getBoundingClientRect(), col = document.getElementById('view-journal').getBoundingClientRect(), t = document.querySelector('#jHero .jh-t').getBoundingClientRect();
      return { dk: document.documentElement.classList.contains('dk'), hero: [Math.round(H.left), Math.round(H.width)], col: [Math.round(col.left), Math.round(col.width)], sky: [Math.round(sc.left - H.left), Math.round(sc.width)], art: [Math.round(H.right - S.right), Math.round(S.width), Math.round(S.left - H.left)], title: [Math.round(t.left - H.left), Math.round(t.right - H.left)], freds: document.querySelectorAll('.fwm g.fw-hover').length,
        panes: [...document.querySelectorAll('.view')].filter(v => getComputedStyle(v).display !== 'none').map(v => v.id) }; });
    ok(r.dk && J(r.panes) === J(['view-journal']) && r.hero[1] === 760 && r.sky[0] === 0 && r.sky[1] === r.hero[1] && r.art[0] === 0 && r.art[1] === 440 && r.freds === 1, w + ' px: the computer layout: the sky across the timeline column (760 px), the crew at its right end (440 px), one fred', r);
    const m = await p.$eval('#jWorld', e => getComputedStyle(e).maskImage);
    const g = m.split(/,\s*(?=linear-gradient)/);
    ok(g.length === 2 && g.some(x => !/90deg/.test(x) && /16px\)$/.test(x)) && g.some(x => /^linear-gradient\(90deg/.test(x) && /64px\)$/.test(x)), w + ' px: the band’s top (16 px) and left (64 px) edges fade into the sky', m);
    // the compact bar: item 90's stripes, as on the stripes header
    await p.evaluate(() => window.scrollTo(0, 1e5)); const bar = await until(() => p.evaluate(() => { const b = document.getElementById('jFold'); if (!b.classList.contains('jf-vis') || getComputedStyle(b).opacity !== '1') return null;
      const st = b.querySelector('.jh-cst'), f = s => getComputedStyle(document.querySelector(s)).fill; return { cst: getComputedStyle(st).display, w: Math.round(st.getBoundingClientRect().width), c: [f('#jFold .jh-c1'), f('#jFold .jh-c2')], s: [f('#jHero .jh-s1'), f('#jHero .jh-s2')] }; }), 6000);
    ok(!!bar && bar.cst === 'block' && bar.w > 0 && J(bar.c) === J(bar.s), w + ' px: the compact bar keeps item 90’s stripes on the World (its colours the stripes’)', bar);
    await o.close();
  }
});

/* ---------------------------------------------------------------- motion */
section('motion', async () => {
  { const o = await openW({ motion: true, file: HOOKED }); const p = o.p; await tab(p, 'journal');
    const t0 = Date.now(); const go = await until(() => p.evaluate(() => document.getElementById('jWorld').classList.contains('fwm-go')), 3000, 30); const tg = Date.now(); let max = 0, mine = 0, goOff = 0, loopEnd = 0;
    while (Date.now() - t0 < 10000) { const [a, b, g] = await p.evaluate(() => [document.getAnimations().filter(a => String(a.animationName || '').startsWith('fw-') && a.playState === 'running').length, document.getAnimations().filter(a => String(a.animationName || '').startsWith('fw-') && a.playState === 'running' && a.effect.target.closest('#jWorld')).length, document.getElementById('jWorld').classList.contains('fwm-go')]);
      max = Math.max(max, a); mine = Math.max(mine, b); if (b) loopEnd = Date.now() - tg; if (!g && !goOff) goOff = Date.now() - tg; if (!g && Date.now() - t0 > 2000) break; await sleep(100); }
    const end = Date.now() - t0, movedMs = Math.max(goOff, loopEnd); await sleep(300); const after = await running(p);
    ok(!!go && mine >= 10 && max <= 30 && movedMs >= 5500 && end <= 9500 && after === 0, 'the World moves when first seen (' + mine + ' loops, at most 30 on the page) for ' + movedMs + ' ms (5.5 s or more: round rule a’s 6-8 s), still by ' + end + ' ms, nothing running after', { go, mine, max, goOff, loopEnd, end, after });
    const svg0 = await p.evaluate(() => { window.__q103s = document.querySelector('#jWorld svg'); return 1; });
    await p.evaluate(() => window.__q103.jwRender()); await hidePage(p, true); await hidePage(p, false); await sleep(600);
    ok(!(await W(p)).go && await p.evaluate(() => document.querySelector('#jWorld svg') === window.__q103s), 'a re-render and the app back in front: kept, still', await W(p));
    await tab(p, 'plan'); const pl = await W(p); const plR = await runningIn(p, '#jWorld');
    await tab(p, 'journal'); await sleep(700); const back = await W(p);
    ok(pl.parked && !pl.drawn && plR === 0 && back.drawn && !back.go && back.key === pl.key, 'Plan and back: the World parked while Plan shows (nothing of it in the page), back still (seen in this app open)', { pl, back });
    await p.evaluate(([e, k]) => window.__q103.wxCachePut(k, e), [entry('rain', Date.now()), cacheKey(DAY, '09:00')]); await ready(p, 'rain'); await sleep(600); /* (a sky with loops of its own: rain) */
    const sky0 = await rwxIn(p); await hidePage(p, true); await sleep(300); const hid = await running(p), hidSky = await rwxIn(p); await hidePage(p, false); await sleep(300); const sky1 = await rwxIn(p);
    ok(sky0 > 0 && hidSky === 0 && sky1 > 0, 'the page hidden: the sky’s own loops (item 87’s rwx-) paused too, and on again when it shows', { sky0, hidSky, sky1 });
    await appOpen(p); const again = await until(() => p.evaluate(() => document.getElementById('jWorld').classList.contains('fwm-go')), 3000, 30);
    ok(hid === 0 && !!again, 'the page hidden: nothing running; a new app open: it moves once more', { hid, again });
    await sleep(9500);
    // the header wholly under the app header and the compact bar: the sky's loops wait (as off screen); back on screen: they run
    await p.evaluate(() => window.scrollTo(0, 1e5)); const cov = await until(() => p.evaluate(() => { const H = document.getElementById('jHero'), hd = document.querySelector('body>header').getBoundingClientRect().bottom, b = document.getElementById('jFold');
      return b.classList.contains('on') && H.getBoundingClientRect().bottom <= hd + b.offsetHeight + .5 ? { cls: H.classList.contains('jw-cov'), bottom: Math.round(H.getBoundingClientRect().bottom), bar: Math.round(hd + b.offsetHeight) } : null; }), 6000);
    await sleep(400); const covSky = await rwxIn(p), covFw = await runningIn(p, '#jHero');
    await p.evaluate(() => window.scrollTo(0, 0)); await sleep(800); const topSky = await rwxIn(p);
    ok(!!cov && cov.cls && covSky === 0 && covFw === 0 && topSky > 0, 'the header covered by the compact bar (scrolled to the end): the sky’s loops wait, nothing of the World runs; scrolled back: the sky runs again', { cov, covSky, covFw, topSky });
    await p.evaluate(([e, k]) => window.__q103.wxCachePut(k, e), [entry('snow', Date.now()), cacheKey(DAY, '11:00')]);
    const moved = await until(() => p.evaluate(() => document.getElementById('jWorld').classList.contains('fwm-go') && /^world:snow:/.test(window.__q103.FWM.get(document.getElementById('jWorld')).k)), 4000, 30);
    ok(!!moved, 'a new sky: drawn again and moving again', await W(p));
    const ms = await p.evaluate(() => (window.__q103m || []).map(x => x.paint.length));
    ok(ms.length >= 2 && ms.every(n => n > 0), 'every drawing of the World after the first paint', ms);
    await o.close(); }
  // a resize after it settled: cut again (a new key), still (decision 4: the same sky and look, seen in this app open)
  { const o = await openW({ motion: true, file: HOOKED, width: 390, height: 844 }); const p = o.p; await tab(p, 'journal'); const w0 = await ready(p, 'sun');
    await until(() => p.evaluate(() => { const S = document.getElementById('jWorld'); return S.classList.contains('fwm') && !S.classList.contains('fwm-go'); }), 12000, 100); await sleep(1200);
    await p.setViewportSize({ width: 430, height: 932 }); const t0 = Date.now(); let go = false, key = null;
    while (Date.now() - t0 < 3000) { const r = await p.evaluate(() => { const S = document.getElementById('jWorld'), Q = window.__q103, r = Q.FWM.get(S); return [S.classList.contains('fwm-go'), r && r.k, document.getAnimations().filter(a => String(a.animationName || '').startsWith('fw-') && a.playState === 'running' && a.effect.target.closest('#jWorld')).length]; }); go = go || r[0] || r[2] > 0; key = r[1]; await sleep(50); }
    ok(!!w0 && key && key !== w0.key && /60,510,860,400$/.test(key) && !go, 'a resize after the World settled (390 to 430 px): cut again (' + key + '), still: no move in the next 3 s', { from: w0 && w0.key, key, go });
    // back to the Journal after a new sky was saved meanwhile: one drawing inserted (the parked one let go, never put back to be drawn over)
    await tab(p, 'plan'); await p.evaluate(([e, k]) => window.__q103.wxCachePut(k, e), [entry('rain', Date.now()), cacheKey(DAY, '09:00')]); await sleep(400);
    await p.evaluate(() => { window.__q103m = []; }); await tab(p, 'journal'); const w1 = await ready(p, 'rain');
    const m = await p.evaluate(() => (window.__q103m || []).map(x => ({ key: x.key, drew: x.drew, ms: x.ms })));
    ok(!!w1 && m.length >= 1 && m[0].drew && /^world:rain:/.test(m[0].key) && m.every(x => x.key === w1.key), 'back to the Journal after a new sky saved meanwhile: one World insert (the new sky’s; later calls keep it), the parked one let go, never put back', m);
    await o.close(); }
  // the page opening on the Journal: the World is not drawn in the first render (no frame yet) but after it
  { const o = await open(HOOKED, { athlete: 'A', browser, motion: true, repo: REPO, now: NOW, settle: 1500, settings: WORLD, storage: cacheOf('sun'), route: () => null });
    await o.ctx.addInitScript(() => { window.__q103first = 1; }); await reload(o.p); await o.p.waitForTimeout(1500); ERRS.push(o.errors);
    const m = await o.p.evaluate(() => ({ act: document.getElementById('view-journal').classList.contains('active'), calls: (window.__q103m || []).map(x => ({ paint: x.paint, t: Math.round(x.t0), key: x.key })), fp: (performance.getEntriesByType('paint')[0] || {}).startTime }));
    ok(m.act && m.calls.length >= 1 && m.calls[0].paint.length > 0 && m.calls[0].t >= m.fp, 'a page opening on the Journal: the World built after the first paint, never in the first render', m); await o.close(); }
  for (const [lab, oo] of [['Reduce Motion', { motion: false }], ['Animate the world off', { motion: true, settings: { worldMotion: false } }]]) {
    const o = await openW(oo); const p = o.p; await tab(p, 'journal'); await ready(p, 'sun'); let go = false, n = 0;
    for (let i = 0; i < 30; i++) { const r = await p.evaluate(() => [document.getElementById('jWorld').classList.contains('fwm-go'), document.getAnimations().filter(a => String(a.animationName || '').startsWith('fw-') && a.playState === 'running' && a.effect.target.closest('#jWorld')).length]); go = go || r[0]; n = Math.max(n, r[1]); await sleep(100); }
    const rm = await p.evaluate(() => [document.getElementById('jWorld').classList.contains('fw-rm'), document.documentElement.classList.contains('fw-anim')]);
    ok(!go && n === 0 && rm[0] && !rm[1], lab + ': the World still (the spot .fw-rm, no html.fw-anim, nothing running)', { go, n, rm }); await o.close();
  }
});

/* ---------------------------------------------------------------- the views not showing parked; budgets */
section('park', async () => {
  const o = await openW({ motion: true }); const p = o.p; await sleep(1500);
  await p.click('#calcBtn'); await until(() => p.evaluate(() => getComputedStyle(document.getElementById('results')).display !== 'none'), 30000); await sleep(9500);
  const plan = await p.evaluate(() => ({ spots: [...document.querySelectorAll('#view-plan .fwm')].filter(e => e.querySelector('svg')).map(e => e.id || e.className.split(' ')[0]), nodes: document.querySelectorAll('.fwm *').length }));
  await tab(p, 'journal'); await ready(p, 'sun');
  const jr = await p.evaluate(() => ({ plan: document.querySelectorAll('#view-plan .fwm, #view-plan svg[class*="fw-"]').length, parked: [...window.__q103.FWP.keys()].map(e => e.id || e.className.split(' ')[0]), nodes: document.querySelectorAll('.fwm *').length }));
  ok(plan.spots.length >= 3 && jr.plan === 0 && jr.parked.length === plan.spots.length && jr.nodes <= 1200, 'the Journal with the World: the Plan’s drawings parked (' + plan.spots.length + ': ' + plan.spots.join(', ') + '), the page ' + jr.nodes + ' FW nodes', { plan, jr });
  await tab(p, 'plan'); await sleep(800);
  const pb = await p.evaluate(() => ({ spots: [...document.querySelectorAll('#view-plan .fwm')].filter(e => e.querySelector('svg')).map(e => e.id || e.className.split(' ')[0]), go: document.querySelectorAll('#view-plan .fwm-go').length, world: document.querySelectorAll('#jWorld *').length, parked: window.__q103.FWP.size }));
  ok(J(pb.spots) === J(plan.spots) && pb.go === 0 && pb.world === 0 && pb.parked === 1, 'back on Plan: its drawings as they were and still (seen in this app open), the World parked', pb);
  await tab(p, 'journal'); await pick(p, 'stripes'); await sheetDone(p);
  const st = await p.evaluate(() => ({ parked: window.__q103.FWP.size, plan: [...document.querySelectorAll('#view-plan .fwm')].filter(e => e.querySelector('svg')).length }));
  ok(st.parked === 0 && st.plan === plan.spots.length, 'the World not chosen: nothing parked, the Plan’s drawings back in the page', st);
  await o.close();
});
section('budgets', async () => {
  // the busiest look (winter: fred's lights), the crew on, after a Crunch, phone and computer layout
  for (const [w, h] of [[390, 844], [430, 932], [1280, 800]]) {
    const o = await openW({ width: w, height: h, motion: true, sky: 'snow', now: '2026-12-24T10:00:00-08:00', date: '2026-12-24' }); const p = o.p; await sleep(1200);
    await p.click('#calcBtn'); await until(() => p.evaluate(() => getComputedStyle(document.getElementById('results')).display !== 'none'), 30000); await sleep(1000);
    await tab(p, 'journal'); const t0 = Date.now(); let max = 0, nodes = 0;
    while (Date.now() - t0 < 9000) { const r = await p.evaluate(() => [document.getAnimations().filter(a => String(a.animationName || '').startsWith('fw-') && a.playState === 'running').length, document.querySelectorAll('.fwm *').length]); max = Math.max(max, r[0]); nodes = Math.max(nodes, r[1]); await sleep(100); }
    ok(max <= 30 && max >= 20 && nodes <= 1200, w + ' px, winter, after a Crunch: at most 30 running FW animations (' + max + ') and 1,200 FW nodes (' + nodes + ') on the Journal', { max, nodes }); await o.close();
  }
  // the insert at 6x: the World's build and its fwMount call (and a forced layout of its spot), five fresh drawings, the median
  { const o = await openW({}); const p = o.p; await tab(p, 'journal'); await ready(p, 'sun'); const cdp = await p.context().newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 });
    let T = []; for (let tr = 0; tr < 2 && !(T.length === 5 && T[4] <= 50); tr++) { T = []; /* (a window the host made slow is read once more) */
      for (let i = 0; i < 5; i++) { await p.evaluate(() => { const Q = window.__q103, S = document.getElementById('jWorld'); Q.fwMount(S, ''); window.__q103m = []; Q.jwRender(); }); await sleep(400); /* (the drawing let go, then drawn afresh: the build and the call) */
        const m = await p.evaluate(() => (window.__q103m || []).filter(x => x.drew).map(x => x.ms)); if (m.length) T.push(m[0]); } T.sort((a, b) => a - b); }
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    ok(T.length === 5 && T[4] <= 50, 'the World’s insert at 6x (its build, the fwMount call and a forced layout), five fresh drawings: ' + T.join(', ') + ' ms, none over 50', T); await o.close(); }
  // signed in with a built rider (the header's avatar is art too)
  { const be = new Backend(); const { sync } = buildPages(PAGE); const A = await openSync(sync, be, { label: 'A', browser, motion: true, settings: Object.assign({ rider: { skin: 'deep', hairStyle: 'curly' } }, WORLD), storage: cacheOf('sun') }); ERRS.push(A.errors); const p = A.p; await sleep(1500);
    await p.click('#calcBtn'); await until(() => p.evaluate(() => getComputedStyle(document.getElementById('results')).display !== 'none'), 30000); await sleep(800);
    await tab(p, 'journal'); await ready(p, 'sun'); const r = await p.evaluate(() => ({ av: !!document.querySelector('.hav .av-r svg'), nodes: document.querySelectorAll('.fwm *').length }));
    ok(r.av && r.nodes <= 1200, 'signed in with a built rider (its avatar drawn): ' + r.nodes + ' FW nodes on the Journal', r); await A.close(); }
});

/* ---------------------------------------------------------------- sync: two devices, the older build */
// the Mac's network drops out now and then and headless Chromium passes it on (offline / online): a window one touched is read again
const netWatch = ps => Promise.all(ps.map(p => p.evaluate(() => { if (!window.__q103net) { window.__q103net = []; ['online', 'offline'].forEach(t => addEventListener(t, () => window.__q103net.push([t, Date.now()]))); } })));
const netSince = async (ps, t) => (await Promise.all(ps.map(p => p.evaluate(t => (window.__q103net || []).filter(x => x[1] >= t).length, t)))).reduce((a, b) => a + b, 0);
const quiet = async be => { let n = -1, t = Date.now(); while (Date.now() - t < 25000) { const c = be.log.filter(x => /mock\/commit/.test(x.url)).length; if (c === n) return; n = c; await sleep(2500); } };
const nudge = ps => Promise.all(ps.map(p => p.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))));
async function converge(ps, cond, ms = 45000) { for (let k = 0; k < 3; k++) { const t = Date.now(); while (Date.now() - t < ms) { await nudge(ps); await sleep(2000); const v = await cond().catch(() => null); if (v) return v; } if (!(await netSince(ps, t))) return null; } return null; }
section('sync', async () => {
  const { sync: NEW } = buildPages(PAGE);
  { const be = new Backend(); const A = await openSync(NEW, be, { label: 'A', browser, now: NOW, storage: cacheOf('sun') }), B = await openSync(NEW, be, { label: 'B', browser, now: NOW, athlete: null, storage: cacheOf('rain') }); ERRS.push(A.errors, B.errors); await netWatch([A.p, B.p]); await sleep(1500);
    const cloud = () => { const d = be.fs.get('users/u1'); return d && d.settings ? d.settings.journalHeader : null; };
    await quiet(be); const c0 = be.log.length; await pick(A.p, 'world'); await sheetDone(A.p);
    const up = await until(() => cloud() && cloud().style === 'world', 20000); await sleep(1500);
    const F = new Set(); be.log.slice(c0).filter(x => x.page === 'A' && /mock\/commit/.test(x.url)).forEach(x => JSON.parse(x.body.toString()).ops.forEach(o => { if (o.path === 'users/u1') (Array.isArray(o.merge) ? o.merge : ['(whole doc)']).filter(f => !/^settings\.updatedAt$|^settingsAt\./.test(f) && /^settings\b|whole/.test(f)).forEach(f => F.add(f)); }));
    ok(!!up && J([...F]) === J(['settings.journalHeader']), 'the World goes up as item 91’s header does: the settings key journalHeader alone (item 96)', [...F]);
    const got = await converge([A.p, B.p], async () => { const h = await header(B.p); return h && h.style === 'world' ? h : null; });
    await tab(B.p, 'journal'); const wb = await ready(B.p, 'rain');
    ok(!!got && !!wb, 'B (the same build) shows the World, under its own sky (its own forecast: rain)', { got, wb });
    await A.close(); await B.close(); }
  // the older build: main's page (v126, three looks) as device B
  if (!MAIN) { console.log('  note: sync older build: no main page given'); return; }
  const OLDD = path.join(path.dirname(PAGE), 'q103-old'); fs.mkdirSync(OLDD, { recursive: true }); fs.copyFileSync(MAIN, path.join(OLDD, 'null.html')); const { sync: OLD } = buildPages(path.join(OLDD, 'null.html')); /* (main's page beside its own sync copy) */
  { const be = new Backend(); const A = await openSync(NEW, be, { label: 'A', browser }), B = await openSync(OLD, be, { label: 'B', browser, athlete: null }); ERRS.push(A.errors, B.errors); await netWatch([A.p, B.p]); await sleep(1500);
    const cloud = () => { const d = be.fs.get('users/u1'); return d && d.settings ? d.settings.journalHeader : null; }, bCommits = () => be.log.filter(x => x.page === 'B' && /mock\/commit/.test(x.url)).length;
    await pick(A.p, 'world'); await sheetDone(A.p); await until(() => cloud() && cloud().style === 'world', 20000); const cw = JSON.parse(JSON.stringify(cloud()));
    const c0 = bCommits(); const got = await converge([B.p], async () => { const h = await header(B.p); return h && h.style === 'world' ? h : null; });
    await tab(B.p, 'journal'); await sleep(400);
    const look = await B.p.evaluate(() => ({ cls: document.getElementById('view-journal').className, stripes: getComputedStyle(document.querySelector('#jHero .jh-stripes')).display, world: !!document.getElementById('jWorld') }));
    for (let i = 0; i < 3; i++) { await nudge([B.p, A.p]); await sleep(2500); }
    await B.p.click('#jhCam'); await sleep(400); const chk = await B.p.evaluate(() => ({ chk: (document.querySelector('#jhpStyles input:checked') || {}).value, n: document.querySelectorAll('#jhpStyles input').length })); await B.p.click('#jhpDone'); await sleep(400);
    for (let i = 0; i < 2; i++) { await nudge([B.p]); await sleep(2500); }
    const wrote = bCommits() - c0, ha = await header(A.p);
    console.log('  log: the older build (main’s page) receiving the World: it keeps ' + J(got) + ' as it came, shows the stripes (' + look.cls + '), its sheet ' + J(chk) + ', and writes ' + wrote + ' commits back; the account’s header stays ' + J(cloud()));
    ok(!!got && J(got) === J(cw) && !look.world && !/jh-photo|jh-world/.test(look.cls) && look.stripes === 'block' && chk.n === 3 && chk.chk === 'stripes', 'the older build receives the World: keeps the setting as it came, shows the stripes (its sheet: three looks, Stripes)', { got, look, chk });
    ok(wrote === 0 && J(cloud()) === J(cw) && ha.style === 'world', 'the older build writes nothing back (pulls, the sheet opened and closed): the World stays on the newer device and the account', { wrote, cloud: cloud(), ha });
    // its rider changes the look there (a photo chosen): the newest edit, it wins on both (item 91's rule; logged in DECISIONS)
    await choose(B.p, PHOTO); const hb = await until(async () => { const h = await header(B.p); return h && h.photoAt > 0 ? h : null; }, 30000);
    const ra = await converge([A.p, B.p], async () => { const h = await header(A.p); return h && h.style === 'photo' && h.photoAt === hb.photoAt ? h : null; });
    ok(!!hb && !!ra, 'a look the older device’s rider picks there (a new photo) is the newest edit: the newer device follows (logged)', { hb, ra });
    await A.close(); await B.close(); }
  { const be = new Backend(); const A = await openSync(NEW, be, { label: 'A', browser }); ERRS.push(A.errors); await netWatch([A.p]); await sleep(1200);
    await choose(A.p, PHOTO); const h1 = await until(async () => { const h = await header(A.p); return h && h.photoAt > 0 ? h : null; }, 30000); await until(() => !!be.st.get('users/u1/journal-header.jpg'), 20000);
    await pick(A.p, 'world'); await sheetDone(A.p); await until(() => { const d = be.fs.get('users/u1'); return d && d.settings && d.settings.journalHeader && d.settings.journalHeader.style === 'world'; }, 20000);
    const B = await openSync(OLD, be, { label: 'B', browser, athlete: null }); ERRS.push(B.errors); await netWatch([B.p]);
    const x = await converge([B.p], async () => { const h = await header(B.p), i = await idbPhoto(B.p); return h && h.style === 'world' && i && i.at === h1.photoAt ? { h, i: i.at } : null; });
    await tab(B.p, 'journal'); await sleep(400); const cls = await B.p.$eval('#view-journal', v => v.className);
    ok(!!x && !/jh-photo/.test(cls) && (await header(A.p)).style === 'world', 'the World with a photo on the older build: the stripes shown, the photo fetched and kept, the World unchanged', { x, cls });
    await A.close(); await B.close(); }
  // the older build's rider removes the photo while offline (an older edit); the newer device then chooses a new photo and the World; the
  // older build back online merges the account's World as the stripes (its jhpNorm knows no World) with the World's own stamp and its own
  // removal: that copy never undoes the World on the newer device (jhpMerge: the same stamp, the stripes against the World, is the World),
  // and the two settle (the older build writes nothing more)
  { const be = new Backend(); const A = await openSync(NEW, be, { label: 'A', browser }), B = await openSync(OLD, be, { label: 'B', browser, athlete: null }); ERRS.push(A.errors, B.errors); await netWatch([A.p, B.p]); await sleep(1500);
    [A, B].forEach(o => o.p.on('dialog', d => d.accept()));
    const cloud = () => { const d = be.fs.get('users/u1'); return d && d.settings ? d.settings.journalHeader : null; }, bCommits = () => be.log.filter(x => x.page === 'B' && /mock\/commit/.test(x.url)).length;
    await choose(A.p, PHOTO); const h1 = await until(async () => { const h = await header(A.p); return h && h.photoAt > 0 ? h : null; }, 30000);
    await until(() => !!be.st.get('users/u1/journal-header.jpg') && cloud() && cloud().photoAt === h1.photoAt, 30000); await A.p.click('#jhpDone').catch(() => {});
    const b1 = await converge([B.p], async () => { const h = await header(B.p), i = await idbPhoto(B.p); return h && h.photoAt === h1.photoAt && i && i.at === h1.photoAt ? h : null; });
    be.offline.add('B'); await B.ctx.setOffline(true); await sleep(500);
    await tab(B.p, 'journal'); await B.p.click('#jhCam'); await sleep(400); await B.p.click('#jhpRemove'); await sleep(1000); await B.p.click('#jhpDone').catch(() => {}); const b2 = await header(B.p);
    await sleep(1200); await choose(A.p, PHOTO2); const h3 = await until(async () => { const h = await header(A.p); return h && h.photoAt > h1.photoAt ? h : null; }, 30000);
    await until(() => cloud() && cloud().photoAt === h3.photoAt, 30000); await sleep(600);
    await pick(A.p, 'world'); await sheetDone(A.p); await until(() => cloud() && cloud().style === 'world', 20000); const aw = await header(A.p);
    const c0 = bCommits(); be.offline.delete('B'); await B.ctx.setOffline(false); await B.p.evaluate(() => window.dispatchEvent(new Event('online')));
    const back = await converge([B.p], async () => { const h = await header(B.p); return h && h.photoAt === h3.photoAt ? h : null; });
    for (let i = 0; i < 6; i++) { await nudge([A.p, B.p]); await sleep(2500); }
    const settle = await converge([A.p, B.p], async () => { const a = await header(A.p), c = cloud(); return a && a.style === 'world' && c && c.style === 'world' ? { a, c } : null; }, 20000);
    const n1 = bCommits(); for (let i = 0; i < 3; i++) { await nudge([A.p, B.p]); await sleep(2500); } const n2 = bCommits();
    await tab(A.p, 'journal'); const aOn = await A.p.$eval('#view-journal', v => v.classList.contains('jh-world'));
    console.log('  log: the older build’s offline removal, then the World on the newer device: B ' + J(b2) + ' → ' + J(await header(B.p)) + ', A ' + J(await header(A.p)) + ', the account ' + J(cloud()) + ', B commits ' + (n2 - c0));
    ok(!!b1 && b2 && b2.style === 'stripes' && b2.photoAt === 0 && aw.style === 'world' && !!back && !!settle && aOn && settle.a.photoAt === h3.photoAt && n2 === n1, 'the older build’s offline removal merged with the newer device’s World: the World stays on the newer device and the account (its new photo kept), and the older build stops writing', { b2, aw, settle, aOn, wrote: [n1 - c0, n2 - n1] });
    await A.close(); await B.close(); }
});

/* ---------------------------------------------------------------- backup / restore; the troubleshooting copy */
section('backup', async () => {
  const o = await openW({}); const p = o.p; await tab(p, 'journal'); await ready(p, 'sun');
  const d = await p.evaluate(() => JSON.parse(JSON.stringify(window.__q103.backupData())));
  ok(d.settings && d.settings.journalHeader && d.settings.journalHeader.style === 'world' && !d.headerPhoto, 'Back up carries the World (no photo)', d.settings.journalHeader);
  const o2 = await openW({ world: false }); const p2 = o2.p; await p2.evaluate(d => window.__q103.restoreAll(d), d); await sleep(500); await tab(p2, 'journal');
  ok(!!(await ready(p2, 'sun')) && (await header(p2)).style === 'world', 'Restore brings the World back', await header(p2));
  await choose(p, PHOTO); const h = await until(async () => { const x = await header(p); return x && x.photoAt > 0 ? x : null; }, 30000); await pick(p, 'world'); await sheetDone(p);
  const d2 = await p.evaluate(() => JSON.parse(JSON.stringify(window.__q103.backupData())));
  ok(d2.settings.journalHeader.style === 'world' && !!d2.headerPhoto, 'Back up carries the World and its kept photo', { jh: d2.settings.journalHeader, ph: !!d2.headerPhoto });
  const o3 = await openW({ world: false }); const p3 = o3.p; await p3.evaluate(d => window.__q103.restoreAll(d), d2);
  const r3 = await until(async () => { const x = await header(p3), i = await idbPhoto(p3); return x && x.style === 'world' && x.photoAt > 0 && i ? { x, i: i.at } : null; }, 20000);
  await tab(p3, 'journal'); ok(!!r3 && !!(await ready(p3, 'sun')), 'Restore of the World with a photo: the World shown, the photo kept for Photo', r3);
  const dump = await p.evaluate(() => window.__q103.dbgDump());
  ok(typeof dump === 'string' && dump.length > 200 && !/journalHeader|"world"/.test(dump), 'the troubleshooting copy leaves the header out (item 91: journalHeader in DBG_DROP_SET)', dump.slice(0, 120));
  await o.close(); await o2.close(); await o3.close();
});

/* ---------------------------------------------------------------- main's page */
section('main', async () => {
  if (!MAIN) { console.log('  note: main: no main page given'); return; }
  const o = await open(MAIN, { athlete: 'A', browser, motion: false, now: NOW, settings: WORLD, storage: cacheOf('sun'), route: () => null }); const p = o.p; await tab(p, 'journal'); await p.click('#jhCam'); await sleep(400);
  const r = await p.evaluate(() => ({ looks: [...document.querySelectorAll('#jHdr .jhp-th')].map(l => l.dataset.jhpSt), world: !!document.getElementById('jWorld'), cls: document.getElementById('view-journal').className }));
  ok(J(r.looks) === J(['photo', 'photo-stripes', 'stripes']) && !r.world && !/jh-world/.test(r.cls), 'main’s page: three looks, no World (a saved World shows the stripes)', r); await o.close();
});

for (const [name, fn] of sections) {
  if (ONLY.length && !ONLY.includes(name)) continue;
  if (!HAS && name !== 'main') { ok(false, name + ': this page has no World header (no #jWorld, no jwRender)'); continue; }
  try { await fn(); } catch (e) { ok(false, name + ': threw ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
}
const errs = ERRS.flat().filter(e => !/Failed to load resource|net::ERR/.test(e));
ok(!errs.length, 'no page errors or console errors', errs.slice(0, 5));
await browser.close();
for (const f of [HOOKED]) try { fs.unlinkSync(f); } catch (e) {}
C.done('item 103: Journal header, the World');
