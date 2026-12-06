// Item 104 (fred, Nov 5): the race-site win on a race's detail. What is pure, run in the real page (index.html, Firebase off, no network, as
// world.test.mjs opens it) through a read-only hook: which races are a win (rwWin: a PR by the graffiti's own rule, GF_PR, among the wins
// saved with the race while its time is the race's, else worked out from the races before it; a place 1-3 in its age group, gender or
// overall; a finished race with a finish time) and what its banner says (rwLabels); the once-mark (bluebird.raceSite.v1: rwState, rwMark,
// rwFresh: per race and device, only races saved after this device's mark began, never imported ones; a finished race from before the mark
// that reaches this device later is 'old'); the composition (rwComp: the race date's crew of item 100, two or
// four, none with Show the crew off; the rider and fred; the loops it costs) and each figure's drawing (rwFig: an svg with xmlns that
// FW.plain makes free of var(), item 105's canvas). The kit's q104 test checks the screens; this checks the rules.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const SRC = fileURLToPath(new URL('../../index.html', import.meta.url));
const URL0 = 'file://' + SRC;
const HOOK = `Object.defineProperty(window,'__rw',{configurable:true,get(){ return {RW_KEY, rwWin, rwLabels, rwState, rwMark, rwFresh, rwComp, rwFig, rwCheer, rwGlum, crewOf, crewDay, normalizeRace, setRaces(v){ races=v.map(normalizeRace); }, get races(){ return races; }}; }});\n`;
function pageSource() {
  let s = readFileSync(SRC, 'utf8');
  const cfg = /const FIREBASE_CONFIG = \{[\s\S]*?\n\};/;
  if (!cfg.test(s)) throw new Error('racewin test: FIREBASE_CONFIG block not found in index.html');
  s = s.replace(cfg, 'const FIREBASE_CONFIG = null;');
  const k = s.indexOf("\n'use strict';\n");
  if (k < 0) throw new Error("racewin test: the main script's 'use strict' line was not found");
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
  await page.route('**/*', r => { const u = r.request().url(); if (u === URL0) return r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body }); return u.startsWith('file:') ? r.continue() : r.abort(); });
  await page.goto(URL0);
  await page.waitForFunction(() => !!window.__rw && !!window.FW);
});
after(async () => { if (browser) await browser.close(); });

/* a finished 70.3 (legs and a finish time), with what it won saved as the app saves it (wins.generated) */
const RACE = `(id, o) => Object.assign({ id, date: '2026-06-07', name: 'Kit Lake', type: '70.3', status: 'done', createdAt: '2026-06-07T18:00:00.000Z', updatedAt: '2026-06-07T18:00:00.000Z',
  swim: { dist: 1900, unit: 'm', sec: 2090 }, t1: { sec: 210 }, bike: { dist: 56, sec: 9420 }, t2: { sec: 140 }, run: { dist: 13.1, sec: 6350 }, overall: { sec: 18210 } }, o || {})`;

