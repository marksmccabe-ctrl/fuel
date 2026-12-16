// Item 105 (fred, Nov 5): the share card. What is pure, run in the real page (index.html, Firebase off, no network, as racewin.test.mjs
// opens it) through a read-only hook: which races get the Share button (scHTML: exactly those whose race site shows, rwWin: a PR or a
// place 1-3 with a finish time, imported or not), the file's name (scName: the race's date only), the card's words (scText: the race's
// name or the app's fallback, the banner's label and time, the date) and their layout on the 1080 px card (scLines, scWrap, scLay: names
// wrap, then shrink, then end in an ellipsis, never wider than the card; the banner's parts never split); and the card itself (scMake: a
// square PNG, the rider and fred drawn in their boxes, the canvas readable). The kit's q105 test checks the screens, sharing and pixels.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const SRC = fileURLToPath(new URL('../../index.html', import.meta.url));
const URL0 = 'file://' + SRC;
const HOOK = `Object.defineProperty(window,'__sc',{configurable:true,get(){ return {scName, scText, scLines, scWrap, scLay, scHTML, scMake, rwWin, normalizeRace, SC_W, setRaces(v){ races=v.map(normalizeRace); }, get races(){ return races; }}; }});\n`;
function pageSource() {
  let s = readFileSync(SRC, 'utf8');
  const cfg = /const FIREBASE_CONFIG = \{[\s\S]*?\n\};/;
  if (!cfg.test(s)) throw new Error('sharecard test: FIREBASE_CONFIG block not found in index.html');
  s = s.replace(cfg, 'const FIREBASE_CONFIG = null;');
  const k = s.indexOf("\n'use strict';\n");
  if (k < 0) throw new Error("sharecard test: the main script's 'use strict' line was not found");
  const at = k + "\n'use strict';".length;
  return s.slice(0, at) + '\n' + HOOK + s.slice(at);
}

let browser, page;
const errors = [];
before(async () => {
  const body = pageSource();
  browser = await chromium.launch();
  const ctx = await browser.newContext({ serviceWorkers: 'block', timezoneId: 'America/Los_Angeles', locale: 'en-US', viewport: { width: 390, height: 844 } });
  page = await ctx.newPage();
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', r => { const u = r.request().url(); if (u === URL0) return r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body }); return u.startsWith('file:') || u.startsWith('data:') || u.startsWith('blob:') ? r.continue() : r.abort(); });
  await page.goto(URL0);
  await page.waitForFunction(() => !!window.__sc && !!window.FW);
});
after(async () => { if (browser) await browser.close(); });

const RACE = `(id, o) => Object.assign({ id, date: '2026-06-07', name: 'Kit Lake', type: '70.3', status: 'done', createdAt: '2026-06-07T18:00:00.000Z', updatedAt: '2026-06-07T18:00:00.000Z',
  swim: { dist: 1900, unit: 'm', sec: 2090 }, t1: { sec: 210 }, bike: { dist: 56, sec: 9420 }, t2: { sec: 140 }, run: { dist: 13.1, sec: 6350 }, overall: { sec: 18210 } }, o || {})`;
/* a monospace stand-in for measureText: 10 px a character at size 20 (so width = chars x size / 2) */
const MONO = `(t, w, s) => Array.from(String(t)).length * s / 2`;

test('the Share button: exactly the races whose race site shows (a PR or a place 1-3 with a finish time), imported ones too', async () => {
  const r = await page.evaluate(RACE => { const R = eval(RACE), S = window.__sc, one = (id, o) => { const x = S.normalizeRace(R(id, o)); return { btn: S.scHTML(x), win: !!S.rwWin(x) }; };
    const pr = { wins: { generated: [{ id: 'w-overall', text: '🏁 Overall PR: −3:50 (5:03:30)', category: 'overall', rank: 1 }], selected: [] } };
    return { pr: one('a', pr), ag3: one('b', { overall: { sec: 18210, agPlace: 3, agFinishers: 30 } }), csv: one('c', Object.assign({ source: 'csv' }, pr)), ov1: one('d', { overall: { sec: 18210, place: 1, finishers: 900 } }),
      neither: one('e', {}), ag4: one('f', { overall: { sec: 18210, agPlace: 4, agFinishers: 30 } }), noTime: one('g', { swim: {}, bike: {}, run: {}, t1: {}, t2: {}, overall: { agPlace: 1, agFinishers: 30 } }),
      upcoming: one('h', { status: 'upcoming', overall: {}, swim: {}, bike: {}, run: {}, t1: {}, t2: {}, date: '2027-06-06' }) }; }, RACE);
  for (const k of ['pr', 'ag3', 'csv', 'ov1']) { assert.ok(r[k].win, k + ' is a win'); assert.match(r[k].btn, /^<div class="sc-row"><button type="button" class="btn quiet sc-btn" id="rdShare" data-rd="share">[\s\S]*<\/svg>Share image<\/button><\/div>$/, k + ': its Share button'); }
  for (const k of ['neither', 'ag4', 'noTime', 'upcoming']) assert.deepEqual(r[k], { btn: '', win: false }, k + ': no site, no button');
  assert.deepEqual(errors, []);
});

