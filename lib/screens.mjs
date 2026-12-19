// kit2 screens: the shared list of app screens every audit walks (rebuilt 2026-10-29 after the old kit was lost).
//
//   import { screens, run } from '../lib/screens.mjs';
//   await run(async (s, o) => { ...check o.p (the page, on screen s), o.errors, o.fail... }, { page: process.argv[2] });
//
// screens: [{name, width?, height?, scale?, athlete?, settings?, storage?, seed?, cloud?, now?, forecast?, needs?, go}]
//   width/height  the viewport (390x844 unless noted; the desktop screens are 1280x800)
//   scale         the root text size the screen is seen at (open({scale}): 2 = 200%; default 100%), for a state that only larger text shows
//                 (item 93: the How long wheels stack, each in its own box with its own band). An audit that sets its own text sizes
//                 (opts.scale: layout's 100/150/200%) overrides it, as opts.width overrides a phone screen's width; layout audits such a
//                 screen only at its own text size, at each of its widths.
//   needs         a selector the page must have (checked once it has loaded, before go()) for the screen to exist at all: a screen an
//                 item brings (item 91's header photo: needs '#jhCam'). On a page without it (main before that item merges, a branch
//                 that has not merged it yet) run() skips the screen and prints "<name>: skipped (needs <selector>)", so the audits still
//                 run on older pages; a skipped screen is not handed to each() and is not in run()'s results. Item 92's (weigh-ins and
//                 deficits) need its + New entry Weigh-in tile, '#jneTiles [data-jne=weigh]'; item 93's (the ticket's big number opens How
//                 long, the wheels) need that button, '#tkBig[aria-haspopup]'. 'css:<text>': a rule of the page's stylesheets has <text> in
//                 its selector (an item whose markup is drawn only later, after a Crunch: item 98's fred, 'css:.rwx-fred').
//   query         a query string for the page's URL ('?sky=rain': item 87's QA skies)
//   athlete       'A' | 'B' | 'C' | null (default 'A'), as open() takes it
//   settings      extra settings merged into the athlete's; storage: extra localStorage items {key: value} (JSON-encoded by open())
//   seed          'journal' | 'races' | 'volume' | 'weights' | 'weights-done' | an array of them: the history the screen needs (see SEEDS
//                 below), merged under storage
//   cloud         true: the screen opens the cloud page instead of null.html (kitcloud.html, built beside null.html from it: a fake
//                 Firebase config, the Firebase SDK answered by an in-memory fake, signed in as Kit Rider). Volume, Strava, Imported
//                 training and the signed-in Account only exist signed in, so they need it.
//   go(p, o)      drives the page from a fresh open() to the screen (taps, fills, Crunch, opening sheets) and waits until it is settled
//   now           the fixed clock (default NOW: Thu 2026-10-29 15:00 in Los Angeles, so seeded dates, check-ins and Volume stay put;
//                 the News screens use Oct 1, the news fixture's day)
//   forecast      false: no made-up forecast (by default Open-Meteo is answered by weatherRoute: a dry autumn day, 52-78 F)
//   route         the screen's own answers, tried before the kit's (item 100's sky box with no place: a place search that finds nothing)
//   wx            the made-up forecast's own day: {lo, hi} its coolest and warmest temperature (F), rain the chance of rain every hour (%)
//                 (item 99's hot, mild, cold, freezing and wet rides)
// The network stays off: only the fake Firebase SDK (cloud), the forecast and fred's GET /version are answered, all from here.
//
// run(each, opts) opens each screen in turn (one browser, a new context per screen) and calls each(screen, o), where o is open()'s
//   {b, ctx, p, errors, close} plus fail (null, or why go() could not reach the screen). Returns [{name, fail, errors}].
//   opts: page (null.html; default process.argv[2]), only (names, a RegExp or a function to pick screens), width (phone screens only:
//   the desktop screens keep 1280), height, scale, motion, dpr, tz, settings, storage, route (tried after the kit's own), forecast,
//   browser (reuse one), log (true: print each name before it opens).
// openScreen(page, screen, opts) does one screen the same way (returns o; o.close() closes it; o.skip is set, and go() not run, when
//   the page lacks the screen's needs selector).
// Helpers for tests: settle, tab, crunch, toY, setSheet, NOW, cloudPage, cloudRoute, weatherRoute, CLOUD_UID, seedStorage.
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { open } from './open.mjs';

export const NOW = '2026-10-29T15:00:00-07:00';
const NEWS_NOW = '2026-10-01T09:00:00-07:00'; /* the news fixture's day */
import { REPO } from './paths.mjs';
const KIT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/* ---------------------------------------------------------------- page helpers */
// fonts in, two frames drawn, then a short rest (Reduce Motion is on unless motion:true, so nothing should still be moving)
export async function settle(p, ms = 250) {
  await p.evaluate(() => (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))));
  await p.waitForTimeout(ms);
}
const until = (p, fn, arg, ms = 10000) => p.waitForFunction(fn, arg, { timeout: ms });
// a bottom tab (plan, journal, volume, races, news)
export async function tab(p, v) {
  await p.click('nav.tabs button[data-view=' + v + ']');
  await until(p, v => document.getElementById('view-' + v).classList.contains('active'), v);
  await settle(p);
}
// Crunch the plan and wait for a ride's or a run's results
export async function crunch(p) {
  await p.click('#calcBtn');
  await until(p, () => !document.getElementById('calcBtn').disabled && (getComputedStyle(document.getElementById('results')).display !== 'none' || !document.getElementById('runResults').hidden), null, 30000);
  await settle(p);
}
// scroll so the element's top sits just under the sticky app header (and the Journal's compact bar)
export async function toY(p, sel, pad = 8) {
  await p.waitForSelector(sel, { state: 'attached', timeout: 10000 });
  await p.evaluate(([s, pad]) => {
    const e = document.querySelector(s), h = document.querySelector('body>header'), hb = h ? Math.max(0, h.getBoundingClientRect().bottom) : 0;
    window.scrollTo(0, Math.max(0, e.getBoundingClientRect().top + window.scrollY - hb - pad));
  }, [sel, pad]);
  await settle(p);
}
async function scrollEnd(p) { await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await settle(p); }
const isOpen = (p, sel) => until(p, s => { const e = document.querySelector(s); return !!e && e.classList.contains('open'); }, sel);
const shown = (p, sel) => until(p, s => { const e = document.querySelector(s); return !!e && !e.hidden && e.getClientRects().length > 0; }, sel);
// Settings: the header's account button (signed out or in), then the list
async function settings(p) {
  await p.click('#syncHdrIn:visible, #syncHdr:visible');
  await until(p, () => document.getElementById('view-profile').classList.contains('active'));
  await settle(p);
}
// a Settings row's sheet (its prow key: carbs, sweat, bikes ...)
export async function setSheet(p, key) {
  await settings(p);
  await p.click('#view-profile .prow[data-prow="' + key + '"] .prow-h');
  await isOpen(p, '#setSheet');
  await settle(p);
}
// Plan's sheets: How long (how) and Where & when (where)
async function planSheet(p, key) {
  // How long opens from the Duration button (#howBtn) up to item 92, from the ticket's big number (#tkBig) from item 93
  await p.click(key === 'how' ? ((await p.$('#howBtn')) ? '#howBtn' : '#tkBig') : '#locRow');
  await isOpen(p, '#planSheet');
  await settle(p);
}
// Item 93: How long (opened from the ticket's big number) on its Time or Distance pane (the Time | Distance switch tapped: it only picks the
// wheels until Done)
async function howPane(p, mode) {
  await planSheet(p, 'how');
  await p.click('#stopsMode [data-rmode=' + mode + ']');
  await shown(p, mode === 'distance' ? '#howDistP' : '#howTimeP');
  await settle(p);
}
async function closePlanSheet(p) {
  await p.click('#psAct');
  await until(p, () => !document.getElementById('planSheet').classList.contains('open'));
}
async function setWhen(p, date, start) {
  await planSheet(p, 'where');
  await p.fill('#wxDate', date); await p.dispatchEvent('#wxDate', 'change');
  if (start) { await p.fill('#startTime', start); await p.dispatchEvent('#startTime', 'change'); }
  await closePlanSheet(p);
}
async function sport(p, s) {
  await p.click('#sportBtn');
  await p.click('#sportMenu [data-sport=' + s + ']');
  await until(p, s => document.documentElement.classList.contains('run-theme') === (s === 'run'), s);
  await settle(p);
}
// Journal: a group's list (all, planned, check, rides, runs, notes, inj, noticed)
async function jList(p, k) {
  await tab(p, 'journal');
  await p.click('#jGroups [data-jh-open="' + k + '"]');
  await until(p, () => !document.getElementById('jList').hidden);
  await settle(p);
}
async function jNew(p) {
  await tab(p, 'journal');
  await p.click('#jNoteAdd');
  await isOpen(p, '#jNew');
  await settle(p);
}
// Item 91, the Journal's own header photo. The Header sheet: the camera on the Journal header (#jhCam).
async function jHdr(p) {
  await tab(p, 'journal');
  await p.click('#jhCam');
  await isOpen(p, '#jHdr');
  await settle(p);
}
// A photo is chosen as a rider chooses it: Header, Choose photo, the file input's chooser given q91/photos/bright.jpg (near white, so the
// adaptive scrim behind "My Journal" and the band behind the compact bar's title show; made by q91/mkphotos.mjs when the folder is
// missing). These pages are Firebase off, so it stays on the device (IndexedDB fred-journal). Then the look (style: 'photo' |
// 'photo-stripes'; the first photo switches to Photo by itself), and the wait until the header shows it: settings.journalHeader names the
// photo and the look, the header's img has decoded it and the scrim is measured for this photo and look (the app's JHP.scK, when the page
// exposes it). The sheet stays open.
const Q91_PHOTOS = path.join(KIT, 'q91', 'photos');
let photosMade = null;
async function q91Photo(name, browser) {
  const f = path.join(Q91_PHOTOS, name);
  if (!existsSync(f)) {
    if (!photosMade) photosMade = import('../q91/mkphotos.mjs').then(m => m.makePhotos(Q91_PHOTOS, browser)).catch(e => { photosMade = null; throw e; });
    await photosMade;
  }
  return f;
}
async function jPhoto(p, o, style) {
  await jHdr(p);
  const file = await q91Photo('bright.jpg', o && o.b);
  const [fc] = await Promise.all([p.waitForEvent('filechooser'), p.click('#jhpChoose')]);
  await fc.setFiles(file);
  await until(p, () => { try { return JSON.parse(localStorage.getItem('bluebird.settings.v2')).journalHeader.photoAt > 0; } catch (e) { return false; } }, null, 30000);
  if (style) await p.click('#jHdr label[data-jhp-st="' + style + '"]');
  await until(p, st => {
    let h = {}; try { h = JSON.parse(localStorage.getItem('bluebird.settings.v2')).journalHeader || {}; } catch (e) { /* (none yet) */ }
    let k = null; try { k = String(JHP.scK || '').split(','); } catch (e) { /* (no JHP: the photo and the scrim's value are enough) */ }
    const V = document.getElementById('view-journal'), i = document.querySelector('#jHero .jh-ph img');
    return h.photoAt > 0 && (!st || h.style === st) && V.classList.contains('jh-photo') && !!i && i.complete && i.naturalWidth > 0 &&
      V.style.getPropertyValue('--jh-a') !== '' && (!k || (k[0] === String(h.photoAt) && k[4] === h.style));
  }, style || null, 30000);
  await until(p, () => { const t = document.getElementById('toast'); return !t || !t.classList.contains('show'); }); /* ("Your photo is the header now" gone: 2.2 s) */
  await settle(p);
}
// Item 92, weigh-ins: the Weigh-in sheet, new (+ New entry › Weigh-in: opens prefilled with the last weigh-in) or a weigh-in from the Weight
// list (its newest row: the sheet adds a Delete row)
async function jWeigh(p) {
  await jNew(p);
  await p.click('#jNew [data-jne=weigh]');
  await isOpen(p, '#wghSheet');
  await settle(p);
}
async function jWeighEdit(p) {
  await jList(p, 'weight');
  await p.click('#journalList .jwr .jw-btn');
  await isOpen(p, '#wghSheet');
  await shown(p, '#wghSheet .wgh-del');
  await settle(p);
}
// Item 92, a deficit on Volume (signed in): the View box's Deficit row (a current one: "Week 4 of 8"; none: "+ Plan a deficit") opens the
// Deficit sheet; `end`: then the sheet is scrolled to its End deficit row (only a current one has it)
async function volDeficit(p, end) {
  await tab(p, 'volume');
  await toY(p, '#volView');
  await p.click('#volView .vol-dfcrow');
  await isOpen(p, '#volSheet');
  await settle(p);
  if (end) { await shown(p, '#volSheet [data-vs=dfcend]'); await p.evaluate(() => document.querySelector('#volSheet [data-vs=dfcend]').scrollIntoView({ block: 'nearest' })); await settle(p); }
}
async function jHdrDone(p) {
  await p.click('#jhpDone');
  await until(p, () => !document.getElementById('jHdr').classList.contains('open'));
  await settle(p);
}
async function jCompact(p, y = 320) {
  await p.evaluate(y => window.scrollTo(0, y), y);
  await until(p, () => document.getElementById('jFold').classList.contains('on'));
  await settle(p);
}

