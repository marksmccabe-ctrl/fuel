// Item 103 (fred, Nov 5): the Journal header's fourth look, the World. What is pure, run in the real page (index.html, Firebase off, no
// network, as crew.test.mjs opens it) through a read-only hook: the looks (JHP_STYLES) and their normalising (jhpNorm: the World needs no
// photo), the cut of fred world's scene (jwCrop: the art band's shape, Coach Ashley left out) and today's sky from the forecast cache
// (jwSky: the ride nearest now; a clear night only near its ride, a dawn ride's not after the morning), two copies of the header meeting
// (jhpMerge: an older build's copy of the World) and a backup's header restored (jhpFromBackup: a World naming a photo it does not carry). The
// kit's q103 test checks the screens; this checks the rules.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const SRC = fileURLToPath(new URL('../../index.html', import.meta.url));
const URL0 = 'file://' + SRC;
const HOOK = `Object.defineProperty(window,'__world',{configurable:true,get(){ return {JHP_STYLES, jhpNorm, jhpMerge, jhpFromBackup, jwCrop, jwSky, wxSkyOf}; }});\n`;
function pageSource() {
  let s = readFileSync(SRC, 'utf8');
  const cfg = /const FIREBASE_CONFIG = \{[\s\S]*?\n\};/;
  if (!cfg.test(s)) throw new Error('world test: FIREBASE_CONFIG block not found in index.html');
  s = s.replace(cfg, 'const FIREBASE_CONFIG = null;');
  const k = s.indexOf("\n'use strict';\n");
  if (k < 0) throw new Error("world test: the main script's 'use strict' line was not found");
  const at = k + "\n'use strict';".length;
  return s.slice(0, at) + '\n' + HOOK + s.slice(at);
}

let browser, page;
const errors = [];
before(async () => {
  const body = pageSource();
  browser = await chromium.launch();
  const ctx = await browser.newContext({ serviceWorkers: 'block', timezoneId: 'America/Indiana/Indianapolis', locale: 'en-US', viewport: { width: 390, height: 844 } });
  page = await ctx.newPage();
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', r => { const u = r.request().url(); if (u === URL0) return r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body }); return u.startsWith('file:') ? r.continue() : r.abort(); });
  await page.goto(URL0);
  await page.waitForFunction(() => !!window.__world && !!window.FW);
});
after(async () => { if (browser) await browser.close(); });

test('the looks: stripes, photo, photo + stripes and the World, in that order', async () => {
  assert.deepEqual(await page.evaluate(() => window.__world.JHP_STYLES.slice()), ['stripes', 'photo', 'photo-stripes', 'world']);
});

test('normalising: the World needs no photo; every other photo look without one is the stripes; an unknown look is the stripes', async () => {
  const r = await page.evaluate(() => { const N = window.__world.jhpNorm; return {
    w: N({ style: 'world' }), wp: N({ style: 'world', photoAt: 7, x: 10, y: 90, zoom: 2.5, updatedAt: 8 }), wgone: N({ style: 'world', photoAt: 7, goneAt: 7, x: 10 }),
    p: N({ style: 'photo', x: 10 }), ps: N({ style: 'photo-stripes' }), s: N({ style: 'stripes', photoAt: 3 }), u: N({ style: 'scene', photoAt: 3 }), none: N(null), junk: N('world') }; });
  assert.equal(r.w.style, 'world'); assert.equal(r.w.photoAt, 0); assert.deepEqual([r.w.x, r.w.y, r.w.zoom], [50, 50, 1]);
  assert.equal(r.wp.style, 'world'); assert.equal(r.wp.photoAt, 7); assert.deepEqual([r.wp.x, r.wp.y, r.wp.zoom], [10, 90, 2.5]);
  assert.equal(r.wgone.style, 'world'); assert.equal(r.wgone.photoAt, 0); assert.equal(r.wgone.x, 50);
  assert.equal(r.p.style, 'stripes'); assert.equal(r.p.x, 50); assert.equal(r.ps.style, 'stripes');
  assert.equal(r.s.style, 'stripes'); assert.equal(r.s.photoAt, 3);
  assert.equal(r.u.style, 'stripes'); assert.equal(r.u.photoAt, 3);
  assert.equal(r.none.style, 'stripes'); assert.equal(r.junk.style, 'stripes');
});

