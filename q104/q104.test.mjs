// node q104.test.mjs <null.html> [main null.html]   (cd into this folder first) -- item 104: Races, the race-site win.
// Every numbered point, QA line and decision (QUEUE.md item 104; DECISIONS.md "Item 104", Build):
//   cache    sw.js CACHE = APP_BUILD = fred-shell-v128 or later; the fred world bundle (both blocks) byte for byte main's (v9 unchanged)
//   trigger  104.1: which races show the race site: a PR by the graffiti's rule (its "Overall PR" line, all-time or in its age group, among
//            the wins saved with it, or worked out for a race saved before wins were: kitr3, kitr5 and kitr7, an older PR beaten later
//            keeping its own) or a place 1-3 (AG, gender or overall); never the first race at a distance with no podium (kitr1, kitr2,
//            kitr4), a slower race, a place 4 or worse, an upcoming race, a podium with no finish time; the banner's words (PR, AG PR,
//            1st AG, 2nd gender, 3rd overall: the placings order) and the time; 104.2: on the race's own detail, at its hero's foot (under
//            the chips, to the hero's edges), nowhere else (not on the Races tab, not on Ready, Freddy); the Races page's order and the
//            Last race card's markup exactly main's for the same races
//   once     104.1 / QA: a new PR plays once (its figures move, then settle in 5.5-9.5 s, nothing left running); its mark per race on this
//            device (bluebird.raceSite.v1 done[id]) spent when it shows; then still for good: Back and See race, the Races tab and Plan and
//            back, a new app open while it shows (it does not move again) and after it, a reload; another new race plays for itself;
//            Reduce Motion lands it still (no move, the mark spent: back with motion, still); Animate the world off the same; a race
//            already on this device when its mark began never plays (the kit's seed without a mark: 'old'); imported races never play:
//            source csv (the spreadsheet importer, the AI's file) and a races file brought in on this device (raceJsonApply marks it),
//            whatever their place or time, their site still
//   edit     a played race edited (saved again): still; a race edited into a win (AG place 2 added) plays at its next showing, '2nd AG';
//            an upcoming race given its results (a PR) plays; an older PR beaten by a newer race: the new one plays ('PR'), the old one
//            keeps its still site; a race deleted from its detail: the detail closes with no art left, its mark goes at the next write
//   graffiti the Races tab's graffiti keeps item 1's rule and its own once (bluebird.graffitiSeen.v1): its card's draw plays the first time
//            the tab shows the new PR and not again; the race site playing first (the detail opened from Plan) leaves the graffiti's mark
//            alone, and the graffiti's leaves the site's alone; each plays once for itself
//   html     104.3: the time and what it won are visible HTML in the banner (in the accessibility tree), the art and the arch aria-hidden;
//            white on the banner 4.5:1 or more against the brightest pixel under its letters (320 px / 200%, 390 px at 100 and 150%, 430
//            px, the computer layout); the detail's 44 px targets kept; titles only (no new explanation line in the hero)
//   fred     fred at most once on screen (the site's; Plan's parked), signed in with a built rider after a Crunch, phone and computer
//            layout; Coach Ashley in no drawing (no ashley part, no scene); the figures: the rider (the user's own: RIDER99's kit) with a
//            medal, fred with his champagne, the crew with no medal
//   crew     the crew are the race date's five of item 100 (data-i: crewOf(crewDay(date)), the first two, four on the computer layout),
//            every one in docs/LEGAL.md's "Crew likenesses"; Show the crew off: the rider and fred only; on the run's side the detail wears
//            no graphite and the crew stand there (decided)
//   media    print and forced colours: the arch and the art out, the banner's words shown (an edge in forced colours)
//   motion   built after the detail's first paint (no figure when openRaceDetail returns; a frame drawn before the build); at most 30 FW
//            animations running while it moves (phone 2 crew, computer layout 4); none targets a spot itself (no self-animating wrapper);
//            nothing running or left in the page once the detail closes; nothing running while the page is hidden (loopWhileVisible);
//            while the site shows, the views not showing are parked (Plan's art emptied, in FWP) and come back as they were once it closes
//            (the World chosen: they stay parked, the World's own rule)
//   budgets  signed in with a built rider after a Crunch (the avatars and Plan's art), phone and computer layout: at most 1,200 FW nodes on
//            the page; the site's build at 6x (rwDraw: the strings, the inserts and a forced layout) at most 50 ms (median of 5, each
//            drawn anew), and the close (rwClose: the views' art put back) at most 50 ms
//   parts    each figure an FW call (rwFig) returning an svg with xmlns that FW.plain makes free of var(), and one an <img> can draw
//            to a canvas that stays readable (item 105's share card)
//   copy     the troubleshooting copy and a backup carry no once-mark (bluebird.raceSite.v1 is device-local)
//   devices  two devices on q91's Firebase stand-in: a PR saved on A plays once on A, reaches B and plays once on B for itself, then
//            still on both; the races already on B before its mark (A's seed, synced down) never play there; no once-mark in the cloud
//   main     (with [main null.html]) main before item 104: the race detail with no race site, no .rw-ban rule
// Q104_ONLY=section,section runs some sections.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { checker, open, reload } from '../lib/open.mjs';
import { settle, seedStorage, openScreen, RIDER99 } from '../lib/screens.mjs';
import { Backend } from '../q91/fbmock.mjs';
import { buildPages, openSync } from '../q91/lib.mjs';