/* ---------------------------------------------------------------- the cloud page (signed in, no network) */
export const CLOUD_UID = 'kit-cloud-uid-0001';
const CLOUD_USER = { name: 'Kit Rider', email: 'kit.rider@example.com' };
// kitcloud.html beside the page given: the same build with a fake Firebase config (written again whenever it is not that page's, so an older
// page kept in the same folder never opens as null.html's copy, or the other way round)
export function cloudPage(nullPage) {
  const src = path.resolve(nullPage), out = path.join(path.dirname(src), 'kitcloud.html');
  const t = readFileSync(src, 'utf8');
  const cfg = 'const FIREBASE_CONFIG = {apiKey:"kit-fake", authDomain:"fuel.bluebirdmultisport.com", projectId:"kit-fake", storageBucket:"kit-fake", messagingSenderId:"0", appId:"kit-fake"};';
  const t2 = t.replace('const FIREBASE_CONFIG = null;', cfg);
  if (t2 === t) throw new Error('cloudPage: no "const FIREBASE_CONFIG = null;" in ' + src + ' (build it with tools/mknull.sh)');
  if (!existsSync(out) || readFileSync(out, 'utf8') !== t2) writeFileSync(out, t2);
  return out;
}
// the three SDK modules the app imports from www.gstatic.com, as small in-memory fakes (a Firestore that keeps what is written)
const FAKE_SDK = {
  app: 'export function initializeApp(c){ return {options:c}; }',
  auth: `const U={uid:${JSON.stringify(CLOUD_UID)}, displayName:${JSON.stringify(CLOUD_USER.name)}, email:${JSON.stringify(CLOUD_USER.email)}, photoURL:null, emailVerified:true, isAnonymous:false, providerData:[{providerId:"google.com"}], getIdToken:async()=>"kit-token", reload:async()=>{}};
export function getAuth(app){ return {app, currentUser:U}; }
export function onAuthStateChanged(auth, cb){ setTimeout(()=>cb(auth.currentUser), 0); return ()=>{}; }
export async function getRedirectResult(){ return null; }
export class GoogleAuthProvider{ setCustomParameters(){} addScope(){} }
export async function signInWithPopup(auth){ return {user:U}; }
export async function signInWithRedirect(){}
export async function reauthenticateWithPopup(u){ return {user:u}; }
export async function reauthenticateWithRedirect(){}
export async function signOut(auth){ auth.currentUser=null; }
export async function deleteUser(){}`,
  firestore: `const S=new Map();
const ref=p=>({path:p, id:p.split("/").pop()});
const snapDoc=p=>({id:p.split("/").pop(), ref:ref(p), exists:()=>S.has(p), data:()=>S.has(p) ? JSON.parse(JSON.stringify(S.get(p))) : undefined});
const snapCol=(c, f)=>{ const docs=[...S.keys()].filter(p=>p.startsWith(c+"/") && !p.slice(c.length+1).includes("/")).map(snapDoc).filter(d=>!f || f(d.data())); return {docs, size:docs.length, empty:!docs.length, forEach:fn=>docs.forEach(fn), metadata:{fromCache:false}}; };
const filt=q=>q.w ? (d=>q.w.every(x=>x.op===">" ? !!d && d[x.f]>x.v : true)) : null;
export function initializeFirestore(){ return {}; }
export function persistentLocalCache(){ return {}; }
export function persistentMultipleTabManager(){ return {}; }
export function doc(db, ...p){ return ref(p.join("/")); }
export function collection(db, ...p){ return {path:p.join("/")}; }
export function where(f, op, v){ return {f, op, v}; }
export function query(c, ...w){ return {path:c.path, w}; }
export async function getDocFromServer(r){ return snapDoc(r.path); }
export async function getDoc(r){ return snapDoc(r.path); }
export async function getDocsFromServer(q){ return snapCol(q.path, filt(q)); }
export async function getDocs(q){ return snapCol(q.path, filt(q)); }
export async function setDoc(r, d, o){ S.set(r.path, o && o.merge ? Object.assign({}, S.get(r.path)||{}, d) : d); }
export async function updateDoc(r, d){ S.set(r.path, Object.assign({}, S.get(r.path)||{}, d)); }
export async function deleteDoc(r){ S.delete(r.path); }
export function writeBatch(){ const ops=[]; const b={set(r,d,o){ ops.push(()=>setDoc(r,d,o)); return b; }, update(r,d){ ops.push(()=>updateDoc(r,d)); return b; }, delete(r){ ops.push(()=>deleteDoc(r)); return b; }, async commit(){ for(const f of ops) await f(); }}; return b; }
export function serverTimestamp(){ return Date.now(); }`,
};
export function cloudRoute(r, u) {
  const m = /^https:\/\/www\.gstatic\.com\/firebasejs\/[^/]+\/firebase-(app|auth|firestore)\.js/.exec(u);
  return m ? r.fulfill({ status: 200, contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' }, body: FAKE_SDK[m[1]] }) : null;
}
/* ---------------------------------------------------------------- a made-up forecast and fred server (the network stays off) */
// Open-Meteo's place search and forecast (and the archive used for typical weather past ~10 days) answered for any place and day: a dry
// autumn day near Carmel, IN, 52 F before dawn to about 78 F mid-afternoon, light wind, a little cloud, rain chances late afternoon. A ride at
// 8:00 starts in the Cold band and warms into Moderate, so the hour-by-hour plan has more than one band.
const WX_GEO = { id: 4255151, latitude: 39.9784, longitude: -86.118, elevation: 250, admin1: 'Indiana', country_code: 'US', country: 'United States', timezone: 'America/Indiana/Indianapolis' };
function wxHourly(a, b, w = {}) { /* w (item 99's rides): lo / hi the day's coolest and warmest temperature (F), rain the chance of rain every hour (%); cloud (item 101) the cloud cover every hour (%, weather code 2: "Partly cloudy" at 45) */
  const lo = w.lo ?? 52, hi = w.hi ?? 78;
  const H = { time: [] }, F = ['temperature_2m', 'apparent_temperature', 'relative_humidity_2m', 'dew_point_2m', 'wind_speed_10m', 'wind_direction_10m', 'wind_gusts_10m', 'uv_index', 'shortwave_radiation', 'direct_radiation', 'diffuse_radiation', 'direct_normal_irradiance', 'cloud_cover', 'precipitation_probability', 'weather_code', 'is_day', 'precipitation'];
  F.forEach(k => { H[k] = []; });
  const r1 = x => Math.round(x * 10) / 10, rh = (t, d) => { const c = f => (f - 32) * 5 / 9, e = x => Math.exp(17.625 * x / (243.04 + x)); return Math.min(100, Math.round(100 * e(c(d)) / e(c(t)))); };
  for (let t = Date.parse(a + 'T00:00:00Z'); t <= Date.parse(b + 'T00:00:00Z'); t += 864e5) for (let h = 0; h < 24; h++) {
    const warm = Math.max(0, Math.sin(Math.PI * (h - 6) / 17)), sun = Math.max(0, Math.sin(Math.PI * (h - 6.5) / 12.5)), T = r1(lo + (hi - lo) * warm), D = 48, W = r1(4 + 5 * sun), S = Math.round(720 * sun);
    H.time.push(new Date(t).toISOString().slice(0, 10) + 'T' + String(h).padStart(2, '0') + ':00');
    const v = { temperature_2m: T, apparent_temperature: r1(T - (W > 6 && T < 60 ? 2 : 0) + (T > 75 ? 1 : 0)), relative_humidity_2m: rh(T, D), dew_point_2m: D, wind_speed_10m: W, wind_direction_10m: 210, wind_gusts_10m: r1(W + 6), uv_index: r1(5 * sun),
      shortwave_radiation: S, direct_radiation: Math.round(S * 0.72), diffuse_radiation: Math.round(S * 0.28), direct_normal_irradiance: S ? Math.round(S * 0.72 / Math.max(0.25, sun)) : 0, cloud_cover: w.cloud != null ? w.cloud : h >= 15 ? 45 : 20,
      precipitation_probability: w.rain != null ? w.rain : h >= 16 && h <= 18 ? 35 : 5, weather_code: w.cloud != null ? 2 : h >= 15 && h <= 18 ? 2 : 1, is_day: h >= 7 && h <= 18 ? 1 : 0, precipitation: 0 };
    F.forEach(k => H[k].push(v[k]));
  }
  return H;
}
const json = (r, body) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) });
export function weatherRoute(r, u) { return weatherRouteFor()(r, u); }
// the same forecast with its own temperatures and rain (a screen's wx: {lo, hi, rain}), for item 99's hot, mild, cold, freezing and wet rides
export const weatherRouteFor = (w = {}) => (r, u) => {
  if (u.startsWith('https://geocoding-api.open-meteo.com/v1/search')) {
    const name = String(new URL(u).searchParams.get('name') || 'Carmel').split(',')[0].trim() || 'Carmel';
    return json(r, { results: [Object.assign({ name }, WX_GEO)] });
  }
  if (/^https:\/\/(api|archive-api)\.open-meteo\.com\/v1\/(forecast|archive)\?/.test(u)) {
    const q = new URL(u).searchParams, a = q.get('start_date'), b = q.get('end_date') || a;
    if (!/^\d{4}-\d\d-\d\d$/.test(a || '') || !/^\d{4}-\d\d-\d\d$/.test(b)) return json(r, { error: true, reason: 'kit: no dates' });
    return json(r, { latitude: WX_GEO.latitude, longitude: WX_GEO.longitude, timezone: WX_GEO.timezone, utc_offset_seconds: -14400, hourly: wxHourly(a, b, w) });
  }
  return null;
};
// fred's server: only GET /version (no sign-in) is answered, with the version this build expects; every other call stays offline
const pageConst = new Map();
function fredRoute(page) {
  if (!pageConst.has(page)) { const t = readFileSync(page, 'utf8'), g = re => (re.exec(t) || [])[1] || null;
    pageConst.set(page, { api: g(/const FRED_API_URL = '([^']+)'/), ver: g(/const FRED_WORKER_VERSION = '([^']+)'/) }); }
  const c = pageConst.get(page);
  return (r, u) => c.api && c.ver && u === c.api.replace(/\/+$/, '') + '/version' ? json(r, { version: c.ver, builtAt: '2026-10-20T12:00:00Z' }) : null;
}
// the route a screen's page gets: the fake SDK (cloud), the forecast (unless forecast:false), fred's /version, then the caller's own
function routeFor(page, cloud, o) {
  const L = [o.first || null, cloud ? cloudRoute : null, o.forecast === false ? null : o.wx ? weatherRouteFor(o.wx) : weatherRoute, fredRoute(page), o.route || null].filter(Boolean);
  return (r, u) => { for (const f of L) { const h = f(r, u); if (h) return h; } return null; };
}
// this device linked to the account (so the restored session is used), Strava checked and not connected (no Strava calls)
const cloudStorage = () => ({
  'bluebird.owner.v1': { uid: CLOUD_UID, name: CLOUD_USER.name, email: CLOUD_USER.email, photo: '', signedIn: true },
  'bluebird.stravastate.v1': { uid: CLOUD_UID, connected: false, checkedAt: 4102444800000 },
});

