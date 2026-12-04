// Item 102 (fred, Nov 5): KOM Kitty season. The season's phases (holKitty, on the bundle's FW.komPhase: 'chase' Jan 2-4, 'takeover'
// Jan 5 - Mar 6, Feb 29 inside it, Mar 7 back to normal) by the device's local date, and its place in item 101's order (holAt: the care
// holidays > the birthday > the rider's race day > KOM Kitty > the other holidays > the weather look), run in the real page (index.html,
// Firebase off, no network, as holidays.test.mjs opens it) through a read-only hook. Every expected day is worked out here from the
// month and day alone, never from the app. The kit's q102 test checks the screens.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const SRC = fileURLToPath(new URL('../../index.html', import.meta.url));
const URL0 = 'file://' + SRC;
const HOOK = `Object.defineProperty(window,'__kom',{configurable:true,get(){ return {holAt, holKitty, KOM_LINE}; }});\n`;
function pageSource() {
  let s = readFileSync(SRC, 'utf8');
  const cfg = /const FIREBASE_CONFIG = \{[\s\S]*?\n\};/;
  if (!cfg.test(s)) throw new Error('kitty test: FIREBASE_CONFIG block not found in index.html');
  s = s.replace(cfg, 'const FIREBASE_CONFIG = null;');
  const k = s.indexOf("\n'use strict';\n");
  if (k < 0) throw new Error("kitty test: the main script's 'use strict' line was not found");
  const at = k + "\n'use strict';".length;
  return s.slice(0, at) + '\n' + HOOK + s.slice(at);
}

let browser, page;
const errors = [];
before(async () => {
  const body = pageSource();
  browser = await chromium.launch();
  // a time zone with daylight saving (the season ends a week before the US change; the local date must not slip)
  const ctx = await browser.newContext({ serviceWorkers: 'block', timezoneId: 'America/New_York', locale: 'en-US', viewport: { width: 390, height: 844 } });
  page = await ctx.newPage();
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', r => { const u = r.request().url(); if (u === URL0) return r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body }); return u.startsWith('file:') ? r.continue() : r.abort(); });
  await page.goto(URL0);
  await page.waitForFunction(() => !!window.__kom && !!window.FW);
});
after(async () => { if (browser) await browser.close(); });