const PAGE = path.resolve(process.argv[2] || '../../fred104/null.html'), MAIN = process.argv[3] ? path.resolve(process.argv[3]) : null;
const ONLY = (process.env.Q104_ONLY || '').split(',').filter(Boolean);
const HERE = path.dirname(new URL(import.meta.url).pathname);
const REPO = process.env.Q104_REPO || path.resolve(HERE, '../../wt-q104');
const MAINREF = MAIN || path.resolve(HERE, '../../fred/null.html'); /* main's page: the bundle blocks, the Races page and the card to match */
const C = checker('q104 '), ok = C.ok, ERRS = [];
const SRC = fs.readFileSync(PAGE, 'utf8');
const HAS = /\nfunction rwDraw\(/.test(SRC) && SRC.includes('.rw-ban{');
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function until(fn, ms = 15000, step = 100) { const t = Date.now(); let v; while (Date.now() - t < ms) { try { v = await fn(); } catch (e) { v = null; } if (v) return v; await sleep(step); } return v; }
const J = v => JSON.stringify(v);
const browser = await chromium.launch();

// the hooked copy: the app's own state handed out (as q97-q103 do); every rwDraw run timed (its build, inserts and a forced layout of the
// site; whether it drew, and how many frames had been drawn since the detail opened); openRaceDetail noted (the site's art when it returns)
const HOOK = "\nObject.defineProperty(window,'__q104',{configurable:true,get(){ return {FWM, FWP, fwMount, RW, RW_KEY, GF_KEY, rwWin, rwFresh, rwState, rwMark, rwComp, rwFig, rwLabels, upsertRace, rfWins, getRace, deleteRace, openRaceDetail, rdClose, normalizeRace, gfFresh, dbgDump, backupData, raceJsonApply, crewOf, crewDay, riderNow, goTo, get races(){ return races; }, get settings(){ return settings; }, get RWPK(){ return RWPK; }, get FWPON(){ return FWPON; }}; }});\n"
  + "{ const d0=rwDraw; rwDraw=function(){ const k0=RW.k, o=window.__q104o, t0=performance.now(), r=d0.apply(this, arguments), b=document.getElementById('rdWin'); if(b) b.getBoundingClientRect(); const t1=performance.now(); (window.__q104d||(window.__q104d=[])).push({ms:+(t1-t0).toFixed(2), drew:RW.k!==k0 && !!RW.k, frames:o ? o.f : -1, n:b ? b.querySelectorAll('.rw-s').length : 0}); return r; }; }\n"
  + "{ const o0=openRaceDetail; openRaceDetail=function(){ const s={t:performance.now(), f:0}; window.__q104o=s; requestAnimationFrame(()=>{ s.f++; requestAnimationFrame(()=>{ s.f++; }); }); const r=o0.apply(this, arguments); const a=document.querySelector('#rdWin .rw-art'); s.sync=a ? a.childElementCount : null; return r; }; }\n"
  + "{ const c0=rwClose; rwClose=function(){ const t0=performance.now(), r=c0.apply(this, arguments); document.body.getBoundingClientRect(); (window.__q104c||(window.__q104c=[])).push(+(performance.now()-t0).toFixed(2)); return r; }; }\n";
function hooked(page, name) { const src = fs.readFileSync(page, 'utf8'), k = src.indexOf("\n'use strict';\n"); if (k < 0) throw new Error("no 'use strict' line in " + page);
  const d = path.join(path.dirname(page), 'q104h'); fs.mkdirSync(d, { recursive: true }); const f = path.join(d, name); fs.writeFileSync(f, src.slice(0, k + "\n'use strict';".length) + HOOK + src.slice(k + "\n'use strict';".length)); return f; }
const HOOKED = hooked(PAGE, 'null.html'); /* (in a folder of its own: its signed-in copy, kitcloud.html, never stands in for the kit's own beside the page) */

const NOW = '2026-10-29T15:00:00-07:00';
const SEED = await seedStorage({ seed: 'races' }, PAGE), RSET = SEED.__settings; delete SEED.__settings; /* the kit's races: kitr1-7 done, kitr8 to come */
const FRESH = { 'bluebird.raceSite.v1': { since: '2026-01-01T00:00:00.000Z', done: {} } }; /* this device's mark began before kitr6 and kitr7 were saved */
const openR = (o = {}) => open(o.file || HOOKED, Object.assign({ athlete: 'A', browser, motion: true, repo: REPO, now: NOW, settle: 500 }, o, {
  settings: Object.assign({}, RSET, o.settings || {}), storage: Object.assign({}, o.races === false ? {} : SEED, o.mark === false ? {} : FRESH, o.storage || {}), route: o.route || (() => null) }))
  .then(x => { if (!o.noErrs) ERRS.push(x.errors); x.p.on('dialog', d => d.accept()); return x; });
const tab = async (p, v) => { await p.click('nav.tabs button[data-view=' + v + ']'); await until(() => p.evaluate(v => document.getElementById('view-' + v).classList.contains('active'), v)); await settle(p, 150); };
/* the site as it stands */
const S = p => p.evaluate(() => { const Q = window.__q104, b = document.getElementById('rdWin'), sp = b ? [...b.querySelectorAll('.rw-s')] : [], A = document.getAnimations().filter(a => String(a.animationName || '').startsWith('fw-') && a.playState === 'running');
  let mark = {}; try { mark = JSON.parse(localStorage.getItem(Q.RW_KEY) || '{}').done || {}; } catch (e) {}
  return { open: !document.querySelector('.rd-modal') ? false : !document.querySelector('.rd-modal').hidden, id: Q.RW.id, has: !!b, ban: b ? b.querySelector('.rw-ban').textContent : null, n: sp.length, drawn: sp.filter(s => s.querySelector('svg')).length,
    go: sp.filter(s => s.classList.contains('fwm-go')).length, still: sp.filter(s => { const r = Q.FWM.get(s); return r && r.s; }).length, rm: sp.filter(s => s.classList.contains('fw-rm')).length, off: sp.filter(s => s.classList.contains('mo-off')).length,
    run: A.length, mine: A.filter(a => sp.some(s => s.contains(a.effect.target))).length, self: A.filter(a => sp.includes(a.effect.target)).length, nodes: sp.reduce((n, s) => n + s.querySelectorAll('*').length, 0), artKids: b ? b.querySelector('.rw-art').children.length : 0,
    page: document.querySelectorAll('.fwm *').length, mark, crew: sp.filter(s => s.classList.contains('rw-c')).map(s => +s.dataset.i), kinds: sp.map(s => s.className.match(/rw-([crf])\b/)[1]).join('') }; });
/* the race's detail opened as a rider opens it: from the Races list (or the Last race card's See race), its site drawn */
async function race(p, id, n, o = {}) {
  if (o.direct) await p.evaluate(id => window.__q104.openRaceDetail(id), id);
  else { if (!(await p.evaluate(() => document.getElementById('view-races').classList.contains('active')))) await tab(p, 'races');
    await p.evaluate(id => { const b = document.querySelector('#raceList [data-race-open="' + id + '"]') || document.querySelector('[data-race-open="' + id + '"]'); b.click(); }, id); }
  await until(async () => { const s = await S(p); return s.open && s.id === id; }, 8000);
  if (n === 0 || (n == null && !(await S(p)).has)) { await sleep(600); return S(p); }
  return until(async () => { const s = await S(p); return s.open && s.id === id && s.drawn === (n || s.n) && s.n > 0 ? s : null; }, 15000) || S(p);
}
const back = async p => { await p.click('.rd-modal .rd-back'); await until(() => p.evaluate(() => document.querySelector('.rd-modal').hidden)); await sleep(150); };
const hidePage = (p, hidden) => p.evaluate(h => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => h ? 'hidden' : 'visible' }); document.dispatchEvent(new Event('visibilitychange')); }, hidden);
const appOpen = async p => { await hidePage(p, true); await p.evaluate(() => { const D = Date.now; window.__q104now = D; Date.now = () => D() + 31 * 60e3; }); await hidePage(p, false); await p.evaluate(() => { Date.now = window.__q104now; }); };
/* moving: some figure in .fwm-go within ms; still: none for ms */
const moves = (p, ms = 2500) => until(async () => (await S(p)).go > 0, ms, 50);
const staysStill = async (p, ms = 2500) => { const t = Date.now(); let m = 0; while (Date.now() - t < ms) { const s = await S(p); m = Math.max(m, s.go, s.mine); await sleep(100); } return m === 0; };
/* a race the app saves now (as rfCommit does: upsertRace, then its wins) */
const save = (p, r) => p.evaluate(r => { const Q = window.__q104; let x = Q.upsertRace(r); if (x.status === 'done') x = Q.rfWins(x); return x.id; }, r);
const R70 = (id, date, sec, o = {}) => Object.assign({ id, date, name: 'IRONMAN 70.3 Kit Lake', type: '70.3', location: 'Kit Lake, WI', startTime: '07:00', swim: { dist: 1900, unit: 'm', sec: 2080 }, t1: { sec: 200 }, bike: { dist: 56, sec: 9300, avgWatts: 199 }, t2: { sec: 130 }, run: { dist: 13.1, sec: sec - 11710 }, overall: { sec, place: 300, finishers: 2200, agPlace: 15, agFinishers: 170 }, weather: { tempF: 72, humidity: 60 } }, o);