test('the file name: the race date only, never its name or the rider’s', async () => {
  const r = await page.evaluate(() => { const S = window.__sc; return [S.scName({ date: '2026-06-07', name: 'Mark’s IRONMAN' }), S.scName({ date: '', name: 'x' }), S.scName({ date: '7/6/2026' }), S.scName({}), S.scName(null)]; });
  assert.deepEqual(r, ['fred-race-2026-06-07.png', 'fred-race.png', 'fred-race.png', 'fred-race.png', 'fred-race.png']);
});

test('the card’s words: the race name (or the app’s fallback), what it won and the time as the banner says them, the date', async () => {
  const r = await page.evaluate(RACE => { const R = eval(RACE), S = window.__sc, t = (id, o) => S.scText(S.normalizeRace(R(id, o)));
    const pr = { wins: { generated: [{ id: 'w-overall', text: '🏁 Overall PR: −3:50 (5:03:30)', category: 'overall', rank: 1 }], selected: [] }, overall: { sec: 18210, place: 3, finishers: 2200, genderPlace: 2, genderFinishers: 600, agPlace: 1, agFinishers: 170 } };
    return { all: t('a', Object.assign({ name: '  IRONMAN 70.3 Kit Lake ' }, pr)), noname: t('b', { name: '', overall: { sec: 18210, agPlace: 3, agFinishers: 30 } }), none: t('c', {}) }; }, RACE);
  assert.deepEqual(r.all, { name: 'IRONMAN 70.3 Kit Lake', label: 'PR · #1 of 170 AG · #2 of 600 gender · #3 of 2200 overall', time: '5:03:30', date: 'Sun, Jun 7, 2026' });
  assert.deepEqual(r.noname, { name: 'Untitled race', label: '#3 of 30 AG', time: '5:03:30', date: 'Sun, Jun 7, 2026' });
  assert.equal(r.none, null);
});

test('wrapping: by words within the width, a word too long broken by characters (an emoji kept whole), shrinking, then an ellipsis', async () => {
  const r = await page.evaluate(MONO => { const S = window.__sc, m = eval(MONO), w1 = s => (x => m(x, 700, s));
    return { words: S.scLines('a bb ccc dddd eeeee'.split(' '), ' ', w1(20), 60), long: S.scLines(['abcdefghijklmnop'], ' ', w1(20), 50), emoji: S.scLines(['🏁🏁🏁🏁🏁🏁'], ' ', w1(20), 30),
      seg: S.scLines('PR · #1 of 170 AG · #2 of 600 gender · #3 of 2200 overall'.split(' · '), ' · ', w1(20), 250),
      fits: S.scWrap('one two three', ' ', (x, s) => m(x, 700, s), 140, [[40, 3], [20, 3]]), shrinks: S.scWrap('one two three four five six', ' ', (x, s) => m(x, 700, s), 140, [[40, 3], [20, 3]]),
      more: S.scWrap('one two three four five six seven eight nine', ' ', (x, s) => m(x, 700, s), 140, [[40, 3], [20, 2], [16, 4]]),
      cut: S.scWrap('word '.repeat(40), ' ', (x, s) => m(x, 700, s), 140, [[40, 3], [20, 3]]) }; }, MONO);
  assert.deepEqual(r.words, ['a bb', 'ccc', 'dddd', 'eeeee']);
  assert.deepEqual(r.long, ['abcde', 'fghij', 'klmno', 'p']);
  assert.deepEqual(r.emoji, ['🏁🏁🏁', '🏁🏁🏁']);
  assert.deepEqual(r.seg, ['PR · #1 of 170 AG', '#2 of 600 gender', '#3 of 2200 overall'], 'a banner part is never split');
  assert.deepEqual(r.fits, { s: 40, L: ['one two', 'three'] });
  assert.deepEqual(r.shrinks, { s: 20, L: ['one two three', 'four five six'] });
  assert.deepEqual(r.more, { s: 16, L: ['one two three', 'four five six', 'seven eight nine'] }, 'a size may take more lines than the one before it');
  assert.equal(r.cut.s, 20); assert.equal(r.cut.cut, true); assert.equal(r.cut.L.length, 3); assert.ok(r.cut.L[2].endsWith('…') && r.cut.L.every(l => l.length * 10 <= 140), JSON.stringify(r.cut));
});