test('the cut: the band’s shape, its top at 510 and its right edge at 920 (Coach Ashley out), at least 700 units wide, never past the scene’s foot (900: then 390 tall, the band’s width drawn shorter)', async () => {
  const sizes = []; for (let w = 280; w <= 440; w += 10) sizes.push([w, 200]); sizes.push([390, 150], [390, 260], [320, 256]);
  const r = await page.evaluate(S => S.map(([w, h]) => [w, h, window.__world.jwCrop(w, h)]), sizes);
  for (const [w, h, c] of r) {
    assert.equal(c[0] + c[2], 920, `${w}x${h}: right edge`); assert.equal(c[1], 510, `${w}x${h}: top`);
    assert.ok(c[2] >= 700, `${w}x${h}: width ${c[2]}`); assert.ok(c[0] >= 0 && c[1] + c[3] <= 900, `${w}x${h}: inside the scene, its foot at most 900 ${c}`);
    assert.ok(c[3] === 390 ? c[2] / c[3] >= w / h * .99 : Math.abs(c[2] / c[3] - w / h) / (w / h) < .01, `${w}x${h}: shape ${c[2] / c[3]} vs ${w / h}`);
  }
  const at = Object.fromEntries(r.map(([w, h, c]) => [w + 'x' + h, c]));
  assert.deepEqual(at['390x200'], [140, 510, 780, 390]); assert.deepEqual(at['430x200'], [60, 510, 860, 390]); assert.deepEqual(at['440x200'], [40, 510, 880, 390]); assert.deepEqual(at['320x200'], [220, 510, 700, 390]); /* (review round 3: 438 at 320 ran 48 units past the scene's foot: 22 px of sky between the ground and the list) */
  // a band whose left edge fades (the computer layout's 440 x 200): from 70, the first stalk's stem (40-54) out
  assert.deepEqual(await page.evaluate(() => window.__world.jwCrop(440, 200, true)), [70, 510, 850, 386]);
  assert.deepEqual(await page.evaluate(() => window.__world.jwCrop(390, 200, true)), [140, 510, 780, 390]);
});

test('the cut leaves Coach Ashley out of the SVG and keeps the six and fred whole in it', async () => {
  const r = await page.evaluate(() => { const c = window.__world.jwCrop(390, 200), d = document.createElement('div'); d.innerHTML = FW.scene('t', '', { crop: c }); const svg = d.querySelector('svg');
    const lay = i => [...svg.querySelectorAll(':scope>g.fw-L')].filter(g => g.style.getPropertyValue('--fw-i').trim() === String(i));
    return { l13: lay(13).flatMap(g => [...g.children].map(x => x.getAttribute('class'))), back: lay(9).reduce((n, g) => n + g.children.length, 0), front: lay(14).reduce((n, g) => n + [...g.children].filter(x => /fw-vm/.test(x.getAttribute('class') || '')).length, 0), vb: svg.getAttribute('viewBox') }; });
  assert.deepEqual(r.l13, ['fw-hover fw-p1']); assert.equal(r.back, 4); assert.equal(r.front, 2); assert.equal(r.vb, '140 510 780 390');
});

test('today’s sky: the newest forecast saved today, as the weather card picks it; a clear night; none: the day', async () => {
  const r = await page.evaluate(() => { const S0 = window.__world.jwSky, S = (all, day) => S0(all, day, 540) /* (9:00, inside the 8:00 rides) */, h = (night) => [480, 540, 600].map(m => ({ min: m, temp: 60, kind: 'clear', isDay: night ? 0 : 1 }));
    const e = (ts, o, night) => ({ ts, wxAccepted: {}, wxLast: Object.assign({ startMin: 480, endMin: 600, maxF: 70, minF: 50, wind: 5, gust: 8, hours: h(night) }, o) });
    const day = '2026-12-04';
    return {
      none: S({}, day), junk: S({ 'x': 1, 'Carmel|2026-12-04|08:00|120': null }, day),
      sun: S({ ['Carmel, IN|' + day + '|08:00|120']: e(1, { sky: 'clear', cond: 'Sunny' }) }, day),
      partly: S({ ['Carmel, IN|' + day + '|08:00|120']: e(1, { sky: 'clear', cond: 'Partly cloudy' }) }, day),
      rain: S({ ['Carmel, IN|' + day + '|08:00|120|39.97,-86.12']: e(1, { sky: 'rain', cond: 'Rain' }) }, day),
      night: S({ ['Carmel, IN|' + day + '|20:00|120']: e(1, { sky: 'night', cond: 'Clear' }, true) }, day),
      fog: S({ ['Carmel, IN|' + day + '|08:00|120']: e(1, { sky: 'cloudy', cond: 'Fog' }) }, day),
      newest: S({ ['A|' + day + '|06:00|60']: e(5, { sky: 'snow', cond: 'Snow' }), ['B|' + day + '|09:00|60']: e(9, { sky: 'cloudy', cond: 'Cloudy' }), ['C|2026-12-03|09:00|60']: e(99, { sky: 'rain', cond: 'Rain' }), ['D|2026-12-05|09:00|60']: e(98, { sky: 'rain', cond: 'Rain' }) }, day),
      yesterday: S({ ['A|2026-12-03|08:00|120']: e(1, { sky: 'rain', cond: 'Rain' }) }, day) }; });
  assert.deepEqual(r, { none: 'day', junk: 'day', sun: 'sun', partly: 'sun', rain: 'rain', night: 'night', fog: 'fog', newest: 'clouds', yesterday: 'day' });
});