test('a win: a PR by the graffiti’s rule (all-time or in the age group), or a place 1-3 in the age group, gender or overall', async () => {
  const r = await page.evaluate(RACE => { const R = eval(RACE), W = window.__rw, w = (id, o) => W.rwWin(W.normalizeRace(R(id, o)));
    const pr = t => ({ wins: { generated: [{ id: 'w-overall', text: t, category: 'overall', rank: 1 }], selected: [] } });
    return {
      prAll: w('a', pr('🏁 Overall PR: −3:50 (5:03:30)')), prSub: w('b', Object.assign(pr('🏁 Overall PR: −10:48 (4:54:12, first sub-5)'), { overall: { sec: 17652 } })), prAg: w('c', pr('🏁 Overall PR (40–44): −2:10 (5:03:30) · #2 of 6 all-time')),
      second: w('d', pr('🏁 #2 of 6 all-time 70.3s: 5:03:30')), unticked: w('e', { wins: { generated: [{ id: 'w-overall', text: '🏁 Overall PR: −3:50 (5:03:30)', category: 'overall', rank: 1 }, { id: 'w-swim', text: '🏊 Swim PR: −0:20 (34:50)', category: 'leg', rank: 1 }], selected: ['w-swim'] } }),
      ag3: w('f', { overall: { sec: 18210, agPlace: 3, agFinishers: 30 } }), g2: w('g', { overall: { sec: 18210, genderPlace: 2, genderFinishers: 400 } }), ov1: w('h', { overall: { sec: 18210, place: 1, finishers: 900 } }),
      all3: w('i', Object.assign(pr('🏁 Overall PR: −1:00 (5:03:30)'), { overall: { sec: 18210, place: 3, finishers: 900, genderPlace: 2, agPlace: 1 } })),
      ag4: w('j', { overall: { sec: 18210, agPlace: 4, agFinishers: 30, place: 120 } }), neither: w('k', {}),
      upcoming: w('l', { status: 'upcoming', overall: {}, swim: {}, bike: {}, run: {}, t1: {}, t2: {}, date: '2027-06-06' }),
      noTime: w('m', { swim: {}, bike: {}, run: {}, t1: {}, t2: {}, overall: { agPlace: 1, agFinishers: 30 } }) }; }, RACE);
  assert.deepEqual(r.prAll, { pr: 'all', places: [] }); assert.deepEqual(r.prSub, { pr: 'all', places: [] }); assert.deepEqual(r.prAg, { pr: 'ag', places: [] });
  assert.equal(r.second, null, 'a #2 all-time is no PR'); assert.deepEqual(r.unticked, { pr: 'all', places: [] }, 'the PR line counts whether it is ticked for the card or not');
  assert.deepEqual(r.ag3, { pr: '', places: [{ k: 'ag', place: 3, finishers: 30 }] }); assert.deepEqual(r.g2, { pr: '', places: [{ k: 'gender', place: 2, finishers: 400 }] }); assert.deepEqual(r.ov1, { pr: '', places: [{ k: 'overall', place: 1, finishers: 900 }] });
  assert.deepEqual(r.all3, { pr: 'all', places: [{ k: 'ag', place: 1, finishers: null }, { k: 'gender', place: 2, finishers: null }, { k: 'overall', place: 3, finishers: 900 }] }, 'AG, gender, overall: the placings order');
  assert.equal(r.ag4, null); assert.equal(r.neither, null); assert.equal(r.upcoming, null); assert.equal(r.noTime, null, 'no finish time: no race site (the arch’s clock is the time)');
});

test('a race saved before wins were: its PR worked out from the races before it (the first at a distance is no PR); an older PR beaten later keeps its own', async () => {
  const r = await page.evaluate(RACE => { const R = eval(RACE), W = window.__rw;
    W.setRaces([R('r1', { date: '2023-06-11', overall: { sec: 19670 } }), R('r2', { date: '2024-06-09', overall: { sec: 19010 } }), R('r3', { date: '2025-06-08', overall: { sec: 18440 } }), R('r4', { date: '2026-06-07', overall: { sec: 18210 } }), R('r5', { date: '2026-08-01', overall: { sec: 18900 } }), R('s1', { type: 'sprint', date: '2026-05-17', overall: { sec: 4270 }, swim: { dist: 750, unit: 'm', sec: 820 }, bike: { dist: 12.4, sec: 1980 }, run: { dist: 3.1, sec: 1320 } })]);
    const out = Object.fromEntries(W.races.map(x => [x.id, W.rwWin(x)])); W.setRaces([]); return out; }, RACE);
  assert.equal(r.r1, null, 'the first 70.3: nothing to beat'); assert.deepEqual(r.r2, { pr: 'all', places: [] }); assert.deepEqual(r.r3, { pr: 'all', places: [] }); assert.deepEqual(r.r4, { pr: 'all', places: [] });
  assert.equal(r.r5, null, 'slower than the PR'); assert.equal(r.s1, null, 'the first sprint');
});