const sections = [];
const section = (name, fn) => sections.push([name, fn]);

/* ---------------------------------------------------------------- cache, bundle */
section('cache', async () => {
  const sw = fs.readFileSync(path.join(path.dirname(PAGE), 'sw.js'), 'utf8'), cache = (/const CACHE = '([^']+)'/.exec(sw) || [])[1], build = (/const APP_BUILD='([^']+)'/.exec(SRC) || [])[1], v = s => +((/v(\d+)$/.exec(s || '') || [])[1] || 0);
  ok(cache && cache === build && v(build) >= 128, 'cache: sw.js CACHE = APP_BUILD, v128 or later (' + build + ')', { cache, build });
  const blk = s => [(/<style id="fwCss">[\s\S]*?<\/style>/.exec(s) || [''])[0], (/<script id="fwJs">[\s\S]*?<\/script>/.exec(s) || [''])[0]], m = fs.readFileSync(MAINREF, 'utf8'), a = blk(SRC), b = blk(m);
  ok(a[0].length > 1000 && a[1].length > 1000 && a[0] === b[0] && a[1] === b[1] && /fred world v9 start/.test(a[1]), 'cache: the fred world bundle, both blocks, byte for byte main’s (v9 unchanged)', { css: a[0] === b[0], js: a[1] === b[1] });
});

/* ---------------------------------------------------------------- which races, where */
section('trigger', async () => {
  const x = await openR({ motion: false }), p = x.p;
  const W = {}; for (const id of ['kitr1', 'kitr2', 'kitr3', 'kitr4', 'kitr5', 'kitr6', 'kitr7', 'kitr8']) { W[id] = (await race(p, id, null, { direct: true })).ban; await back(p); }
  ok(J(W) === J({ kitr1: null, kitr2: null, kitr3: 'PR 5:16:50', kitr4: null, kitr5: 'PR 5:07:20', kitr6: '3rd AG 1:11:10', kitr7: 'PR 5:03:30', kitr8: null }),
    'trigger: a PR by the graffiti’s rule (kitr3, kitr5, kitr7: each faster than every 70.3 before it, the older ones keeping theirs) or a place 1-3 (kitr6: 3rd AG, its first sprint); none for a first race at a distance with no podium (kitr1, kitr2, kitr4) or a race to come (kitr8)', W);
  /* more races, saved now */
  const add = [R70('q1', '2026-09-01', 19000, { overall: { sec: 19000, genderPlace: 2, genderFinishers: 600, agPlace: 7 } }), R70('q2', '2026-09-08', 19100, { overall: { sec: 19100, place: 1, finishers: 900 } }), R70('q3', '2026-09-15', 19200, { overall: { sec: 19200, agPlace: 4, agFinishers: 30, place: 150 } }),
    R70('q4', '2026-09-22', 18100, { overall: { sec: 18100, place: 3, genderPlace: 2, agPlace: 1 } }), Object.assign(R70('q5', '2026-09-29', 0), { swim: {}, t1: {}, bike: {}, t2: {}, run: {}, overall: { agPlace: 1, agFinishers: 30 }, status: 'done' })];
  for (const r of add) await save(p, r);
  const M = {}; for (const r of add) { M[r.id] = (await race(p, r.id, null, { direct: true })).ban; await back(p); }
  ok(J(M) === J({ q1: '2nd gender 5:16:40', q2: '1st overall 5:18:20', q3: null, q4: 'PR · 1st AG · 2nd gender · 3rd overall 5:01:40', q5: null }), 'trigger: 2nd in gender, 1st overall, every place in the order AG, gender, overall after the PR; none for a 4th in AG with a slower time, nor a podium with no finish time', M);
  /* a PR whose line the rider unticked for the card (wins.selected without it): still a PR here */
  await save(p, R70('q6', '2026-10-05', 17500)); await p.evaluate(() => { const Q = window.__q104, r = Q.getRace('q6'); Q.upsertRace(Object.assign({}, r, { wins: Object.assign({}, r.wins, { selected: r.wins.selected.filter(i => i !== 'w-overall') }) })); });
  const u6 = await p.evaluate(() => { const r = window.__q104.getRace('q6'); return { gen: r.wins.generated.some(g => g.id === 'w-overall'), sel: r.wins.selected.includes('w-overall') }; }), b6 = (await race(p, 'q6', null, { direct: true })).ban; await back(p);
  ok(u6.gen && !u6.sel && b6 === 'PR 4:51:40', 'trigger: a PR line unticked for the card still makes the race a PR here (its saved wins, ticked or not)', { u6, b6 });
  /* where: on the detail's hero, its foot, to its edges, under the chips; the banner real text */
  await race(p, 'kitr7', 4, { direct: true });
  const g = await p.evaluate(() => { const b = document.getElementById('rdWin'), h = b.closest('.rd-hero'), hr = h.getBoundingClientRect(), br = b.getBoundingClientRect(), cs = getComputedStyle(h), ch = h.querySelector('.rd-chips').getBoundingClientRect();
    return { inHero: !!h && h.parentElement.classList.contains('rd-body') && h === h.parentElement.firstElementChild, last: h.lastElementChild === b, afterChips: br.top >= ch.bottom, foot: Math.abs(hr.bottom - parseFloat(cs.borderBottomWidth) - br.bottom), left: Math.abs(hr.left + parseFloat(cs.borderLeftWidth) - br.left), right: Math.abs(hr.right - parseFloat(cs.borderRightWidth) - br.right),
      banHidden: !!b.querySelector('.rw-ban').closest('[aria-hidden="true"]'), art: b.querySelector('.rw-art').getAttribute('aria-hidden'), arch: b.querySelector('.rw-arch').getAttribute('aria-hidden'), heroP: [...h.querySelectorAll('p')].map(e => e.className) }; });
  ok(g.inHero && g.last && g.afterChips && g.foot <= 1 && g.left <= 1 && g.right <= 1, 'trigger: the race site at the foot of the detail’s hero (its last part, under the chips, to the hero’s edges and bottom)', g);
  ok(J(g.heroP) === J(['rw-ban']), 'trigger: titles only: the hero’s one new text is the banner (no explanation line)', g.heroP);
  await back(p);
  /* not on the Races tab, nor on Ready, Freddy */
  await tab(p, 'races'); const onTab = await p.evaluate(() => document.querySelectorAll('#view-races .rw, #view-races .rw-s, .rf-cele .rw').length);
  ok(onTab === 0, 'trigger: nothing of it on the Races tab', onTab);
  /* the Races page's order and the Last race card exactly main's (the same races, the card's graffiti seen) */
  const look = async q => q.evaluate(() => { const v = document.getElementById('view-races'); return { order: [...v.querySelectorAll('#raceSummary > *, #view-races > *')].map(e => e.id || e.className.split(' ')[0]).join(','), card: (document.querySelector('#raceSummary .lr-card') || {}).outerHTML || null }; });
  await x.close();
  const m = await open(MAINREF, { athlete: 'A', browser, motion: false, now: NOW, settings: RSET, storage: Object.assign({}, SEED, { 'bluebird.graffitiSeen.v1': { since: '2027-01-01T00:00:00.000Z', seen: {} } }), route: () => null });
  await tab(m.p, 'races'); const theirs = await look(m.p); await m.close();
  const y = await openR({ motion: false, storage: { 'bluebird.graffitiSeen.v1': { since: '2027-01-01T00:00:00.000Z', seen: {} } } }); await tab(y.p, 'races'); const mine2 = await look(y.p); await y.close();
  ok(!!theirs.card && mine2.order === theirs.order && mine2.card === theirs.card, 'trigger: the Races page’s order and the Last race card’s markup exactly main’s (item 1’s)', { mine: mine2.order, main: theirs.order, card: mine2.card === theirs.card });
});