/* ---------------------------------------------------------------- seeds: the history screens need */
// Volume: imported training (bluebird.training.v1 {uid, workouts, files}, the localStorage copy the app reads when its IndexedDB copy is
// empty), Nov 2022 to Oct 28 2026: bike, run, swim and strength most days, a build each spring, an easy December; and a season goal.
function volumeSeed() {
  let x = 20261029; const rnd = () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648;
  const W = [], t0 = Date.UTC(2022, 10, 1), t1 = Date.UTC(2026, 9, 28);
  const plan = { 0: ['bike', 3.2], 1: null, 2: ['run', 0.9], 3: ['bike', 1.4], 4: ['swim', 0.8], 5: ['run', 1.1], 6: ['bike', 2.2] };
  for (let t = t0, n = 0; t <= t1; t += 864e5) {
    const d = new Date(t), iso = d.toISOString().slice(0, 10), m = d.getUTCMonth(), y = d.getUTCFullYear(), k = plan[d.getUTCDay()];
    const season = m === 11 ? 0.55 : m < 2 ? 0.8 : m < 7 ? 1.1 : 1.0, grow = 1 + (y - 2022) * 0.06;
    if (k && rnd() > 0.1) { const h = Math.round(k[1] * season * grow * (0.7 + rnd() * 0.6) * 100) / 100;
      W.push({ id: 'kitw' + (n++), date: iso, sport: k[0], hours: h, meters: Math.round(h * (k[0] === 'bike' ? 29000 : k[0] === 'run' ? 10500 : 2700)), source: 'kit-training.csv' }); }
    if ((d.getUTCDay() === 1 || d.getUTCDay() === 4) && rnd() > 0.45) W.push({ id: 'kitw' + (n++), date: iso, sport: 'strength', hours: 0.5, meters: null, source: 'kit-training.csv' });
  }
  return {
    'bluebird.training.v1': { uid: CLOUD_UID, workouts: W, files: [{ id: 'kitf1', name: 'kit-training.csv', kind: 'csv', from: W[0].date, to: W[W.length - 1].date, count: W.length, noTime: 0, importedAt: '2026-10-01T18:00:00.000Z' }] },
    __settings: { volume: { goals: { '2026-01-01': { type: 'more', pct: 8 } } } },
  };
}
// Races: seven made-up results (a 70.3 three years running at the same place, a full, an olympic, a sprint) and one to come
function racesSeed() {
  const R = (id, date, name, type, loc, legs, ov, extra) => Object.assign({ id, date, name, type, location: loc, startTime: '07:00', createdAt: date + 'T18:00:00.000Z', updatedAt: date + 'T18:00:00.000Z',
    swim: legs && { dist: legs[0], unit: 'm', sec: legs[1] }, t1: legs && { sec: legs[2] }, bike: legs && { dist: legs[3], sec: legs[4], avgWatts: legs[5] }, t2: legs && { sec: legs[6] },
    run: legs && { dist: legs[7], sec: legs[8] }, overall: ov, weather: { tempF: 74, humidity: 62 }, nutrition: { carbsHrBike: 85, sodiumHrBike: 900 } }, extra || {});
  return {
    'bluebird.races.v1': [
      R('kitr1', '2023-06-11', 'IRONMAN 70.3 Kit Lake', '70.3', 'Kit Lake, WI', [1900, 2280, 250, 56, 10080, 182, 160, 13.1, 6900], { sec: 19670, place: 640, finishers: 2100, agPlace: 41, agFinishers: 160 }),
      R('kitr2', '2023-09-10', 'Harbor Olympic', 'olympic', 'Harbor City, IL', [1500, 1690, 150, 24.8, 4020, 190, 90, 6.2, 2950], { sec: 8900, place: 88, finishers: 610, agPlace: 9, agFinishers: 44 }),
      R('kitr3', '2024-06-09', 'IRONMAN 70.3 Kit Lake', '70.3', 'Kit Lake, WI', [1900, 2190, 230, 56, 9780, 188, 150, 13.1, 6660], { sec: 19010, place: 512, finishers: 2240, agPlace: 30, agFinishers: 171 }),
      R('kitr4', '2024-09-22', 'IRONMAN Kit Valley', '140.6', 'Kit Valley, KY', [3800, 4560, 420, 112, 20700, 170, 300, 26.2, 15300], { sec: 41280, place: 702, finishers: 2350, agPlace: 52, agFinishers: 190 }),
      R('kitr5', '2025-06-08', 'IRONMAN 70.3 Kit Lake', '70.3', 'Kit Lake, WI', [1900, 2120, 220, 56, 9540, 194, 140, 13.1, 6420], { sec: 18440, place: 401, finishers: 2190, agPlace: 22, agFinishers: 166 }, { notes: { howItWent: 'Held the plan on the bike, ran steady.', learned: 'Start the gels earlier.' } }),
      R('kitr6', '2026-05-17', 'Spring Sprint', 'sprint', 'Kit Lake, WI', [750, 820, 90, 12.4, 1980, 205, 60, 3.1, 1320], { sec: 4270, place: 31, finishers: 420, agPlace: 3, agFinishers: 30 }),
      R('kitr7', '2026-06-07', 'IRONMAN 70.3 Kit Lake', '70.3', 'Kit Lake, WI', [1900, 2090, 210, 56, 9420, 197, 140, 13.1, 6350], { sec: 18210, place: 377, finishers: 2205, agPlace: 19, agFinishers: 170 }),
      R('kitr8', '2027-06-06', 'IRONMAN 70.3 Kit Lake', '70.3', 'Kit Lake, WI', null, {}, { status: 'upcoming' }),
    ],
    __settings: { birthday: '1984-05-20', gender: 'M' },
  };
}
// Journal notes (bluebird.notes.v1): an injury still going, a sickness, a life event, a bike fit and a coaching call
function notesSeed() {
  const N = (id, type, title, date, x) => Object.assign({ id, type, title, date, end: '', going: false, notes: '', createdAt: Date.parse(date + 'T20:00:00Z'), updatedAt: Date.parse(date + 'T20:00:00Z') }, x || {});
  return { 'bluebird.notes.v1': [
    N('kitn1', 'injury', 'Sore left calf', '2026-10-12', { going: true, area: 'Calf', side: 'left', bad: 'around', pain: 3, exercises: ['Calf raises 3 x 15'] }),
    N('kitn2', 'sick', 'Head cold', '2026-09-02', { end: '2026-09-06' }),
    N('kitn3', 'life', 'Moved house', '2026-08-15', { end: '2026-08-16' }),
    N('kitn4', 'fit', 'Saddle up 5 mm', '2026-10-20', { fitter: 'Kit Fit Studio', changes: [{ item: 'Saddle height', amount: '+5 mm' }] }),
    N('kitn5', 'coach', 'October check-in', '2026-10-27', { coach: 'Coach Kit', lengthMin: 30, takeaways: ['Long run to 16 mi'], todos: [{ t: 'Book the bike service', done: false }] }),
  ] };
}
// Journal sessions, made through the app itself (so they have the shape it writes today): Plan, Crunch, Save to Journal for six rides
// (Oct 20, 22, 25, 27 checked in with how they went; today 08:00 waiting for its check-in; Oct 31 and Nov 2 planned), plus a run copied
// from a checked-in ride (Plan cannot save runs to the Journal yet). Built once per page and reused.
async function journalSeedLive(p) {
  const rides = [['2026-10-20', '07:30', 'hard'], ['2026-10-22', '17:30', 'recovery'], ['2026-10-25', '07:30', 'z2'], ['2026-10-27', '09:00', 'z2'], ['2026-10-29', '08:00', 'z2'], ['2026-10-31', '08:00', 'hard'], ['2026-11-02', '07:00', 'z2']];
  for (const [d, s, eff] of rides) {
    await setWhen(p, d, s);
    await p.click('#intensity [data-int=' + eff + ']');
    await crunch(p);
    await p.click('#journalBtn');
    await shown(p, '#planSaved');
  }
  const feel = [['strong', 'fine', '0', 'ok', 'right'], ['ok', 'ok', '1', 'thirsty', 'cold'], ['strong', 'fine', '0', 'ok', 'right'], ['bonked', 'rough', '2', 'thirsty', 'hot']];
  await jList(p, 'check');
  for (const [en, gut, gas, th, v] of feel) {
    const id = await p.evaluate(() => { const b = [...document.querySelectorAll('#journalList [data-jcheck]')].pop(); return b && b.dataset.jcheck; }); /* the oldest first */
    await p.click('#journalList [data-jcheck="' + id + '"]');
    await isOpen(p, '#jModal');
    for (const [g, val] of [['fbEnergy', en], ['fbGut', gut], ['fbGas', gas], ['fbThirst', th]]) await p.click('#' + g + ' [data-v="' + val + '"]');
    await p.click('#jVerdict [data-verdict="' + v + '"]');
    await p.click('#jSave');
    await until(p, () => !document.getElementById('jModal').classList.contains('open'));
    await settle(p, 100);
  }
  const J = await p.evaluate(() => JSON.parse(localStorage.getItem('bluebird.journal.v1') || '[]'));
  const ride = J.find(e => e.status === 'done' && e.date === '2026-10-25');
  if (ride) J.push(Object.assign(JSON.parse(JSON.stringify(ride)), { id: 'kitrun1', sport: 'run', date: '2026-10-26', start: '06:30', name: 'Long run' }));
  return { 'bluebird.journal.v1': J };
}
// Item 92, weigh-ins and deficits, in the shapes q92/q92.test.mjs seeds: weigh-ins (bluebird.weights.v1 {id, date, time, lb, when, note,
// createdAt, updatedAt}) every Monday and Thursday morning from May 4 to Mon Oct 26 2026 (a few missed before September; some before a
// ride, one after a ride with a note), and settings.volume.deficits: a finished one (Aug 31, 4 weeks, 0.5 lb a week, over on Sun Sep 27)
// and, unless `current` is false, a current one (Mon Oct 5, 8 weeks, 0.75 lb a week: week 4 of 8 on the kit's Thu Oct 29). Reminder days
// Mon and Thu (settings.volume.weighDays), so Oct 29 is one with no weigh-in yet; the Profile weight is the newest weigh-in's.
function weightsSeed(current = true) {
  let x = 92; const rnd = () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648;
  const W = [], dn = iso => Date.parse(iso + 'T00:00:00Z') / 864e5, r1 = v => Math.round(v * 10) / 10;
  const lbAt = d => { /* the trend: 182.6 on May 4 drifting to 180.8 by Aug 31, -0.5 a week to Sep 27, held, then -0.75 a week from Oct 5 */
    const a = dn('2026-05-04'), b = dn('2026-08-31'), c = dn('2026-09-27'), e = dn('2026-10-05');
    return d <= b ? 182.6 - 1.8 * (d - a) / (b - a) : d <= c ? 180.8 - 0.5 * (d - b) / 7 : d < e ? 178.9 : 178.9 - 0.75 * (d - e) / 7; };
  for (let d = dn('2026-05-04'); d <= dn('2026-10-26'); d++) {
    const dt = new Date(d * 864e5), dow = dt.getUTCDay(), iso = dt.toISOString().slice(0, 10);
    if (dow !== 1 && dow !== 4) continue;
    const noise = (rnd() - 0.5) * 0.6, miss = rnd() < 0.12 && iso < '2026-09-01', time = dow === 1 ? '06:40' : '06:45';
    if (miss) continue;
    const n = W.length, when = iso === '2026-10-15' ? 'after' : dow === 1 && n % 3 === 0 ? 'before' : '', note = iso === '2026-10-15' ? 'After the long ride' : iso === '2026-10-22' ? 'fasted' : '';
    const at = Date.parse(iso + 'T' + (when === 'after' ? '11:20' : time) + ':00-07:00');
    W.push({ id: 'kitwg' + n, date: iso, time: when === 'after' ? '11:20' : time, lb: r1(lbAt(d) + noise), when, note, createdAt: at, updatedAt: at });
  }
  const at = iso => W.filter(w => w.date <= iso).pop().lb;
  const D = (id, start, weeks, pace) => ({ id, start, weeks, pace, startLb: at(start), goalLb: r1(at(start) - pace * weeks), createdAt: Date.parse(start + 'T09:00:00-07:00') - 3 * 864e5 });
  const deficits = [D('kitd1', '2026-08-31', 4, 0.5)].concat(current ? [D('kitd2', '2026-10-05', 8, 0.75)] : []);
  return { 'bluebird.weights.v1': W, __settings: { weightLb: W[W.length - 1].lb, volume: { deficits, weighDays: [1, 4] } } };
}
const SEEDS = {
  volume: async () => volumeSeed(),
  races: async () => racesSeed(),
  weights: async () => weightsSeed(true),
  'weights-done': async () => weightsSeed(false),
  journal: async (page, o) => {
    const x = await open(page, { athlete: 'A', now: NOW, browser: o.browser, route: routeFor(page, false, {}) });
    try { return Object.assign(notesSeed(), await journalSeedLive(x.p)); }
    finally { await x.close(); }
  },
  // item 99: every catalog item in the closet, added from the catalog in Settings › Gear › Closet as a rider adds them (on a page of its
  // own, so the screen itself opens with that closet and the audits see no list being built)
  'closet-full': async (page, o) => {
    const x = await open(page, { athlete: 'A', now: NOW, browser: o.browser, route: routeFor(page, false, {}) });
    try { await fullCloset(x.p); const st = JSON.parse(await x.p.evaluate(() => localStorage.getItem('bluebird.settings.v2'))); return { __settings: { closet: st.closet } }; }
    finally { await x.close(); }
  },
};
const seedCache = new Map();
// the storage a screen's seeds give (settings parts come back under __settings; a settings object two seeds both give, such as volume
// from 'volume' (goals) and 'weights' (deficits), is merged one level down)
const plain = v => !!v && typeof v === 'object' && !Array.isArray(v);
const mergeSettings = (a, b) => { const o = Object.assign({}, a); for (const [k, v] of Object.entries(b)) o[k] = plain(o[k]) && plain(v) ? Object.assign({}, o[k], v) : v; return o; };
export async function seedStorage(s, page, o = {}) {
  const out = {};
  for (const k of [].concat(s.seed || [])) {
    const key = k + '|' + path.resolve(page);
    if (!seedCache.has(key)) seedCache.set(key, SEEDS[k](page, o).catch(e => { seedCache.delete(key); throw e; }));
    const v = await seedCache.get(key);
    for (const [kk, vv] of Object.entries(v)) out[kk] = kk === '__settings' ? mergeSettings(out.__settings, vv) : vv;
  }
  return out;
}