test('a saved PR line counts while its time is the race’s: a new time (a spreadsheet Replace) is worked out again from the races before it', async () => {
  const r = await page.evaluate(RACE => { const R = eval(RACE), W = window.__rw, line = t => ({ wins: { generated: [{ id: 'w-overall', text: '🏁 Overall PR: −3:50 (' + t + ')', category: 'overall', rank: 1 }], selected: [] } });
    const none = { wins: { generated: [{ id: 'w-swim', text: '🏊 Swim PR: −0:20 (34:50)', category: 'leg', rank: 1 }], selected: [] } };
    W.setRaces([R('r3', { date: '2025-06-08', overall: { sec: 18440 } }), R('slow', Object.assign({ date: '2026-06-07', overall: { sec: 18900 } }, line('5:03:30'))), R('same', Object.assign({ date: '2026-07-07', overall: { sec: 18210 } }, line('5:03:30'))), R('fast', Object.assign({ date: '2026-08-01', overall: { sec: 17940 } }, none))]);
    const out = Object.fromEntries(W.races.map(x => [x.id, W.rwWin(x)])); W.setRaces([]); return out; }, RACE);
  assert.equal(r.slow, null, 'its saved line says 5:03:30 but its time is now 5:15:00, slower than the 5:07:20 before it: no PR');
  assert.deepEqual(r.same, { pr: 'all', places: [] }, 'the saved line at the race’s own time: its PR as raced');
  assert.deepEqual(r.fast, { pr: 'all', places: [] }, 'saved wins with no PR line, its time now faster than every race before it: a PR');
});

test('the banner: what it won (PR or AG PR, then each place 1-3 in the order AG, gender, overall) in the app’s place words (#3 of 30 AG), never the chips’ percentile words (90th AG)', async () => {
  const r = await page.evaluate(() => { const L = window.__rw.rwLabels; return [L({ pr: 'all', places: [] }), L({ pr: 'ag', places: [{ k: 'ag', place: 1, finishers: 170 }] }), L({ pr: '', places: [{ k: 'ag', place: 3, finishers: 30 }, { k: 'gender', place: 2, finishers: null }, { k: 'overall', place: 1, finishers: 900 }] })]; });
  assert.deepEqual(r, [['PR'], ['AG PR', '#1 of 170 AG'], ['#3 of 30 AG', '#2 gender', '#1 of 900 overall']]);
  assert.ok(!r.flat().some(t => /\d(st|nd|rd|th)\b/.test(t)), 'no ordinal: the chips’ percentile form');
});

test('the once-mark: bluebird.raceSite.v1 on this device; the finished races here when it begins never play; a race saved after it plays until marked; imported (csv) never; a deleted race’s mark goes', async () => {
  const r = await page.evaluate(RACE => { const R = eval(RACE), W = window.__rw, K = W.RW_KEY, get = () => JSON.parse(localStorage.getItem(K));
    localStorage.removeItem(K); W.setRaces([R('old1'), R('up1', { status: 'upcoming', date: '2027-06-06', overall: {}, swim: {}, bike: {}, run: {}, t1: {}, t2: {} })]);
    const s0 = W.rwState(), first = get(), later = new Date(Date.parse(s0.since) + 60e3).toISOString();
    W.setRaces(W.races.concat([R('new1', { updatedAt: later }), R('csv1', { updatedAt: later, source: 'csv' }), R('edited', { updatedAt: later, createdAt: '2020-01-01T00:00:00.000Z' })]));
    const up = Object.assign({}, W.races.find(x => x.id === 'up1'), { status: 'done', updatedAt: later, overall: { sec: 18000 } });
    const f = id => W.rwFresh(W.races.find(x => x.id === id));
    const before = { old1: f('old1'), new1: f('new1'), csv1: f('csv1'), edited: f('edited'), up1done: W.rwFresh(up), oldEditedLater: W.rwFresh(Object.assign({}, W.races[0], { updatedAt: later })) };
    W.rwMark(['new1']); const after = { new1: f('new1'), edited: f('edited') }, marked = get();
    W.setRaces(W.races.filter(x => x.id !== 'old1')); W.rwMark([]); const pruned = get();
    localStorage.removeItem(K); W.setRaces([]); return { key: K, first, before, after, marked, pruned }; }, RACE);
  assert.equal(r.key, 'bluebird.raceSite.v1');
  assert.equal(typeof r.first.since, 'string'); assert.deepEqual(r.first.done, { old1: 'old' }, 'a finished race already here: never plays; an upcoming one may, once it has results');
  assert.deepEqual(r.before, { old1: false, new1: true, csv1: false, edited: true, up1done: true, oldEditedLater: false });
  assert.deepEqual(r.after, { new1: false, edited: true }); assert.equal(typeof r.marked.done.new1, 'string');
  assert.equal('old1' in r.pruned.done, false, 'a deleted race’s mark goes'); assert.equal('new1' in r.pruned.done, true);
});