/* ---------------------------------------------------------------- once per race per device */
section('once', async () => {
  { const x = await openR(), p = x.p;
    const s0 = await race(p, 'kitr7', 4); const t0 = Date.now(), mv = await moves(p);
    const s1 = await S(p);
    ok(!!mv && typeof s1.mark.kitr7 === 'string' && s1.mark.kitr7 !== 'old', 'once: a new PR’s detail: its figures move, the race’s mark spent on this device', { go: s1.go, mark: s1.mark.kitr7, ban: s0.ban });
    const end = await until(async () => { const s = await S(p); return s.go === 0 && s.mine === 0 ? Date.now() - t0 : null; }, 12000, 100);
    ok(end != null && end >= 5500 && end <= 9500, 'once: it settles 5.5-9.5 s after it started, nothing left running', end);
    ok(await staysStill(p, 1500), 'once: still after it settled');
    await appOpen(p); ok(await staysStill(p, 3500), 'once: a new app open while the site that played still shows: it does not move again (fwMount’s own would move it once more)');
    await back(p); const shut = await S(p);
    ok(shut.n === 0 && shut.mine === 0 && !shut.open, 'once: Back: the detail closed with no figure left in it', shut);
    await p.click('#raceSummary .lr-see'); await until(async () => (await S(p)).drawn === 4); const sr = await S(p);
    ok(sr.still === 4 && await staysStill(p), 'once: See race (the Last race card): still (fwMount o.still)', sr);
    await back(p); await tab(p, 'plan'); await tab(p, 'races'); await race(p, 'kitr7', 4);
    ok(await staysStill(p), 'once: the Races tab, Plan and back, the race again: still');
    await appOpen(p); ok(await staysStill(p, 3000), 'once: a new app open while a still showing shows: still');
    await back(p); await appOpen(p); await race(p, 'kitr7', 4); ok(await staysStill(p), 'once: after a new app open, the race again: still');
    await back(p); await reload(p); await sleep(500); await race(p, 'kitr7', 4); const sl = await S(p);
    ok(sl.still === 4 && await staysStill(p), 'once: a reload, the race again: still', sl);
    await back(p); await race(p, 'kitr6', 4); ok(!!(await moves(p)), 'once: another new race (kitr6, 3rd AG) plays for itself');
    await x.close(); }
  /* Reduce Motion: lands still, the mark spent; with motion back, still */
  { const x = await openR({ motion: false }), p = x.p; const s = await race(p, 'kitr7', 4); const st = await staysStill(p, 3000), s2 = await S(p);
    ok(st && s2.rm === 4 && s2.run === 0 && typeof s2.mark.kitr7 === 'string', 'once: Reduce Motion: it lands still (fw-rm, nothing running), the mark spent', s2);
    await back(p); await p.emulateMedia({ reducedMotion: 'no-preference' }); await sleep(300); await race(p, 'kitr7', 4);
    ok(await staysStill(p, 2500), 'once: Reduce Motion turned off afterwards: the race again is still (its one time passed)');
    await x.close(); }
  /* Animate the world off */
  { const x = await openR({ settings: { worldMotion: false } }), p = x.p; await race(p, 'kitr7', 4); const st = await staysStill(p, 3000), s2 = await S(p);
    ok(st && s2.rm === 4 && typeof s2.mark.kitr7 === 'string', 'once: Animate the world off: still, the mark spent', s2); await x.close(); }
  /* a race already on this device when its mark began: never plays (the seed with no mark: kitr7 'old') */
  { const x = await openR({ mark: false }), p = x.p; await race(p, 'kitr7', 4); const st = await staysStill(p, 2500), s2 = await S(p);
    await back(p); const r7 = await p.evaluate(() => window.__q104.getRace('kitr7')); await save(p, Object.assign({}, r7, { notes: { howItWent: 'Edited later.', learned: '' } }));
    await race(p, 'kitr7', 4); const st2 = await staysStill(p, 2500);
    ok(st && st2 && s2.mark.kitr7 === 'old' && s2.still === 4, 'once: a race already finished on this device when its mark began never plays (old), edited later too', s2.mark); await x.close(); }
  /* imported: source csv, and a races file brought in here (raceJsonApply) */
  { const x = await openR(), p = x.p;
    await save(p, Object.assign(R70('csv1', '2026-10-01', 17000), { source: 'csv' }));
    const csvF = await p.evaluate(() => window.__q104.rwFresh(window.__q104.getRace('csv1')));
    await race(p, 'csv1', 4); const c1 = await staysStill(p, 2500), sc = await S(p); await back(p);
    await p.evaluate(r => window.__q104.raceJsonApply([Object.assign({}, r, { createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() })]), R70('json1', '2026-10-10', 16900, { overall: { sec: 16900, agPlace: 1, agFinishers: 170 } }));
    await race(p, 'json1', 4); const j1 = await staysStill(p, 2500), sj = await S(p);
    ok(!csvF && c1 && sc.ban === 'PR 4:43:20' && sc.still === 4, 'once: an imported race (source csv: the spreadsheet importer, the AI’s file) never plays, whatever its time: its site still', { csvF, sc: sc.ban, still: sc.still });
    ok(j1 && /1st AG/.test(sj.ban || '') && typeof sj.mark.json1 === 'string', 'once: a race brought in from a races file on this device never plays (marked at its import): its site still', { ban: sj.ban, mark: sj.mark.json1 });
    await x.close(); }
});