test('a word too wide at the largest size: the name shrinks to keep it whole (never split mid-word where a smaller size holds it), broken by characters only where no size does', async () => {
  const r = await page.evaluate(MONO => { const S = window.__sc, m = eval(MONO), W = (t, z) => S.scWrap(t, ' ', (x, s) => m(x, 700, s), 140, z), g = document.createElement('canvas').getContext('2d'),
      ff = getComputedStyle(document.documentElement).getPropertyValue('--font').trim(), real = (t, w, s) => { g.font = w + ' ' + s + 'px ' + ff; return g.measureText(t).width; };
    const names = ['Schwarzwald-Halbmarathon', 'Triathlon-Landesmeisterschaft Bayern', 'Sparkassen-Jedermann-Triathlon', 'IRONMAN 70.3 SAINT-POURÇAIN-SUR-SIOULE', 'Internationaler-Bodensee-Marathon', 'Kit Lake'];
    return { shrink: W('abcdefghij kl', [[40, 3], [20, 3]]), more: W('abcdefghij kl mn op qr st', [[40, 3], [20, 3]]), none: W('abcdefghijklmnopqrstuvwxyz ab', [[40, 3], [20, 3]]),
      real: names.map(t => [t, S.scLay({ name: t, label: 'PR', time: '5:03:30', date: 'Sun, Jun 7, 2026' }, real).name]) }; }, MONO);
  assert.deepEqual(r.shrink, { s: 20, L: ['abcdefghij kl'] }, 'whole at 20 px, not "abcdefg" / "hij kl" at 40');
  assert.deepEqual(r.more, { s: 20, L: ['abcdefghij kl', 'mn op qr st'] });
  assert.deepEqual(r.none, { s: 20, L: ['abcdefghijklmn', 'opqrstuvwxyz', 'ab'] }, 'no size holds the word whole: by characters at the first size that holds the name so');
  /* the card's own sizes, the real canvas and --font: every line of each name whole words (each holds whole at some size) */
  for (const [t, l] of r.real) assert.ok(!l.cut && J(l.L.join(' ').split(' ')) === J(t.split(' ')) && l.L.every(x => !/^\s|\s$/.test(x)), t + ': ' + J(l));
  function J(v) { return JSON.stringify(v); }
});