// item 104: the race-site win on a race's detail (needs the banner's rule: skipped on main and before item 104). Over the races seed: kitr7
// (2026-06-07, the 70.3, a PR by 3:50: the banner 'PR'), kitr6 (the sprint, 3rd in its age group, its first sprint: '#3 of 30 AG', no PR).
// Fresh: this device's mark began before the race was saved (bluebird.raceSite.v1 since Jan 1, nothing done), so its detail opening plays it
// (it moves in a motion audit's pass when seen; still under the kit's Reduce Motion, which every audit but motion's moving pass and budgets
// opens a screen in: so there is no screen of its own for Reduce Motion, q104 checks that landing); done: the race played on this device
// already (its still pose for good). race104: the detail open on that race, its site drawn (n figures' drawings in) and on screen (the detail scrolled to its foot where it is
// below the fold)
const N104 = 'css:.rw-ban';
const RW_FRESH = { 'bluebird.raceSite.v1': { since: '2026-01-01T00:00:00.000Z', done: {} } }, RW_DONE = { 'bluebird.raceSite.v1': { since: '2026-01-01T00:00:00.000Z', done: { kitr7: '2026-06-08T09:00:00.000Z' } } };
const W104 = (storage, more = {}) => Object.assign({ seed: 'races', needs: N104, storage }, more);
// (kit step) the longest banner, a PR and all three places ('PR · #1 of 170 AG · #2 of 600 gender · #3 of 2200 overall 5:01:40', q104's html
// section): kitr9, kitr7's 70.3 again on Sep 22 2026 in 5:01:40 (faster than every 70.3 before it), AG 1 of 170, gender 2 of 600, overall 3 of
// 2200, over the races seed (the screen's storage replaces the seed's races with them plus kitr9)
const RACES_LONG = (() => { const L = racesSeed()['bluebird.races.v1'], r7 = L.find(r => r.id === 'kitr7');
  return { 'bluebird.races.v1': L.concat([Object.assign(JSON.parse(JSON.stringify(r7)), { id: 'kitr9', date: '2026-09-22', createdAt: '2026-09-22T18:00:00.000Z', updatedAt: '2026-09-22T18:00:00.000Z',
    run: Object.assign({}, r7.run, { sec: r7.run.sec - 110 }), overall: { sec: 18100, place: 3, finishers: 2200, genderPlace: 2, genderFinishers: 600, agPlace: 1, agFinishers: 170 } })]) }; })();
async function race104(p, id, n) {
  await tab(p, 'races'); await toY(p, '#raceListCard'); await p.click('#raceList [data-race-open="' + id + '"]');
  await until(p, n => { const b = document.getElementById('rdWin'); return !!b && b.querySelectorAll('.rw-s svg').length === n; }, n, 15000);
  await p.evaluate(() => { const b = document.getElementById('rdWin'), r = b.getBoundingClientRect(); if (r.bottom > innerHeight) b.scrollIntoView({ block: 'end' }); }); /* (the whole site on screen: 320 px with 200% text puts it under the fold) */
  await settle(p, 300);
}
// item 105: the Share button under a win's site (needs its rule: skipped on main and before item 105): the detail of a race whose site shows,
// played already on this device (RW_DONE2, kitr6 and kitr7: still, so the shot is the same each time), scrolled so the button sits just under the site (the
// whole site on screen above it where the screen has room)
const N105 = 'css:.sc-btn', RW_DONE2 = { 'bluebird.raceSite.v1': { since: '2026-01-01T00:00:00.000Z', done: { kitr6: '2026-05-18T09:00:00.000Z', kitr7: '2026-06-08T09:00:00.000Z' } } };
async function share105(p, id, n) {
  await race104(p, id, n);
  await p.evaluate(() => { const b = document.getElementById('rdShare'), r = b.getBoundingClientRect(); if (r.bottom > innerHeight - 8) b.scrollIntoView({ block: 'end' }); });
  await settle(p, 300);
}

/* ---------------------------------------------------------------- the screens */
const DESK = { width: 1280, height: 800 };
const J = { seed: 'journal' };
const V = { seed: ['volume', 'journal'], cloud: true };
// item 92's screens (weigh-ins and deficits; skipped on a page without the + New entry Weigh-in tile): the Journal ones over the Journal seed,
// the Volume ones signed in over Volume's; both with weightsSeed (weigh-ins, a finished deficit and a current one)
const N92 = '#jneTiles [data-jne=weigh]';
const JW = { seed: ['journal', 'weights'], needs: N92 };
const VW = { seed: ['volume', 'journal', 'weights'], cloud: true, needs: N92 };
const METRIC = { settings: { units: 'metric' } };
// item 93's screens (the ticket's big number opens How long, the wheels; skipped on a page where #tkBig is not that button)
const N93 = '#tkBig[aria-haspopup]';
// item 98's screens (fred in the weather box's living sky; skipped on a page without his layer's rules): after a fresh Crunch, the box
// scrolled to, in each of item 87's eight skies (?sky=, the app's QA query) and on a clear night (the ride at 8 pm: the made-up forecast's
// hours are dark from 7 pm, so there is no sky and fred wears his night vest, still); the ride's #rWeather, or the run's #runWx (the run's
// graphite theme)
const N98 = 'css:.rwx-fred';
export const WX98 = ['sun', 'heat', 'freeze', 'wind', 'clouds', 'fog', 'rain', 'snow', 'night'];
async function setStart(p, t) {
  await planSheet(p, 'where');
  await p.fill('#startTime', t); await p.dispatchEvent('#startTime', 'change');
  await closePlanSheet(p);
}
const wxFred = (k, run) => ({ name: (run ? 'run' : 'plan') + '-wx-fred-' + k, needs: N98, query: k === 'night' ? '' : '?sky=' + k, go: async p => {
  if (run) await sport(p, 'run'); if (k === 'night') await setStart(p, '20:00'); await crunch(p); await toY(p, run ? '#runWx' : '#rWeather');
  await until(p, sel => { const f = document.querySelector(sel + '>.rwx-fred'); return !!f && !!f.querySelector('svg'); }, run ? '#runWx' : '#rWeather'); } });
const sheetScreen = (key, more) => Object.assign({ name: 'settings-' + key, go: p => setSheet(p, key) }, more || {});
// item 99: Your rider. N99: the Settings row (the sheet and the avatars need it); N99S: the Closet card's strip. RIDER99 is a rider built away
// from every default (deep skin, curly black hair, a beard, a coral helmet, a pair of glasses with a green lens, a coral jersey with dots,
// berry fade, white sleeves, navy shorts), so a screen shows it is the built one and not the bundle's default
const N99 = '#prowBtn-rider', N99S = '#rRider';
export const RIDER99 = { skin: 'deep', hairStyle: 'curly', hair: '#2B1D16', face: 'beard', helmet: '#F26B5B', glasses: 'pair', lens: '#3FA66B', frame: '#1E1E24', kit: '#F26B5B', kit2: '#D94F92', sleeve: '#FFFFFF', pattern: 'dots', shorts: '#212D69' };
// the sheet's group g ('look' | 'gear' | 'kit') opened (closed the first time on a device) and scrolled to the top of the sheet; more: More colours too
async function riderGroup(p, g, more) {
  const h = '#rdGroups [data-fold="rider-' + g + '"] .v-fold-h';
  if ((await p.getAttribute(h, 'aria-expanded')) !== 'true') await p.click(h);
  if (more) { await p.click('#rdMore'); await shown(p, '#rdMoreB'); }
  await p.evaluate(s => document.querySelector(s).scrollIntoView({ block: 'start' }), '#rdGroups [data-fold="rider-' + g + '"]');
  await settle(p);
}
// the Closet card's strip after a Crunch of a ride with its own forecast (wx: {lo, hi, rain}), drawn
const closetRider = (name, wx, more) => Object.assign({ name, needs: N99S, wx, go: async p => { if (more && more.before) await more.before(p); await crunch(p); await toY(p, '#rWearCard');
  await until(p, () => !!document.querySelector('#rRider svg')); } }, more && more.screen || {});
// every catalog item in the closet (Settings › Gear › Closet, each added from the catalog as a rider adds it), then back to Plan (the
// closet-full seed)
async function fullCloset(p) {
  await setSheet(p, 'closet');
  for (;;) { const v = await p.evaluate(() => [...document.querySelectorAll('#closetAddSel option')].map(o => o.value).find(v => v && v !== '__custom')); if (!v) break;
    await p.selectOption('#closetAddSel', v); await p.click('#closetAddBtn'); }
  await p.click('#setSheetDone'); await until(p, () => !document.getElementById('setSheet').classList.contains('open'));
  await tab(p, 'plan');
  await until(p, () => { const t = document.getElementById('toast'); return !t || !t.classList.contains('show'); }); /* ("Added to closet" gone) */
}
// item 100: the sky box in its state (data-wx live or none, fred's look) with fred drawn, scrolled to; the crew at the end of the scroll
const N100 = '#planSky', N100C = '#planCrew';
async function skyBox(p, wx, look) {
  await until(p, ([wx, look]) => { const W = document.getElementById('planSky'); return !!W && !W.hidden && W.dataset.wx === wx && W.dataset.fred === look && !!W.querySelector(':scope>.rwx-fred:not(.rwx-out) svg'); }, [wx, look], 20000);
  await toY(p, '#planSky');
}
async function crewEnd(p) {
  await until(p, () => { const U = document.getElementById('planCrew'); return !!U && !U.hidden && U.querySelectorAll('.crew-a svg').length === 5; });
  await scrollEnd(p);
}
// item 101: fred in the look (data-look on his spot's box, his drawing in, the line naming the day there), the box's state (live, or none:
// the cap's place) and scrolled to; on the card after Crunch (the ride's #rWeather or the run's #runWx), the card scrolled to
const N101 = '#prowBtn-holidaylooks';
async function holBox(p, look, wx = 'live') {
  await until(p, ([look, wx]) => { const W = document.getElementById('planSky'); return !!W && !W.hidden && W.dataset.wx === wx && W.dataset.look === look && !!W.querySelector(':scope>.rwx-fred:not(.rwx-out) svg') && !!document.getElementById('planSkyH'); }, [look, wx], 20000);
  await toY(p, '#planSky');
}
// item 102: KOM Kitty season in the box (needs the season line's rule: not on item 101's page or main): the box in its phase (data-kom),
// Kitty's spot and fred's drawn, the season line there (and the day's line when fred wears a look), scrolled to
const N102 = 'css:#planSky .pvs-k';
async function komBox(p, kom, look = '') {
  await until(p, ([kom, look]) => { const W = document.getElementById('planSky'); return !!W && !W.hidden && W.dataset.wx === 'live' && W.dataset.kom === kom && (W.dataset.look || '') === look && !!W.querySelector(':scope>.rwx-kom svg') && !!W.querySelector(':scope>.rwx-fred:not(.rwx-out) svg') && !!document.getElementById('planSkyK') && !!document.getElementById('planSkyH') === !!look; }, [kom, look], 20000);
  await toY(p, '#planSky');
}
async function holCard(p, sel, look) {
  await crunch(p);
  await until(p, ([sel, look]) => { const W = document.querySelector(sel); return !!W && W.dataset.look === look && !!W.querySelector(':scope>.rwx-fred:not(.rwx-out) svg') && !!W.querySelector('.rwx-hol'); }, [sel, look], 20000);
  await toY(p, sel);
}
const resultsAt = (name, sel, more) => ({ name, go: async p => { await crunch(p); if (more) await more(p); await toY(p, sel); } });