/* ---------------------------------------------------------------- edited, deleted, beaten */
section('edit', async () => {
  const x = await openR(), p = x.p;
  await race(p, 'kitr7', 4); await moves(p); await back(p);
  const r7 = await p.evaluate(() => window.__q104.getRace('kitr7')); await save(p, Object.assign({}, r7, { notes: { howItWent: 'Strong run.', learned: '' } }));
  await race(p, 'kitr7', 4); ok(await staysStill(p), 'edit: a played race edited (saved again): still'); await back(p);
  const r2 = await p.evaluate(() => window.__q104.getRace('kitr2')); await save(p, Object.assign({}, r2, { overall: Object.assign({}, r2.overall, { agPlace: 2 }) }));
  const s2 = await race(p, 'kitr2', 4); const m2 = await moves(p);
  ok(s2.ban === '2nd AG 2:28:20' && !!m2, 'edit: a race edited into a win (AG place 2 added): its next showing plays, “2nd AG”', s2.ban); await back(p);
  const r8 = await p.evaluate(() => window.__q104.getRace('kitr8')); await save(p, Object.assign({}, r8, R70('kitr8', '2027-06-06', 17900), { status: 'done' }));
  const s8 = await race(p, 'kitr8', 4); const m8 = await moves(p);
  ok(s8.ban === 'PR 4:58:20' && !!m8, 'edit: a race to come given its results (a PR): plays', s8.ban); await back(p);
  /* an older PR beaten: kitr7's PR stays its own (as raced), still; the new one plays */
  await save(p, R70('beat', '2026-09-20', 17950));
  const sb = await race(p, 'beat', 4); const mb = await moves(p); await back(p);
  const s7 = await race(p, 'kitr7', 4); const st7 = await staysStill(p); await back(p);
  ok(sb.ban === 'PR 4:59:10' && !!mb && s7.ban === 'PR 5:03:30' && st7, 'edit: an older PR beaten by a newer race: the new one plays (PR), the old one keeps its site, still', { sb: sb.ban, s7: s7.ban });
  /* deleted from its detail */
  await race(p, 'kitr6', 4); await p.click('.rd-modal [data-rd="delete"]'); await until(() => p.evaluate(() => document.querySelector('.rd-modal').hidden)); const sd = await S(p);
  await p.evaluate(() => window.__q104.rwMark([]));
  const md = await p.evaluate(() => JSON.parse(localStorage.getItem(window.__q104.RW_KEY)).done);
  ok(sd.n === 0 && !sd.open && !('kitr6' in md) && !(await p.evaluate(() => !!window.__q104.getRace('kitr6'))), 'edit: a race deleted from its detail: closed with no art left, its mark gone at the next write', { sd, kitr6: md.kitr6 });
  await x.close();
});

/* ---------------------------------------------------------------- the graffiti keeps its own once */
section('graffiti', async () => {
  const GF = { 'bluebird.graffitiSeen.v1': { since: '2026-01-01T00:00:00.000Z', seen: {} } };
  { const x = await openR({ storage: GF }), p = x.p;
    await race(p, 'kitr7', 4, { direct: true }); await moves(p); await back(p); /* the site first, from Plan */
    const g0 = await p.evaluate(() => { const Q = window.__q104; return { fresh: Q.gfFresh(Q.getRace('kitr7')), seen: JSON.parse(localStorage.getItem(Q.GF_KEY) || '{}').seen || {} }; });
    ok(g0.fresh && !('kitr7' in g0.seen), 'graffiti: the race site playing leaves the graffiti’s own mark alone', g0);
    await tab(p, 'races'); const play = await until(() => p.evaluate(() => !!document.querySelector('#raceSummary .lr-card .gf-pr.gf-play')), 4000);
    const g1 = await p.evaluate(() => JSON.parse(localStorage.getItem(window.__q104.GF_KEY)).seen);
    ok(!!play && typeof g1.kitr7 === 'string', 'graffiti: the Races tab then draws the card’s graffiti once (item 1’s rule), and marks it seen', g1);
    await tab(p, 'plan'); await tab(p, 'races'); const again = await p.evaluate(() => !!document.querySelector('#raceSummary .lr-card .gf-play'));
    ok(!again, 'graffiti: the tab again: the card static'); await x.close(); }
  { const x = await openR({ storage: GF }), p = x.p;
    await tab(p, 'races'); await until(() => p.evaluate(() => !!document.querySelector('#raceSummary .gf-play')), 4000);
    const m0 = (await S(p)).mark; await p.click('#raceSummary .lr-see'); await until(async () => (await S(p)).drawn === 4); const mv = await moves(p);
    ok(!('kitr7' in m0) && !!mv, 'graffiti: the graffiti playing first leaves the race site’s mark alone: See race then plays the site', m0);
    await x.close(); }
});

/* ---------------------------------------------------------------- visible HTML, AA */
const decode = `async b64 => { const im = await createImageBitmap(await (await fetch('data:image/png;base64,' + b64)).blob()), c = new OffscreenCanvas(im.width, im.height), x = c.getContext('2d'); x.drawImage(im, 0, 0); return { w: im.width, h: im.height, d: x.getImageData(0, 0, im.width, im.height).data }; }`;
/* white letters over what is under them: two shots of the banner (as shown, the letters invisible); the letters' pixels (lighter with them);
   there, the brightest 3 x 3 mean of what is under them (q103's textAA) */
async function textAA(p, sel) {
  await p.$eval(sel, e => e.scrollIntoView({ block: 'center' })); await sleep(150);
  const box = await p.$eval(sel, t => { const b = t.getBoundingClientRect(); return { x: Math.max(0, b.left - 2), y: Math.max(0, b.top - 2), width: b.width + 4, height: b.height + 4 }; });
  await p.evaluate(() => { window.__q104pz = document.getAnimations().filter(a => a.playState === 'running'); window.__q104pz.forEach(a => a.pause()); });
  const a = await p.screenshot({ clip: box });
  await p.$eval(sel, t => { t.querySelectorAll('*').forEach(e => e.style.setProperty('color', 'transparent', 'important')); t.style.setProperty('color', 'transparent', 'important'); }); await sleep(60);
  const b = await p.screenshot({ clip: box });
  await p.$eval(sel, t => { t.querySelectorAll('*').forEach(e => e.style.removeProperty('color')); t.style.removeProperty('color'); });
  await p.evaluate(() => { (window.__q104pz || []).forEach(a => { try { a.play(); } catch (e) {} }); });
  const max = await p.evaluate(async ([A, B, dec]) => { const px = eval(dec); const s = await px(A), u = await px(B), w = u.w, h = u.h, ink = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) { const j = i * 4; if ((s.d[j] - u.d[j]) + (s.d[j + 1] - u.d[j + 1]) + (s.d[j + 2] - u.d[j + 2]) > 90) ink[i] = 1; }
    const f = v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; let m = 0, n = 0;
    for (let y = 1; y < h - 1; y++) for (let x0 = 1; x0 < w - 1; x0++) { let near = 0; for (let v = -3; v <= 3 && !near; v++) for (let q = -3; q <= 3; q++) { const yy = y + v, xx = x0 + q; if (yy >= 0 && yy < h && xx >= 0 && xx < w && ink[yy * w + xx]) { near = 1; break; } } if (!near) continue; n++;
      let r = 0, g = 0, bb = 0; for (let v = -1; v <= 1; v++) for (let q = -1; q <= 1; q++) { const i = ((y + v) * w + x0 + q) * 4; r += u.d[i]; g += u.d[i + 1]; bb += u.d[i + 2]; } const L = .2126 * f(r / 9) + .7152 * f(g / 9) + .0722 * f(bb / 9); if (L > m) m = L; }
    return n ? m : -1; }, [a.toString('base64'), b.toString('base64'), decode]);
  return max < 0 ? null : +(1.05 / (max + .05)).toFixed(2);
}
section('html', async () => {
  for (const [w, h, sc, id, n] of [[320, 568, 2, 'kitr6', 4], [390, 844, 1, 'kitr7', 4], [390, 844, 1.5, 'kitr6', 4], [430, 932, 1, 'kitr7', 4], [1280, 800, 1, 'kitr7', 6]]) {
    const x = await openR({ motion: false, width: w, height: h, scale: sc }), p = x.p; await race(p, id, n);
    const t = await p.evaluate(() => { const b = document.querySelector('#rdWin .rw-ban'), cs = getComputedStyle(b); return { text: b.innerText.replace(/\s+/g, ' ').trim(), vis: b.getClientRects().length > 0 && cs.visibility === 'visible' && +cs.opacity === 1, fs: parseFloat(getComputedStyle(b.querySelector('.rw-t')).fontSize), targets: [...document.querySelectorAll('.rd-modal .rd-top button')].map(e => Math.round(e.getBoundingClientRect().height)) }; });
    const aria = await p.locator('#rdWin').ariaSnapshot().catch(e => String(e));
    const aa = await textAA(p, '#rdWin .rw-ban');
    const want = id === 'kitr6' ? '3rd AG 1:11:10' : 'PR 5:03:30';
    ok(t.text === want && t.vis && aria.includes(want.split(' ').slice(-1)[0]) && aria.includes(want.split(' ')[0]) && !/img|svg/i.test(aria), `html: ${w} px / ${sc * 100}%: the banner’s words are visible HTML (“${want}”), in the accessibility tree, the art not`, { t: t.text, aria });
    ok(aa != null && aa >= 4.5, `html: ${w} px / ${sc * 100}%: white on the banner ${aa}:1 against the brightest under its letters (4.5:1 or more)`, aa);
    ok(t.targets.length >= 3 && t.targets.every(v => v >= 44), `html: ${w} px / ${sc * 100}%: the detail’s buttons keep 44 px`, t.targets);
    await x.close(); }
});