test('a Japanese or Chinese name (no spaces) breaks between characters at 76 px, never kept whole as one word and shrunk onto one line', async () => {
  const r = await page.evaluate(MONO => { const S = window.__sc, m = eval(MONO), W = (t, z) => S.scWrap(t, ' ', (x, s) => m(x, 700, s), 140, z), g = document.createElement('canvas').getContext('2d'),
      ff = getComputedStyle(document.documentElement).getPropertyValue('--font').trim(), real = (t, w, s) => { g.font = w + ' ' + s + 'px ' + ff; return g.measureText(t).width; }, lay = t => S.scLay({ name: t, label: 'PR', time: '5:03:30', date: 'Sun, Jun 7, 2026' }, real).name;
    const names = ['全日本トライアスロン宮古島大会', '第40回全日本トライアスロン皆生大会', 'アイアンマン70.3セントレア知多半島ジャパン', '2026年第十八届全国铁人三项锦标赛暨亚洲杯赛', '東京湾アクアスロン大会二〇二六年夏季記念スプリント', '東京湾アクアスロン大会二〇二六年夏季記念スプリント女子組優勝'];
    const P = Array.from('東京湾アクアスロン大会二〇二六年夏季記念スプリント女子組優勝杯争奪戦実行委員会主催大会第十八回'), pre = []; for (let k = 10; k <= P.length; k++) pre.push(lay(P.slice(0, k).join('')).s);
    return { mono: W('東京湾アクアスロン大会二〇', [[40, 3], [20, 3]]), latin: W('abcdefghij kl', [[40, 3], [20, 3]]), real: names.map(t => [t, lay(t)]), pre }; }, MONO);
  assert.deepEqual(r.mono, { s: 40, L: ['東京湾アクアス', 'ロン大会二〇'] }, 'by characters at 40 px, not kept whole on one line at 20');
  assert.deepEqual(r.latin, { s: 20, L: ['abcdefghij kl'] }, 'a Latin word still kept whole');
  for (const [t, l] of r.real) assert.ok(!l.cut && l.s === 76 && l.L.length >= 2 && l.L.length <= 3 && l.L.join('') === t, t + ': ' + JSON.stringify(l));
  assert.ok(r.pre.slice(0, 21).every(s => s === 76) && r.pre.every((s, i) => !i || s <= r.pre[i - 1]), 'a longer name never larger than a shorter one (76 px to 30 characters): ' + JSON.stringify(r.pre));
});

test('a name with no spaces (a pasted URL, a run of letters): broken where the most fits, found by halving (a few measures a line, never one per letter), stopping past its lines', async () => {
  const r = await page.evaluate(MONO => { const S = window.__sc, m0 = eval(MONO); let n = 0; const m = (x, w, s) => { n++; return m0(x, w, s); }, K = 'K'.repeat(2000), T = { name: K, label: 'PR', time: '5:03:30', date: 'Sun, Jun 7, 2026' };
    const all = S.scLines([K], ' ', x => m(x, 700, 20), 968), na = n; n = 0; const five = S.scLines([K], ' ', x => m(x, 700, 20), 968, 5), n5 = n; n = 0; const lay = S.scLay(T, m), nl = n;
    return { all: all.map(l => l.length), na, five: five.map(l => l.length), n5, lay: { s: lay.name.s, L: lay.name.L.map(l => l.length), cut: lay.name.cut, last: lay.name.L[4] && lay.name.L[4].slice(-1) }, nl }; }, MONO);
  assert.deepEqual(r.all, Array(20).fill(96).concat([80]), 'every line the most that fits (96 letters of 10 px in 968)');
  assert.ok(r.na <= 21 * 14, 'a few measures a line: ' + r.na);
  assert.deepEqual(r.five.slice(0, 5), Array(5).fill(96)); assert.ok(r.five.length > 5 && r.n5 <= 7 * 14, 'stopped past five lines: ' + JSON.stringify([r.five.length, r.n5]));
  assert.ok(r.lay.s === 32 && r.lay.cut === true && r.lay.L.length === 5 && r.lay.last === '…' && r.nl <= 600, 'the card: five lines at 32 px ending in “…”, ' + r.nl + ' measures: ' + JSON.stringify(r.lay));
});