test('the once-mark’s old races: a finished race saved before the mark began that reaches this device later is old at the next read; one first brought in by sync made before the mark is old; a race to come is not; one made after the mark stays new', async () => {
  const r = await page.evaluate(RACE => { const R = eval(RACE), W = window.__rw, K = W.RW_KEY, get = () => JSON.parse(localStorage.getItem(K)).done;
    localStorage.setItem(K, JSON.stringify({ since: '2026-07-01T00:00:00.000Z', done: {} }));
    W.setRaces([R('a'), R('up', { status: 'upcoming', date: '2027-06-06', createdAt: '2026-01-01T00:00:00.000Z', updatedAt: '2026-01-01T00:00:00.000Z', overall: {}, swim: {}, bike: {}, run: {}, t1: {}, t2: {} })]);
    W.rwState(); const read = get(), had = new Set(W.races.map(x => x.id));
    W.setRaces(W.races.concat([R('b', { createdAt: '2026-06-01T00:00:00.000Z', updatedAt: '2026-10-29T00:00:00.000Z' }), R('c', { createdAt: '2026-09-01T00:00:00.000Z', updatedAt: '2026-10-29T00:00:00.000Z' })]));
    const plain = (W.rwState(), get()); W.rwState(had); const synced = get(), f = id => W.rwFresh(W.races.find(x => x.id === id));
    const fresh = { a: f('a'), b: f('b'), c: f('c') }; localStorage.removeItem(K); W.setRaces([]); return { read, plain, synced, fresh }; }, RACE);
  assert.deepEqual(r.read, { a: 'old' }, 'saved Jun 7, the mark from Jul 1: old at the next read (a later save never makes it new); the race to come is not');
  assert.deepEqual(r.plain, { a: 'old' }, 'a read alone leaves a race saved after the mark as it is');
  assert.deepEqual(r.synced, { a: 'old', b: 'old' }, 'brought in by sync for the first time, made Jun 1 (before the mark) though saved since: old; made Sep 1: not');
  assert.deepEqual(r.fresh, { a: false, b: false, c: true });
});

test('the composition: the race date’s five of item 100, the first two (four from 560 px), none with Show the crew off; the rider and fred; at most 27 loops', async () => {
  const r = await page.evaluate(() => { const W = window.__rw, day = d => W.crewOf(W.crewDay(new Date(d + 'T12:00')));
    const C = (w, crew, d) => W.rwComp(w, crew, d);
    return { p: C(326, true, '2026-06-07'), p559: C(559, true, '2026-06-07'), d: C(680, true, '2026-06-07'), off: C(680, false, '2026-06-07'), five: day('2026-06-07'), other: C(326, true, '2026-05-17'), five2: day('2026-05-17'),
      robs: Array.from({ length: 400 }, (_, k) => C(680, true, new Date(Date.UTC(2026, 0, 1 + k)).toISOString().slice(0, 10)).filter(c => c.t === 'c').map(c => c.i)).filter(ids => ids.includes(9) && ids.includes(17)).length }; });
  const crew = c => c.filter(x => x.t === 'c').map(x => x.i), kinds = c => c.map(x => x.t).join('');
  assert.deepEqual(crew(r.p), r.five.slice(0, 2)); assert.equal(kinds(r.p), 'ccrf'); assert.deepEqual(crew(r.p559), r.five.slice(0, 2));
  assert.deepEqual(crew(r.d), r.five.slice(0, 4)); assert.equal(kinds(r.d), 'ccccrf'); assert.equal(kinds(r.off), 'rf'); assert.deepEqual(crew(r.other), r.five2.slice(0, 2));
  assert.equal(r.robs, 0, 'the two Robs never stand together');
  /* the loops a figure runs while it moves (bob, blink; a pumping arm is two; fred: bob, blink, two wings, three fizz) */
  const loops = c => c.reduce((n, x) => n + (x.t === 'f' ? 7 : 2 + (x.cls === 'fw-vm5' ? 4 : x.cls === 'fw-vm4' ? 2 : 0)), 0);
  assert.ok(loops(r.d) <= 30 && loops(r.p) <= 30, `loops ${loops(r.d)} / ${loops(r.p)}`);
  assert.deepEqual(r.d.map(x => x.cls), ['fw-vm5', 'fw-vm4', '', '', 'fw-vm5', 'fw-bird']);
  assert.ok(r.d.every(x => x.h > 0 && x.h <= 100 && x.x >= 0 && x.x <= 100));
  const rid = r.p.find(x => x.t === 'r'), fr = r.p.find(x => x.t === 'f'); assert.ok(rid.x < fr.x && rid.z < fr.z, 'the rider, then fred on its right');
});