test('the sky now: the ride nearest now (a tie: the newest saved); an evening’s clear night only from 2 h before it', async () => {
  const r = await page.evaluate(() => { const S = window.__world.jwSky, day = '2026-12-04', h = (st, night) => [st, st + 60, st + 120].map(m => ({ min: m, temp: 60, kind: 'clear', isDay: night ? 0 : 1 }));
    const e = (ts, st, o, night) => ({ ts, wxAccepted: {}, wxLast: Object.assign({ startMin: st, endMin: st + 120, maxF: 70, minF: 50, wind: 5, gust: 8, hours: h(st, night) }, o) });
    const sun = e(1, 480, { sky: 'clear', cond: 'Sunny' }), rain14 = e(0, 840, { sky: 'rain', cond: 'Rain' }), night20 = e(2, 1200, { sky: 'night', cond: 'Clear' }, true), night16 = e(2, 960, { sky: 'night', cond: 'Clear' }, true);
    const K = (st) => 'Carmel, IN|' + day + '|' + String(st / 60).padStart(2, '0') + ':00|120';
    return { nearest: S({ [K(480)]: sun, [K(840)]: rain14 }, day, 900), morning: S({ [K(480)]: sun, [K(840)]: rain14 }, day, 500),
      noonNight: S({ [K(1200)]: night20 }, day, 600), afternoon: S({ [K(480)]: sun, [K(1200)]: night20 }, day, 900), soon: S({ [K(480)]: sun, [K(960)]: night16 }, day, 900),
      dark: S({ [K(480)]: sun, [K(1200)]: night20 }, day, 1260), late: S({ [K(480)]: sun }, day, 1290), tie: S({ ['A|' + day + '|08:00|120']: e(5, 480, { sky: 'snow', cond: 'Snow' }), ['B|' + day + '|08:00|120']: e(9, 480, { sky: 'cloudy', cond: 'Fog' }) }, day, 900) }; });
  assert.deepEqual(r, { nearest: 'rain', morning: 'sun', noonNight: 'day', afternoon: 'sun', soon: 'night', dark: 'night', late: 'sun', tie: 'fog' });
});

test('a clear night before dawn: the sky from 2 h before it until 2 h after it ends, then the day (round 2: not all afternoon); an evening’s until midnight', async () => {
  const r = await page.evaluate(() => { const S = window.__world.jwSky, day = '2026-12-04', h = (st) => [st, st + 60].map(m => ({ min: m, temp: 52, kind: 'clear', isDay: 0 }));
    const e = (st, en) => ({ ts: 1, wxAccepted: {}, wxLast: { startMin: st, endMin: en, maxF: 60, minF: 48, wind: 5, gust: 8, sky: 'night', cond: 'Clear', hours: h(st) } });
    const dawn = { ['Carmel, IN|' + day + '|05:00|90']: e(300, 390) }, eve = { ['Carmel, IN|' + day + '|17:30|90']: e(1050, 1140) }, both = Object.assign({ ['Carmel, IN|' + day + '|08:00|120']: { ts: 2, wxAccepted: {}, wxLast: { startMin: 480, endMin: 600, maxF: 40, minF: 30, sky: 'snow', cond: 'Snow', hours: [] } } }, dawn);
    return { at4: S(dawn, day, 240), in: S(dawn, day, 330), at7: S(dawn, day, 420), at840: S(dawn, day, 520), at12: S(dawn, day, 720), at15: S(dawn, day, 900), eve10: S(eve, day, 600), eve2130: S(eve, day, 1290), next: S(both, day, 720) }; });
  assert.deepEqual(r, { at4: 'night', in: 'night', at7: 'night', at840: 'day', at12: 'day', at15: 'day', eve10: 'day', eve2130: 'night', next: 'snow' });
});