test('the layout: the name inside the card (three lines down to 40 px, then four at 36, five at 32: whole to about 300 letters), above the arch and the banner; the banner on one line or its parts over the time, the art under it to the band', async () => {
  const LONG = 'IRONMAN 70.3 Oceanside presented by Kit Lake Health and the Southern California Triathletes of the Pacific Coast', LBL = 'PR · #1 of 170 AG · #2 of 600 gender · #3 of 2200 overall';
  const N = n => { let t = ''; for (let i = 0; t.length < n; i++) t += (t ? ' ' : '') + ['Oceanside', 'Kit', 'Lake', 'Health', 'and', 'the', 'Harbor', 'Pier'][i % 8]; return t.slice(0, n).trim(); };
  const r = await page.evaluate(([MONO, LONG, LBL, names]) => { const S = window.__sc, m = eval(MONO), T = (name, label) => ({ name, label, time: '5:03:30', date: 'Sun, Jun 7, 2026' });
    return { short: S.scLay(T('Kit Lake', 'PR'), m), long: S.scLay(T(LONG, LBL), m), n: names.map(t => [t, S.scLay(T(t, LBL), m)]), W: S.SC_W }; }, [MONO, LONG, LBL, [160, 240, 290, 400].map(N)]);
  /* every name line above the beam and the banner (nothing drawn over it), the art at least 300 px tall; whole to 290 letters here */
  for (const [t, l] of [['Kit Lake', r.short], [LONG, r.long], ...r.n]) { const bot = 48 + (l.name.L.length - 1) * l.nh + l.name.s;
    assert.ok(bot <= l.beam && bot <= l.ban.y && l.name.L.every(x => Array.from(x).length * l.name.s / 2 <= 968) && l.G - l.art >= 300, t.length + ': ' + JSON.stringify({ bot, beam: l.beam, ban: l.ban.y, art: l.G - l.art }));
    if (t.length <= 290) assert.ok(!l.name.cut && l.name.L.join(' ') === t, t.length + ' letters whole: ' + JSON.stringify(l.name)); else assert.ok(l.name.cut && l.name.L.length === 5 && l.name.L[4].endsWith('…'), JSON.stringify(l.name)); }
  assert.deepEqual(r.n.map(([t, l]) => [l.name.s, l.name.L.length]), [[36, 4], [32, 4], [32, 5], [32, 5]], JSON.stringify(r.n.map(([t]) => t.length)));
  assert.equal(r.W, 1080);
  const s = r.short; assert.equal(s.name.s, 76); assert.deepEqual(s.name.L, ['Kit Lake']); assert.equal(s.ban.one, true); assert.equal(s.G, 1004);
  assert.ok(s.ban.x >= 0 && s.ban.x + s.ban.w <= 1080 && s.ban.y > 48 + 76 && s.art === s.ban.y + s.ban.h + 12 && s.beam > s.ban.y && s.beam + 26 < s.ban.y + s.ban.h, JSON.stringify(s));
  const l = r.long; assert.ok(l.name.L.length <= 3 && l.name.L.every(x => Array.from(x).length * l.name.s / 2 <= 968), JSON.stringify(l.name));
  assert.equal(l.ban.one, false); assert.ok(l.ban.lb.L.every(x => !/^ · | · $/.test(x)) && l.ban.lb.L.join(' · ') === 'PR · #1 of 170 AG · #2 of 600 gender · #3 of 2200 overall', JSON.stringify(l.ban.lb));
  assert.ok(l.ban.x >= 0 && l.ban.x + l.ban.w <= 1080 && l.G - l.art >= 380, JSON.stringify(l));
});

test('the card: a 1080 px square PNG, the rider and fred drawn in their boxes on the art’s foot, the canvas readable', async () => {
  const r = await page.evaluate(async RACE => { const R = eval(RACE), S = window.__sc; S.setRaces([R('a', { overall: { sec: 18210, agPlace: 2, agFinishers: 30 } })]);
    const c = await S.scMake(S.races[0]); if (!c) return null; const img = new Image(); img.src = URL.createObjectURL(c.blob); await img.decode();
    const cv = document.createElement('canvas'); cv.width = img.naturalWidth; cv.height = img.naturalHeight; const g = cv.getContext('2d'); g.drawImage(img, 0, 0);
    const ink = ([x, y, w, h]) => { const d = g.getImageData(x, y, w, h).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - 0xE6) + Math.abs(d[i + 1] - 0xF1) + Math.abs(d[i + 2] - 0xF6) > 30) n++; return n / (w * h); };
    return { type: c.blob.type, w: img.naturalWidth, h: img.naturalHeight, box: c.box, G: c.L.G, art: c.L.art, inkR: ink(c.box.r), inkF: ink(c.box.f) }; }, RACE);
  assert.ok(r, 'a card'); assert.equal(r.type, 'image/png'); assert.equal(r.w, 1080); assert.equal(r.h, 1080);
  for (const k of ['r', 'f']) { const [x, y, w, h] = r.box[k]; assert.ok(x >= 0 && x + w <= 1080 && y >= r.art && y + h === r.G, k + ' in the art, on its foot ' + JSON.stringify(r)); }
  assert.ok(r.inkR > .3 && r.inkF > .3, 'both figures drawn ' + JSON.stringify(r));
  assert.deepEqual(errors, []);
});