/* ---------------------------------------------------------------- fred once, no Coach Ashley, the figures */
const freds = p => p.evaluate(() => [...document.querySelectorAll('svg.fw-bird-svg')].filter(s => { const r = s.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && getComputedStyle(s).visibility !== 'hidden' && !s.closest('[hidden]'); }).length);
/* signed in (the kit's Firebase stand-in, as its cloud screens) with a built rider: the header's avatars */
const signedIn = (o = {}) => openScreen(HOOKED, { name: 'q104-signed-in', seed: 'races', cloud: true, settings: { rider: RIDER99 }, storage: FRESH, width: o.width, height: o.height, go: async () => {} }, { browser, motion: !!o.motion })
  .then(x => { ERRS.push(x.errors); x.p.on('dialog', d => d.accept()); return x; });
section('fred', async () => {
  for (const [w, h, n] of [[390, 844, 4], [1280, 800, 6]]) {
    const x = await signedIn({ width: w, height: h, motion: false }), p = x.p;
    await p.click('#calcBtn'); await until(() => p.evaluate(() => !document.getElementById('calcBtn').disabled && (getComputedStyle(document.getElementById('results')).display !== 'none' || !document.getElementById('runResults').hidden)), 30000); await settle(p, 600);
    const all = () => p.evaluate(() => document.querySelectorAll('svg.fw-bird-svg').length), before = await all(); await race(p, 'kitr7', n); await sleep(300);
    const f = await freds(p), inPage = await all(), r = await p.evaluate(() => { const b = document.getElementById('rdWin'), all = [...document.querySelectorAll('[class*="ashley"]')].length, svg = k => b.querySelector('.rw-' + k + ' svg');
      const friends = [...b.querySelectorAll('.rw-c')].every(s => { const d = document.createElement('div'); d.innerHTML = FW.friend(+s.dataset.i, s.classList.contains('fw-vm5') ? { medal: false, armL: 'up', armR: 'up' } : { medal: false }); return d.querySelectorAll('*').length === s.querySelectorAll('*').length && !!s.querySelector('svg.fw-person-svg'); }); /* each crew figure is its friend's own drawing (no one else in that place) */
      return { ashley: all + (friends ? 0 : 1), scene: b.querySelectorAll('.fw-scene').length, rider: !!svg('r') && svg('r').classList.contains('fw-person-svg') && svg('r').outerHTML.includes('#D94F92') && svg('r').outerHTML.includes('#F2C14E'), fred: !!svg('f') && !!svg('f').querySelector('.fw-ch-fizz'), crewMedal: [...b.querySelectorAll('.rw-c svg')].filter(s => s.outerHTML.includes('#F2C14E')).length + Array.from({ length: 19 }, (_, i) => [true, false].filter(up => window.__q104.rwFig({ t: 'c', i, up }, window.__q104.riderNow()).includes('#F2C14E')).length).reduce((a, b) => a + b, 0), birds: b.querySelectorAll('svg.fw-bird-svg').length }; });
    ok(before >= 1 && f === 1 && inPage === 1, `fred: ${w} px: fred once on screen with the site, and once in the page (Plan’s fred${before > 1 ? 's' : ''} before it: ${before}, parked)`, { before, f, inPage });
    ok(r.ashley === 0 && r.scene === 0, `fred: ${w} px: no Coach Ashley anywhere (each crew figure its own friend’s drawing), no scene cut`, r);
    ok(r.rider && r.fred && r.crewMedal === 0 && r.birds === 1, `fred: ${w} px: the user’s own rider (RIDER99’s berry kit) with the medal, fred with his champagne, no medal on any friend (all 19 drawn as the site draws them)`, r);
    await x.close(); }
});