// item 103: the World header (needs #jWorld, the art's spot: skipped on item 102's page and on main). The Journal home with the World chosen
// (settings.journalHeader.style 'world', no photo), its sky from today's forecast in the device's cache: wx103 seeds one saved forecast for the
// kit's day (NOW: 2026-10-29, 15:00), a morning ride (or for 'night' a clear night ride at 16:00: the app takes a clear night as the sky only
// from 2 h before its ride, jwSky), and the screen's ?sky= picks the sky as on the weather card;
// 'day' seeds none (the day sky). The made-up forecast is off (forecast: false), so the sky box on Plan saves no other forecast meanwhile.
// world103: the World drawn (#jWorld's svg in, the sky named on the view; with line, the day's line shown with those words)
const N103 = '#jWorld';
export const WX103 = ['sun', 'heat', 'clouds', 'fog', 'rain', 'snow', 'night', 'day'];
export function wx103(sky, date = '2026-10-29') {
  if (sky === 'day') return {};
  const night = sky === 'night', h = (min, temp) => ({ min, temp, kind: 'clear', isDay: night ? 0 : 1 });
  const wxLast = night ? { place: 'Carmel, IN', sky: 'night', cond: 'Clear', startMin: 960, endMin: 1080, maxF: 55, minF: 50, avgF: 52, wind: 4, gust: 6, hours: [h(960, 54), h(1020, 52), h(1080, 50)] }
    : { place: 'Carmel, IN', sky: 'clear', cond: 'Sunny', startMin: 480, endMin: 600, maxF: 70, minF: 55, avgF: 62, wind: 5, gust: 8, hours: [h(480, 58), h(540, 62), h(600, 66)] };
  return { 'bluebird.wxcache.v1': { ['Carmel, IN|' + date + '|' + (night ? '16:00' : '08:00') + '|120']: { ts: Date.parse(date + 'T07:00:00-07:00'), wxAccepted: { wbgtF: 60 }, tempF: 60, wxLast } } };
}
const W103 = (sky, more = {}) => Object.assign({ seed: 'journal', needs: N103, forecast: false, settings: Object.assign({ journalHeader: { style: 'world', updatedAt: 1 } }, more.settings || {}),
  storage: wx103(sky, more.date), query: sky === 'day' || sky === 'night' ? '' : '?sky=' + sky }, more.now ? { now: more.now } : {});
async function world103(p, sky, line) {
  await tab(p, 'journal');
  await until(p, sky => { const V = document.getElementById('view-journal'), S = document.getElementById('jWorld'); return V.classList.contains('jh-world') && V.dataset.jwSky === sky && !!S && !!S.querySelector('svg'); }, sky, 20000);
  if (line) await until(p, line => { const L = document.querySelector('#jHero .jw-hol'); return !!L && !L.hidden && L.textContent === line; }, line);
  await settle(p);
}