test('a backup’s World naming a photo it does not carry (Storage never set up): the World, this device’s own photo kept; one carrying its photo: the World at once (review round 3)', async () => {
  const r = await page.evaluate(() => { const B = window.__world.jhpFromBackup, d = h => ({ settings: { journalHeader: h } });
    const w = { style: 'world', photoAt: 70, x: 20, y: 30, zoom: 2, updatedAt: 71 };
    return { stripes: B(d(w), { style: 'stripes', updatedAt: 5 }), pst: B(d(w), { style: 'photo-stripes', photoAt: 40, x: 10, y: 90, zoom: 1.5, updatedAt: 41 }), same: B(d(w), { style: 'world', photoAt: 40, updatedAt: 41 }),
      photo: B(d({ style: 'photo', photoAt: 70, updatedAt: 71 }), { style: 'stripes', updatedAt: 5 }),
      carried: B(Object.assign(d(w), { headerPhoto: { jpeg: 'AAAAAAAAAAAAAAAA' } }), { style: 'stripes', updatedAt: 5 }), photoCarried: B(Object.assign(d({ style: 'photo', photoAt: 70, updatedAt: 71 }), { headerPhoto: { jpeg: 'AAAAAAAAAAAAAAAA' } }), { style: 'stripes', updatedAt: 5 }) }; });
  assert.equal(r.stripes.style, 'world'); assert.equal(r.stripes.photoAt, 0); assert.ok(r.stripes.updatedAt > 5);
  assert.equal(r.pst.style, 'world'); assert.equal(r.pst.photoAt, 40); assert.deepEqual([r.pst.x, r.pst.y, r.pst.zoom], [10, 90, 1.5]); assert.ok(r.pst.updatedAt > 41);
  assert.deepEqual(r.same, { style: 'world', photoAt: 40, updatedAt: 41 });
  assert.deepEqual(r.photo, { style: 'stripes', updatedAt: 5 }); /* (item 91's own rule: a photo look naming a photo it does not carry: this device's) */
  assert.equal(r.carried.style, 'world'); assert.ok(r.carried.updatedAt > 5); /* (review round 3: one carrying its photo too, the World at once; the photo, if it can be restored, comes in over it) */
  assert.deepEqual(r.photoCarried, { style: 'stripes', updatedAt: 5 }); /* (a photo look carrying its photo: this device's until the photo is ready, item 91) */
});

test('two copies of the header: an older build’s stripes copy of the World (the same stamp) is the World; a real change is newer', async () => {
  const r = await page.evaluate(() => { const M = window.__world.jhpMerge;
    return { echo: M({ style: 'stripes', updatedAt: 50, photoAt: 40, goneAt: 30 }, { style: 'world', updatedAt: 50, photoAt: 40 }), echo2: M({ style: 'world', updatedAt: 50, photoAt: 40 }, { style: 'stripes', updatedAt: 50, photoAt: 40, goneAt: 30 }),
      gone: M({ style: 'stripes', updatedAt: 50, photoAt: 0, goneAt: 40 }, { style: 'world', updatedAt: 50, photoAt: 40 }), real: M({ style: 'stripes', updatedAt: 51, photoAt: 40 }, { style: 'world', updatedAt: 50, photoAt: 40 }),
      photo: M({ style: 'photo', updatedAt: 50, photoAt: 40 }, { style: 'world', updatedAt: 49, photoAt: 40 }) }; });
  assert.equal(r.echo.style, 'world'); assert.equal(r.echo.goneAt, 30); assert.equal(r.echo.photoAt, 40); assert.equal(r.echo2.style, 'world'); assert.equal(r.echo2.goneAt, 30);
  assert.equal(r.gone.style, 'world'); assert.equal(r.gone.photoAt, 0); assert.equal(r.gone.goneAt, 40);
  assert.equal(r.real.style, 'stripes'); assert.equal(r.photo.style, 'photo');
});

test('no page errors', () => { assert.deepEqual(errors, []); });