/* ---------------------------------------------------------------- the crew */
section('crew', async () => {
  const legal = fs.readFileSync(path.join(REPO, 'docs/LEGAL.md'), 'utf8'), sec = legal.slice(legal.indexOf('## Crew likenesses'), legal.indexOf('### How to withdraw'));
  const OK = new Set([...sec.matchAll(/^\| (\d+) \| [A-Z][a-z]+ \| [A-Z][a-z]{2} \d+, \d{4} \|/gm)].map(m => +m[1]));
  for (const [w, h, id, n] of [[390, 844, 'kitr7', 4], [390, 844, 'kitr6', 4], [1280, 800, 'kitr7', 6]]) {
    const x = await openR({ motion: false, width: w, height: h }), p = x.p; const s = await race(p, id, n);
    const want = await p.evaluate(([id, n]) => { const Q = window.__q104, r = Q.getRace(id), [y, m, d] = r.date.split('-').map(Number); return Q.crewOf(Q.crewDay(new Date(y, m - 1, d))).slice(0, n); }, [id, n - 2]);
    ok(J(s.crew) === J(want) && s.crew.every(i => OK.has(i)) && OK.size === 19, `crew: ${w} px, ${id}: the race date’s five of item 100, the first ${n - 2} (${s.crew}), each with recorded consent (docs/LEGAL.md)`, { crew: s.crew, want, legal: OK.size });
    await x.close(); }
  { const x = await openR({ motion: false, settings: { crewShow: false } }), p = x.p; const s = await race(p, 'kitr7', 2);
    ok(s.kinds === 'rf' && s.crew.length === 0, 'crew: Show the crew off: the site plays without them (the rider and fred)', s.kinds); await x.close(); }
  { const x = await openR({ motion: false }), p = x.p;
    await p.click('#sportBtn'); await p.click('#sportMenu [data-sport=run]'); await until(() => p.evaluate(() => document.documentElement.classList.contains('run-theme')));
    const s = await race(p, 'kitr7', 4), th = await p.evaluate(() => document.documentElement.classList.contains('run-theme')), vis = await p.evaluate(() => [...document.querySelectorAll('#rdWin .rw-c')].filter(e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden').length);
    ok(!th && s.kinds === 'ccrf' && vis === 2, 'crew: on the run’s side the detail wears no graphite (the Races view’s own look) and the crew stand there', { th, kinds: s.kinds, vis }); await x.close(); }
});

/* ---------------------------------------------------------------- print, forced colours */
section('media', async () => {
  for (const m of [{ media: 'print' }, { forcedColors: 'active' }]) {
    const x = await openR({ motion: false }), p = x.p; await race(p, 'kitr7', 4); await p.emulateMedia(m); await sleep(200);
    const r = await p.evaluate(() => { const b = document.getElementById('rdWin'), d = s => getComputedStyle(b.querySelector(s)).display, ban = b.querySelector('.rw-ban'); return { art: d('.rw-art'), arch: d('.rw-arch'), ban: d('.rw-ban'), text: ban.innerText.replace(/\s+/g, ' ').trim(), edge: parseFloat(getComputedStyle(ban).borderTopWidth), shown: ban.getClientRects().length > 0 }; });
    ok(r.art === 'none' && r.arch === 'none' && r.ban !== 'none' && r.shown && r.text === 'PR 5:03:30' && (!m.forcedColors || r.edge >= 1), (m.media ? 'media: print' : 'media: forced colours') + ': the arch and the art out, the banner’s words shown' + (m.forcedColors ? ' with an edge' : ''), r);
    await x.close(); }
});

/* ---------------------------------------------------------------- motion: after first paint, budgets of loops, nothing hidden, parking */
section('motion', async () => {
  for (const [w, h, n] of [[390, 844, 4], [1280, 800, 6]]) {
    const x = await openR({ width: w, height: h }), p = x.p; await tab(p, 'races');
    await p.evaluate(() => { window.__q104d = []; }); await race(p, 'kitr7', n); await moves(p);
    let maxRun = 0, self = 0; for (let k = 0; k < 20; k++) { const s = await S(p); maxRun = Math.max(maxRun, s.run); self = Math.max(self, s.self); await sleep(150); }
    const o = await p.evaluate(() => ({ o: window.__q104o, d: window.__q104d.filter(x => x.drew) }));
    ok(o.o && o.o.sync === 0 && o.d.length >= 1 && o.d[0].frames >= 1, `motion: ${w} px: built after the detail’s first paint (no figure when it opens; a frame drawn before the build)`, o);
    ok(maxRun > 0 && maxRun <= 30, `motion: ${w} px: at most 30 FW animations running while it moves (${maxRun})`, maxRun);
    ok(self === 0, `motion: ${w} px: no animation on a spot itself (no self-animating wrapper)`, self);
    await x.close(); }
  { const x = await openR(), p = x.p; await race(p, 'kitr7', 4); await moves(p);
    await hidePage(p, true); await sleep(300); const hid = await S(p); await hidePage(p, false);
    ok(hid.off === 4 && hid.mine === 0, 'motion: the page hidden mid-move: every figure paused (.mo-off), nothing running', hid);
    await back(p); const cl = await S(p);
    ok(cl.artKids === 0 && cl.mine === 0 && cl.page < 700, 'motion: the detail closed: no figure left in the page, nothing running', cl);
    await x.close(); }
  /* parking: Plan's art (its sky box's fred, the crew) emptied while the site shows, back as it was once it closes */
  { const x = await openR({ motion: false }), p = x.p; await settle(p, 800);
    const plan = () => p.evaluate(() => { const Q = window.__q104, sp = [...document.querySelectorAll('#view-plan .fwm, #view-plan [class*="crew-a"]')]; return { drawn: sp.filter(s => s.querySelector('svg')).length, parked: sp.filter(s => Q.FWP.has(s)).length, nodes: [...document.querySelectorAll('#view-plan .fwm *')].length, on: Q.FWPON, rw: Q.RWPK }; });
    const p0 = await plan(); await race(p, 'kitr7', 4); await sleep(200); const p1 = await plan(); await back(p); await sleep(200); const p2 = await plan();
    ok(p0.drawn >= 2 && p1.drawn === 0 && p1.parked >= 2 && p1.nodes === 0 && p1.rw && p2.drawn === p0.drawn && p2.parked === 0 && !p2.on && !p2.rw, 'motion: while the site shows the views not showing are parked (Plan’s art emptied), and back as they were when it closes', { p0, p1, p2 });
    await x.close(); }
  { const x = await openR({ motion: false, settings: { journalHeader: { style: 'world', updatedAt: 1 } } }), p = x.p; await settle(p, 800);
    await race(p, 'kitr7', 4); await back(p); await sleep(200); const on = await p.evaluate(() => ({ on: window.__q104.FWPON, rw: window.__q104.RWPK, planNodes: document.querySelectorAll('#view-plan .fwm *').length }));
    ok(on.on && !on.rw && on.planNodes === 0, 'motion: with the World chosen the views stay parked once the site closes (item 103’s rule)', on); await x.close(); }
});

/* ---------------------------------------------------------------- budgets */
section('budgets', async () => {
  for (const [w, h, n] of [[390, 844, 4], [1280, 800, 6]]) {
    const x = await signedIn({ width: w, height: h, motion: true }), p = x.p;
    await p.click('#calcBtn'); await until(() => p.evaluate(() => !document.getElementById('calcBtn').disabled && (getComputedStyle(document.getElementById('results')).display !== 'none' || !document.getElementById('runResults').hidden)), 30000); await settle(p, 600);
    const base = await p.evaluate(() => document.querySelectorAll('.fwm *').length);
    await race(p, 'kitr7', n); const mv = await moves(p); let mx = 0, run = 0; for (let k = 0; k < 10; k++) { const s = await S(p); mx = Math.max(mx, s.page); run = Math.max(run, s.run); await sleep(150); }
    ok(!!mv && mx <= 1200 && run > 0 && run <= 30, `budgets: ${w} px, signed in with a built rider after a Crunch: ${mx} FW nodes on the page (before the detail: ${base}; at most 1,200), ${run} running (at most 30)`, { mx, base, run });
    await back(p);
    const cdp = await p.context().newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 });
    await p.evaluate(() => { window.__q104d = []; window.__q104c = []; });
    for (let k = 0; k < 5; k++) { await race(p, 'kitr7', n); await sleep(400); await back(p); await sleep(300); }
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    const t = await p.evaluate(() => ({ d: window.__q104d.filter(x => x.drew).map(x => x.ms), c: window.__q104c.slice() })), med = a => a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)];
    ok(t.d.length === 5 && med(t.d) <= 50, `budgets: ${w} px at 6x: the site’s build (strings, inserts, a forced layout) ${med(t.d)} ms median of 5 (at most 50)`, t.d);
    ok(t.c.length >= 5 && med(t.c) <= 50, `budgets: ${w} px at 6x: the close (the views’ art put back) ${med(t.c)} ms median (at most 50)`, t.c);
    await x.close(); }
});