export const screens = [
  // ---- Plan, before Crunch: the ride ticket, the Settings box and Crunch the plan
  { name: 'plan-before', go: async p => { await settle(p); } },
  { name: 'plan-sport-menu', go: async p => { await p.click('#sportBtn'); await shown(p, '#sportMenu'); await settle(p); } },
  { name: 'plan-how-time', go: async p => { await planSheet(p, 'how'); await p.click('#stopsMode [data-rmode=time]'); await shown(p, '#howTimeP'); await settle(p); } },
  { name: 'plan-how-distance', go: async p => { await planSheet(p, 'how'); await p.click('#stopsMode [data-rmode=distance]'); await shown(p, '#howDistP'); await settle(p); } },
  { name: 'plan-where', go: p => planSheet(p, 'where') },
  // ---- Plan, item 93 (skipped on a page without it): the ticket on a distance ride (How long › Distance › Done: the big number "40 mi ·
  //      17 mph" over "about 2 h 21 m"), How long on a run (Distance: the miles wheel in tenths and the Pace wheel, "/mi"), How long in
  //      metric (km, km/h), and at 200% text, where a pair of wheels cannot sit side by side, the two stacked, each in its own box with its
  //      own band (the Time pair at 390 px, the Distance pair at 320 px), the sheet scrolled to its end so both bands show
  { name: 'plan-ticket-distance', needs: N93, go: async p => {
    await howPane(p, 'distance'); await closePlanSheet(p);
    await until(p, () => { const s = document.getElementById('howS'); return !!s && !s.hidden && /^about /.test(s.textContent); }); await settle(p);
  } },
  { name: 'plan-how-run', needs: N93, go: async p => { await sport(p, 'run'); await howPane(p, 'distance'); } },
  { name: 'plan-how-metric', needs: N93, ...METRIC, go: p => howPane(p, 'distance') },
  ...[['time', 390], ['distance', 320]].map(([m, w]) => ({ name: 'plan-how-' + m + '-stacked', needs: N93, width: w, scale: 2, go: async p => {
    await howPane(p, m);
    await p.evaluate(() => { const sh = document.querySelector('#planSheet .plan-sheet'); sh.scrollTop = sh.scrollHeight; }); await settle(p);
  } })),
  { name: 'plan-upcoming', ...J, go: async p => { await shown(p, '#upcSec'); await toY(p, '#upcSec'); } },
  // ---- Plan after a fresh Crunch, scrolled through the results (weather, packing, why hour by hour, ride totals, closet, details)
  resultsAt('plan-results-weather', '#rWeather'),
  resultsAt('plan-results-packing', '#rNut'),
  resultsAt('plan-results-hourly', '#rWhy'),
  resultsAt('plan-results-totals', '#rRide'),
  resultsAt('plan-results-closet', '#rWearCard'),
  resultsAt('plan-results-details', '#rDetails', async p => {
    await p.click('#rDetails > .v-fold-h');
    for (const id of ['rMathDetails', 'rDetWx', 'rDetWhy']) await p.evaluate(id => { document.getElementById(id).open = true; }, id);
  }),
  { name: 'plan-adjust', go: async p => { await crunch(p); await toY(p, '#rRide'); await p.click('#topAdjBtn'); await isOpen(p, '#planSheet'); await settle(p); } },
  { name: 'plan-saved', go: async p => { await crunch(p); await p.click('#journalBtn'); await shown(p, '#planSaved'); await settle(p); } },
  // ---- run mode (the sport switched to Run), before and after Crunch
  { name: 'run-before', go: p => sport(p, 'run') },
  { name: 'run-aid', go: async p => { await sport(p, 'run'); await p.click('#aidRowBtn'); await until(p, () => !!document.querySelector('.modal.open, .rf-modal:not([hidden])')); await settle(p); } },
  { name: 'run-results', go: async p => { await sport(p, 'run'); await crunch(p); } },
  { name: 'run-results-end', go: async p => { await sport(p, 'run'); await crunch(p); await scrollEnd(p); } },
  // ---- item 98: fred in the weather box (skipped on a page without him), each sky and a clear night, on the ride and on the run
  ...WX98.flatMap(k => [wxFred(k, false), wxFred(k, true)]),
  // ---- Journal: the home, the compact bar, New entry, each list, an entry, a note, the note editor, the check-in
  { name: 'journal-home', ...J, go: p => tab(p, 'journal') },
  { name: 'journal-compact-bar', ...J, go: async p => { await tab(p, 'journal'); await p.evaluate(() => window.scrollTo(0, 320)); await until(p, () => document.getElementById('jFold').classList.contains('on')); await settle(p); } },
  { name: 'journal-new-entry', ...J, go: jNew },
  ...['all', 'planned', 'check', 'rides', 'runs', 'notes', 'inj', 'noticed'].map(k => ({ name: 'journal-list-' + k, ...J, go: p => jList(p, k) })),
  { name: 'journal-entry-open', ...J, go: async p => { await jList(p, 'rides'); await p.click('#journalList .jrow[data-jst=done] .jtog'); await shown(p, '#journalList .jrow.open .jdet'); await toY(p, '#journalList .jrow.open'); } },
  { name: 'journal-planned-open', ...J, go: async p => { await jList(p, 'planned'); await p.click('#journalList .jrow .jtog'); await shown(p, '#journalList .jrow.open .jdet'); await toY(p, '#journalList .jrow.open'); } },
  { name: 'journal-note-open', ...J, go: async p => { await jList(p, 'notes'); await p.click('#journalList [data-note-open]'); await shown(p, '#noteView'); await settle(p); } },
  { name: 'journal-note-editor', ...J, go: async p => { await jNew(p); await p.click('#jNew [data-jne=note]'); await shown(p, '#noteEd'); await settle(p); } },
  { name: 'journal-injury-editor', ...J, go: async p => { await jNew(p); await p.click('#jNew [data-jne=injury]'); await shown(p, '#noteEd'); await settle(p); } },
  { name: 'journal-checkin', ...J, go: async p => { await jList(p, 'check'); await p.click('#journalList [data-jcheck]'); await isOpen(p, '#jModal'); await settle(p); } },
  // ---- Journal, item 91 (your own header photo; skipped on a page without the camera): the Header sheet before any photo and with one
  //      (Remove photo shows), Move and zoom, the home in each photo look (Stripes is journal-home) and the compact bar over the photo.
  //      Remove photo asks with the browser's own confirm(), which is not part of the page, so it has no screen.
  { name: 'journal-header', ...J, needs: '#jhCam', go: jHdr },
  { name: 'journal-header-photo', ...J, needs: '#jhCam', go: (p, o) => jPhoto(p, o) },
  { name: 'journal-header-move', ...J, needs: '#jhCam', go: async (p, o) => {
    await jPhoto(p, o); await p.click('#jhpMoveBtn'); await isOpen(p, '#jHdrMove');
    await until(p, () => { const i = document.querySelector('#jhpStage img'); return !!i && i.complete && i.naturalWidth > 0; }); await settle(p);
  } },
  { name: 'journal-home-photo', ...J, needs: '#jhCam', go: async (p, o) => { await jPhoto(p, o, 'photo'); await jHdrDone(p); } },
  { name: 'journal-home-photo-stripes', ...J, needs: '#jhCam', go: async (p, o) => { await jPhoto(p, o, 'photo-stripes'); await jHdrDone(p); } },
  { name: 'journal-compact-bar-photo', ...J, needs: '#jhCam', go: async (p, o) => { await jPhoto(p, o, 'photo'); await jHdrDone(p); await jCompact(p); } },
  // ---- Journal, item 92 (weigh-ins and deficits; journal-new-entry shows its 8 tiles): the Weigh-in sheet new, with its day line tapped
  //      (the Date and Clock time fields) and editing one (its Delete row), the home's Weight row, the Weight list (month boxes), All
  //      entries at the newest weigh-in (its "−x total" pill) and at the current deficit's "Deficit started" (the finished one's "Deficit
  //      ended" under it), the Weigh-in sheet in kg
  { name: 'journal-weigh-in', ...JW, go: jWeigh },
  { name: 'journal-weigh-in-date', ...JW, go: async p => { await jWeigh(p); await p.click('#wghWhen'); await shown(p, '#wghWhenEd'); await settle(p); } },
  { name: 'journal-weigh-in-edit', ...JW, go: jWeighEdit },
  { name: 'journal-home-weight', ...JW, go: async p => { await tab(p, 'journal'); await toY(p, '#jGroups [data-jh-open=weight]', 160); } },
  { name: 'journal-list-weight', ...JW, go: p => jList(p, 'weight') },
  { name: 'journal-list-all-weight', ...JW, go: async p => { await jList(p, 'all'); await toY(p, '#journalList li:has(.jw-tot)', 120); } },
  { name: 'journal-list-all-deficit', ...JW, go: async p => { await jList(p, 'all'); await toY(p, '#journalList li.jdr', 60); } },
  { name: 'journal-weigh-in-metric', ...JW, ...METRIC, go: jWeigh },
  // ---- Volume (signed in, imported training): the season card, the six tiles and one open, weeks, hours per year, months, month by month
  { name: 'volume-season', ...V, go: p => tab(p, 'volume') },
  { name: 'volume-tile-open', ...V, go: async p => { await tab(p, 'volume'); await p.click('#volRoot .vol-six .vsq'); await until(p, () => !!document.querySelector('#volRoot .vol-six .vsq.open')); await settle(p); } },
  { name: 'volume-weeks', ...V, go: async p => { await tab(p, 'volume'); await toY(p, '#volWk'); } },
  { name: 'volume-years', ...V, go: async p => { await tab(p, 'volume'); await toY(p, '#volRoot [data-vb=volYears]'); } },
  { name: 'volume-months', ...V, go: async p => { await tab(p, 'volume'); await toY(p, '#volRoot [data-vb=volMonths]'); } },
  { name: 'volume-month-list', ...V, go: async p => { await tab(p, 'volume'); await toY(p, '#volRoot [data-vb=mlist]'); } },
  { name: 'volume-view', ...V, go: async p => { await tab(p, 'volume'); await toY(p, '#volView'); } },
  // ---- Volume, item 92 (signed in; skipped on a page without the Weigh-in tile): a current deficit's lime card above the season card on a
  //      reminder day with no weigh-in yet (its Weigh in button), the same in kg, the View box's Deficit row, the hours-per-week chart with
  //      the deficit band and the weight line, the Deficit sheet planning a new one (only a finished deficit: "+ Plan a deficit") and a
  //      current one scrolled to End deficit
  { name: 'volume-deficit', ...VW, go: async p => { await tab(p, 'volume'); await shown(p, '#volRoot .dfc-weigh'); await settle(p); } },
  { name: 'volume-deficit-metric', ...VW, ...METRIC, go: async p => { await tab(p, 'volume'); await shown(p, '#volRoot .dfc-weigh'); await settle(p); } },
  { name: 'volume-view-deficit', ...VW, go: async p => { await tab(p, 'volume'); await toY(p, '#volView'); } },
  { name: 'volume-weeks-deficit', ...VW, go: async p => { await tab(p, 'volume'); await toY(p, '#volWk'); } },
  { name: 'deficit-sheet-new', ...VW, seed: ['volume', 'journal', 'weights-done'], go: p => volDeficit(p) },
  { name: 'deficit-sheet-current', ...VW, go: p => volDeficit(p, true) },
  // ---- Races: the page, the list, a race, the table, Log a race
  { name: 'races-home', seed: 'races', go: p => tab(p, 'races') },
  { name: 'races-list', seed: 'races', go: async p => { await tab(p, 'races'); await toY(p, '#raceListCard'); } },
  { name: 'race-detail', seed: 'races', go: async p => { await tab(p, 'races'); await toY(p, '#raceListCard'); await p.click('#raceList [data-race-open="kitr7"]'); await settle(p, 400); } },
  { name: 'races-table', seed: 'races', go: async p => { await tab(p, 'races'); await p.click('#view-races [data-rt-open]:visible'); await settle(p, 400); } },
  { name: 'race-log', seed: 'races', go: async p => { await tab(p, 'races'); await p.click('#raceLogBtn'); await settle(p, 400); } },
  // ---- News (the repo's news fixture through the app's own hook; its clock: Thu Oct 1, so a race weekend is coming and results are fresh)
  ...['racing', 'commentary', 'other'].map(t => ({ name: 'news-' + t, now: NEWS_NOW, go: async p => { await newsDoc(p); await tab(p, 'news'); await p.click('#nwTab-' + t); await settle(p); } })),
  { name: 'news-race', now: NEWS_NOW, go: async p => { await newsDoc(p); await tab(p, 'news'); await p.click('#nwP-racing [data-nw-race]:visible'); await shown(p, '#nwPage'); await settle(p); } },
  // ---- Settings: each group (top, Gear, the end; the Running side) and the sheets
  { name: 'settings-top', go: settings },
  { name: 'settings-gear', go: async p => { await settings(p); await toY(p, '#view-profile .sg-gear'); } },
  { name: 'settings-end', go: async p => { await settings(p); await scrollEnd(p); } },
  // item 97: Settings › fred world (Animate the world; items 100 and 101 add their switches here), scrolled to, on the Cycling side and
  // on the Running side (the sport toggle on Running: Settings has no graphite, the run theme colours Plan only, so the two look alike);
  // desktop-settings-fw (below) is the same group on the computer layout
  { name: 'settings-fw', needs: '#prowBtn-worldmotion', go: async p => { await settings(p); await toY(p, '#view-profile .sg-fw'); } },
  { name: 'settings-fw-run', needs: '#prowBtn-worldmotion', go: async p => { await settings(p); await p.click('#setSport [data-set-sport=run]'); await settle(p); await toY(p, '#view-profile .sg-fw'); } },
  { name: 'settings-running', go: async p => { await settings(p); await p.click('#setSport [data-set-sport=run]'); await settle(p); } },
  sheetScreen('carbs'), sheetScreen('sweat'), sheetScreen('fluidlim'), sheetScreen('gels'), sheetScreen('products'),
  { name: 'settings-product-edit', go: async p => { await setSheet(p, 'products'); await p.click('#setSheet [data-edit=gel][data-id=tA-gel]'); await isOpen(p, '#prodModal'); await settle(p); } },
  sheetScreen('bikes'),
  { name: 'settings-bike', go: async p => { await setSheet(p, 'bikes'); await p.click('#bikeList [data-bike-ed=tri] > summary'); await until(p, () => document.querySelector('#bikeList [data-bike-ed=tri]').open); await settle(p); } },
  sheetScreen('bottles'), sheetScreen('closet'),
  { name: 'settings-stack', go: async p => { await settings(p); await p.click('#prowBtn-stack'); await isOpen(p, '#setSheet'); await settle(p); } },
  sheetScreen('profile'),
  // item 92: Profile › Weight from the newest weigh-in (176.9 lb, "From your weigh-in on Oct 26"), the sheet scrolled to it
  sheetScreen('profile', { name: 'settings-profile-weigh-in', seed: 'weights', needs: N92, go: async p => {
    await setSheet(p, 'profile'); await p.evaluate(() => document.getElementById('pWeight').scrollIntoView({ block: 'center' })); await settle(p); } }),
  { name: 'settings-advanced', go: async p => { await settings(p); await p.click('#prowBtn-advanced'); await isOpen(p, '#setSheet'); await settle(p); } },
  { name: 'settings-news-sports', go: async p => { await settings(p); await p.click('#prowBtn-mysports'); await isOpen(p, '#nwSportsModal'); await settle(p); } },
  sheetScreen('account'),
  { name: 'settings-run-carry', go: async p => { await settings(p); await p.click('#setSport [data-set-sport=run]'); await p.click('#prowBtn-runcarry'); await isOpen(p, '#setSheet'); await settle(p); } },
  sheetScreen('account', { name: 'settings-account-signed-in', ...V }),
  sheetScreen('strava', { name: 'settings-strava', ...V }),
  sheetScreen('training', { name: 'settings-training', ...V }),
  // ---- the science and privacy pages
  { name: 'science', go: async p => { await p.click('#view-plan [data-science]'); await until(p, () => document.getElementById('view-science').classList.contains('active')); await settle(p); } },
  { name: 'science-belief', go: async p => { await p.click('#view-plan [data-science]'); await until(p, () => document.getElementById('view-science').classList.contains('active')); await p.click('#sci-caps > summary'); await toY(p, '#sci-caps'); } },
  { name: 'privacy', cloud: true, go: async p => { await p.click('#view-plan [data-privacy]'); await until(p, () => document.getElementById('view-privacy').classList.contains('active')); await settle(p); } },
  // ---- the computer layout (1280 x 800): Plan after Crunch, a Journal list with its pane, Volume, Settings at the fred world group
  { name: 'desktop-plan', ...DESK, ...J, go: p => crunch(p) },
  { name: 'desktop-journal', ...DESK, ...J, go: p => jList(p, 'rides') },
  { name: 'desktop-volume', ...DESK, ...V, go: p => tab(p, 'volume') },
  // item 98: fred on the computer layout, top right of the ride's weather box as on a phone, in the rain (the widest look). At 1280 px the
  // results column gives the box 276 px, under his 339 px cut (desktop-plan shows none); at 1440 x 900 it is 436 px (the sub-line beside
  // the square, its room kept)
  { name: 'desktop-wx-fred', width: 1440, height: 900, needs: N98, query: '?sky=rain', go: async p => { await crunch(p); await toY(p, '#rWeather');
    await until(p, () => { const f = document.querySelector('#rWeather>.rwx-fred'); return !!f && !!f.querySelector('svg') && getComputedStyle(f).display !== 'none'; }); } },
  // item 98 (kit step): the run's box on the computer layout, where no other screen shows fred: at 1280 x 800 the run's results give #runWx
  // 360 px (over the cut: he shows, graphite), in fog (his cap lamp's beam reaches furthest toward the reading, under its words). At
  // 150%/200% text (layout's other passes) a 1280 px window is not the computer layout and the cut grows with the text: the screen then
  // waits only for his drawing, as the phone ones do
  { name: 'desktop-wx-fred-run', ...DESK, needs: N98, query: '?sky=fog', go: async p => { await sport(p, 'run'); await crunch(p); await toY(p, '#runWx');
    await until(p, () => { const f = document.querySelector('#runWx>.rwx-fred'); return !!f && !!f.querySelector('svg') && (!document.documentElement.classList.contains('dk') || getComputedStyle(f).display !== 'none'); }); } },
  // item 97: Settings on the computer layout (html.dk.dk-set: the settings list in the left column of a two-column grid, sheets in a
  // pane beside it), scrolled to the fred world group. The header's account buttons are hidden at this width, so the way in is the
  // sidebar's account button (#sbAcct, "Not signed in · Settings"). At 150%/200% text (layout's other passes) a 1280 px window is not
  // the computer layout (q22: 1100 px at the default text size), the sidebar is gone and the header's button opens Settings
  { name: 'desktop-settings-fw', ...DESK, needs: '#prowBtn-worldmotion', go: async p => {
    await p.click('#sbAcct:visible, #syncHdrIn:visible, #syncHdr:visible');
    await until(p, () => document.getElementById('view-profile').classList.contains('active')); await settle(p); await toY(p, '#view-profile .sg-fw'); } },
  // item 99: Your rider. The sheet: not built (the bundle's default rider, three folded summaries), built (RIDER99) and folded, and each
  // group open (Kit with More colours), on a phone and on the computer layout (the sheet is the pane beside the list there; opened from
  // the sidebar's account button, or the header's at 150%/200% text, as desktop-settings-fw)
  sheetScreen('rider', { needs: N99 }),
  sheetScreen('rider', { name: 'settings-rider-built', needs: N99, settings: { rider: RIDER99 } }),
  sheetScreen('rider', { name: 'settings-rider-look', needs: N99, settings: { rider: RIDER99 }, go: async p => { await setSheet(p, 'rider'); await riderGroup(p, 'look'); } }),
  sheetScreen('rider', { name: 'settings-rider-gear', needs: N99, settings: { rider: RIDER99 }, go: async p => { await setSheet(p, 'rider'); await riderGroup(p, 'gear'); } }),
  sheetScreen('rider', { name: 'settings-rider-kit', needs: N99, settings: { rider: RIDER99 }, go: async p => { await setSheet(p, 'rider'); await riderGroup(p, 'kit', true); } }),
  // a search for it with Settings on Running: the row is on the Cycling side, so the line says no Running setting matches and its button
  // names the row there (.set-none-sw: the audits see the line and the button)
  { name: 'settings-running-search-rider', needs: N99, go: async p => { await settings(p); await p.click('#setSport [data-set-sport=run]'); await settle(p);
    await p.fill('#setSearch', 'rider'); await shown(p, '#setNoMatch .set-none-sw'); await settle(p); } },
  { name: 'desktop-settings-rider', ...DESK, needs: N99, settings: { rider: RIDER99 }, go: async p => {
    await p.click('#sbAcct:visible, #syncHdrIn:visible, #syncHdr:visible');
    await until(p, () => document.getElementById('view-profile').classList.contains('active')); await settle(p);
    await p.click('#prowBtn-rider'); await isOpen(p, '#setSheet'); await riderGroup(p, 'kit', true); } },
  // the avatars once a rider is built, signed in (the cloud page): the header's circle (32 px) on a phone, and on the computer layout
  // the sidebar's #sbAv (30 px; at 150%/200% text, the header's circle again)
  { name: 'plan-avatar-rider', needs: N99, cloud: true, settings: { rider: RIDER99 }, go: async p => { await until(p, () => !!document.querySelector('#syncHdr .hav.av-on svg') || !!document.querySelector('#sbAv.av-on svg')); } },
  { name: 'desktop-avatar-rider', ...DESK, needs: N99, cloud: true, settings: { rider: RIDER99 }, go: async p => {
    await until(p, () => !!document.querySelector('html.dk #sbAv.av-on svg') || (!document.documentElement.classList.contains('dk') && !!document.querySelector('#syncHdr .hav.av-on svg'))); } },
  // the Closet card's strip: a hot, a mild, a cold, a freezing and a wet ride (the starter closet; the default rider on the hot, mild and
  // freezing rides, RIDER99 on the cold and wet), a freezing ride with every catalog item in the closet, and the computer layout (1440
  // x 900, a wet ride, RIDER99). The run has no Closet card
  closetRider('plan-closet-rider-hot', { lo: 92, hi: 99 }),
  closetRider('plan-closet-rider-mild', { lo: 59, hi: 63 }),
  closetRider('plan-closet-rider-cold', { lo: 40, hi: 44 }, { screen: { settings: { rider: RIDER99 } } }),
  closetRider('plan-closet-rider-freezing', { lo: 24, hi: 29 }),
  closetRider('plan-closet-rider-wet', { lo: 53, hi: 57, rain: 80 }, { screen: { settings: { rider: RIDER99 } } }),
  closetRider('plan-closet-rider-full', { lo: 24, hi: 29 }, { screen: { seed: 'closet-full' } }),
  closetRider('desktop-closet-rider', { lo: 43, hi: 47, rain: 80 }, { screen: { width: 1440, height: 900, settings: { rider: RIDER99 } } }),
  // item 100: the Plan's sky box (needs #planSky) between the ride ticket and Settings, before Crunch: the forecast's sky with fred dressed
  // for it and the line time · place · temperature, in a sunny, a wet and a snowy sky (?sky=, item 87's QA query) and on a clear night (the
  // ride at 8 pm: no sky, fred in his vest); with no forecast (the lookup answered by nothing), with no place the lookup can find (its place
  // search finds nothing) and offline (the page told it is offline before the Plan opens again): fred in his cap, no sky, no number; and on
  // the run's graphite (rain). Each waits for the box's state (data-wx) and fred's drawing
  ...[['sun', '?sky=sun'], ['rain', '?sky=rain'], ['snow', '?sky=snow'], ['night', '']].map(([k, q]) => ({ name: 'plan-sky-' + k, needs: N100, query: q, go: async p => {
    if (k === 'night') await setStart(p, '20:00'); await skyBox(p, 'live', k === 'night' ? 'night' : k); } })),
  { name: 'plan-sky-none', needs: N100, forecast: false, go: p => skyBox(p, 'none', 'clouds') },
  { name: 'plan-sky-noplace', needs: N100, route: (r, u) => u.startsWith('https://geocoding-api.open-meteo.com/v1/search') ? r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"results":[]}' }) : null, go: p => skyBox(p, 'none', 'clouds') },
  { name: 'plan-sky-offline', needs: N100, forecast: false, go: async (p, o) => { await o.ctx.setOffline(true); await tab(p, 'journal'); await tab(p, 'plan'); await skyBox(p, 'none', 'clouds'); } },
  { name: 'plan-sky-run', needs: N100, query: '?sky=rain', go: async p => { await sport(p, 'run'); await skyBox(p, 'live', 'rain'); } },
  // the line at 320 px with 200% text (kit step): four rows, the number under fred over the box's lower sky, which no 100% screen shows
  // (contrast and motion see a screen at its own text size only), on the ride and on the run's graphite, rain
  { name: 'plan-sky-rain-320-200', needs: N100, width: 320, height: 568, scale: 2, query: '?sky=rain', go: p => skyBox(p, 'live', 'rain') },
  { name: 'plan-sky-run-320-200', needs: N100, width: 320, height: 568, scale: 2, query: '?sky=rain', go: async p => { await sport(p, 'run'); await skyBox(p, 'live', 'rain'); } },
  // the crew (needs #planCrew): the Plan scrolled to its end, the five after the footer above the tab bar, names off and on (Settings ›
  // fred world › Show their names; the layout audit sees each at 320 / 375 / 390 / 430 px and 100 / 150 / 200% text); names on at 320 px
  // with 200% text (the row wraps) and 430 px with 150% for the contrast and motion audits too
  { name: 'plan-crew', needs: N100C, go: p => crewEnd(p) },
  { name: 'plan-crew-names', needs: N100C, settings: { crewNames: true }, go: p => crewEnd(p) },
  { name: 'plan-crew-names-320-200', needs: N100C, width: 320, height: 568, scale: 2, settings: { crewNames: true }, go: p => crewEnd(p) },
  { name: 'plan-crew-names-430-150', needs: N100C, width: 430, height: 932, scale: 1.5, settings: { crewNames: true }, go: p => crewEnd(p) },
  // the computer layout: the box under the ticket in the Plan-a-ride column; then a Crunch puts Results beside it and the box is out (at
  // 150% / 200% text a 1280 px window is the phone layout: there the box goes after Crunch too)
  { name: 'desktop-plan-sky', ...DESK, needs: N100, query: '?sky=sun', go: p => skyBox(p, 'live', 'sun') },
  { name: 'desktop-plan-sky-results', ...DESK, needs: N100, query: '?sky=sun', go: async p => { await skyBox(p, 'live', 'sun'); await crunch(p);
    await until(p, () => document.getElementById('planSky').hidden); } },
  // item 101: the holiday looks (needs #prowBtn-holidaylooks, Settings › fred world › Holiday looks: not on item 100's page or main). The
  // clock is fixed on the day (each screen's own now, local Los Angeles): fred wears the look wherever he appears, the sky stays the
  // forecast's (?sky=), and the line naming the day sits beside him in the box and under him on the card. A care holiday (Diwali) in the
  // box and on the card; the birthday (settings.birthday) in the box and on the card; race day (the races seed's 2026-06-07 race) on the
  // run's graphite, box and card; Halloween in the box and on the card; the winter holidays in snow, on the card and with no forecast (the
  // cap's place); Memorial Day (the quiet line); a clear night (Lunar New Year at 8 pm: no sky, fred still); Hanukkah and Eid (on the run)
  // at 320 px with 200% text (the line wraps under fred); and the computer layout, the box (1280 x 800) and then Results beside it (1440 x
  // 900: at 1280 px the card's column is too narrow for fred, item 98's cut, so the look and its line show from 1440 px)
  ...[['diwali', '2026-11-08T09:00:00-08:00', '?sky=sun', {}], ['birthday', NOW, '?sky=rain', { settings: { birthday: '1984-10-29' } }], ['halloween', '2026-10-31T10:00:00-07:00', '?sky=rain', {}],
    ['race-day', '2026-06-07T06:00:00-07:00', '?sky=sun', { seed: 'races', run: true }], ['winter', '2026-12-24T10:00:00-08:00', '?sky=snow', {}]].flatMap(([k, now, q, o]) => {
    const base = Object.assign({ needs: N101, now, query: q }, o.settings ? { settings: o.settings } : {}, o.seed ? { seed: o.seed } : {}), pre = o.run ? p => sport(p, 'run') : async () => {};
    return [Object.assign({ name: 'plan-hol-' + k + (o.run ? '-run' : ''), go: async p => { await pre(p); await holBox(p, k); } }, base),
      Object.assign({ name: 'plan-hol-' + k + (o.run ? '-run' : '') + '-card', go: async p => { await pre(p); await holBox(p, k); await holCard(p, o.run ? '#runWx' : '#rWeather', k); } }, base)]; }),
  { name: 'plan-hol-winter-none', needs: N101, now: '2026-12-24T10:00:00-08:00', forecast: false, go: p => holBox(p, 'winter', 'none') },
  { name: 'plan-hol-memorial-day', needs: N101, now: '2026-05-25T07:00:00-07:00', query: '?sky=sun', go: p => holBox(p, 'memorial-day') },
  { name: 'plan-hol-lunar-new-year-night', needs: N101, now: '2027-02-06T10:00:00-08:00', go: async p => { await setStart(p, '20:00'); await holBox(p, 'lunar-new-year'); } },
  // (kit step) the card where the line has no place at fred's feet (build check round 2: the big temperatures wrap below his feet and
  // "Happy Lunar New Year", its name whole, does not fit beside them): the line right under the temperatures, the sub-line moved down
  // under it (the band, --hol-band on .rwx-sub); at 375 and 390 px with 100% text and 430 px with 150% (q101's FALL). The five card
  // screens above never show the band at any size the audits open
  { name: 'plan-hol-lunar-new-year-card', needs: N101, now: '2027-02-06T10:00:00-08:00', query: '?sky=sun', go: async p => { await holBox(p, 'lunar-new-year'); await holCard(p, '#rWeather', 'lunar-new-year'); } },
  { name: 'plan-hol-hanukkah-320-200', needs: N101, width: 320, height: 568, scale: 2, now: '2026-12-06T10:00:00-08:00', query: '?sky=snow', go: p => holBox(p, 'hanukkah') },
  { name: 'plan-hol-eid-run-320-200', needs: N101, width: 320, height: 568, scale: 2, now: '2027-03-09T10:00:00-08:00', query: '?sky=rain', go: async p => { await sport(p, 'run'); await holBox(p, 'eid'); } },
  { name: 'desktop-plan-hol', ...DESK, needs: N101, now: '2026-11-08T09:00:00-08:00', query: '?sky=sun', go: p => holBox(p, 'diwali') },
  { name: 'desktop-plan-hol-results', width: 1440, height: 900, needs: N101, now: '2026-11-08T09:00:00-08:00', query: '?sky=sun', go: async p => { await holBox(p, 'diwali'); await holCard(p, '#rWeather', 'diwali'); } },
  // item 102: KOM Kitty season in the front-page box (needs the season line's rule, N102: skipped on item 101's page and on main), each with
  // its own clock (local Los Angeles), Reduce Motion on as every kit screen (so each is the still pose: fred on his bike with Kitty behind
  // in the chase; Kitty in fred's place and fred peeking from the box's bottom edge in the takeover); Jan 3 2027 the chase, Feb 2 2027 the
  // takeover; the takeover on a care holiday (Lunar New Year, Feb 6 2027: fred peeks in its look, its line beside the season's) and on the
  // birthday (settings.birthday), the chase on the birthday (his party hat on the bike); Valentine's Day (Kitty's tier over it: no
  // Valentine's look in the box or, after Crunch, on the card, which keeps the weather look); both phases on the run's graphite; at 320 px
  // with 200% text; with Animate the world off (settings.worldMotion false: the still pose by the switch); the computer layout's box
  ...[['chase', '2027-01-03T10:00:00-08:00', 'sun', {}], ['takeover', '2027-02-02T10:00:00-08:00', 'sun', {}], ['takeover-lunar-new-year', '2027-02-06T10:00:00-08:00', 'clouds', { look: 'lunar-new-year' }],
    ['takeover-birthday', '2027-02-02T10:00:00-08:00', 'rain', { look: 'birthday', settings: { birthday: '1984-02-02' } }], ['chase-birthday', '2027-01-03T10:00:00-08:00', 'snow', { look: 'birthday', settings: { birthday: '1984-01-03' } }],
    ['takeover-valentines', '2027-02-14T10:00:00-08:00', 'sun', {}], ['chase-run', '2027-01-03T10:00:00-08:00', 'rain', { run: true }], ['takeover-run', '2027-02-02T10:00:00-08:00', 'rain', { run: true }],
    ['chase-320-200', '2027-01-03T10:00:00-08:00', 'sun', { w: 320 }], ['takeover-320-200', '2027-02-02T10:00:00-08:00', 'rain', { w: 320 }],
    ['chase-still', '2027-01-03T10:00:00-08:00', 'sun', { settings: { worldMotion: false } }]].map(([k, now, sky, o]) => Object.assign({ name: 'plan-kom-' + k, needs: N102, now, query: '?sky=' + sky,
    go: async p => { if (o.run) await sport(p, 'run'); await komBox(p, k.split('-')[0], o.look || ''); } }, o.settings ? { settings: o.settings } : {}, o.w ? { width: 320, height: 568, scale: 2 } : {})),
  { name: 'plan-kom-takeover-valentines-card', needs: N102, now: '2027-02-14T10:00:00-08:00', query: '?sky=sun', go: async p => { await komBox(p, 'takeover'); await crunch(p);
    await until(p, () => { const W = document.getElementById('rWeather'); return !!W && !W.dataset.look && !!W.querySelector(':scope>.rwx-fred:not(.rwx-out) svg') && !W.querySelector('.rwx-hol'); }, null, 20000); await toY(p, '#rWeather'); } },
  // (kit step) the decided limit of review round 3: at 320 px with 200% text a place of several words adds rows to item 100's line beside
  // Kitty, and with a day line the takeover runs past the screen by those rows (for Mark; q102 fit bounds it). The place set as q102 sets it
  // (Where: #wxLoc, the kit's place search answers any name), the box back in the takeover with the new place in item 100's line
  { name: 'plan-kom-takeover-lunar-new-year-place-320-200', needs: N102, width: 320, height: 568, scale: 2, now: '2027-02-06T10:00:00-08:00', query: '?sky=clouds', go: async p => {
    await komBox(p, 'takeover', 'lunar-new-year'); await planSheet(p, 'where');
    await p.fill('#wxLoc', 'Rancho Santa Margarita, CA'); await p.dispatchEvent('#wxLoc', 'change'); await p.waitForTimeout(300); await p.keyboard.press('Escape').catch(() => {});
    if (await p.evaluate(() => document.getElementById('planSheet').classList.contains('open'))) await closePlanSheet(p);
    await until(p, () => ((document.getElementById('planSkyL') || {}).textContent || '').includes('Margarita'), null, 15000); await komBox(p, 'takeover', 'lunar-new-year'); } },
  { name: 'desktop-plan-kom-chase', ...DESK, needs: N102, now: '2027-01-03T10:00:00-08:00', query: '?sky=sun', go: p => komBox(p, 'chase') },
  { name: 'desktop-plan-kom-takeover', ...DESK, needs: N102, now: '2027-02-02T10:00:00-08:00', query: '?sky=sun', go: p => komBox(p, 'takeover') },
  // item 103: the World header on the Journal home (still under Reduce Motion, as every kit screen: its still pose), each sky that matters
  // (sun, the heat's hot sun, low clouds, fog over the art, rain, snow, a clear night, the day sky with no forecast saved today); on the run's
  // side (the Journal has no graphite: the run's theme is Plan's only); 320 px with 200% text; winter (Dec 24, the scene's holiday dress and
  // the day's line), also at 320 x 568 with 200% text (the band shortened to its floor); Animate the world off (the still pose by the switch); the Header sheet with the World chosen (four looks); the compact
  // bar over the World (item 90's stripes); the computer layout (the sky across the timeline column, the crew at its right end)
  ...WX103.map(k => ({ name: 'journal-world-' + k, ...W103(k), go: p => world103(p, k) })),
  { name: 'journal-world-run', ...W103('rain'), go: async p => { await sport(p, 'run'); await world103(p, 'rain'); } },
  { name: 'journal-world-320-200', ...W103('sun'), width: 320, height: 568, scale: 2, go: p => world103(p, 'sun') },
  { name: 'journal-world-winter', ...W103('snow', { now: '2026-12-24T10:00:00-08:00', date: '2026-12-24' }), go: p => world103(p, 'snow', 'Happy holidays') },
  { name: 'journal-world-winter-320-200', ...W103('snow', { now: '2026-12-24T10:00:00-08:00', date: '2026-12-24' }), width: 320, height: 568, scale: 2, go: p => world103(p, 'snow', 'Happy holidays') }, /* (kit step: the band at its 100 px floor, the title and the day's line dropped under the buttons, 40 px of the first row shown: build check round 2's (3), review round 7) */
  { name: 'journal-world-motion-off', ...W103('sun', { settings: { worldMotion: false } }), go: p => world103(p, 'sun') },
  { name: 'journal-world-sheet', ...W103('sun'), go: async p => { await world103(p, 'sun'); await p.click('#jhCam'); await isOpen(p, '#jHdr'); await settle(p); } },
  { name: 'journal-world-compact-bar', ...W103('sun'), go: async p => { await world103(p, 'sun'); await jCompact(p, 250); } }, /* (250: the compact bar whole, the World's foot still under it and moving, the pose rounds 1-5 measured; item 103's review round 6 gave the World its own scroll room, so 320 now folds it wholly above the bar and nothing of it runs, as q103's fold and motion check) */
  { name: 'desktop-journal-world', ...DESK, ...W103('sun'), go: p => world103(p, 'sun') },
  // item 104: the race site on the detail's hero: a new PR (fresh: it plays; the still pose here), a new place 1-3 without a PR, the still pose
  // after it played, the run's side (the detail has no graphite: the same site), 320 px with 200% text, Reduce Motion (the kit's own),
  // Animate the world off, Show the crew off (the rider and fred), the computer layout (the 760 px
  // dialog: four crew), and signed in with a built rider after a Crunch (the avatars and Plan's art: parked while the site shows); from the
  // kit step the longest banner (wrapped inside the beam less 30 px a side; layout walks it at every width and text size, 320 px / 200% too).
  // A race opened from a race to come's detail (Last time here, Open that race: review round 7) has no screen of its own: it lands on the
  // same detail as race-win-pr and desktop-race-win (the same scroll, site and figures; q104 once checks that path)
  { name: 'race-win-pr', ...W104(RW_FRESH), go: p => race104(p, 'kitr7', 4) },
  { name: 'race-win-place', ...W104(RW_FRESH), go: p => race104(p, 'kitr6', 4) },
  { name: 'race-win-still', ...W104(RW_DONE), go: p => race104(p, 'kitr7', 4) },
  { name: 'race-win-run', ...W104(RW_FRESH), go: async p => { await sport(p, 'run'); await race104(p, 'kitr7', 4); } },
  { name: 'race-win-320-200', ...W104(RW_FRESH), width: 320, height: 568, scale: 2, go: p => race104(p, 'kitr6', 4) },
  { name: 'race-win-motion-off', ...W104(RW_FRESH, { settings: { worldMotion: false } }), go: p => race104(p, 'kitr7', 4) },
  { name: 'race-win-crew-off', ...W104(RW_FRESH, { settings: { crewShow: false } }), go: p => race104(p, 'kitr7', 2) },
  { name: 'race-win-rider', ...W104(RW_FRESH, { cloud: true, settings: { rider: RIDER99 } }), go: async p => { await crunch(p); await race104(p, 'kitr7', 4); } },
  { name: 'race-win-long', ...W104(Object.assign({}, RW_FRESH, RACES_LONG)), go: p => race104(p, 'kitr9', 4) }, /* (kit step: the longest banner) */
  { name: 'desktop-race-win', ...DESK, ...W104(RW_FRESH), go: p => race104(p, 'kitr7', 6) },
  // item 105's screens: the Share button on a PR's detail, a place 1-3's, the run's side, 320 px / 200% and the computer layout
  { name: 'race-share-pr', ...W104(RW_DONE2, { needs: N105 }), go: p => share105(p, 'kitr7', 4) },
  { name: 'race-share-place', ...W104(RW_DONE2, { needs: N105 }), go: p => share105(p, 'kitr6', 4) },
  { name: 'race-share-run', ...W104(RW_DONE2, { needs: N105 }), go: async p => { await sport(p, 'run'); await share105(p, 'kitr7', 4); } },
  { name: 'race-share-320-200', ...W104(RW_DONE2, { needs: N105 }), width: 320, height: 568, scale: 2, go: p => share105(p, 'kitr6', 4) },
  { name: 'desktop-race-share', ...DESK, ...W104(RW_DONE2, { needs: N105 }), go: p => share105(p, 'kitr7', 6) },
];