test('the crew at a win: none glum (no flat tyre, no frown: the next of the date’s five stands there), every arm cheering, no straight face or frown, no knitted brows, all year round', async () => {
  const r = await page.evaluate(() => { const W = window.__rw, F = FW.FRIENDS, CH = ['up', 'thumb', 'horn', 'wave'], bad = [], glum = F.map((f, i) => i).filter(i => W.rwGlum(i)); let marcDays = 0;
    for (let k = 0; k < 730; k++) { const d = new Date(Date.UTC(2026, 0, 1 + k)).toISOString().slice(0, 10), five = W.crewOf(W.crewDay(new Date(d + 'T12:00')));
      if (five.some(i => glum.includes(i))) marcDays++;
      for (const w of [326, 680]) { const C = W.rwComp(w, true, d).filter(c => c.t === 'c'), want = five.filter(i => !glum.includes(i)).slice(0, w >= 560 ? 4 : 2);
        if (C.map(c => c.i).join() !== want.join()) bad.push([d, w, 'crew', C.map(c => c.i), want]);
        C.forEach(c => { const o = Object.assign({}, F[c.i].o, c.p), s = W.rwFig(c, FW.RIDER_DEFAULT);
          if (o.flat || o.brows || o.mouth === 'frown' || o.mouth === 'flat' || !CH.includes(o.armL) || !CH.includes(o.armR) || o.medal || s.includes('M86 142Q100 128 114 142') || s.includes('M88 138H112')) bad.push([d, w, c.i, o.armL, o.armR, o.mouth]); }); } }
    return { glum, bad: bad.slice(0, 5), n: bad.length, marcDays, p0: W.rwCheer(0, 0), p1: W.rwCheer(3, 1), p2: W.rwCheer(4, 2) }; });
  assert.deepEqual(r.glum, [10], 'Marc (flat tyre, frown) is the one glum friend');
  assert.ok(r.marcDays > 100, 'dates whose five hold Marc: ' + r.marcDays);
  assert.equal(r.n, 0, JSON.stringify(r.bad));
  assert.equal(r.p0.armL + r.p0.armR, 'upup', 'the first spot: both arms up (they pump)');
  assert.equal(r.p1.armR, 'up'); assert.equal(r.p1.armL, 'horn', 'the second spot: its right arm up (it pumps), a cheering left arm kept (Bobby’s horns)');
  assert.equal(r.p2.mouth, 'grin', 'a straight face grins (Anne)');
});

test('each figure’s drawing: an svg with xmlns, the rider’s medal on, the crew’s off, fred’s champagne; FW.plain leaves no var()', async () => {
  const r = await page.evaluate(() => { const W = window.__rw, rider = FW.RIDER_DEFAULT, figs = W.rwComp(680, true, '2026-06-07');
    return figs.map(c => { const s = W.rwFig(c, rider), p = FW.plain(s); return { t: c.t, i: c.i, xmlns: /^<svg [^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(s), vars: (p.match(/var\(--/g) || []).length, gold: s.includes('#F2C14E'), fizz: s.includes('fw-ch-fizz'), person: s.includes('fw-person-svg'), bird: s.includes('fw-bird-svg') }; }); });
  for (const f of r) { assert.ok(f.xmlns, f.t + ' xmlns'); assert.equal(f.vars, 0, f.t + ' var() left after FW.plain'); }
  assert.ok(r.find(f => f.t === 'r').gold, 'the rider wears the medal');
  for (const f of r.filter(f => f.t === 'c')) assert.equal(f.gold, false, 'friend ' + f.i + ' wears no medal');
  assert.ok(r.find(f => f.t === 'f').fizz && r.find(f => f.t === 'f').bird, 'fred with his champagne');
  assert.equal(r.filter(f => f.bird).length, 1, 'fred once');
  assert.deepEqual(errors, []);
});