/* ---------------------------------------------------------------- the parts, for item 105 */
section('parts', async () => {
  const x = await openR({ motion: false, settings: { rider: RIDER99 } }), p = x.p;
  const r = await p.evaluate(async () => { const Q = window.__q104, figs = Q.rwComp(680, true, '2026-06-07'), out = [];
    for (const c of figs) { const s = Q.rwFig(c, Q.riderNow()), pl = FW.plain(s), sized = pl.replace('<svg ', '<svg width="200" height="300" '), img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sized);
      let loaded = false; try { await img.decode(); loaded = img.naturalWidth > 0; } catch (e) {}
      let canvas = false; if (loaded) { const cv = document.createElement('canvas'); cv.width = 200; cv.height = 300; const g = cv.getContext('2d'); g.drawImage(img, 0, 0); try { const d = g.getImageData(0, 0, 200, 300).data; let ink = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) ink++; canvas = ink > 2000 && cv.toDataURL().length > 1000; } catch (e) { canvas = false; } }
      out.push({ t: c.t, xmlns: /^<svg [^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(s), vars: (pl.match(/var\(--/g) || []).length, loaded, canvas }); }
    return out; });
  ok(r.length === 6 && r.every(f => f.xmlns && f.vars === 0), 'parts: each figure’s drawing (rwFig) an svg with xmlns, free of var() through FW.plain', r);
  ok(r.filter(f => f.t !== 'c').every(f => f.loaded && f.canvas), 'parts: the rider’s and fred’s drawings load in an <img> and draw to a readable canvas (item 105’s share card)', r);
  await x.close();
});

/* ---------------------------------------------------------------- the troubleshooting copy, backups */
section('copy', async () => {
  const x = await openR({ motion: false }), p = x.p; await race(p, 'kitr7', 4); await back(p);
  const r = await p.evaluate(() => { const Q = window.__q104, d = Q.dbgDump(), b = JSON.stringify(Q.backupData()); return { mark: !!localStorage.getItem(Q.RW_KEY), dbg: /raceSite|\"done\"\s*:\s*\{/.test(d), bk: /raceSite/.test(b) || /"since":"2026-01-01/.test(b) }; });
  ok(r.mark && !r.dbg && !r.bk, 'copy: the once-mark stays on the device: not in the troubleshooting copy, not in a backup', r);
  await x.close();
});

/* ---------------------------------------------------------------- two devices */
const netWatch = ps => Promise.all(ps.map(p => p.evaluate(() => { if (!window.__q104net) { window.__q104net = []; ['online', 'offline'].forEach(t => addEventListener(t, () => window.__q104net.push([t, Date.now()]))); } })));
const netSince = async (ps, t) => (await Promise.all(ps.map(p => p.evaluate(t => (window.__q104net || []).filter(x => x[1] >= t).length, t)))).reduce((a, b) => a + b, 0);
const nudge = ps => Promise.all(ps.map(p => p.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))));
async function converge(ps, cond, ms = 45000) { for (let k = 0; k < 3; k++) { const t = Date.now(); while (Date.now() - t < ms) { await nudge(ps); await sleep(2000); const v = await cond().catch(() => null); if (v) return v; } if (!(await netSince(ps, t))) return null; } return null; }
section('devices', async () => {
  const { sync: NEW } = buildPages(HOOKED), be = new Backend();
  /* A's races already in the account (as A's earlier uploads left them: each record, its updatedAt in ms, an upload stamp) */
  { const up = Math.floor((Date.now() - 864e5) / 1e3); /* (uploaded yesterday, by the server's clock: the real one, as the stand-in's stamps) */
    for (const r of SEED['bluebird.races.v1']) be.fs.set('users/u1/races/' + r.id, Object.assign({}, r, { updatedAt: Date.parse(r.updatedAt), schemaVersion: 1, syncedAt: { seconds: up, nanoseconds: 0 } })); }
  const A = await openSync(NEW, be, { label: 'A', browser, now: NOW, motion: true, settings: RSET, storage: SEED }), B = await openSync(NEW, be, { label: 'B', browser, now: NOW, motion: true, athlete: null });
  ERRS.push(A.errors, B.errors); await netWatch([A.p, B.p]); await sleep(1500);
  const got7 = await converge([A.p, B.p], () => B.p.evaluate(() => !!window.__q104.getRace('kitr7')));
  if (got7) { const s = await race(B.p, 'kitr7', 4, { direct: true }); const st = await staysStill(B.p, 2500);
    ok(st && s.ban === 'PR 5:03:30', 'devices: a race A had before B’s mark began, synced down to B: its site still there, never played', { ban: s.ban }); await back(B.p); }
  else ok(false, 'devices: A’s races never reached B');
  const id = await save(A.p, R70('dev1', '2026-10-25', 17800));
  await race(A.p, id, 4, { direct: true }); const ma = await moves(A.p); await back(A.p);
  const got = await converge([A.p, B.p], () => B.p.evaluate(id => !!window.__q104.getRace(id), id));
  if (process.env.Q104_DEBUG) console.log('  debug: cloud has', [...be.fs.keys()].filter(k => /races/.test(k)).join(','), 'B has', await B.p.evaluate(() => window.__q104.races.map(r => r.id).join(',')), 'A errors', A.errors.slice(0, 3), 'B', B.errors.slice(0, 3));
  let mb = null; if (got) { await race(B.p, id, 4, { direct: true }); mb = await moves(B.p); await back(B.p); }
  ok(!!ma && !!got && !!mb, 'devices: a PR saved on A plays once on A, reaches B, and plays once on B for itself', { ma: !!ma, got: !!got, mb: !!mb });
  if (got) { await race(B.p, id, 4, { direct: true }); const sb = await staysStill(B.p); await back(B.p); await race(A.p, id, 4, { direct: true }); const sa = await staysStill(A.p); await back(A.p);
    ok(sb && sa, 'devices: then still on both', { sb, sa }); }
  const cloud = be.log.filter(x => /mock\/commit/.test(x.url)).map(x => x.body.toString()).join('\n');
  ok(cloud.length > 0 && !/raceSite|graffitiSeen/.test(cloud), 'devices: no once-mark in the cloud (device-local)', cloud.length);
  await A.close(); await B.close();
});

/* ---------------------------------------------------------------- main */
section('main', async () => {
  if (!MAIN) { console.log('  note: main: no main page given'); return; }
  const m = fs.readFileSync(MAIN, 'utf8'), has = /\nfunction rwDraw\(/.test(m) || m.includes('.rw-ban{');
  if (has) { console.log('  note: main has item 104 (the race site): its own checks run on it as the page'); return; }
  const o = await open(MAIN, { athlete: 'A', browser, motion: false, now: NOW, settings: RSET, storage: SEED, route: () => null }); const p = o.p;
  await tab(p, 'races'); await p.evaluate(() => document.querySelector('[data-race-open="kitr7"]').click()); await sleep(800);
  const r = await p.evaluate(() => ({ open: !document.querySelector('.rd-modal').hidden, site: !!document.getElementById('rdWin'), art: document.querySelectorAll('.rd-modal .fwm').length }));
  ok(r.open && !r.site && r.art === 0, 'main’s page: the race detail with no race site', r); await o.close();
});

for (const [name, fn] of sections) {
  if (ONLY.length && !ONLY.includes(name)) continue;
  if (!HAS && name !== 'main') { ok(false, name + ': this page has no race site (no rwDraw, no .rw-ban rule)'); continue; }
  try { await fn(); } catch (e) { ok(false, name + ': threw ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
}
const errs = ERRS.flat().filter(e => !/Failed to load resource|net::ERR/.test(e));
ok(!errs.length, 'no page errors or console errors', errs.slice(0, 5));
await browser.close();
for (const f of [HOOKED]) try { fs.unlinkSync(f); } catch (e) {}
C.done('item 104: Races, the race-site win');