// News reads data/news.json, which a page opened from disk cannot fetch; the app's own hook takes the repo's fixture instead
let NEWS = null;
async function newsDoc(p) {
  if (!NEWS) NEWS = JSON.parse(readFileSync(path.join(REPO, 'tests/fixtures/news.fixture.json'), 'utf8'));
  await p.evaluate(d => { window.__fredNewsDoc = d; }, NEWS);
}

/* ---------------------------------------------------------------- open a screen, walk them all */
const has = (p, n) => n.startsWith('css:') ? p.evaluate(t => [...document.styleSheets].some(ss => { try { return [...ss.cssRules].some(function f(r) { return (r.selectorText || '').includes(t) || [...(r.cssRules || [])].some(f); }); } catch (e) { return false; } }), n.slice(4)) : p.$(n).then(e => !!e);
// kit step clean run (item 102): the Mac's network drops out for about 0.5 s every 2 minutes, and a headless Chromium that is up then
// can miss its return and report offline (navigator.onLine false, no online event) until the next change, up to about 2 minutes (one
// run: launched at 16:46:14, offline for good; the layout audit's browser could not reach plan-sky-sun at 375 px / 200%: item 100's box
// shows no live forecast offline). Playwright's setOffline(false) does not shield a page from it. So a screen that could not be reached
// while its page reported offline, and that did not take itself offline (setOffline(true): plan-sky-offline), is opened once more when
// a new page in that browser reports online again (at most 180 s), with a 'net note' in the log. It must still be reached and pass every
// check as before.
export async function openScreen(page, s, o = {}) {
  const x = await openScreenOnce(page, s, o);
  if (!x.fail || x.wentOffline || !(await x.p.evaluate(() => navigator.onLine === false).catch(() => false))) return x;
  const why = x.fail, t0 = Date.now(); await x.close();
  const b = o.browser || await chromium.launch();
  let back = false;
  try { while (!back && Date.now() - t0 < 180000) { const c = await b.newContext(); try { const p = await c.newPage(); back = await p.evaluate(() => navigator.onLine); } catch (e) {} finally { await c.close().catch(() => {}); }
    if (!back) await new Promise(r => setTimeout(r, 2000)); } }
  finally { if (!o.browser) await b.close(); }
  console.log('  net note: ' + s.name + ' could not be reached while its page reported offline (' + why + '); ' + (back ? 'online again after ' + Math.round((Date.now() - t0) / 1000) + ' s' : 'still offline after 180 s') + ', opened once more');
  return openScreenOnce(page, s, o);
}
async function openScreenOnce(page, s, o = {}) {
  const seeded = await seedStorage(s, page, o), sset = seeded.__settings || {};
  delete seeded.__settings;
  const desk = s.width && s.width >= 1100;
  const x = await open(s.cloud ? cloudPage(page) : page, {
    width: desk ? s.width : o.width || s.width || 390, height: desk ? s.height || 800 : o.height || s.height || 844,
    scale: o.scale || s.scale, motion: o.motion, dpr: o.dpr, tz: o.tz, browser: o.browser, now: s.now || o.now || NOW,
    athlete: s.athlete === undefined ? 'A' : s.athlete, query: s.query || o.query,
    settings: Object.assign({}, sset, s.settings || {}, o.settings || {}),
    storage: Object.assign({}, s.cloud ? cloudStorage() : {}, seeded, s.storage || {}, o.storage || {}),
    route: routeFor(page, !!s.cloud, { forecast: s.forecast === false ? false : o.forecast, wx: s.wx || o.wx, route: o.route, first: s.route }),
  });
  x.screen = s; x.fail = null; x.skip = null; x.wentOffline = false;
  { const so = x.ctx.setOffline.bind(x.ctx); x.ctx.setOffline = v => { if (v) x.wentOffline = true; return so(v); }; } /* (a screen that takes itself offline) */
  if (s.needs && !(await has(x.p, s.needs))) { x.skip = 'needs ' + s.needs; return x; } /* (a screen this page does not have yet) */
  try { await s.go(x.p, x); await settle(x.p); }
  catch (e) { x.fail = String(e && e.message || e).split('\n')[0]; }
  return x;
}
const lacks = new Map(); /* page|selector -> true: the page has no such element (the screens that need it are skipped without opening) */
export async function run(each, o = {}) {
  const page = o.page || process.argv[2];
  if (!page) throw new Error('run: no page (pass {page} or the null.html path as the first argument)');
  const pick = !o.only ? () => true : typeof o.only === 'function' ? o.only : o.only instanceof RegExp ? s => o.only.test(s.name) : s => [].concat(o.only).includes(s.name);
  const b = o.browser || await chromium.launch(), out = [];
  try {
    for (const s of screens.filter(pick)) {
      const need = s.needs ? (s.cloud ? 'cloud|' : '') + path.resolve(page) + '|' + s.needs : null, skipped = () => console.log('  ' + s.name + ': skipped (needs ' + s.needs + ')');
      if (need && lacks.has(need)) { skipped(); continue; }
      if (o.log) console.log('  ... ' + s.name);
      let x;
      try { x = await openScreen(page, s, Object.assign({}, o, { browser: b })); }
      catch (e) { const r = { name: s.name, fail: 'open: ' + String(e && e.message || e).split('\n')[0], errors: [] }; out.push(r); if (each) await each(s, r); continue; }
      if (x.skip) { lacks.set(need, true); skipped(); await x.close(); continue; }
      try { if (each) await each(s, x); }
      finally { out.push({ name: s.name, fail: x.fail, errors: x.errors.slice() }); await x.close(); }
    }
  } finally { if (!o.browser) await b.close(); }
  return out;
}