const add = (s, n) => { const t = new Date(s + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
const phase = d => { const md = d.slice(5); return md >= '01-02' && md <= '01-04' ? 'chase' : md >= '01-05' && md <= '03-06' ? 'takeover' : ''; }; /* this file's own season */
/* the look holAt gives and the season holKitty gives at local day d, h:mi, with o (both switches on unless o says) */
const at = cases => page.evaluate(C => C.map(([s, h, mi, o]) => { const [y, m, d] = s.split('-').map(Number), t = new Date(y, m - 1, d, h, mi || 0), O = Object.assign({ looks: true, care: true }, o || {}), Q = window.__kom, L = Q.holAt(t, O), K = Q.holKitty(t, O);
  return [L ? L.id : '', K ? K.phase : '']; }), cases);

test('the season by the local date: chase Jan 2-4, takeover Jan 5 - Mar 6 (Feb 29 in a leap year), nothing else; every day 2026-2032 at 0:00, 12:00 and 23:59', async () => {
  const days = []; for (let d = '2026-01-01'; d <= '2032-12-31'; d = add(d, 1)) days.push(d);
  const got = await at(days.flatMap(d => [[d, 0, 0], [d, 12, 0], [d, 23, 59]])), bad = [];
  days.forEach((d, i) => [0, 1, 2].forEach(j => { if (got[3 * i + j][1] !== phase(d)) bad.push(d + ' ' + ['0:00', '12:00', '23:59'][j] + ' ' + got[3 * i + j][1] + ' (want ' + (phase(d) || 'none') + ')'); }));
  assert.deepEqual(bad, []);
  const leap = await at([['2028-02-29', 12], ['2032-02-29', 12], ['2028-03-06', 23, 59], ['2028-03-07', 0], ['2027-01-01', 23, 59], ['2027-01-02', 0], ['2027-01-04', 23, 59], ['2027-01-05', 0]]);
  assert.deepEqual(leap.map(r => r[1]), ['takeover', 'takeover', 'takeover', '', '', 'chase', 'chase', 'takeover']);
});

test('the order: inside the season Kitty is over the other holidays (Valentine\'s Day never shows), under the care holidays, the birthday and race day', async () => {
  const R = d => ({ races: [{ date: d, name: 'Kit 10K' }] });
  const got = await at([
    ['2027-01-01', 12], ['2027-01-02', 12], ['2027-01-04', 12], ['2027-01-05', 12], ['2027-02-14', 12], ['2027-03-06', 12], ['2027-03-07', 12], ['2027-03-17', 12], /* QA's days */
    ['2026-02-14', 12], ['2028-02-14', 12], ['2029-02-14', 12], ['2030-02-14', 12], ['2031-02-14', 12], /* Valentine's Day: Kitty (2029: Eid, a care holiday) */
    ['2026-02-17', 12], ['2027-02-06', 12], ['2028-01-26', 12], ['2029-02-13', 12], ['2030-02-03', 12], ['2031-01-23', 12], /* Lunar New Year in the season every year: the care look */
    ['2028-02-26', 12], ['2030-02-04', 12], ['2031-01-24', 12], /* Eid inside the season */
    ['2027-01-03', 12, 0, { birthday: '1984-01-03' }], ['2027-02-02', 12, 0, { birthday: '1984-02-02' }], ['2027-02-02', 12, 0, R('2027-02-02')], ['2027-01-03', 12, 0, R('2027-01-03')], /* the birthday, race day */
    ['2027-02-06', 12, 0, { birthday: '1984-02-06' }], /* Lunar New Year and the birthday: Lunar New Year */
    ['2027-02-28', 12, 0, { birthday: '1988-02-29' }], ['2028-02-29', 12, 0, { birthday: '1988-02-29' }], /* a Feb 29 birthday in the season */
  ]);
  assert.deepEqual(got, [['new-year', ''], ['kom', 'chase'], ['kom', 'chase'], ['kom', 'takeover'], ['kom', 'takeover'], ['kom', 'takeover'], ['', ''], ['st-patricks', ''],
    ['kom', 'takeover'], ['kom', 'takeover'], ['eid', 'takeover'], ['kom', 'takeover'], ['kom', 'takeover'],
    ...['2026', '2027', '2028', '2029', '2030', '2031'].map(() => ['lunar-new-year', 'takeover']),
    ['eid', 'takeover'], ['eid', 'takeover'], ['eid', 'takeover'],
    ['birthday', 'chase'], ['birthday', 'takeover'], ['race-day', 'takeover'], ['race-day', 'chase'], ['lunar-new-year', 'takeover'], ['birthday', 'takeover'], ['birthday', 'takeover']]);
});

test('the switches: Holiday looks off: no Kitty (nor any look); Cultural and religious holidays off: Kitty still, over the days it hides', async () => {
  const off = { looks: false }, noCare = { care: false };
  const got = await at([['2027-01-03', 12, 0, off], ['2027-02-02', 12, 0, off], ['2027-02-06', 12, 0, off], ['2027-02-02', 12, 0, noCare], ['2027-02-06', 12, 0, noCare], ['2027-01-03', 12, 0, noCare], ['2029-02-14', 12, 0, noCare]]);
  assert.deepEqual(got, [['', ''], ['', ''], ['', ''], ['kom', 'takeover'], ['kom', 'takeover'], ['kom', 'chase'], ['kom', 'takeover']]);
});

test('the season\'s look and line: the cheeky Kitty (FW.KOM_SEASON), "KOM Kitty season · fred is back Mar 7" word for word, the dot kept with the piece before it', async () => {
  const r = await page.evaluate(() => { const Q = window.__kom, K = Q.holKitty(new Date(2027, 1, 2, 12), { looks: true }); return { K, pieces: Q.KOM_LINE, look: FW.KOM_SEASON.look }; });
  assert.equal(r.K.id, 'kom'); assert.equal(r.K.kom, true); assert.equal(r.K.look, 'cheeky'); assert.equal(r.look, 'cheeky');
  assert.equal(r.K.line.replace(/ /g, ' '), 'KOM Kitty season · fred is back Mar 7');
  assert.deepEqual(r.pieces, ['KOM Kitty season ·', 'fred is back Mar 7']);
  assert.ok(!/strava|segment|zwift/i.test(r.K.line + r.pieces.join(' ')), 'no Strava, segment or Zwift wording');
});

test('no throw on a bad date: an invalid Date, a string or a number gives no season', async () => {
  const r = await page.evaluate(() => { const Q = window.__kom; return [Q.holKitty(new Date(NaN), { looks: true }), Q.holKitty('2027-02-02', { looks: true }), Q.holKitty(1801000000000, { looks: true }), Q.holKitty(new Date(2027, 1, 2), null)]; });
  assert.deepEqual(r, [null, null, null, null]);
});

test('no page errors', () => { assert.deepEqual(errors, []); });
