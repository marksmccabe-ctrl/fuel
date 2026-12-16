// node q102.test.mjs <null.html> [main null.html]   (cd into this folder first) -- item 102: KOM Kitty season.
// Every numbered point, QA line and decision (DECISIONS.md "Item 102", Build):
//   cache    sw.js CACHE = APP_BUILD, v126 or later; fred world v9 or later with FW.kitty, FW.bike, FW.komPhase and KOM_SEASON (look cheeky)
//   icon     102.3: no app-icon change: manifest.webmanifest and the icon files as at item 101 (git, Q102_BASE), the page's icon and manifest
//            links the same as item 101's page, and the same on a season day as on a plain one (nothing swaps them at run time)
//   dates    102.1, QA: the season by the local date now (this file's own calendar: chase Jan 2-4, takeover Jan 5 - Mar 6, Feb 29 inside
//            it, nothing else), every day 2026-2032 at 0:00, 12:00 and 23:59, through the app's holKitty and holAt; 102.4: its tier is
//            item 101's slot (care > birthday > race day > KOM Kitty > other holidays > the weather look): Valentine's Day never shows
//   screen   QA: a test clock on Jan 1, 2, 4, 5, Feb 14, Mar 6 and 7 (2027) and Feb 29 and Mar 6 2028 (a leap year): the box in its phase
//            (or none), the line, the weather card after Crunch never Kitty (fred in the weather look, no day line on Valentine's Day);
//            titles only (item 76): the box's words, shown and read, are its lines and nothing more
//   midnight QA, the date decision: midnight passing with the app open (no reload, no tap, no visibilitychange) into Jan 2 (the chase),
//            Jan 5 (the takeover) and Mar 7 (back to normal), on Playwright's clock; and the app coming back to the front on those days;
//            the device's date, not the planned ride's (#wxDate inside, after and before the season: the box by today's date, back in
//            front too); no second timer (the item's lines set none; a season day's setInterval delays are item 101's page's); with
//            motion on after a tap, a phase change (Jan 1 -> 2, Jan 4 -> 5, Mar 6 -> 7, at midnight and back in front) swaps fred at
//            once, as Kitty (no fred fading in his old place inside the new layout), a look inside a phase (Lunar New Year) cross-fades in place
//   drawn    102.1: the chase as review.html draws it (FW.bike: Kitty's light-blue frame and cheeky take, creeping up behind fred worried on
//            his own bike, three speed lines trailing him; Kitty behind, fred ahead at the box's right, the same size and ground), the
//            takeover (FW.kitty cheeky in fred's place; fred FW.bird bare-headed and worried, no shadow, peeking from the box's bottom
//            edge: his lower part below it, his head above it, left of Kitty); the sky still the forecast's (its layer), item 100's line
//            kept word for word; the art aria-hidden; the still pose (Reduce Motion) at rest (no wrapper moved); each drawing at its
//            spot's width (Kitty's, both bikes); a clear night in both phases, motion on: both characters still (keys ':n', no spot moving);
//            the speed lines in the box's own ink, shown, trailing Kitty (not over fred), seen 3:1 against what is under them (light, graphite)
//   once     fred at most once on screen (the chasing or peeking fred is fred), Kitty only in the box: never on the weather card (#rWeather,
//            the run's #runWx: weather look after Crunch, ride and run), nowhere else on the page; never beside the Strava badges (the
//            badges' screens with a season clock: Settings › Strava, Volume, the computer layout's Volume: badges shown, no box, no
//            Kitty; the Plan on a phone and the computer layout: Kitty, no badge); every tab with a season clock, phone and computer
//            layout: Kitty's art nowhere in the document but the box, shown or hidden
//   line     102.2: "KOM Kitty season · fred is back Mar 7" word for word, real text in the box's region (its accessibility snapshot),
//            never in the art, in both phases; contrast AA as drawn on every sky (sun, rain, snow, fog, a clear night), light and the
//            run's graphite, and painted on top (the first thing at each row, its glyphs 4.5:1 against what is under them); the feather;
//            item 100's line and the day's line the same inside the season (Lunar New Year, the birthday's chase; light and graphite)
//   fit      320 / 375 / 390 / 430 px at 100 / 150 / 200% text, both phases, with a day's line too: item 100's and 101's box rules hold
//            (inside the box, no word over two rows, no row starting with a dot, the day's line whole), the season line's pieces each
//            whole and none short (a piece that fits on a row is on it), every row clear of Kitty and fred (beside Kitty left of him,
//            above the peeking fred, above the chase), the art inside the box (the spots and the drawings' rects: inside its padding edge,
//            but the peeking fred's foot), Kitty and fred on the screen together (the top of the one to the foot of the other no taller
//            than the space between the header and the Crunch bar), no sideways scroll; on the run's graphite too (both phases, Lunar
//            New Year, the birthday's chase); item 100's line's pieces (and its temperature) none short too, its room in the chase gone
//            however made (no padding), beside Kitty item 100's own size; rows clear of Kitty's ink and of what his spot paints (its
//            pixels: kit step); the season line's type the day line's (.9375rem), stepping down only as far as the screen needs; q100's places of several words and a three-digit reading at 320 px
//            with 150% and 200% text on Lunar New Year, the birthday and race day: every rule, the box past the screen only by item
//            100's longer line (the decided limit)
//   kpaint   (kit step fix 2) the self-test of fit's measure of what Kitty's spot paints (kpaintOf): only a change his hiding makes
//            counts (three shots, shown, hidden, shown; a read only when the shown shots agree, nothing moved and the network held; a
//            column only once two reads agree): a mark not his in the margin, put in between the shots, only in one hidden shot, or over
//            the first column, is never read as his; a margin never still is not read; paint of his spot 20 and 45 px out is read (45:
//            fitRule fails it); a case the host's network blipped through is run again
//   order    102.4: on a care holiday (Lunar New Year, 2027-02-06), the birthday (chase and takeover) and race day inside the season the
//            box shows the season and fred wears that day's look, its line too; the card the day's look; on Valentine's Day (inside the
//            season) Kitty's tier: no Valentine's look anywhere, the card the weather look
//   switch   102.5: Holiday looks off: no Kitty anywhere (the box as item 100's), on Jan 3 and Feb 2, and tapped off then on with the page
//            open; Cultural and religious holidays off: Kitty still (Lunar New Year: the takeover, fred bare-headed, no day line); no new
//            setting (every Settings row as item 101's page) and no new field (the saved settings' keys and the localStorage keys; a
//            later item's own key left out on a page that has it: item 104's bluebird.raceSite.v1); the
//            Holiday looks row's search words item 101's and "kom kitty cat season", a Settings search for kitty / kom finds the switch
//   motion   round rule a: the season's characters move when first seen (Kitty and fred), are still by 9.5 s, do not move again on a
//            re-render or the app back in front the same day (drawings kept), move again when what they show changes (midnight into
//            Jan 5: both; into Lunar New Year: fred, not Kitty); still under Reduce Motion and with Animate the world off (at rest:
//            the creep, flee and peek wrappers' transform none); the season's own moves played (the chase: fw-creep on Kitty's wrapper,
//            fw-flee on fred's, fw-speed on the lines; the takeover: fw-peek), when first seen and after midnight into Jan 5 and Lunar
//            New Year, none running at 9.5 s; the still pose after the settle with motion on as drawn (every wrapper untransformed,
//            fred peeking 45-85%, the bikes where drawn), as under Reduce Motion and the switch; no spot carries a self-animating wrapper (fw-chase-*, fw-peek,
//            fw-speed-l) as its own class: each is inside its drawing; at most 30 running fred world animations (the crew moving too,
//            the birthday's flame)
//   first    (kit step) the insert budget's margin: Kitty's first drawing goes in once Permanent Marker (his jersey's SVG text) has loaded
//            or failed, after the box's render (not inside wxFred) with fred already drawn: the page opened in each phase and the app
//            open into the season; once the font is in, a phase change draws him at once in the render that changes fred, as before
//   media    print: the art hidden, the lines kept, the box the lines' height and its padding (no band); forced colours (light and
//            dark): the art hidden, the box's edge kept, the lines in the system's colours, no band (every line: item 100's, the day's
//            and the season's); on the ride and the run's graphite
//            at 390 px and on the computer layout, both phases
//   desk     the computer layout (1280 x 800): the box under the ticket in each phase, one fred, no badge, the season line shown and
//            AA (its ink), titles only; 1440 x 900 after Crunch: the box
//            out, the card in the weather look, no Kitty
//   copy     Copy for troubleshooting: the season's line never in it (the box is not in the copied screen text), on Feb 2 after Crunch
//   wording  102.3: no Strava, segment or Zwift wording in the item's lines of index.html (git diff, Q102_BASE) nor in the box's text
//   webkit   WebKit (the iPhone's engine): both phases at 320 px / 200% and 390 px / 17 px; the Mac's own 13 px text (no override) on the
//            computer layout (1280, 1440) and at 390 / 430 px, and 430 px at 15 px, with the birthday's takeover (the party hat over his
//            spot): drawn, the fit rules, the speed lines, no errors
//   main     (with [main null.html]) main before item 102 and item 101's page (Q102_PREV, default ../../fred101/null.html): no Kitty,
//            no season line, Jan 3 and Feb 2; main with item 102 (merged as b55b7a5, v126) has all of it: the chase on Jan 3 and the
//            takeover on Feb 2 in the box, live, Kitty and fred drawn, the season line word for word and shown
// Q102_ONLY=section,section runs some sections. Q102_BASE (cbdae43, main before item 102) and Q102_HEAD bound the git diffs that read the
// item's lines. Q102_HEAD's default is main's commit with item 102 merged (b55b7a5) whenever that commit is an ancestor of the checkout's
// HEAD (git merge-base --is-ancestor: main from then on and every later item's branch), else HEAD (item 102's own branch), so they read
// exactly item 102's lines, not a later item's (item 103's jwFirst and jwSoon set timers of their own: q103 review round 3; under runkit,
// which passes no Q102_HEAD, the timer check failed 1 on q103-world until item 103's kit step made this the default).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { chromium, webkit } from 'playwright';
import { checker, open, reload } from '../lib/open.mjs';
import { crunch, settle, openScreen, screens, tab, weatherRouteFor } from '../lib/screens.mjs';

const PAGE = path.resolve(process.argv[2] || '../../fred102/null.html'), MAIN = process.argv[3] ? path.resolve(process.argv[3]) : null;
const ONLY = (process.env.Q102_ONLY || '').split(',').filter(Boolean);
const HERE = path.dirname(new URL(import.meta.url).pathname);
const REPO = process.env.Q102_REPO || path.resolve(HERE, '../../wt-q102');
const MERGED = 'b55b7a5'; /* (main with item 102 merged: on it and on every later branch and main, the diffs end there, at item 102's own lines; item 103's kit step) */
const isAnc = (a, b) => { try { execFileSync('git', ['-C', REPO, 'merge-base', '--is-ancestor', a, b], { stdio: 'ignore' }); return true; } catch (e) { return false; } };
const BASE = process.env.Q102_BASE || 'cbdae43', TIP = process.env.Q102_HEAD || (isAnc(MERGED, 'HEAD') ? MERGED : 'HEAD');
const PREV = process.env.Q102_PREV === undefined ? path.resolve(HERE, '../../fred101/null.html') : process.env.Q102_PREV;
const C = checker('q102 '), ok = C.ok, ERRS = [];
const SRC = fs.readFileSync(PAGE, 'utf8');
/* a later item's own decided localStorage key, left out of 102.5's "no new field" only on a page that has that item (as q97's LATER):
   item 104's per-device once-mark, written at boot (item 104 review round 3: q102 had not run on its branch before) */
const LATER_LS = [{ item: 104, has: /\nfunction rwDraw\(/, keys: ['bluebird.raceSite.v1'] }].filter(l => l.has.test(SRC)).flatMap(l => l.keys);
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function until(fn, ms = 15000, step = 100) { const t = Date.now(); let v; while (Date.now() - t < ms) { try { v = await fn(); } catch (e) { v = null; } if (v) return v; await sleep(step); } return v; }
const J = v => JSON.stringify(v);
const browser = await chromium.launch();

// the hooked copy: some of the app's own state handed out (as q97-q101 do)
const HOOK = "\nObject.defineProperty(window,'__q102',{configurable:true,get(){ return {FWM, holAt, holKitty, KOM_LINE, dbgDump, get settings(){ return settings; }}; }});\n";
function hooked(page, name, more = '') { const src = fs.readFileSync(page, 'utf8'), k = src.indexOf("\n'use strict';\n"); if (k < 0) throw new Error("no 'use strict' line in " + page);
  const f = path.join(path.dirname(page), name), at = k + "\n'use strict';".length; fs.writeFileSync(f, src.slice(0, at) + HOOK + more + src.slice(at)); return f; }
/* (kit step, first) a copy that also notes every drawing put in Kitty's spot (fwMount into .rwx-kom with a drawing; the binding is the
   main script's own function, so every caller's call goes through this): Permanent Marker's status then, whether wxFred (the render that
   dresses fred) is on the stack, and whether fred's spot is drawn in the box already */
const HOOKF = "\n{ const m0=fwMount; fwMount=function(el, draw, key, o){ if(el && el.classList && el.classList.contains('rwx-kom') && draw) (window.__q102km||(window.__q102km=[])).push({key:String(key), font:[...document.fonts].filter(f=>/Permanent Marker/.test(f.family)).map(f=>f.status).join() || 'none', wx:/\\bwxFred\\b/.test(String(new Error().stack)), fred:!!document.querySelector('#planSky>.rwx-fred:not(.rwx-out) svg')}); return m0.apply(this, arguments); }; }\n";
const HOOKED = hooked(PAGE, 'q102-hook.html'), HOOKEDF = hooked(PAGE, 'q102-hook-first.html', HOOKF), MADE = [HOOKED, HOOKEDF];

const WX = weatherRouteFor();
/* a local time in Los Angeles (open()'s zone) as an instant: day d at h:mi there */
const LA = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
function at(d, h = 10, mi = 0, s = 0) { const [y, m, dd] = d.split('-').map(Number), W = Date.UTC(y, m - 1, dd, h, mi, s); let t = W;
  for (let i = 0; i < 3; i++) { const P = Object.fromEntries(LA.formatToParts(new Date(t)).map(x => [x.type, x.value])); t += W - Date.UTC(+P.year, +P.month - 1, +P.day, +P.hour, +P.minute, +P.second); } return new Date(t).toISOString(); }
const openH = (now, o = {}) => open(o.file || HOOKED, Object.assign({ athlete: 'A', browser, motion: false, repo: REPO, now, settle: 800, query: '?sky=sun' }, o, {
  route: (r, u) => (o.route && o.route(r, u)) || (o.forecast === false ? null : WX(r, u)) })).then(x => { if (!o.noErrs) ERRS.push(x.errors); x.p.on('dialog', d => d.accept()); return x; });
const race = (date, id = 'kq' + date.replace(/-/g, '')) => ({ id, date, name: 'Kit Crit', type: 'sprint', location: 'Carmel, IN', createdAt: date + 'T18:00:00.000Z', updatedAt: date + 'T18:00:00.000Z' });
const RACES = (...d) => ({ 'bluebird.races.v1': d.map(x => race(x)) });
const LINE = 'KOM Kitty season · fred is back Mar 7';
const DAYLINE = { 'lunar-new-year': 'Happy Lunar New Year', birthday: 'Happy birthday', 'race-day': 'Race day', eid: 'Eid Mubarak' };
/* this file's own season: the local month and day */
const phase = d => { const md = d.slice(5); return md >= '01-02' && md <= '01-04' ? 'chase' : md >= '01-05' && md <= '03-06' ? 'takeover' : ''; };
const add = (s, n) => { const t = new Date(s + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };

/* the box as it stands: its phase, fred's look, the sky, Kitty's and fred's spots (each drawing against what the item draws, ids aside),
   the lines; and the card(s) */
const boxOf = p => p.evaluate(() => { const W = document.getElementById('planSky'), Q = window.__q102; if (!W) return null;
  const nm = s => String(s).replace(/\b(fw-[a-z]+)\d+/g, '$1#').replace(/\bid="[^"]*"/g, 'id').replace(/url\(#[^)]*\)/g, 'url(#)').replace(/href="#[^"]*"/g, 'href');
  const same = (el, html) => !!el && nm(el.innerHTML) === nm(Object.assign(document.createElement('div'), { innerHTML: html }).innerHTML);
  const H = W.dataset.look ? FW.HOLIDAYS.flatMap(x => x[1]).find(h => h.id === W.dataset.look) : null, g = W.querySelector(':scope>.rwx-g');
  const K = [...W.querySelectorAll(':scope>.rwx-kom')], k = K[0], f = W.querySelector(':scope>.rwx-fred:not(.rwx-out)'), rk = k && Q.FWM.get(k), rf = f && Q.FWM.get(f), kom = W.dataset.kom || '';
  let kd = false, fd = false;
  if (kom === 'chase') { const wk = k && k.querySelector(':scope>.fw-chase-kitty'), wf = f && f.querySelector(':scope>.fw-chase-fred');
    kd = same(wk, FW.bike({ rider: 'kitty', frame: '#9FD4E0', take: 'cheeky' })) && k.querySelectorAll(':scope>i.fw-speed-l').length === 3 && k.children.length === 4;
    fd = same(wf, FW.bike({ rider: 'fred', mood: 'worried', wear: H ? H.wear.slice() : [] })) && f.children.length === 1; }
  if (kom === 'takeover') { const wf = f && f.querySelector(':scope>.fw-peek');
    kd = same(k, FW.kitty({ take: 'cheeky' }));
    fd = same(wf, FW.bird(Object.assign({ wear: H ? H.wear.slice() : ['bare'], champ: H && H.champ, mood: 'worried', cast: false }, H && H.col))) && f.children.length === 1; }
  const txt = id => { const e = document.getElementById(id); return e ? e.textContent.replace(/ /g, ' ') : null; };
  const shown = e => !!e && e.getClientRects().length > 0 && getComputedStyle(e).display !== 'none' && (!e.checkVisibility || e.checkVisibility({ opacityProperty: true, visibilityProperty: true }));
  const layer = W.querySelector(':scope>.rwx-scene>.rwx-layer:not(.rwx-out)');
  return { kom, look: W.dataset.look || '', on: !W.hidden && getComputedStyle(W).display !== 'none', wx: W.dataset.wx || null, sky: g && g.dataset.sky || null, layer: layer ? layer.dataset.k || 'on' : null, skyShown: !!layer && getComputedStyle(W.querySelector(':scope>.rwx-scene')).display !== 'none' && getComputedStyle(layer).display !== 'none' && layer.getClientRects().length > 0 && +getComputedStyle(layer).opacity > 0, nk: K.length,
    kk: rk ? rk.k : null, kc: rk ? rk.c : null, ks: rk ? rk.s : null, fk: rf ? rf.k : null, fc: rf ? rf.c : null, fs: rf ? rf.s : null, kd, fd, kDrawn: !!k && !!k.querySelector('svg'), fDrawn: !!f && !!f.querySelector('svg'),
    L: txt('planSkyL'), H: txt('planSkyH'), K: txt('planSkyK'), Kshown: shown(document.getElementById('planSkyK')), Hshown: shown(document.getElementById('planSkyH')),
    Kart: !!document.getElementById('planSkyK') && !!document.getElementById('planSkyK').closest('[aria-hidden="true"],.rwx-fred,.rwx-kom'), artHidden: [k, f].every(x => !x || x.getAttribute('aria-hidden') === 'true') };
});
const cardOf = (p, id) => p.evaluate(id => { const W = document.getElementById(id); if (!W) return null; const g = W.querySelector(':scope>.rwx-g'), f = W.querySelector(':scope>.rwx-fred:not(.rwx-out)');
  const nm = s => String(s).replace(/\b(fw-[a-z]+)\d+/g, '$1#').replace(/\bid="[^"]*"/g, 'id').replace(/url\(#[^)]*\)/g, 'url(#)').replace(/href="#[^"]*"/g, 'href');
  const H = W.dataset.look ? FW.HOLIDAYS.flatMap(x => x[1]).find(h => h.id === W.dataset.look) : null, want = H ? FW.bird(Object.assign({ wear: H.wear.slice(), champ: H.champ }, H.col || {})) : g && FW.WX_WEAR[g.dataset.fred] ? FW.bird({ wear: FW.WX_WEAR[g.dataset.fred] }) : null;
  const L = W.querySelector('.rwx-hol');
  return { look: W.dataset.look || '', fred: g ? g.dataset.fred : null, same: !!f && !!want && nm(f.innerHTML) === nm(Object.assign(document.createElement('div'), { innerHTML: want }).innerHTML), kitty: W.querySelectorAll('.rwx-kom,.fw-kitty-svg,.fw-bike-svg,.fw-peek').length, kom: W.dataset.kom || '', line: L ? L.textContent : null }; }, id);
const boxReady = (p, kom, look = '', ms = 20000) => until(async () => { const b = await boxOf(p); return b && b.on && b.wx === 'live' && b.kom === kom && b.look === look && (kom ? b.kDrawn && b.fDrawn && b.K === LINE : b.nk === 0 && b.fDrawn && b.K === null) && b; }, ms);
const freds = p => p.evaluate(() => [...document.querySelectorAll('.rwx-fred')].filter(f => !f.classList.contains('rwx-out') && f.getClientRects().length && f.querySelector('svg') && getComputedStyle(f).display !== 'none' && getComputedStyle(f.closest('.r-wx') || f).display !== 'none').map(f => f.parentElement.id));
const kitties = p => p.evaluate(() => [...document.querySelectorAll('.fw-kitty-svg,.fw-bike-svg,.rwx-kom')].filter(e => e.getClientRects().length && !e.closest('[hidden]')).map(e => (e.closest('[id]') || {}).id || '?'));
const sport = async (p, s) => { await p.click('#sportBtn'); await p.click('#sportMenu [data-sport=' + s + ']'); await until(() => p.evaluate(s => document.documentElement.classList.contains('run-theme') === (s === 'run'), s)); await settle(p, 300); };
const shiftDays = (p, n) => p.evaluate(n => { const D = Date; globalThis.Date = class extends D { constructor(...a) { super(...(a.length ? a : [D.now() + n * 864e5])); } static now() { return D.now() + n * 864e5; } }; document.dispatchEvent(new Event('visibilitychange')); }, n);
const sheet = async (p, f) => { await p.click('#locRow'); await until(() => p.evaluate(() => document.getElementById('planSheet').classList.contains('open'))); await f(); await p.click('#psAct'); await until(() => p.evaluate(() => !document.getElementById('planSheet').classList.contains('open'))); };
const setField = async (p, sel, v) => { await p.fill(sel, v); await p.dispatchEvent(sel, 'change'); };
const setPlace = async (p, place) => { await p.click('#locRow'); await until(() => p.evaluate(() => document.getElementById('planSheet').classList.contains('open'))); await setField(p, '#wxLoc', place); await sleep(300); await p.keyboard.press('Escape').catch(() => {}); /* (the suggestions shut: q100's) */
  if (await p.evaluate(() => document.getElementById('planSheet').classList.contains('open'))) await p.click('#psAct'); await until(() => p.evaluate(() => !document.getElementById('planSheet').classList.contains('open'))); };
/* titles only (item 76; build check round 2: an explanation added under the season line passed): every word shown in the box outside the
   art's drawings, and its region as read, are item 100's line, the day's line and the season's, nothing more (spaces aside) */
const wordsOf = async p => { const r = await p.evaluate(() => { const W = document.getElementById('planSky'), ns = s => String(s).replace(/[\s\u00a0]+/g, ''), T = [], tw = document.createTreeWalker(W, NodeFilter.SHOW_TEXT);
    for (let t; (t = tw.nextNode());) { if (t.parentElement.closest('svg')) continue; const g = document.createRange(); g.selectNodeContents(t); if ([...g.getClientRects()].some(q => q.width > .5 && q.height > .5)) T.push(t.data); }
    const L = ['planSkyL', 'planSkyH', 'planSkyK'].map(id => document.getElementById(id)).filter(Boolean).map(e => e.textContent); return { shown: ns(T.join('')), want: ns(L.join('')), lines: L.map(ns) }; });
  const a = await p.locator('#planSky').ariaSnapshot().catch(() => ''); r.read = a.split('\n').slice(1).map(l => l.replace(/^\s*-\s*(paragraph:?\s*)?/, '').replace(/[\s\u00a0]+/g, '')).filter(Boolean); return r; };
const titlesOnly = T => !!T && T.want.length > 0 && T.shown === T.want && J(T.read) === J(T.lines);
async function toSettings(p) { await p.click('#syncHdrIn:visible, #syncHdr:visible, #sbAcct:visible'); await until(() => p.evaluate(() => document.getElementById('view-profile').classList.contains('active'))); await settle(p, 150); }

/* the box's fit: each line's words (from every text node) and rows; the art's rects; the room beside Kitty (item 100's float) */
const fitOf = p => p.evaluate(() => { const W = document.getElementById('planSky'), cs = getComputedStyle(W), R = W.getBoundingClientRect();
  const pad = { l: R.left + W.clientLeft, r: R.left + W.clientLeft + W.clientWidth, t: R.top + W.clientTop, b: R.top + W.clientTop + W.clientHeight };
  const box = { l: pad.l + parseFloat(cs.paddingLeft), r: pad.r - parseFloat(cs.paddingRight), t: pad.t + parseFloat(cs.paddingTop), b: pad.b - parseFloat(cs.paddingBottom) };
  const rr = r => ({ l: +r.left.toFixed(1), r: +r.right.toFixed(1), t: +r.top.toFixed(1), b: +r.bottom.toFixed(1) });
  const words = el => { const U = [], tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); for (let t; (t = tw.nextNode());) [...t.data.matchAll(/[^\s ]+/g)].forEach(w => { const g = document.createRange(); g.setStart(t, w.index); g.setEnd(t, w.index + w[0].length); const Q = [...g.getClientRects()].filter(q => q.width > .5);
    U.push({ w: w[0], n: new Set(Q.map(q => Math.round(q.top))).size, r: Q.length ? rr({ left: Math.min(...Q.map(q => q.left)), right: Math.max(...Q.map(q => q.right)), top: Math.min(...Q.map(q => q.top)), bottom: Math.max(...Q.map(q => q.bottom)) }) : null, piece: /^(SPAN|B)$/.test(t.parentElement.tagName) ? [...t.parentElement.parentElement.children].indexOf(t.parentElement) : -1 }); }); return U; };
  const rowsOf = U => { const M = new Map(); U.filter(u => u.r).forEach(u => { const k = Math.round(u.r.t); if (!M.has(k)) M.set(k, []); M.get(k).push(u); });
    return [...M.values()].map(V => ({ first: V[0].w, l: Math.min(...V.map(v => v.r.l)), r: Math.max(...V.map(v => v.r.r)), t: Math.min(...V.map(v => v.r.t)), b: Math.max(...V.map(v => v.r.b)), pieces: [...new Set(V.map(v => v.piece))] })); };
  const L = {}; for (const id of ['planSkyL', 'planSkyH', 'planSkyK']) { const e = document.getElementById(id); if (e) { const U = words(e); L[id] = { U, rows: rowsOf(U), fs: parseFloat(getComputedStyle(e).fontSize), pieces: [...e.querySelectorAll(':scope>span,:scope>b')].map(s => { const Q = [...s.getClientRects()]; return { rows: new Set([...(() => { const g = document.createRange(); g.selectNodeContents(s); return g.getClientRects(); })()].filter(q => q.width > .5).map(q => Math.round(q.top))).size, w: s.getBoundingClientRect().width, t: s.getBoundingClientRect().top, b: s.getBoundingClientRect().bottom }; }) }; } }
  const Lp = document.getElementById('planSkyL'), bf = getComputedStyle(Lp, '::before'), room = bf.display !== 'none' && bf.float !== 'none' ? { w: parseFloat(bf.width), h: parseFloat(bf.height), b: Lp.getBoundingClientRect().top + parseFloat(bf.height) } : null;
  const cw = e => { const c = getComputedStyle(e); return e.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight); }, lw = { pr: parseFloat(getComputedStyle(Lp).paddingRight), l: cw(Lp), g: cw(Lp.parentElement) };
  const k = W.querySelector(':scope>.rwx-kom'), f = W.querySelector(':scope>.rwx-fred:not(.rwx-out)'), ksvg = k && [...k.querySelectorAll('svg')], fsvg = f && f.querySelector('svg');
  const sl = k ? [...k.querySelectorAll('.fw-speed-l')].map(e => rr(e.getBoundingClientRect())) : [];
  /* Kitty's ink: the painted shapes of his drawing (not its rim-light layers, which their masks cut to his outline) */
  const ink = el => { const Q = el ? [...el.querySelectorAll('svg :is(path,circle,ellipse,rect,line,polyline,polygon,text,use)')].filter(e => !e.closest('defs,clipPath,mask') && !e.classList.contains('fw-rim') && (c => c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity > 0 && !(['none', 'transparent', 'rgba(0, 0, 0, 0)'].includes(c.fill) && c.stroke === 'none'))(getComputedStyle(e))).map(e => e.getBoundingClientRect()).filter(q => q.width || q.height) : [];
    return Q.length ? rr({ left: Math.min(...Q.map(q => q.left)), right: Math.max(...Q.map(q => q.right)), top: Math.min(...Q.map(q => q.top)), bottom: Math.max(...Q.map(q => q.bottom)) }) : null; };
  const fsz = id => { const e = document.getElementById(id); return e && e.getClientRects().length ? parseFloat(getComputedStyle(e).fontSize) : null; };
  return { box, pad, kom: W.dataset.kom || '', L, room, space: parseFloat(getComputedStyle(document.getElementById('planSkyK') || Lp).fontSize) * .3, kitty: k ? rr(k.getBoundingClientRect()) : null, kart: ksvg && ksvg.length ? rr(ksvg[0].getBoundingClientRect()) : null, fred: f ? rr(f.getBoundingClientRect()) : null, fart: fsvg ? rr(fsvg.getBoundingClientRect()) : null, sl, kink: ink(k), lw, Kfs: fsz('planSkyK'), Hfs: fsz('planSkyH'), root: parseFloat(getComputedStyle(document.documentElement).fontSize), iw: innerWidth,
    sx: document.scrollingElement.scrollWidth > innerWidth + 1, run: document.documentElement.classList.contains('run-theme'), h: +R.height.toFixed(1), wxf: parseFloat(getComputedStyle(W).getPropertyValue('--wxf')) || 88, band: (() => { if (document.documentElement.classList.contains('dk')) return null;
      const hd = document.querySelector('body>header'), sh = e => !!e && getComputedStyle(e).display !== 'none' && e.getClientRects().length > 0, cb = document.getElementById('crunchBar'), nv = document.querySelector('nav.tabs');
      return { t: hd ? Math.max(0, hd.getBoundingClientRect().bottom) : 0, b: Math.min(innerHeight, sh(cb) ? cb.getBoundingClientRect().top : innerHeight, sh(nv) ? nv.getBoundingClientRect().top : innerHeight) }; })() };
});
/* the rules (fit): every word inside the box and on one row; no row starts with a dot; item 101's day line whole; the season line's
   pieces whole and none short (the next piece fits on the row it would follow: it would be there); every row clear of the art */
function together(F) { const U = (a, b) => a && b ? { l: Math.min(a.l, b.l), r: Math.max(a.r, b.r), t: Math.min(a.t, b.t), b: Math.max(a.b, b.b) } : a || b, KI = U(F.kitty, F.kart), FR = U(F.fred, F.fart), pb = F.pad.b;
  return F.kom && F.band && KI && FR ? { span: Math.max(Math.min(KI.b, pb), Math.min(FR.b, pb)) - Math.min(KI.t, FR.t), room: F.band.b - F.band.t } : null; }
const lineH = (F, id) => { const R = F.L[id] ? F.L[id].rows : []; return R.length ? Math.max(...R.map(r => r.b)) - Math.min(...R.map(r => r.t)) : 0; };
/* kit step (the skeptic on review round 3's Kitty row rule): his ink is read from his svg shapes' boxes, which leave out a stroke's outer
   half (getBoundingClientRect on an svg shape is its fill's box, in Chromium and WebKit) and any paint that is not an svg shape (CSS, a
   filter): a mark painted in his spot's empty left margin, two px over the end of the season line's one row at WebKit's 13 px, passed
   (mutant kinkpaint). So in the takeover what his spot paints is read too: his spot (and 40 px left of it) shot shown and hidden, the
   screen still (Reduce Motion), the leftmost column that changes (F.kpaint); every row beside him keeps 2 px clear of it.
   Kit step fix 2 (the second skeptic: once in three full q102 runs on an OK page, the first column of the shot, 41 px left of his spot,
   changed between the shown and the hidden shot, where item 100's rows "8:00 AM ·" and "Rancho" lie; read as his paint 40 px past his
   spot, it failed q102 fit three times over; 25 reads of that case alone never saw it). The cause, found in this step: the Mac's network
   blips (headless Chromium fires offline, then online 0.6 s later, every few minutes, on a blank page too; wifip2pd probing en0's gateway
   at that second), and item 100's box drops its live forecast while offline (its decided rule): no sky, no temperature, 4 px shorter, the
   page's scroll clamped 4 px, then all back. One shot pair took that for his paint. Now a read (kpaintRead) is three shots, shown,
   hidden, shown again, and only a change the hiding makes counts: the screen and his spot must not move across them (scrollY and his
   spot's rect), no online or offline event may come during them, and the two shown shots must agree (more than 6 in a channel is a
   change) in and left of the column read; a read that fails any of that is "unstable" and not used (a change right of that column cannot
   move it). A pixel counts where the shown shots agree and the hidden one differs. A stable read's leftmost column stands only once a
   second stable read finds the same column, within 1.5 px (the leftmost of the two is kept): a change that came and went within one
   hidden shot is not his paint, and his paint is in every read. Six reads at most (a blip spoils two); none confirmed means not read,
   which fitRule fails ("never read", with the reads). Paint in the shot's first column in two reads is 40 px or more past his spot (x0 -
   1, which fitRule fails), as before. Nothing loosened: a read is used only when nothing but his hiding changed the shot, his paint (in
   every read) is never left out, and the value kept is never right of what a confirming read saw. kpaintOf returns { x, reads } (F.kpaint,
   F.kpr); a case read more than twice is noted in the log (kpaint note: each read's x, what moved, the changed pixels' box, the network
   events). tap(stage, i), the self-test's only (section kpaint), runs after each of read i's shots ('A', 'B', 'A2') */
const pngPx = (p, b) => p.evaluate(async b64 => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; const x = cv.getContext('2d'); x.drawImage(im, 0, 0); return { w: im.width, h: im.height, d: [...x.getImageData(0, 0, im.width, im.height).data] }; }, b.toString('base64'));
const kspot = (p, into) => p.evaluate(into => { const k = document.querySelector('#planSky>.rwx-kom'); if (!k) return null; if (into) k.scrollIntoView({ block: 'nearest', behavior: 'instant' }); const r = k.getBoundingClientRect(); return { y: scrollY, l: r.left, r: r.right, t: r.top, b: r.bottom, ih: innerHeight }; }, into);
const khide = (p, v) => p.evaluate(v => { const k = document.querySelector('#planSky>.rwx-kom'); if (!k) return; if (v) k.style.setProperty('visibility', 'hidden', 'important'); else k.style.removeProperty('visibility'); }, v);
const knet = p => p.evaluate(() => { if (window.__q102net === undefined) { window.__q102net = 0; for (const e of ['online', 'offline']) addEventListener(e, () => { window.__q102net++; }); } return window.__q102net; }); /* (the host's network going and coming: its events counted) */
async function kpaintRead(p, i, tap) {
  const n0 = await knet(p), R = await kspot(p, true); if (!R) return null; const x0 = Math.max(0, Math.floor(R.l) - 40), y0 = Math.max(0, Math.floor(R.t)), clip = { x: x0, y: y0, width: Math.ceil(R.r) - x0, height: Math.min(R.ih, Math.ceil(R.b)) - y0 };
  const shot = async () => pngPx(p, await p.screenshot({ clip }));
  await sleep(100); const A = await shot(); if (tap) await tap('A', i);
  await khide(p, true); await sleep(150); const B = await shot(); if (tap) await tap('B', i);
  await khide(p, false); await sleep(150); const A2 = await shot(); if (tap) await tap('A2', i);
  const R2 = await kspot(p, false), net = await knet(p) - n0, mv = R2 ? Object.fromEntries(['y', 'l', 'r', 't', 'b'].filter(k => Math.abs(R2[k] - R[k]) > .5).map(k => [k, +(R2[k] - R[k]).toFixed(1)])) : { spot: 'gone' };
  if (A.w !== B.w || A.h !== B.h || A.w !== A2.w || A.h !== A2.h) mv.shot = [A.w, A.h, B.w, B.h, A2.w, A2.h]; const moved = Object.keys(mv).length ? mv : false; /* (what moved, for the log) */
  const sc = clip.width / A.w, dif = (X, Y, j) => Math.max(Math.abs(X.d[j] - Y.d[j]), Math.abs(X.d[j + 1] - Y.d[j + 1]), Math.abs(X.d[j + 2] - Y.d[j + 2])) > 6;
  let un = 0, ub = null, uc = null, c0 = null; if (!moved) for (let r = 0; r < A.h; r++) for (let c = 0; c < A.w; c++) { const j = (r * A.w + c) * 4;
    if (dif(A, A2, j)) { un++; if (uc === null || c < uc) uc = c; const X = +(x0 + c * sc).toFixed(1), Y = +(y0 + r * sc).toFixed(1); ub = ub ? { l: Math.min(ub.l, X), r: Math.max(ub.r, X), t: Math.min(ub.t, Y), b: Math.max(ub.b, Y) } : { l: X, r: X, t: Y, b: Y }; }
    else if (dif(A, B, j) && (c0 === null || c < c0)) c0 = c; }
  return { i, x: c0 === null ? null : c0 === 0 ? x0 - 1 : +(x0 + c0 * sc).toFixed(1), edge: c0 === 0, x0, un, ub, moved, net, stable: !moved && !net && (uc === null || (c0 !== null && uc > c0)) }; } /* (stable: nothing moved, and no pixel that changed between the shown shots lies in or left of the leftmost column the hiding changed: a change further right cannot move that column, one at or left of it could hide his paint) */
const KPS = { cases: 0, reads: 0, again: [] }, KP_MAX = 6;
async function kpaintOf(p, tap) {
  const y = await p.evaluate(() => scrollY), reads = []; let v;
  try { for (let i = 0; i < KP_MAX && v === undefined; i++) { const r = await kpaintRead(p, i, tap); if (!r) break; reads.push(r); if (!r.stable) continue;
      const S = reads.slice(0, -1).filter(s => s.stable);
      if (r.x === null) { if (S.some(s => s.x === null)) v = null; continue; } /* (two stable reads with nothing changed: he paints nothing there; not read) */
      const m = S.find(s => s.x !== null && Math.abs(s.x - r.x) <= 1.5); if (m) v = Math.min(m.x, r.x); } }
  finally { await khide(p, false); await p.evaluate(y => scrollTo(0, y), y); await sleep(100); }
  const out = { x: v === undefined ? null : v, reads: reads.map(r => ({ i: r.i, x: r.x, edge: r.edge, stable: r.stable, un: r.un, ub: r.ub, moved: r.moved, net: r.net })) };
  if (!tap) { KPS.cases++; KPS.reads += reads.length; if (reads.length > 2 || out.x === null) { KPS.again.push(out); console.log('  kpaint note: read ' + reads.length + ' times, kept ' + out.x + ' ' + J(out.reads)); } }
  return out; }
const fitOfP = async p => { const F = await fitOf(p), K = F.kom === 'takeover' ? await kpaintOf(p) : null; F.kpaint = K ? K.x : null; F.kpr = K ? K.reads : null; return F; };
function fitRule(F) { const bad = [], pb = F.pad.b, avail = row => F.room && row.t < F.room.b - .5 ? F.box.r - F.room.w : F.box.r;
  /* Kitty and fred as drawn: each spot and its drawing's rect together (build check round 1: a drawing larger than its spot was cut off at
     the box's edges and the rules read only the spots) */
  const U = (a, b) => a && b ? { l: Math.min(a.l, b.l), r: Math.max(a.r, b.r), t: Math.min(a.t, b.t), b: Math.max(a.b, b.b) } : a || b, KI = U(F.kitty, F.kart), FR = U(F.fred, F.fart);
  for (const [id, L] of Object.entries(F.L)) {
    L.U.forEach(u => { if (!u.r) bad.push(id + ' "' + u.w + '" not laid out'); else { if (u.n > 1) bad.push(id + ' "' + u.w + '" over ' + u.n + ' rows'); if (u.r.l < F.box.l - .5 || u.r.r > F.box.r + .5 || u.r.b > F.box.b + 1 || u.r.t < F.pad.t) bad.push(id + ' "' + u.w + '" outside the box ' + J(u.r)); /* (the big temperature's line box may rise into the top padding: inside the panel) */ } });
    L.rows.forEach(r => { if (/^·/.test(r.first)) bad.push(id + ' a row starts with a dot'); if (r.r > avail(r) + .5) bad.push(id + ' a row runs into the room beside the art (' + r.r + ' > ' + avail(r) + ')');
      if (F.kom === 'takeover' && KI && r.t < KI.b - 3 && r.r > (F.kink || KI).l - 2) bad.push(id + ' a row meets Kitty (' + r.r + ' > ' + ((F.kink || KI).l - 2) + ')'); /* (item 100's room beside him ends 3 px above his box's foot, as item 101 set it for fred: a row's letters start 4 px or more under its top. Clear of his ink by 2 px: the room every row beside him keeps to (avail; its size pinned below) ends 4.5 px inside his spot, as it does inside fred's, whose drawing is inset; Kitty's whiskers start 12 px in (review round 3: at the Mac's 13 px text the line's one row ends at the room's edge)) */
      if (F.kom === 'takeover' && KI && F.kpaint != null && r.t < KI.b - 3 && r.r > F.kpaint - 2) bad.push(id + ' a row meets what Kitty\'s spot paints (' + r.r + ' > ' + (F.kpaint - 2) + ')'); /* (kit step: his pixels, strokes and paint that is no svg shape too; kpaintOf) */
      if (F.kom === 'takeover' && FR && r.r > FR.l && r.l < FR.r && r.b > FR.t - 2) bad.push(id + ' a row meets the peeking fred (' + r.b + ' > ' + (FR.t - 2) + ')');
      if (F.kom === 'chase' && F.kitty && r.b > Math.min(F.kitty.t, F.fred.t) - 4) bad.push(id + ' a row meets the chase (' + r.b + ' > ' + (Math.min(F.kitty.t, F.fred.t) - 4) + ')'); }); /* (the bikes' spots: each svg is pulled up over its viewBox's empty top band, 7.8% of its width, into the gap over the strip) */
    /* item 100's line too (review round 3: it was left out, so a room kept beside the chase by padding, or a wider room beside Kitty, left its
       rows short): its pieces are .pvs-p and the temperature (a <b>, taller: a piece on the same row overlaps it by half), a space .4em (q100's) */
    const sp = id === 'planSkyL' ? L.fs * .4 : F.space, same = (a, b) => Math.min(a.b, b.b) - Math.max(a.t, b.t) > .5 * Math.min(a.b - a.t, b.b - b.t);
    L.pieces.forEach((s, j) => { if (s.rows > 1 && s.w < F.box.r - F.box.l - 1) bad.push(id + ' piece ' + j + ' split over ' + s.rows + ' rows');
      const nx = L.pieces[j + 1]; if (nx && !same(nx, s)) { const row = L.rows.find(r => r.pieces.includes(j)), jr = row && id === 'planSkyL' ? Object.assign({}, row, { t: Math.min(row.t, row.b - (nx.b - nx.t)) }) : row; /* (item 100's big temperature joining a row raises its line box: just under the room, into it) */
        if (row && avail(jr) - row.r - sp > nx.w + 1) bad.push(id + ' piece ' + (j + 1) + ' wrapped though it fits beside piece ' + j + ' (' + (avail(row) - row.r).toFixed(1) + ' px left, it is ' + nx.w.toFixed(1) + ')'); } });
  }
  /* each drawing inside the box's padding edge (left, right, top; the foot too, but the takeover's peeking fred, clipped there by design) */
  if (F.kom) for (const [who, a, foot] of [['Kitty\'s drawing', F.kart, true], ['fred\'s drawing', F.fart, F.kom === 'chase']]) if (!a || a.l < F.pad.l - .5 || a.r > F.pad.r + .5 || a.t < F.pad.t - .5 || (foot && a.b > pb + .5)) bad.push(who + ' cut off at the box\'s edge ' + J({ a, pad: F.pad }));
  /* Kitty and fred on the screen together (phone layout): from the top of the one to the foot of the other (fred's at the box's bottom
     edge, the rest of him clipped) no taller than the space between the header and the Crunch bar (build check round 1: at 320 px with
     200% text on Lunar New Year the takeover was 421 px in 377) */
  { const T = together(F); if (T && T.span > T.room + .5) bad.push('Kitty and fred never on the screen together (' + T.span.toFixed(1) + ' px from the top of the one to the foot of the other, ' + T.room.toFixed(1) + ' between the header and the Crunch bar)'); }
  if (F.kom === 'takeover') { if (!KI || KI.t < F.pad.t - .5 || KI.r > F.pad.r + .5 || KI.b > pb) bad.push('Kitty outside the box ' + J(KI));
    if (F.kpaint === undefined || F.kpaint === null || (KI && (F.kpaint < KI.l - 40.5 || F.kpaint > KI.r))) bad.push('what Kitty\'s spot paints never read, or 40 px or more left of his spot (' + F.kpaint + (F.kpr ? '; reads ' + J(F.kpr) : '') + ')'); /* (kit step: fitOfP's; not read means not judged; kit step fix 2: the reads say why) */
    if (!F.fred || !(F.fred.t < pb && F.fred.b > pb)) bad.push('fred not across the bottom edge ' + J(F.fred)); if (FR && KI && FR.r > KI.l + .5) bad.push('fred under Kitty ' + J([FR, KI])); }
  if (F.kom === 'chase') { if (!F.kitty || !F.fred || F.kitty.r > F.fred.l || Math.abs(F.kitty.b - F.fred.b) > 1 || F.fred.r > F.pad.r + .5 || F.kitty.l < F.pad.l - .5 || F.fred.b > pb) bad.push('the bikes ' + J([F.kitty, F.fred]));
    F.sl.forEach(s => { if (s.l < F.pad.l - .5 || s.t < F.pad.t || s.r > F.pad.r + .5 || s.b > pb + .5) bad.push('a speed line outside the box ' + J(s)); }); }
  if (F.kom === 'chase' && F.room) bad.push('item 100\'s room kept beside the art in the chase (the rows take the box\'s width over the strip)');
  /* review round 3: the room as made, not only the float: in the chase item 100's line as wide as the box's words (no padding keeping a room
     beside the art), in the takeover the room beside Kitty item 100's own beside fred (his size: Kitty sits where fred sits) */
  if (F.kom === 'chase' && (F.lw.pr > .5 || Math.abs(F.lw.l - F.lw.g) > .5)) bad.push('item 100\'s line narrower than the box\'s words in the chase ' + J(F.lw));
  if (F.kom === 'takeover' && (!F.room || Math.abs(F.room.w - (F.wxf * 1.21 - 10)) > .5 || Math.abs(F.room.h - (F.wxf * 1.14 - 17)) > .5)) bad.push('the room beside Kitty is not item 100\'s beside fred ' + J({ room: F.room, w: F.wxf * 1.21 - 10, h: F.wxf * 1.14 - 17 }));
  /* review round 3: the season line's type: the day line's (.9375rem: the rider's text size), stepping down only as far as the screen needs
     (the longer piece, 8.9 em, in the screen less 66 px), never larger; the day line's own size where the step does not bind */
  if (F.kom) { const day = F.root * .9375, step = Math.min(day, (F.iw - 66) / 8.9); if (!F.Kfs || F.Kfs > day + .1 || F.Kfs < step - .1) bad.push('the season line ' + F.Kfs + ' px, not ' + (step < day ? step.toFixed(2) + '-' : '') + day + ' (root ' + F.root + ')');
    if (F.Hfs && step >= day && Math.abs(F.Kfs - F.Hfs) > .1) bad.push('the season line ' + F.Kfs + ' px, the day line ' + F.Hfs); }
  if (F.sx) bad.push('sideways scroll');
  return bad; }

const rgba = c => { const v = (c.match(/[\d.]+/g) || []).map(Number); return [v[0], v[1], v[2], v.length > 3 ? v[3] : 1]; }, over = (fg, bg, op = 1) => { const a = rgba(fg), b = rgba(bg), k = a[3] * op; return 'rgb(' + [0, 1, 2].map(i => a[i] * k + b[i] * (1 - k)).join(', ') + ')'; };
const lum = c => { const v = (c.match(/[\d.]+/g) || []).slice(0, 3).map(Number).map(x => x / 255).map(x => x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4)); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; }, cr0 = (a, b) => { const A = lum(a), B = lum(b); return (Math.max(A, B) + .05) / (Math.min(A, B) + .05); }, cr = (a, b, op) => cr0(over(a, b, op === undefined ? 1 : +op), b);
/* the box's lines as painted (line, desk), as q101 theme: animations held, every element taking pointer events, the first element at each row of the line is the line;
   each row shot as drawn and with its glyphs transparent (no feather): the changed pixels, the brightest 5% at 4.5:1 or more */
const ink = async (p, sel) => { const R = await p.evaluate(sel => { const e = document.querySelector(sel); e.scrollIntoView({ block: 'center', behavior: 'instant' }); window.__q102held = document.getAnimations().filter(a => a.playState === 'running'); window.__q102held.forEach(a => a.pause());
    const st = document.createElement('style'); st.textContent = '*{pointer-events:auto!important}'; document.head.append(st); const g = document.createRange(); g.selectNodeContents(e); const T = [...g.getClientRects()].filter(q => q.width > 1 && q.height > 1);
    const nm = n => n ? n.tagName.toLowerCase() + (n.id ? '#' + n.id : '') + '.' + String(typeof n.className === 'string' ? n.className : '').trim().replace(/\s+/g, '.') : 'none';
    const top = T.flatMap(q => [.2, .5, .8].map(f => document.elementsFromPoint(q.left + q.width * f, q.top + q.height / 2)[0])).filter(n => !n || !e.contains(n)).map(nm); st.remove();
    const l = Math.min(...T.map(q => q.left)), t = Math.min(...T.map(q => q.top)); return { rows: T.length, top, clip: { x: Math.floor(l), y: Math.floor(t), width: Math.ceil(Math.max(...T.map(q => q.right)) - l) + 1, height: Math.ceil(Math.max(...T.map(q => q.bottom)) - t) + 1 } }; }, sel);
  await sleep(150); const A = await p.screenshot({ clip: R.clip }); await p.evaluate(sel => { const e = document.querySelector(sel); e.style.setProperty('color', 'transparent', 'important'); e.style.setProperty('text-shadow', 'none', 'important'); }, sel);
  await sleep(150); const B = await p.screenshot({ clip: R.clip }); await p.evaluate(sel => { const e = document.querySelector(sel); e.style.removeProperty('color'); e.style.removeProperty('text-shadow'); (window.__q102held || []).forEach(a => a.play()); }, sel);
  const px = b => p.evaluate(async b64 => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; const x = cv.getContext('2d'); x.drawImage(im, 0, 0); return [...x.getImageData(0, 0, im.width, im.height).data]; }, b.toString('base64'));
  const a = await px(A), b = await px(B), L = v => lum('rgb(' + v.join(',') + ')'), Q = [];
  for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 60) { const x = L([a[i], a[i + 1], a[i + 2]]), y = L([b[i], b[i + 1], b[i + 2]]); Q.push((Math.max(x, y) + .05) / (Math.min(x, y) + .05)); }
  Q.sort((x, y) => y - x); return { rows: R.rows, top: R.top, px: Q.length, core: Q.length ? +Q[Math.floor(Q.length * .05)].toFixed(2) : null }; };
const inked = k => !!k && k.rows > 0 && !k.top.length && k.px > 0 && k.core >= 4.5;
/* the chase's speed lines (review round 3: only counted; white lines, or lines in front of Kitty over fred, passed): each in the box's own
   ink (--text-body as #planSky resolves it), shown, trailing Kitty (its right end at most 15% into his spot, inside his spot's height, left
   of fred's spot); and as painted: each line shot shown and hidden, the changed pixels' top quarter at 3:1 or more against what is under */
const speedOf = p => p.evaluate(() => { const W = document.getElementById('planSky'), k = W.querySelector(':scope>.rwx-kom'), f = W.querySelector(':scope>.rwx-fred:not(.rwx-out)'); if (!k || !f) return null;
  const t = document.createElement('i'); t.style.cssText = 'position:absolute;color:var(--text-body)'; W.append(t); const want = getComputedStyle(t).color; t.remove(); const K = k.getBoundingClientRect(), fl = f.getBoundingClientRect().left;
  return { want, L: [...k.querySelectorAll(':scope>.fw-speed-l')].map(e => { const c = getComputedStyle(e), r = e.getBoundingClientRect(); return { bg: c.backgroundColor, vis: c.visibility, op: +c.opacity, trail: +(r.right - (K.left + K.width * .15)).toFixed(1), inK: r.top >= K.top - .5 && r.bottom <= K.bottom + .5, ahead: +(r.right - fl).toFixed(1) }; }) }; });
const speedOk = S => !!S && S.L.length === 3 && S.L.every(l => l.bg === S.want && l.vis === 'visible' && l.op >= .5 && l.trail <= .5 && l.inK && l.ahead < 0);
const slInk = async p => { await p.evaluate(() => document.getElementById('planSky').scrollIntoView({ block: 'center', behavior: 'instant' })); await sleep(150);
  const R = await p.evaluate(() => [...document.querySelectorAll('#planSky>.rwx-kom>.fw-speed-l')].map(e => { const r = e.getBoundingClientRect(); return { x: Math.floor(r.left) - 1, y: Math.floor(r.top) - 1, width: Math.ceil(r.width) + 3, height: Math.ceil(r.height) + 3 }; }));
  const A = []; for (const c of R) A.push(await p.screenshot({ clip: c })); const st = await p.addStyleTag({ content: '#planSky .kom-sl{visibility:hidden!important}' }); await sleep(150);
  const B = []; for (const c of R) B.push(await p.screenshot({ clip: c })); await st.evaluate(e => e.remove());
  const px = b => p.evaluate(async b64 => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; const x = cv.getContext('2d'); x.drawImage(im, 0, 0); return [...x.getImageData(0, 0, im.width, im.height).data]; }, b.toString('base64'));
  const L = v => lum('rgb(' + v.join(',') + ')'), out = [];
  for (let j = 0; j < R.length; j++) { const a = await px(A[j]), b = await px(B[j]), Q = []; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 12) { const x = L([a[i], a[i + 1], a[i + 2]]), y = L([b[i], b[i + 1], b[i + 2]]); Q.push((Math.max(x, y) + .05) / (Math.min(x, y) + .05)); }
    Q.sort((x, y) => y - x); out.push({ px: Q.length, core: Q.length ? +Q[Math.floor(Q.length * .25)].toFixed(2) : null }); }
  return out; };

const sections = [];
const section = (n, f) => sections.push([n, f]);

section('cache', async () => {
  const swf = fs.readFileSync(path.join(path.dirname(PAGE), 'sw.js'), 'utf8');
  const b = (SRC.match(/const APP_BUILD='([^']+)'/) || [])[1], c = (swf.match(/const CACHE = '([^']+)'/) || [])[1];
  ok(!!b && b === c && +(b.match(/v(\d+)$/) || [])[1] >= 126, 'cache: APP_BUILD = sw.js CACHE, v126 or later', { b, c });
  const x = await openH(at('2026-10-29'), { settle: 300 }), p = x.p;
  const v = await p.evaluate(() => ({ ver: +FW.version, fns: ['kitty', 'bike', 'bird', 'komPhase', 'box'].every(k => typeof FW[k] === 'function'), season: FW.KOM_SEASON }));
  ok(v.ver >= 9 && v.fns && J(v.season) === J({ start: '01-02', chaseEnd: '01-04', end: '03-06', look: 'cheeky' }), 'cache: fred world v9 or later with FW.kitty, bike, bird, komPhase; KOM_SEASON Jan 2 / Jan 4 / Mar 6, cheeky', v);
  await x.close();
});

section('icon', async () => {
  let diff = null; try { diff = execFileSync('git', ['-C', REPO, 'diff', '--name-only', BASE, TIP, '--', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'assets/icons', 'favicon.ico', 'apple-touch-icon.png'], { encoding: 'utf8' }).trim(); } catch (e) { diff = 'git: ' + e.message.split('\n')[0]; }
  ok(diff === '', '102.3: no app-icon change: manifest.webmanifest and the icon files as at ' + BASE + ' (item 101)', diff);
  const links = s => (s.match(/<link\b[^>]*\brel="(?:[^"]*icon[^"]*|manifest)"[^>]*>/g) || []).join('\n');
  const prev = PREV && fs.existsSync(PREV) ? fs.readFileSync(PREV, 'utf8') : null;
  /* (item 106, a later item, has icon links of its own, the same on every date: on a page with them, those; its own test holds their files) */
  const L106 = ['<link rel="manifest" href="manifest.webmanifest">', '<link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">', '<link rel="icon" type="image/png" sizes="16x16" href="favicon-16.png">', '<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">'].join('\n'), later = links(SRC) === L106;
  ok(!!links(SRC) && (!prev || links(SRC) === links(prev) || later), '102.3: the page\'s icon and manifest links are item 101\'s' + (later ? ' (here item 106\'s, a later item\'s)' : ''), links(SRC).slice(0, 300));
  const hrefs = p => p.evaluate(() => [...document.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"],link[rel="manifest"],meta[name="theme-color"]')].map(l => (l.getAttribute('href') || l.getAttribute('content')) + ' ' + (l.getAttribute('media') || '')));
  const a = await openH(at('2026-10-29')), A = await hrefs(a.p); await a.close();
  for (const d of ['2027-01-03', '2027-02-02']) { const x = await openH(at(d)); await boxReady(x.p, phase(d)); const B = await hrefs(x.p);
    ok(J(A) === J(B) && A.length > 0, '102.3: on ' + d + ' (' + phase(d) + ') the icon, manifest and theme colour are the same as on a plain day (nothing swaps them)', { A, B }); await x.close(); }
});

section('dates', async () => {
  const x = await openH(at('2026-10-29'), { settle: 300 }), p = x.p;
  const days = []; for (let d = '2026-01-01'; d <= '2032-12-31'; d = add(d, 1)) days.push(d);
  const got = await p.evaluate(D => { const Q = window.__q102, out = []; for (const d of D) for (const [h, mi] of [[0, 0], [12, 0], [23, 59]]) { const [y, m, dd] = d.split('-').map(Number), t = new Date(y, m - 1, dd, h, mi), K = Q.holKitty(t, { looks: true, care: true }), L = Q.holAt(t, { looks: true, care: true }); out.push([K ? K.phase : '', L ? L.id : '']); } return out; }, days);
  const bad = []; let k = 0; for (const d of days) for (const hh of ['0:00', '12:00', '23:59']) { const [ph, id] = got[k++], w = phase(d); if (ph !== w) bad.push(d + ' ' + hh + ' ' + (ph || 'none') + ' (want ' + (w || 'none') + ')'); if (w && !['kom', 'lunar-new-year', 'eid'].includes(id)) bad.push(d + ' ' + hh + ' holAt ' + id); if (!w && id === 'kom') bad.push(d + ' kom out of season'); }
  ok(!bad.length, '102.1, QA: every day 2026-2032 at 0:00, 12:00 and 23:59 (' + days.length * 3 + ' times): the season is this file\'s (chase Jan 2-4, takeover Jan 5 - Mar 6, Feb 29 in 2028 and 2032 inside it, nothing else); inside it holAt gives Kitty but on Lunar New Year and Eid (care holidays)', bad.slice(0, 12));
  const vd = await p.evaluate(() => { const Q = window.__q102; return [2026, 2027, 2028, 2029, 2030, 2031, 2032].map(y => { const L = Q.holAt(new Date(y, 1, 14, 12), { looks: true, care: true }); return L ? L.id : ''; }); });
  ok(J(vd) === J(['kom', 'kom', 'kom', 'eid', 'kom', 'kom', 'kom']), '102.4: Valentine\'s Day is inside the season every year and never its look (Kitty\'s tier; 2029 Eid, a care holiday)', vd);
  const qa = await p.evaluate(() => { const Q = window.__q102, f = (y, m, d, h = 12, mi = 0) => { const K = Q.holKitty(new Date(y, m - 1, d, h, mi), { looks: true }); return K ? K.phase : ''; };
    return [f(2027, 1, 1, 23, 59), f(2027, 1, 2, 0, 0), f(2027, 1, 4, 23, 59), f(2027, 1, 5, 0, 0), f(2027, 2, 14), f(2027, 3, 6, 23, 59), f(2027, 3, 7, 0, 0), f(2028, 2, 29), f(2028, 3, 6), f(2028, 3, 7), f(2027, 2, 28), f(2027, 3, 1)]; });
  ok(J(qa) === J(['', 'chase', 'chase', 'takeover', 'takeover', 'takeover', '', 'takeover', 'takeover', '', 'takeover', 'takeover']), 'QA: Jan 1 23:59 none, Jan 2 0:00 chase, Jan 4 23:59 chase, Jan 5 0:00 takeover, Feb 14, Mar 6 23:59 takeover, Mar 7 0:00 none; 2028 (leap): Feb 29 and Mar 6 takeover, Mar 7 none', qa);
  const off = await p.evaluate(() => { const Q = window.__q102, t = new Date(2027, 1, 2, 12); return [Q.holKitty(t, { looks: false }), Q.holAt(t, { looks: false, care: true }), Q.holKitty(t, { looks: true, care: false }) && Q.holKitty(t, { looks: true, care: false }).phase, Q.holKitty(new Date(NaN), { looks: true }), Q.holKitty('2027-02-02', { looks: true })]; });
  ok(J(off) === J([null, null, 'takeover', null, null]), '102.5: Holiday looks off: no season (holAt returns before Kitty\'s slot); Cultural and religious holidays off: the season stays; no season (and no throw) for an invalid date or a string', off);
  const ln = await p.evaluate(() => { const Q = window.__q102, K = Q.holKitty(new Date(2027, 1, 2, 12), { looks: true }); return { line: K.line.replace(/ /g, ' '), look: K.look, pieces: Q.KOM_LINE }; });
  ok(ln.line === LINE && ln.look === 'cheeky' && ln.pieces.length === 2 && / ·$/.test(ln.pieces[0]) && /Mar 7$/.test(ln.pieces[1]), '102.2: the season\'s line, word for word, in two pieces (the dot with the piece before it, "Mar 7" never split); Kitty cheeky (KOM_SEASON.look)', ln);
  await x.close();
});

section('screen', async () => {
  for (const [d, h] of [['2027-01-01', 10], ['2027-01-02', 10], ['2027-01-04', 10], ['2027-01-05', 10], ['2027-02-14', 10], ['2027-03-06', 10], ['2027-03-07', 10], ['2028-02-29', 10], ['2028-03-06', 10], ['2028-03-07', 10]]) {
    const ph = phase(d), ny = d.slice(5) === '01-01', x = await openH(at(d, h)), p = x.p, B = await boxReady(p, ph, ny ? 'new-year' : '') || await boxOf(p); /* (Jan 1: item 101's New Year's look, the day before the season) */
    ok(B.kom === ph && (ph ? B.kDrawn && B.fDrawn && B.kd && B.fd && B.K === LINE && B.Kshown : B.nk === 0 && B.K === null && B.fk && /^wx:/.test(B.fk) && !/kom/.test(B.fk)) && B.H === (ny ? 'Happy New Year' : null), 'QA: ' + d + ': the box ' + (ph ? 'in the ' + ph + ', the line "' + LINE + '"' : 'with no Kitty and no season line, fred in ' + (ny ? 'New Year\'s look (item 101)' : 'the weather look (item 100\'s box)')) + (d.slice(5) === '02-14' ? ' (no Valentine\'s look or line)' : ''), B);
    { const T = await wordsOf(p); ok(titlesOnly(T), 'titles only (item 76): ' + d + ': the box\'s words, shown and read, are its lines and nothing more', T); }
    await crunch(p); await sleep(500); const K = await cardOf(p, 'rWeather'), F = await freds(p), T = await kitties(p);
    ok(!!K && K.look === (ny ? 'new-year' : '') && K.line === (ny ? 'Happy New Year' : null) && K.same && K.kitty === 0 && J(F) === J(['rWeather']) && !T.length, 'QA: ' + d + ' after Crunch: the weather card keeps fred ' + (ny ? 'in New Year\'s look' : 'in the weather look (no day line)') + ', no Kitty, one fred, no Kitty on the page', { K, F, T });
    await x.close(); }
});

section('midnight', async () => {
  /* the device's clock (Playwright's, installed before the page loads): midnight passes with the app in front, no visibilitychange */
  const openClock = async (t, o = {}) => { const x = await openH(null, Object.assign({ settle: 300 }, o)); await x.p.clock.install({ time: new Date(t) }); await reload(x.p); await sleep(800); return x; };
  for (const [d0, k0, k1] of [['2027-01-01', '', 'chase'], ['2027-01-04', 'chase', 'takeover'], ['2027-03-06', 'takeover', '']]) {
    const x = await openClock(at(d0, 23, 59, 30)), p = x.p; const a = await boxReady(p, k0, '', 15000) || await boxOf(p); await p.evaluate(() => { window.__q102tag = document.getElementById('planSkyL'); });
    await p.clock.fastForward(60e3); const b = await boxReady(p, k1, '', 15000) || await boxOf(p), t = await p.evaluate(() => new Date().toString().slice(0, 24)), kept = await p.evaluate(() => document.getElementById('planSkyL') === window.__q102tag);
    ok(a.kom === k0 && !!b && b.kom === k1 && (k1 ? b.kd && b.fd && b.K === LINE : b.nk === 0 && b.K === null) && kept, 'QA (midnight): open at 23:59:30 on ' + d0 + ', the app in front: ' + (k0 || 'no season') + ', then at midnight ' + (k1 || 'back to normal') + ' with no reload, no tap (the box changed in place; ' + t + ')', { a: [a.kom, a.K], b });
    await x.close(); }
  // the app back in front on the new day (the date read again on visibilitychange)
  for (const [d0, k0, k1] of [['2027-01-01', '', 'chase'], ['2027-01-04', 'chase', 'takeover'], ['2027-03-06', 'takeover', '']]) {
    const x = await openH(at(d0, 21)), p = x.p; const a = await boxReady(p, k0) || await boxOf(p); await shiftDays(p, 1); const b = await boxReady(p, k1, '', 8000) || await boxOf(p);
    ok(a.kom === k0 && b.kom === k1 && (k1 ? b.kd && b.fd && b.K === LINE : b.nk === 0 && b.K === null), 'QA: ' + d0 + ' 21:00, back in front the next day: ' + (k1 || 'back to normal'), { a: [a.kom], b }); await x.close(); }
  /* the device's date now, not the planned ride's (the date decision, as item 101's looks; build check round 2: the season read from the
     ride's date, #wxDate, passed): a ride planned inside the season from the day before it shows none, one planned after it (or in the
     takeover from the chase) keeps today's phase, one planned before it (a past date) from after it none; in the box and back in front */
  for (const [d0, ride, k, look] of [['2027-01-01', '2027-01-03', '', 'new-year'], ['2027-01-01', '2027-02-02', '', 'new-year'], ['2027-01-04', '2027-01-06', 'chase', ''], ['2027-03-05', '2027-03-08', 'takeover', ''], ['2027-03-07', '2027-03-05', '', '']]) {
    const x = await openH(at(d0)), p = x.p; const a = await boxReady(p, k, look) || await boxOf(p); await sheet(p, () => setField(p, '#wxDate', ride)); await sleep(1500); const b = await boxOf(p);
    await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await sleep(1500); const c = await boxOf(p), v = await p.evaluate(() => document.getElementById('wxDate').value);
    const is = B => !!B && B.kom === k && B.look === look && (k ? B.kd && B.fd && B.K === LINE : B.nk === 0 && B.K === null);
    ok(v === ride && is(a) && is(b) && is(c), 'the date decision: ' + d0 + ' with the ride planned for ' + ride + ': the box by today\'s date (' + (k || 'no season') + (look ? ', ' + look : '') + '), not the ride\'s (' + (phase(ride) || 'no season') + '), back in front too', { v, a: [a.kom, a.look, a.K], b: b && [b.kom, b.look, b.K], c: c && [c.kom, c.look, c.K] }); await x.close(); }
  // the run open over midnight into the takeover: its box changes too
  { const x = await openH(at('2027-01-04', 23, 59, 45), { settings: { sport: 'run' } }), p = x.p; const a = await boxReady(p, 'chase') || await boxOf(p); const b = await boxReady(p, 'takeover', '', 30000) || await boxOf(p), run = await p.evaluate(() => document.documentElement.classList.contains('run-theme'));
    ok(run && a.kom === 'chase' && b.kom === 'takeover' && b.kd && b.fd, 'QA (midnight): the run open at 23:59:45 on Jan 4: the chase, then the takeover at midnight (the run\'s box)', { a: a.kom, b }); await x.close(); }
  /* no second timer (the date decision: the season read only through item 101's holArm / holTick / holCur; build check round 1: a
     setInterval of the item's own passed): the item's lines of index.html add no timer, and on a season day the page sets the same
     setInterval delays as item 101's page on that day (its own page on a plain day when item 101's page is not given) */
  let added = ''; try { added = execFileSync('git', ['-C', REPO, 'diff', '-U0', BASE, TIP, '--', 'index.html'], { encoding: 'utf8', maxBuffer: 64 << 20 }).split('\n').filter(l => l.startsWith('+') && !l.startsWith('+++')).join('\n'); } catch (e) { added = 'git: ' + e.message; }
  const tm = added.match(/.{0,40}\b(setInterval|setTimeout|requestIdleCallback)\s*\(.{0,40}/g) || [];
  ok(added.length > 0 && !/^git:/.test(added) && !tm.length, 'the date decision: the item\'s lines of index.html (' + BASE + '..' + TIP + ') set no timer of their own (no setInterval, setTimeout, requestIdleCallback)', tm.slice(0, 4));
  const intervals = async (pg, d, hook) => { const x = hook ? await openH(at(d), { settle: 300 }) : await open(pg, { athlete: 'A', browser, now: at(d), route: WX, query: '?sky=sun', repo: REPO, settle: 300 }), p = x.p;
    await x.ctx.addInitScript(() => { const I = window.__q102I = [], si = window.setInterval; window.setInterval = function (f, ms, ...a) { I.push(+ms || 0); return si.call(this, f, ms, ...a); }; }); await reload(p);
    if (hook) await boxReady(p, phase(d)); await sleep(3000); const I = await p.evaluate(() => (window.__q102I || []).slice().sort((a, b) => a - b)); await x.close(); return I; };
  for (const d of ['2027-01-03', '2027-02-02']) { const prev = PREV && fs.existsSync(PREV), A = prev ? await intervals(PREV, d, false) : await intervals(PAGE, '2026-10-29', true), B = await intervals(PAGE, d, true);
    ok(J(A) === J(B), 'the date decision: no second timer: on ' + d + ' (' + phase(d) + ') the page\'s setInterval delays are ' + (prev ? 'item 101\'s page\'s' : 'a plain day\'s') + ' (' + J(B) + ')', { A, B }); }
  /* review round 3: a phase change with motion on (a key pressed first: motionOK) swaps fred at once, as Kitty's spot: at midnight with the
     app in front and back in front on the new day, from the frame the box changes no fred fading out (.rwx-out) whose place (fred's corner,
     the chase's strip, the takeover's peek) is not the new fred's: the old drawing left in its old place inside the new layout sat over
     Kitty, the words or the new fred; a look changed inside a phase (Feb 5 into Lunar New Year) still cross-fades in place (item 98) */
  const fadeWatch = (p, ms) => p.evaluate(ms => new Promise(res => { const W = document.getElementById('planSky'), F = [], t0 = performance.now(); let at = 0;
    const f = () => { const c = W.querySelector(':scope>.rwx-fred:not(.rwx-out)'), r = { kom: W.dataset.kom || '', look: W.dataset.look || '', cur: c ? c.dataset.k : null, O: [...W.querySelectorAll(':scope>.rwx-fred.rwx-out')].map(e => e.dataset.k) };
      F.push(r); if (!at && (r.kom !== F[0].kom || r.look !== F[0].look)) at = performance.now(); if (at ? performance.now() - at < 1200 : performance.now() - t0 < ms) requestAnimationFrame(f); else res(F); }; requestAnimationFrame(f); }), ms);
  const pl = k => (/^kom:[ct]/.exec(k || '') || [''])[0];
  for (const [d0, k0, l0, k1, l1, how] of [['2027-01-01', '', 'new-year', 'chase', '', 'midnight'], ['2027-01-04', 'chase', '', 'takeover', '', 'midnight'], ['2027-03-06', 'takeover', '', '', '', 'midnight'], ['2027-01-01', '', 'new-year', 'chase', '', 'front'], ['2027-01-04', 'chase', '', 'takeover', '', 'front'], ['2027-03-06', 'takeover', '', '', '', 'front'], ['2027-02-05', 'takeover', '', 'takeover', 'lunar-new-year', 'midnight']]) {
    const x = await openH(at(d0, how === 'midnight' ? 23 : 21, how === 'midnight' ? 59 : 0, how === 'midnight' ? 48 : 0), { motion: true, settle: 300 }), p = x.p; const a = await boxReady(p, k0, l0, 10000) || await boxOf(p); await p.keyboard.press('Shift'); await sleep(200);
    const w = fadeWatch(p, 25000); if (how === 'front') { await sleep(300); await shiftDays(p, 1); } const F = await w, i = F.findIndex(r => r.kom !== F[0].kom || r.look !== F[0].look), A = i < 0 ? [] : F.slice(i), z = A[A.length - 1] || {};
    const off = A.filter(r => r.O.some(o => pl(o) !== pl(r.cur))).length, inPlace = A.filter(r => r.O.length && r.O.every(o => pl(o) === pl(r.cur))).length, same = k0 === k1;
    ok(a.kom === k0 && i > 0 && z.kom === k1 && z.look === l1 && !off && (!same || inPlace > 0), (how === 'midnight' ? 'QA (midnight, motion on, after a tap): ' + d0 + ' 23:59:48 into the next day' : 'QA (motion on, after a tap): ' + d0 + ' 21:00, back in front the next day') + ': ' + (k0 || 'no season') + (l0 ? ' (' + l0 + ')' : '') + ' to ' + (k1 || 'no season') + (l1 ? ' (' + l1 + ')' : '') + ': ' + (same ? 'fred\'s look changed in place, cross-fading there (' + inPlace + ' frames)' : 'fred swapped at once, as Kitty: no frame with the old fred fading in his old place (' + A.length + ' frames read)'), { a: [a.kom, a.look], i, n: F.length, off, inPlace, last: z, firstOut: A.find(r => r.O.length) });
    await x.close(); }
});

section('drawn', async () => {
  for (const [d, sky, run] of [['2027-01-03', 'sun', false], ['2027-02-02', 'rain', false], ['2027-01-03', 'snow', true], ['2027-02-02', 'fog', true]]) {
    const ph = phase(d), x = await openH(at(d), Object.assign({ query: '?sky=' + sky }, run ? { settings: { sport: 'run' } } : {})), p = x.p, B = await boxReady(p, ph) || await boxOf(p);
    const r = await p.evaluate(() => { const W = document.getElementById('planSky'), Wr = W.getBoundingClientRect(), k = W.querySelector(':scope>.rwx-kom'), f = W.querySelector(':scope>.rwx-fred:not(.rwx-out)'), wxf = parseFloat(getComputedStyle(W).getPropertyValue('--wxf'));
      const pr = Wr.right - W.clientLeft, pt = Wr.top + W.clientTop, pb = pt + W.clientHeight, kr = k.getBoundingClientRect(), fr = f.getBoundingClientRect(), fs = f.querySelector('svg').getBoundingClientRect();
      const tf = [...W.querySelectorAll('.fw-chase-kitty,.fw-chase-fred,.fw-peek')].map(e => getComputedStyle(e).transform);
      const ks = k.querySelector('svg').getBoundingClientRect(), fsv = f.querySelector('.fw-chase-fred>svg'); /* (build check round 1: a drawing wider than its spot, cut off at the box's edges) */
      return { kSW: +(ks.width - kr.width).toFixed(1), fSW: fsv ? +(fsv.getBoundingClientRect().width - fr.width).toFixed(1) : null, wxf, run: document.documentElement.classList.contains('run-theme'), kRight: +(pr - kr.right).toFixed(1), kTop: +(kr.top - pt).toFixed(1), kW: +kr.width.toFixed(1), fW: +fr.width.toFixed(1), kL: kr.left, kR: kr.right, fL: fr.left, fR: +(pr - fr.right).toFixed(1), kB: kr.bottom, fB: fr.bottom,
        peek: +((pb - fs.top) / fs.height).toFixed(2), under: fs.bottom > pb, tf, aria: W.getAttribute('aria-label') }; });
    ok(B.kom === ph && B.kd && B.fd && B.sky === sky && B.layer && B.skyShown && B.L && /^(Sun|Tue) 8:00 AM · Carmel · \d+°$/.test(B.L) && B.artHidden && !B.kc.length && B.fc.includes('fw-bird') === (ph === 'takeover') && r.run === run,
      '102.1: ' + d + ' (' + ph + ', ' + (run ? 'the run\'s graphite' : 'the ride') + ', ' + sky + '): ' + (ph === 'chase' ? 'Kitty on his light-blue bike (cheeky) creeping up behind fred worried on his own (FW.bike, as review.html), three speed lines trailing Kitty' : 'Kitty cheeky (FW.kitty) in fred\'s place, fred bare-headed and worried (FW.bird, no shadow) in the peek') + '; the sky still the forecast\'s (its layer), item 100\'s line "' + B.L + '"; the art aria-hidden', { B, r });
    ok(Math.abs(r.kSW) <= .5 && (ph === 'chase' ? r.fSW !== null && Math.abs(r.fSW) <= .5 : r.fSW === null), '102.1: ' + (ph === 'chase' ? 'each bike drawn at its spot\'s width (Kitty\'s ' + r.kSW + ', fred\'s ' + r.fSW + ' px off)' : 'Kitty drawn at his spot\'s width (' + r.kSW + ' px off)') + ': the drawing as placed, not cut off by the box', { kSW: r.kSW, fSW: r.fSW });
    if (ph === 'chase') ok(r.kW === r.fW && r.kR <= r.fL && Math.abs(r.kB - r.fB) <= 1 && Math.abs(r.fR - 16) <= 1 && r.kW >= r.wxf * .9 && r.kW <= r.wxf * 1.4 + .5 && (r.fL - r.kR) <= r.kW * .1, '102.1: the chase: two bikes of one size (' + r.kW + ' px, fred\'s body half of it), Kitty behind (left of) fred at his rear wheel (' + (r.fL - r.kR).toFixed(1) + ' px apart), the same ground, fred at the box\'s right', r);
    else ok(Math.abs(r.kRight - r.wxf * .33) <= 1 && Math.abs(r.kTop - r.wxf * .14) <= 1 && Math.abs(r.kW - r.wxf) <= .5 && r.under && r.peek >= .45 && r.peek <= .85 && r.fR > r.wxf * 1.33 && r.fW < r.wxf, '102.1: the takeover: Kitty where fred sits in the box (top right, ' + r.kW + ' px: his size), fred smaller, just left of him, peeking from the bottom edge (' + Math.round(r.peek * 100) + '% of him above it, the rest below)', r);
    ok(r.tf.every(t => t === 'none') && r.tf.length === (ph === 'chase' ? 2 : 1), '102.1: the still pose (Reduce Motion): the creep, flee and peek at rest (Kitty right behind fred; fred peeking)', r.tf);
    if (ph === 'chase') { const S = await speedOf(p), I = await slInk(p);
      ok(speedOk(S) && I.length === 3 && I.every(l => l.px >= 10 && l.core >= 3), '102.1: the chase\'s three speed lines (' + (run ? 'graphite' : 'light') + ', ' + sky + '): in the box\'s own ink (' + (S && S.want) + '), trailing Kitty (behind him, not over fred), and seen: ' + I.map(l => l.core + ':1').join(', ') + ' against what is under them', { S, I }); }
    await x.close(); }
  /* a clear night: no sky, the season's art still (fred's night rule, item 98), in both phases with motion on (build check round 2: only
     the takeover was opened, and with Reduce Motion: Kitty mounted moving at night in the chase passed) */
  for (const d of ['2027-02-02', '2027-01-03']) { const ph = phase(d), x = await openH(at(d), { query: '', motion: true, width: 430, height: 932 }), p = x.p; await boxReady(p, ph); await sheet(p, () => setField(p, '#startTime', '20:00'));
    const B = await until(async () => { const b = await boxOf(p); return b && b.kom === ph && /:n$/.test(b.fk || '') && b; }, 15000) || await boxOf(p); await sleep(200);
    const G = { kgo: 0, fgo: 0, n: 0 }; for (let i = 0; i < 30; i++) { const g = await p.evaluate(() => { const W = document.getElementById('planSky'); return [!!W.querySelector(':scope>.rwx-kom.fwm-go'), !!W.querySelector(':scope>.rwx-fred:not(.rwx-out).fwm-go')]; }); /* (the day's fred cross-fading out, .rwx-out, ends his move as he goes: item 98's change, as on item 101's page) */ G.n++; if (g[0]) G.kgo++; if (g[1]) G.fgo++; await sleep(100); }
    ok(B.kom === ph && !B.sky && B.ks === true && B.fs === true && /:n$/.test(B.kk || '') && /:n$/.test(B.fk || '') && B.kd && B.fd && B.K === LINE && !G.kgo && !G.fgo, '102.1: a clear night (8 pm), the ' + ph + ', motion on: no sky, Kitty and ' + (ph === 'chase' ? 'the chasing' : 'the peeking') + ' fred drawn and still (item 98\'s night rule: keys ' + B.kk + ', ' + B.fk + '; no spot moving in 3 s after the change, but the day\'s fred fading out), the line kept', { B: [B.kom, B.sky, B.kk, B.ks, B.fk, B.fs, B.kd, B.fd, B.K], G }); await x.close(); }
  // no forecast (the cap's place): the season still shows
  { const x = await openH(at('2027-01-03'), { forecast: false }), p = x.p; const B = await until(async () => { const b = await boxOf(p); return b && b.kom === 'chase' && b.kd && b.fd && b; }, 15000) || await boxOf(p);
    ok(B.kom === 'chase' && B.wx === 'none' && B.kd && B.fd && B.K === LINE && !B.sky, '102.1: no forecast (offline, the cap\'s place): the chase still, no sky, the line', B); await x.close(); }
});

section('once', async () => {
  for (const [d, o, what] of [['2027-01-03', {}, 'the chase'], ['2027-02-02', {}, 'the takeover'], ['2027-02-02', { settings: { sport: 'run' } }, 'the run\'s takeover'], ['2027-02-06', {}, 'Lunar New Year']]) {
    const x = await openH(at(d), o), p = x.p; await boxReady(p, phase(d), d === '2027-02-06' ? 'lunar-new-year' : ''); const F = await freds(p), T = await kitties(p);
    ok(J(F) === J(['planSky']) && T.length && T.every(i => i === 'planSky'), 'once: ' + what + ' before Crunch: fred once (the box\'s ' + (phase(d) === 'chase' ? 'chasing' : 'peeking') + ' fred), Kitty only in the box', { F, T });
    await crunch(p); await sleep(500); const card = o.settings ? 'runWx' : 'rWeather', K = await cardOf(p, card), F2 = await freds(p), T2 = await kitties(p);
    ok(!!K && K.kitty === 0 && K.kom === '' && K.same && J(F2) === J([card]) && !T2.length, 'once: ' + what + ' after Crunch: the box out, the ' + (o.settings ? 'run\'s ' : '') + 'weather card keeps fred (' + (K && (K.look || 'the weather look')) + '), no Kitty anywhere, fred once', { K, F2, T2 });
    await x.close(); }
  /* never beside the Strava badges: the screens that show them (Settings › Strava, Volume, the computer layout's Volume; Strava connected),
     opened with a season clock: badges shown, the box and Kitty not on the screen; then the Plan: Kitty, no badge */
  const badges = p => p.evaluate(() => [...document.querySelectorAll('img[src*="strava"],.pwrd-strava,.strava-btn')].filter(e => e.getClientRects().length && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && (() => { const r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 0; })()).length);
  const boxOn = p => p.evaluate(() => { const W = document.getElementById('planSky'); if (!W || !W.checkVisibility()) return false; const r = W.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
  for (const name of ['settings-strava', 'volume-season', 'volume-view', 'desktop-volume']) { const s = screens.find(q => q.name === name); if (!s) { ok(false, 'once: the kit screen ' + name + ' is there'); continue; }
    const x = await openScreen(PAGE, s, { browser, now: at('2027-02-02') }); ERRS.push(x.errors); const p = x.p; await sleep(400);
    await p.evaluate(() => { const e = [...document.querySelectorAll('img[src*="strava"],.pwrd-strava,.strava-btn')].find(e => e.getClientRects().length && e.checkVisibility()); if (e) e.scrollIntoView({ block: 'center', behavior: 'instant' }); }); await sleep(300); /* (the badge brought on the screen) */
    const n = await badges(p), on = await boxOn(p), T = await kitties(p);
    ok(!x.fail && n > 0 && !on && !T.length, 'once: ' + name + ' on Feb 2 (the takeover): Strava badges on the screen (' + n + '), no box, no Kitty', { fail: x.fail, n, on, T });
    await tab(p, 'plan').catch(() => null); await sleep(900);
    const pl = await p.evaluate(() => document.getElementById('view-plan').classList.contains('active'));
    if (pl) { await p.evaluate(() => document.getElementById('planSky').scrollIntoView({ block: 'center' })); await sleep(400); const n2 = await badges(p), on2 = await boxOn(p), T2 = await kitties(p);
      ok(on2 && T2.length && n2 === 0, 'once: ' + name + ', then the Plan: Kitty in the box, no Strava badge on the screen', { n2, on2, T2 }); }
    else ok(false, 'once: ' + name + ': the Plan tab opened', pl);
    await x.close(); }
  /* no other spot (build check round 2: Kitty drawn in the Races view passed; only the Plan and the badges' screens were opened): with a
     season clock every tab opened in turn, on a phone and the computer layout (Strava connected, so Volume is there): no Kitty, no bike, no
     Kitty's spot or the chase's wrappers anywhere in the document outside the box, shown or hidden; the box's one Kitty */
  for (const name of ['volume-season', 'desktop-volume']) for (const d of ['2027-01-03', '2027-02-02']) { const s = screens.find(q => q.name === name); if (!s) { ok(false, 'once: the kit screen ' + name + ' is there'); continue; }
    const x = await openScreen(PAGE, s, { browser, now: at(d) }); ERRS.push(x.errors); const p = x.p; await sleep(400); const seen = [], out = [];
    for (const v of ['plan', 'journal', 'volume', 'races', 'news', 'profile']) { if (v === 'profile') await toSettings(p).catch(() => null); else await tab(p, v).catch(() => null); await sleep(500);
      seen.push(await p.evaluate(v => document.getElementById('view-' + v).classList.contains('active'), v));
      out.push(...(await p.evaluate(() => [...document.querySelectorAll('.fw-kitty-svg,.fw-bike-svg,.rwx-kom,.kom-sl,.fw-chase-kitty,.fw-chase-fred,[data-kom]')].filter(e => !e.closest('#planSky')).map(e => ((e.closest('[id]') || {}).id || '?') + ' ' + (e.getAttribute('class') || e.tagName)))).map(i => v + ': ' + i)); }
    const inBox = await p.evaluate(() => [document.querySelectorAll('#planSky>.rwx-kom').length, document.querySelectorAll('#planSky .fw-kitty-svg,#planSky .fw-bike-svg').length]);
    ok(!x.fail && seen.every(Boolean) && !out.length && inBox[0] === 1 && inBox[1] === (phase(d) === 'chase' ? 2 : 1), 'once: ' + name + ' on ' + d + ' (the ' + phase(d) + '): every tab opened (Plan, Journal, Volume, Races, News, Settings): Kitty only in the box, nowhere else in the page, shown or hidden', { fail: x.fail, seen, out: [...new Set(out)].slice(0, 6), inBox });
    await x.close(); }
});

section('line', async () => {
  for (const [d, sky, run, start] of [['2027-01-03', 'sun', false], ['2027-02-02', 'rain', false], ['2027-02-02', 'snow', false], ['2027-01-03', 'fog', false], ['2027-02-02', 'heat', false], ['2027-02-02', '', false, '20:00'],
    ['2027-01-03', 'rain', true], ['2027-02-02', 'sun', true], ['2027-02-02', 'fog', true]]) {
    const ph = phase(d), x = await openH(at(d), Object.assign({ query: sky ? '?sky=' + sky : '' }, run ? { settings: { sport: 'run' } } : {})), p = x.p; await boxReady(p, ph);
    if (start) { await p.click('#locRow'); await until(() => p.evaluate(() => document.getElementById('planSheet').classList.contains('open'))); await p.fill('#startTime', start); await p.dispatchEvent('#startTime', 'change'); await p.click('#psAct'); await sleep(1200); }
    const g = await p.evaluate(() => { const H = document.getElementById('planSkyK'), W = document.getElementById('planSky'), s = getComputedStyle(H); return { text: H.textContent.replace(/ /g, ' '), color: s.color, op: s.opacity, bg: getComputedStyle(W).backgroundColor, shadow: s.textShadow, vis: H.checkVisibility({ opacityProperty: true, visibilityProperty: true }), sky: W.querySelector('.rwx-g').dataset.sky || null, run: document.documentElement.classList.contains('run-theme'), tag: H.tagName, inArt: !!H.closest('[aria-hidden="true"]'), z: s.zIndex }; });
    const aria = await p.locator('#planSky').ariaSnapshot().catch(() => ''), n = (g.shadow.match(/rgb\(/g) || []).length, k = await ink(p, '#planSkyK');
    ok(g.text === LINE && g.tag === 'P' && !g.inArt && g.vis && g.op === '1' && aria.replace(/ /g, ' ').includes(LINE) && !/KITTY|KOM\s*$/m.test(aria.replace(LINE, '')) && cr(g.color, g.bg, g.op) >= 4.5 && (!g.sky || n >= (run ? 30 : 20)) && g.run === run && (g.sky || null) === (sky && !start ? sky : null) && inked(k),
      '102.2: ' + d + ' (' + ph + ', ' + (run ? 'graphite' : 'light') + ', ' + (start ? 'a clear night' : sky) + '): the line "' + LINE + '" real text in the box\'s region (its accessibility snapshot; the art\'s KOM KITTY not read), ' + cr(g.color, g.bg, g.op).toFixed(1) + ':1 on the panel as drawn, ' + n + ' feather shadows over the sky, painted on top (its glyphs ' + (k && k.core) + ':1 against what is under them)', { g, aria: aria.slice(0, 300), n, k });
    await x.close(); }
  /* item 100's line and the day's line in the box inside the season (102.4: that day's line shown too; build check round 2: only the season
     line was inked, and a grey day line passed): Lunar New Year on clouds, the birthday's chase on snow, on the ride and the run's graphite */
  for (const [d, sky, look, run, o] of [['2027-02-06', 'clouds', 'lunar-new-year', false, {}], ['2027-01-03', 'snow', 'birthday', false, { birthday: '1984-01-03' }], ['2027-02-02', 'rain', 'birthday', true, { birthday: '1984-02-02' }], ['2027-02-06', 'fog', 'lunar-new-year', true, {}]]) {
    const ph = phase(d), x = await openH(at(d), { query: '?sky=' + sky, settings: Object.assign({}, o, run ? { sport: 'run' } : {}) }), p = x.p; const B = await boxReady(p, ph, look) || await boxOf(p);
    for (const id of ['planSkyL', 'planSkyH']) { const g = await p.evaluate(id => { const e = document.getElementById(id), W = document.getElementById('planSky'), s = e && getComputedStyle(e); return e && { color: s.color, op: s.opacity, bg: getComputedStyle(W).backgroundColor, vis: e.checkVisibility({ opacityProperty: true, visibilityProperty: true }), sky: W.querySelector('.rwx-g').dataset.sky || null, run: document.documentElement.classList.contains('run-theme'), n: (s.textShadow.match(/rgb\(/g) || []).length }; }, id), k = g && await ink(p, '#' + id);
      ok(B.kom === ph && B.look === look && !!g && g.vis && g.op === '1' && g.run === run && g.sky === sky && g.n >= (run ? 30 : 20) && cr(g.color, g.bg, g.op) >= 4.5 && inked(k), '102.2, 102.4: ' + d + ' (the ' + ph + ', ' + look + ', ' + (run ? 'graphite' : 'light') + ', ' + sky + '): ' + (id === 'planSkyL' ? 'item 100\'s line "' + B.L + '"' : 'the day\'s line "' + B.H + '"') + ' ' + (g ? cr(g.color, g.bg, g.op).toFixed(1) : '?') + ':1 on the panel, ' + (g && g.n) + ' feather shadows, painted on top (its glyphs ' + (k && k.core) + ':1 against what is under them)', { g, k }); }
    await x.close(); }
});

section('fit', async () => {
  const cases = [];
  for (const [w, h] of [[320, 568], [375, 812], [390, 844], [430, 932]]) for (const sc of [1, 1.5, 2]) for (const [d, look, o] of [['2027-01-03', '', {}], ['2027-02-02', '', {}], ['2027-02-06', 'lunar-new-year', {}], ['2027-01-03', 'birthday', { settings: { birthday: '1984-01-03' } }]]) {
    if (look && (w === 375 || w === 430) && sc === 1) continue; cases.push([w, h, sc, d, look, o]); }
  /* the run's graphite (build check round 2: the fit ran on the ride only, and the takeover's band dropped on the run passed) */
  const RUN = { sport: 'run' };
  for (const [w, h, sc] of [[320, 568, 1], [320, 568, 1.5], [320, 568, 2], [375, 812, 1.5], [390, 844, 1.5], [430, 932, 2]]) for (const [d, look] of [['2027-02-02', ''], ['2027-02-06', 'lunar-new-year']]) cases.push([w, h, sc, d, look, { settings: RUN }]);
  for (const [w, h, sc] of [[320, 568, 2], [390, 844, 1.5]]) cases.push([w, h, sc, '2027-01-03', '', { settings: RUN }]);
  cases.push([320, 568, 2, '2027-01-03', 'birthday', { settings: Object.assign({ birthday: '1984-01-03' }, RUN) }]);
  let n = 0;
  for (const [w, h, sc, d, look, o] of cases) {
    const x = await openH(at(d), Object.assign({ width: w, height: h, scale: sc, settle: 300 }, o)), p = x.p; const B = await boxReady(p, phase(d), look); await p.evaluate(() => document.getElementById('planSky').scrollIntoView({ block: 'start' })); await sleep(150);
    const F = await fitOfP(p), bad = B ? fitRule(F) : ['the box never reached ' + phase(d) + ' ' + look];
    if (look && !(F.L.planSkyH && F.L.planSkyH.rows.length)) bad.push('no day line'); const run = !!(o.settings && o.settings.sport === 'run'); if (F.run !== run) bad.push('not opened on the ' + (run ? 'run' : 'ride'));
    ok(!bad.length, 'fit: ' + w + ' px, ' + sc * 100 + '% text, ' + (run ? 'the run, ' : '') + phase(d) + (look ? ' with "' + DAYLINE[look] + '"' : '') + ': inside the box, no word over two rows, no row starting with a dot, the lines\' pieces whole and none short, every row clear of Kitty and fred, the art inside (spots and drawings), Kitty and fred on the screen together, no sideways scroll (box ' + F.h + ' px)', { bad: bad.slice(0, 6), rows: Object.fromEntries(Object.entries(F.L).map(([k, v]) => [k, v.rows.map(r => r.first + '..' + Math.round(r.r) + '@' + Math.round(r.b))])), kitty: F.kitty, fred: F.fred });
    n++; await x.close(); }
  ok(n === cases.length, 'fit: ' + n + ' cases measured', n);
  /* review round 3: places of several words (q100's, and an ordinary one) and a three-digit reading, at 320 px with 150% and 200% text, on
     the takeover's day-line days (the fit ran on Carmel only). Every rule holds; Kitty and fred on the screen together where item 100's line
     is no taller than with Carmel. Where the place's words add rows to item 100's line beside Kitty (320 px, 200% text, a day line: Lunar
     New Year, the birthday, race day) the box passes the space between the header and the Crunch bar by no more than that line grew (the
     decided limit, for Mark: the line's own rows; nothing else in the box may add to it) */
  const LONG = [], HOT = weatherRouteFor({ lo: 102, hi: 112 });
  for (const sc of [1.5, 2]) for (const [d, look, o] of [['2027-02-06', 'lunar-new-year', {}], ['2027-02-20', 'birthday', { settings: { birthday: '1984-02-20' } }], ['2027-02-10', 'race-day', { storage: RACES('2027-02-10') }]]) for (const place of ['Rancho Santa Margarita, CA', 'Fort Lauderdale, FL']) LONG.push([sc, d, look, o, place, '']);
  LONG.push([2, '2027-02-06', 'lunar-new-year', {}, 'Truth or Consequences, NM', ''], [2, '2027-02-06', 'lunar-new-year', { route: HOT }, 'Rancho Santa Margarita, CA', 'hot'], [2, '2027-02-20', 'birthday', { settings: { birthday: '1984-02-20' }, route: HOT }, 'Rancho Santa Margarita, CA', 'hot']);
  let m = 0;
  for (const [sc, d, look, o, place, hot] of LONG) {
    const x = await openH(at(d), Object.assign({ width: 320, height: 568, scale: sc, settle: 300 }, o)), p = x.p; const B = await boxReady(p, phase(d), look); await p.evaluate(() => document.getElementById('planSky').scrollIntoView({ block: 'start' })); await sleep(150);
    const F0 = await fitOfP(p), bad0 = B ? fitRule(F0) : ['the box never reached ' + phase(d) + ' ' + look]; await setPlace(p, place);
    const got = await until(async () => { const b = await boxOf(p); return b && b.kom === phase(d) && b.look === look && b.wx === 'live' && (b.L || '').includes(place.split(',')[0].split(' ').pop()) && b.kDrawn && b.fDrawn && b; }, 15000);
    await p.evaluate(() => document.getElementById('planSky').scrollIntoView({ block: 'start' })); await sleep(250);
    const F = await fitOfP(p), T = together(F), grow = lineH(F, 'planSkyL') - lineH(F0, 'planSkyL'), lim = !!T && T.span > T.room + .5 && grow > .5;
    const bad = (got ? fitRule(F) : ['the place never reached the box']).filter(b => !(lim && /^Kitty and fred never on the screen together/.test(b)));
    if (lim && T.span > T.room + grow + .5) bad.push('the box past the screen by ' + (T.span - T.room).toFixed(1) + ' px, item 100\'s line ' + grow.toFixed(1) + ' px taller than with Carmel');
    if (bad0.length) bad.push('with Carmel: ' + bad0.join(' ; '));
    ok(!bad.length, 'fit: 320 px, ' + sc * 100 + '% text, ' + place + (hot ? ' at ' + (/\d+°/.exec(F.L.planSkyL ? F.L.planSkyL.U.map(u => u.w).join(' ') : '') || ['?'])[0] : '') + ', the takeover with "' + DAYLINE[look] + '": every fit rule, ' + (lim ? 'Kitty and fred apart by item 100\'s longer line only (' + (T.span - T.room).toFixed(1) + ' px past the screen, the line ' + grow.toFixed(1) + ' px taller: the decided limit)' : 'Kitty and fred on the screen together') + ' (box ' + F.h + ' px)', { bad: bad.slice(0, 6), span: T && +T.span.toFixed(1), room: T && +T.room.toFixed(1), grow: +grow.toFixed(1), rows: F.L.planSkyL && F.L.planSkyL.rows.map(r => r.first + '..' + Math.round(r.r) + '@' + Math.round(r.b)) });
    m++; await x.close(); }
  ok(m === LONG.length, 'fit: ' + m + ' long-place cases measured', m);
});

section('kpaint', async () => {
  /* kit step fix 2: kpaintOf's own self-test, on the item page's takeover (Feb 2, 390 px, Reduce Motion). A mark (6 px, black, over the
     words) put in the box 20 px left of Kitty's spot, or 45 px (over the shot's first column, which starts 40-41 px left of his spot),
     at chosen moments of the reads (tap), or painted by his spot itself (CSS on .rwx-kom, as kinkpaint). A mark that is not his is never
     taken for his paint, whenever it comes: put in between the shown and the hidden shot and left there (the read unstable, read again),
     only in the first hidden shot (that read sees it, the next two agree without it), only in the first hidden shot over the first column
     (the skeptic's failure: that read's x0 - 1, then his own); a margin that never holds still is not read (fitRule: never read). Paint
     of his spot is still read: 20 px out at that mark's left, 45 px out at the shot's first column (x0 - 1, fitRule: 40 px or more left
     of his spot). A case during which the host's network went and came (an online or offline event in any of its reads: item 100's box
     drops its forecast while offline) is run again, up to three times, as budgets reads a busy host again; the reads it kept say so */
  const x = await openH(at('2027-02-02'), { width: 390, height: 844, settle: 300 }), p = x.p, B = await boxReady(p, 'takeover'); await p.evaluate(() => document.getElementById('planSky').scrollIntoView({ block: 'start' })); await sleep(150);
  const mark = (dx, on) => p.evaluate(([dx, on]) => { const W = document.getElementById('planSky'), k = W.querySelector(':scope>.rwx-kom'); let m = document.getElementById('q102kpm'); if (on === 'flip') on = !m; if (!on) { if (m) m.remove(); return; }
    if (!m) { m = document.createElement('i'); m.id = 'q102kpm'; W.append(m); } m.style.cssText = 'position:absolute;z-index:9;display:block;width:6px;height:6px;background:#000;left:' + (k.offsetLeft - dx) + 'px;top:' + Math.round(k.offsetTop + k.offsetHeight * .3) + 'px'; }, [dx, on]);
  const S = await kspot(p, false), at0 = (st, i, s) => st === s && i === 0, near = (a, b, e = .6) => a !== null && b !== null && Math.abs(a - b) <= e;
  const kp = async (tap, pre, post) => { let K; for (let a = 0; a < 3; a++) { if (pre) await pre(); K = await kpaintOf(p, tap); if (post) await post(); K.tries = a + 1; if (!K.reads.some(r => r.net)) break; } return K; };
  const rule = async K => { const F = await fitOf(p); F.kpaint = K.x; F.kpr = K.reads; return fitRule(F).filter(b => /what Kitty's spot paints/.test(b)); }, unread = b => b.some(m => /never read/.test(m));
  const base = await kp(() => {}), v0 = base.x, b0 = await rule(base);
  ok(!!B && v0 !== null && v0 >= S.l - 2 && v0 <= S.r && base.reads.length === 2 && base.reads.every(r => r.stable && r.x === v0) && !b0.length, 'kpaint self-test: the clean takeover read at ' + v0 + ' (his spot from ' + S.l.toFixed(1) + '), two stable reads agreeing, fitRule content', { base, b0, S });
  const cases = [
    ['a mark 20 px left of his spot put in between the shown and the hidden shot and left there (the words changing between the shots)', async (st, i) => { if (at0(st, i, 'A')) await mark(20, true); }, K => near(K.x, v0) && !K.reads[0].stable && K.reads[0].un > 0 && K.reads.length >= 3],
    ['a mark 20 px left of his spot only in the first hidden shot (a change that came and went)', async (st, i) => { if (at0(st, i, 'A')) await mark(20, true); if (at0(st, i, 'B')) await mark(20, false); }, K => near(K.x, v0) && near(K.reads[0].x, S.l - 20, 1.5) && K.reads.length >= 3],
    ['a mark over the shot\'s first column (45 px left) only in the first hidden shot (the skeptic\'s failure)', async (st, i) => { if (at0(st, i, 'A')) await mark(45, true); if (at0(st, i, 'B')) await mark(45, false); }, K => near(K.x, v0) && K.reads[0].edge && K.reads.length >= 3],
    ['a mark 20 px left of his spot put in or taken out after every shown shot (never still)', async st => { if (st === 'A') await mark(20, 'flip'); }, K => K.x === null && K.reads.length === KP_MAX && K.reads.every(r => !r.stable)]];
  for (const [what, tap, good] of cases) { const K = await kp(tap, () => mark(0, false), () => mark(0, false)), bad = await rule(K);
    ok(good(K) && (K.x === null ? unread(bad) : !bad.length), 'kpaint self-test: ' + what + ': ' + (K.x === null ? 'not read (fitRule: never read)' : 'read at ' + K.x + ', his own (' + v0 + ')') + ' in ' + K.reads.length + ' reads' + (K.tries > 1 ? ' (run ' + K.tries + ' times: the network went and came)' : ''), { K, bad, v0 }); }
  for (const [dx, far] of [[20, false], [45, true]]) { const st = await p.addStyleTag({ content: '#planSky>.rwx-kom::after{content:"";position:absolute;display:block;left:-' + dx + 'px;top:30%;width:6px;height:6px;background:#000}' }); await sleep(150);
    const K = await kp(() => {}), bad = await rule(K); await st.evaluate(e => e.remove()); await sleep(100);
    ok(K.reads.length === 2 && (far ? K.x !== null && K.x < S.l - 40.5 && bad.some(m => /40 px or more left/.test(m)) : near(K.x, S.l - dx, 1.5) && !unread(bad)), 'kpaint self-test: paint of his spot ' + dx + ' px left of it: read at ' + K.x + (far ? ' (the shot\'s first column, x0 - 1: fitRule fails it, 40 px or more left of his spot)' : ' (that mark\'s left, ' + (S.l - dx).toFixed(1) + ')') + ' in ' + K.reads.length + ' reads', { K, bad, S }); }
  await x.close();
});

section('order', async () => {
  for (const [d, look, o, what] of [['2027-02-06', 'lunar-new-year', {}, 'a care holiday (Lunar New Year)'], ['2028-02-26', 'eid', {}, 'a care holiday (Eid, Feb 26 2028)'], ['2027-01-03', 'birthday', { settings: { birthday: '1984-01-03' } }, 'the birthday in the chase'],
    ['2027-02-02', 'birthday', { settings: { birthday: '1984-02-02' } }, 'the birthday in the takeover'], ['2027-02-02', 'race-day', { storage: RACES('2027-02-02') }, 'race day in the takeover'], ['2027-01-04', 'race-day', { storage: RACES('2027-01-04') }, 'race day in the chase'],
    ['2027-02-14', '', {}, 'Valentine\'s Day (Kitty\'s tier: no Valentine\'s look)'], ['2027-02-14', 'birthday', { settings: { birthday: '1984-02-14' } }, 'the birthday on Valentine\'s Day']]) {
    const ph = phase(d), x = await openH(at(d), o), p = x.p, B = await boxReady(p, ph, look) || await boxOf(p);
    { const T = await wordsOf(p); ok(titlesOnly(T) && T.lines.length === (look ? 3 : 2), 'titles only (item 76): ' + what + ': the box\'s words, shown and read, are item 100\'s line, ' + (look ? 'the day\'s line, ' : '') + 'the season\'s and nothing more', T); }
    ok(B.kom === ph && B.look === look && B.kd && B.fd && B.K === LINE && B.H === (look ? DAYLINE[look] : null) && (!look || B.Hshown), '102.4: ' + what + ': the box shows the ' + ph + ', fred ' + (ph === 'chase' ? 'on his bike' : 'peeking') + ' in ' + (look ? 'its look, its line "' + DAYLINE[look] + '"' : 'no look (bare-headed), no day line') + ' and the season\'s', B);
    await crunch(p); await sleep(500); const K = await cardOf(p, 'rWeather');
    ok(!!K && K.look === look && K.same && K.kitty === 0 && K.line === (look ? DAYLINE[look] : null), '102.4: ' + what + ' after Crunch: the card ' + (look ? 'in its look with its line' : 'in the weather look, no line') + ', no Kitty', K);
    await x.close(); }
});

section('switch', async () => {
  for (const d of ['2027-01-03', '2027-02-02', '2027-02-14']) { const x = await openH(at(d), { settings: { holidayLooks: false } }), p = x.p, B = await boxReady(p, '') || await boxOf(p), T = await kitties(p);
    ok(B.kom === '' && B.nk === 0 && B.K === null && B.H === null && B.fk === 'wx:sun' && !T.length, '102.5: Holiday looks off on ' + d + ': no Kitty anywhere, no season line, fred in the weather look (item 100\'s box)', { B, T }); await x.close(); }
  { const x = await openH(at('2027-02-02')), p = x.p; await boxReady(p, 'takeover'); await toSettings(p); await p.click('#prowBtn-holidaylooks'); await sleep(300); const s1 = await p.evaluate(() => window.__q102.settings.holidayLooks);
    await tab(p, 'plan'); const a = await boxReady(p, '', '', 8000) || await boxOf(p); await toSettings(p); await p.click('#prowBtn-holidaylooks'); await sleep(300); await tab(p, 'plan'); const b = await boxReady(p, 'takeover', '', 8000) || await boxOf(p);
    ok(s1 === false && a.kom === '' && a.nk === 0 && a.K === null && b.kom === 'takeover' && b.kd && b.fd && b.K === LINE, '102.5: Feb 2, Settings › fred world › Holiday looks tapped off with the page open: Kitty gone from the box; on again: the takeover back', { s1, a: [a.kom, a.nk, a.K], b: [b.kom, b.K] }); await x.close(); }
  { const x = await openH(at('2027-02-06'), { settings: { holidayCare: false } }), p = x.p, B = await boxReady(p, 'takeover', '') || await boxOf(p); await crunch(p); await sleep(500); const K = await cardOf(p, 'rWeather');
    ok(B.kom === 'takeover' && B.look === '' && B.kd && B.fd && B.H === null && B.K === LINE && K.look === '' && K.kitty === 0, '102.5: Cultural and religious holidays off on Lunar New Year: Kitty still (the takeover, fred bare-headed, no day line), the card the weather look', { B, K }); await x.close(); }
  { const x = await openH(at('2027-02-02')), p = x.p; await toSettings(p); const r = await p.evaluate(() => [...document.querySelectorAll('#pgB-fw .prow')].map(e => e.dataset.prow));
    ok(J(r) === J(['worldmotion', 'crewshow', 'crewnames', 'holidaylooks', 'holidaycare']), '102.5: no new setting (Settings › fred world holds item 97-101\'s rows only)', r); await x.close(); }
  /* no new setting anywhere in Settings, no new saved field (build check round 1: only Settings › fred world's rows were read): every
     Settings row, and the saved settings' keys and the app's localStorage keys after a season day's load and a re-render, as item 101's
     page has them on the same day (its own page on a plain day when item 101's page is not given) */
  const rowsAndKeys = async (pg, d, hook) => { const x = hook ? await openH(at(d)) : await open(pg, { athlete: 'A', browser, now: at(d), route: WX, query: '?sky=sun', repo: REPO, settle: 800 }), p = x.p;
    if (hook) await boxReady(p, phase(d)); else await sleep(1500);
    await p.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('resize')); }); await sleep(600); await toSettings(p); await tab(p, 'plan'); await sleep(1500);
    const k = await p.evaluate(() => { const S = JSON.parse(localStorage.getItem('bluebird.settings.v2') || '{}'); return { ls: Object.keys(localStorage).filter(k => /^bluebird\./.test(k)).sort(), set: Object.keys(S).sort() }; }); k.ls = k.ls.filter(v => !LATER_LS.includes(v));
    await toSettings(p); const rows = await p.evaluate(() => [...document.querySelectorAll('#view-profile [data-prow]')].map(e => e.dataset.prow + (e.querySelector('[id^="prowBtn-"]') ? ':' + e.querySelector('[id^="prowBtn-"]').id : '')));
    await x.close(); return Object.assign(k, { rows }); };
  { const prev = PREV && fs.existsSync(PREV), A = prev ? await rowsAndKeys(PREV, '2027-02-02', false) : await rowsAndKeys(PAGE, '2026-10-29', true), B = await rowsAndKeys(PAGE, '2027-02-02', true);
    ok(A.rows.length > 20 && J(A.rows) === J(B.rows), '102.5: no new setting: every Settings row (' + B.rows.length + ') as ' + (prev ? 'item 101\'s page' : 'a plain day') + ' has them', { A: A.rows.filter(r => !B.rows.includes(r)), B: B.rows.filter(r => !A.rows.includes(r)) });
    ok(A.set.length > 5 && J(A.set) === J(B.set) && J(A.ls) === J(B.ls), '102.5: no new field: the saved settings\' keys (' + B.set.length + ') and the app\'s localStorage keys (' + B.ls.length + ') after Feb 2\'s load and a re-render as ' + (prev ? 'item 101\'s page on Feb 2' : 'a plain day'), { set: [A.set.filter(k => !B.set.includes(k)), B.set.filter(k => !A.set.includes(k))], ls: [A.ls.filter(k => !B.ls.includes(k)), B.ls.filter(k => !A.ls.includes(k))] }); }
  /* review round 3: the Holiday looks row's search words gained "kom kitty cat season" (data-kw only), unchecked: its words are item 101's
     and those four, and a Settings search for the season's name finds the switch (the row shown, nothing else of item 101's matched, no
     "No settings match"); "cat" and "season" show it among others; a word item 101 had (halloween) still finds it */
  { const x = await openH(at('2027-02-02')), p = x.p; await boxReady(p, 'takeover'); await toSettings(p); const kw = await p.evaluate(() => document.getElementById('prowBtn-holidaylooks').dataset.kw);
    const pk = PREV && fs.existsSync(PREV) ? (/id="prowBtn-holidaylooks"[^>]*?data-kw="([^"]*)"/.exec(fs.readFileSync(PREV, 'utf8')) || [])[1] : null;
    ok(pk ? kw === pk + ' kom kitty cat season' : ['kom', 'kitty', 'cat', 'season'].every(w => kw.split(' ').includes(w)), '102.5: the Holiday looks row\'s search words: ' + (pk ? 'item 101\'s and ' : '') + '"kom kitty cat season"', { kw, pk });
    const S = {}; for (const q of ['kitty', 'kom', 'KOM Kitty', 'cat', 'season', 'halloween']) { await p.fill('#setSearch', q); await settle(p, 200);
      S[q] = await p.evaluate(() => { const sh = n => { const e = document.querySelector('.prow[data-prow="' + n + '"]'); return !!e && !e.classList.contains('sf-out') && e.getClientRects().length > 0; }, nm = document.getElementById('setNoMatch'); return { looks: sh('holidaylooks'), care: sh('holidaycare'), none: !!nm && !nm.hidden && nm.getClientRects().length > 0 }; }); }
    await p.fill('#setSearch', ''); await settle(p, 150);
    ok(Object.values(S).every(v => v.looks && !v.none) && ['kitty', 'kom', 'KOM Kitty'].every(q => !S[q].care), '102.5: Settings search finds the Holiday looks switch by the season\'s name ("kitty", "kom", "KOM Kitty": it alone of fred world\'s holiday rows), by "cat" and "season", and by item 101\'s "halloween"', S); await x.close(); }
});

section('motion', async () => {
  /* the box's own: running fred world animations inside it, spots moving (.fwm-go), every 100 ms for ms */
  /* (and the season's own moves by the wrapper they run on, build check round 1: with them dead the other loops kept kgo / fgo / run up) */
  const watch = (p, ms) => p.evaluate(ms => new Promise(res => { const t0 = performance.now(), R = { kgo: 0, fgo: 0, run: 0, max: 0, all: 0, nm: {} }; const look = () => { const W = document.getElementById('planSky'), A = document.getAnimations().filter(a => a.playState === 'running' && /^fw-/.test(a.animationName || ''));
    R.all = Math.max(R.all, A.length); const inW = A.filter(a => W.contains(a.effect.target)); R.run = Math.max(R.run, inW.length); if (W.querySelector(':scope>.rwx-kom.fwm-go')) R.kgo++; if (W.querySelector(':scope>.rwx-fred.fwm-go')) R.fgo++;
    inW.forEach(a => { const w = ['fw-chase-kitty', 'fw-chase-fred', 'fw-speed-l', 'fw-peek'].find(c => a.effect.target.classList.contains(c)); if (w) { const L = R.nm[w] = R.nm[w] || []; if (!L.includes(a.animationName)) L.push(a.animationName); } });
    if (performance.now() - t0 < ms) setTimeout(look, 100); else { R.end = { go: W.querySelectorAll('.fwm-go').length, run: inW.length }; res(R); } }; look(); }), ms);
  const PLAY = { chase: { 'fw-chase-kitty': 'fw-creep', 'fw-chase-fred': 'fw-flee', 'fw-speed-l': 'fw-speed' }, takeover: { 'fw-peek': 'fw-peek' } };
  const plays = (R, ph) => Object.entries(PLAY[ph]).every(([w, n]) => (R.nm[w] || []).includes(n));
  const PLAYS = { chase: 'Kitty creeps up (fw-creep), fred flees (fw-flee), the speed lines run (fw-speed)', takeover: 'fred ducks and peeks (fw-peek)' };
  /* the still pose after the settle (motion on; build check round 2: fred tucked below the edge once his move ended passed, as only Reduce
     Motion's and the switch's poses were read): every wrapper and its drawing untransformed, and placed as drawn: the takeover's fred 45-85%
     above the bottom edge (drawn's peek), each bike's drawing at its spot's left and width, pulled up 7.8% of it, Kitty's behind fred's */
  const rest = p => p.evaluate(() => { const W = document.getElementById('planSky'), Wr = W.getBoundingClientRect(), pb = Wr.top + W.clientTop + W.clientHeight, kom = W.dataset.kom || '', k = W.querySelector(':scope>.rwx-kom'), f = W.querySelector(':scope>.rwx-fred:not(.rwx-out)');
    const moved = [...W.querySelectorAll('.fw-chase-kitty,.fw-chase-fred,.fw-peek,.fw-chase-kitty>svg,.fw-chase-fred>svg,.fw-peek>svg')].map(e => { const c = getComputedStyle(e); return [c.transform, c.translate, c.rotate, c.scale].filter(v => v && v !== 'none').join(' '); }).filter(Boolean);
    const R = { kom, moved, go: W.querySelectorAll('.fwm-go').length };
    if (kom === 'takeover') { const fs = f.querySelector('.fw-peek>svg').getBoundingClientRect(); R.peek = +((pb - fs.top) / fs.height).toFixed(2); }
    if (kom === 'chase') { const B = [[k, '.fw-chase-kitty>svg'], [f, '.fw-chase-fred>svg']].map(([sp, q]) => { const a = sp.getBoundingClientRect(), b = sp.querySelector(q).getBoundingClientRect(); return { dl: +(b.left - a.left).toFixed(1), dw: +(b.width - a.width).toFixed(1), up: +((a.top - b.top) / a.width).toFixed(3), l: b.left, r: b.right }; }); R.bikes = B; R.order = B[0].l < B[1].l; }
    return R; });
  const atRest = R => !!R && !R.moved.length && !R.go && (R.kom === 'takeover' ? R.peek >= .45 && R.peek <= .85 : R.kom === 'chase' ? R.bikes.every(b => Math.abs(b.dl) <= .5 && Math.abs(b.dw) <= .5 && Math.abs(b.up - .078) <= .006) && R.order : false);
  for (const [d, o, what] of [['2027-01-03', {}, 'the chase'], ['2027-02-02', {}, 'the takeover'], ['2027-01-03', { settings: { birthday: '1984-01-03' } }, 'the chase on the birthday (the flame too)']]) {
    const x = await openH(at(d), Object.assign({ motion: true, width: 430, height: 932, settle: 50 }, o)), p = x.p; const R = await watch(p, 9500), B = await boxOf(p);
    ok(B.kom === phase(d) && R.kgo > 0 && R.fgo > 0 && R.run > 0 && R.end.go === 0 && R.end.run === 0, 'round rule a: ' + what + ': Kitty and fred move when first seen, then still by 9.5 s', R);
    ok(plays(R, phase(d)), '102.1: ' + what + ' when first seen: ' + PLAYS[phase(d)] + ', each on its wrapper, none still running at 9.5 s', { nm: R.nm, end: R.end });
    { const S = await rest(p); ok(atRest(S), 'the still pose: ' + what + ', motion on, after the settle (9.5 s): ' + (phase(d) === 'chase' ? 'both bikes at rest where drawn, Kitty behind fred' : 'fred peeking (' + Math.round((S.peek || 0) * 100) + '% of him above the edge), at rest'), S); }
    ok(R.all <= 30, 'budget: at most 30 running fred world animations on the screen (' + what + ', the crew moving too: ' + R.all + ')', R.all);
    const cls = await p.evaluate(() => { const W = document.getElementById('planSky'), Q = window.__q102; return [...W.querySelectorAll(':scope>.rwx-kom,:scope>.rwx-fred')].map(e => ({ own: [...e.classList].filter(c => /^fw-(chase|peek|speed)/.test(c)), c: (Q.FWM.get(e) || {}).c, wrapIn: [...e.querySelectorAll('.fw-chase-kitty,.fw-chase-fred,.fw-peek,.fw-speed-l')].every(w => w.closest('.fwm') === e && w !== e) })); });
    ok(cls.length === 2 && cls.every(c => !c.own.length && Array.isArray(c.c) && !c.c.some(k => /^fw-(chase|peek|speed)/.test(k)) && c.wrapIn), 'motion: no spot carries a self-animating wrapper (fw-chase-*, fw-peek, fw-speed-l) as its class (fwMount\'s o.cls): each is inside its drawing', cls);
    if (!o.settings) { await p.evaluate(() => { window.__q102svg = [...document.querySelectorAll('#planSky>.rwx-kom svg, #planSky>.rwx-fred:not(.rwx-out) svg')]; document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('resize')); }); const R2 = await watch(p, 1800);
      const kept = await p.evaluate(() => { const S = [...document.querySelectorAll('#planSky>.rwx-kom svg, #planSky>.rwx-fred:not(.rwx-out) svg')]; return S.length === window.__q102svg.length && S.every((s, i) => s === window.__q102svg[i]); });
      ok(R2.kgo === 0 && R2.fgo === 0 && R2.run === 0 && kept, 'round rule a: ' + what + ': back in front the same day and a resize (a re-render): nothing moves again, the drawings kept', { R2, kept }); }
    await x.close(); }
  // what they show changes: midnight into Jan 5 (both move again); midnight into Lunar New Year (fred's look: fred moves, Kitty kept still)
  for (const [t0, k0, k1, look, both] of [[at('2027-01-04', 23, 59, 47), 'chase', 'takeover', '', true], [at('2027-02-05', 23, 59, 47), 'takeover', 'takeover', 'lunar-new-year', false]]) {
    const x = await openH(t0, { motion: true, width: 430, height: 932, settle: 50 }), p = x.p; const R = await watch(p, 9800); const a = await boxOf(p); await p.evaluate(() => { window.__q102k = document.querySelector('#planSky>.rwx-kom svg'); });
    const b = await boxReady(p, k1, look, 12000) || await boxOf(p); const R2 = await watch(p, 9500), kk = await p.evaluate(() => document.querySelector('#planSky>.rwx-kom svg') === window.__q102k);
    ok(a.kom === k0 && R.end.go === 0 && b.kom === k1 && b.look === look && R2.fgo > 0 && (both ? R2.kgo > 0 && !kk : R2.kgo === 0 && kk) && R2.end.go === 0 && R2.end.run === 0, 'round rule a: midnight into ' + (look || k1) + ': ' + (both ? 'Kitty and fred move again (what they show changed)' : 'fred moves again in the new look, Kitty (unchanged) does not, his drawing kept') + ', then still', { a: a.kom, R: R.end, b: [b.kom, b.look], R2, kk });
    { const S = await rest(p); ok(atRest(S), 'the still pose: after midnight into ' + (look || k1) + ', motion on, after the settle: ' + (k1 === 'chase' ? 'both bikes at rest where drawn' : 'fred peeking (' + Math.round((S.peek || 0) * 100) + '% of him above the edge), at rest'), S); }
    ok(plays(R, k0) && plays(R2, k1), '102.1: the ' + k0 + ' first seen at 23:59:47: ' + PLAYS[k0] + '; after midnight into ' + (look || k1) + ': ' + PLAYS[k1] + ' again (the peek "now and then": on a change), none running at 9.5 s', { R: R.nm, R2: R2.nm }); await x.close(); }
  for (const [what, o] of [['Reduce Motion', { motion: false }], ['Animate the world off', { motion: true, settings: { worldMotion: false } }]]) for (const d of ['2027-01-03', '2027-02-02']) {
    const y = await openH(at(d), Object.assign({ settle: 50 }, o)), q = y.p; const R = await watch(q, 3000), B = await boxOf(q), rm = await q.evaluate(() => [...document.querySelectorAll('#planSky>.rwx-kom,#planSky>.rwx-fred')].every(e => e.classList.contains('fw-rm'))), tf = await q.evaluate(() => [...document.querySelectorAll('#planSky .fw-chase-kitty,#planSky .fw-chase-fred,#planSky .fw-peek')].map(e => getComputedStyle(e).transform));
    const S = await rest(q);
    ok(B.kom === phase(d) && B.kd && B.fd && R.kgo === 0 && R.fgo === 0 && R.run === 0 && rm && tf.length && tf.every(t => t === 'none') && atRest(S), 'motion: ' + what + ': ' + phase(d) + ': still (no .fwm-go, nothing running, .fw-rm), both characters shown at rest (the still pose: as after the settle)', { R, rm, tf, S }); await y.close(); }
});

section('first', async () => {
  /* kit step (the skeptic's insert finding): Kitty's first drawing waited for nothing: put in inside the render that dresses fred, with his
     jersey's SVG text in Permanent Marker laid out cold (the font's load not even started), it was the heaviest part of that render (fred's
     insert 38-42 ms at 6x quiet, 52.5 busy, against 50). Now his first drawing goes in once the font has loaded or failed, in a task of its
     own after the box's render. Held here: on a page opened in each phase, and with the app open into the season (Jan 1 21:00, back in
     front on Jan 2), the first drawing put in his spot is made with Permanent Marker settled (loaded, or failed on the kit's page, whose
     font file is not beside it: never unloaded or loading), outside wxFred (nothing of the render on the stack) and with fred already
     drawn in the box, and he is then drawn; once the font is in, a phase change (Jan 4 -> 5, back in front) draws him at once, inside the
     render that changes fred, as before (round 3: Kitty's spot swaps at once) */
  const km = p => p.evaluate(() => (window.__q102km || []).slice());
  const firstOk = r => !!r && (r.font === 'loaded' || r.font === 'error') && !r.wx && r.fred;
  for (const d of ['2027-02-02', '2027-01-03']) { const x = await openH(at(d), { file: HOOKEDF }), p = x.p, B = await boxReady(p, phase(d)), R = await km(p);
    ok(!!B && firstOk(R[0]), 'first: ' + d + ' (' + phase(d) + '), the page opened: Kitty\'s first drawing (' + (R[0] ? R[0].key : 'none') + ') put in with Permanent Marker ' + (R[0] ? R[0].font : '?') + ', ' + (R[0] && !R[0].wx ? 'after the box\'s render (not inside wxFred)' : 'INSIDE the render that dresses fred') + ', fred ' + (R[0] && R[0].fred ? 'already drawn' : 'NOT drawn yet') + '; then drawn', { R, B: !!B }); await x.close(); }
  { const x = await openH(at('2027-01-01', 21), { file: HOOKEDF }), p = x.p, a = await boxReady(p, '', 'new-year'), R0 = await km(p); await shiftDays(p, 1); const B = await boxReady(p, 'chase', '', 10000), R = await km(p);
    ok(!!a && !R0.length && !!B && firstOk(R[0]), 'first: the app open into the season (Jan 1 21:00, back in front on Jan 2): Kitty\'s first drawing put in with Permanent Marker ' + (R[0] ? R[0].font : '?') + ', ' + (R[0] && !R[0].wx ? 'after the render (not inside wxFred)' : 'INSIDE the render') + ', fred ' + (R[0] && R[0].fred ? 'already drawn' : 'NOT drawn yet') + '; then the chase drawn', { R0, R, a: !!a, B: !!B }); await x.close(); }
  { const x = await openH(at('2027-01-04', 21), { file: HOOKEDF }), p = x.p, a = await boxReady(p, 'chase'), n = (await km(p)).length; await shiftDays(p, 1); const B = await boxReady(p, 'takeover', '', 10000), R = (await km(p)).slice(n), t = R.find(r => /^kom:takeover/.test(r.key));
    ok(!!a && n >= 1 && !!B && !!t && t.wx && (t.font === 'loaded' || t.font === 'error'), 'first: once the font is in, a phase change (Jan 4 -> 5, back in front) draws Kitty at once, inside the render that changes fred (' + (t ? t.key + ', wxFred ' + (t.wx ? 'on' : 'NOT on') + ' the stack' : 'no takeover drawing') + ')', { n, R, a: !!a, B: !!B }); await x.close(); }
});

section('media', async () => {
  /* the ride and the run's graphite at 390 px, and the computer layout (build check round 1: only the ride at 390 px was opened) */
  for (const d of ['2027-01-03', '2027-02-02']) for (const [where, wo] of [['the ride', {}], ['the run', { sport: 'run' }], ['the computer layout', { width: 1280, height: 800 }]]) {
    const x = await openH(at(d), Object.assign({ settings: Object.assign({ birthday: d.replace(/^2027/, '1984') }, wo.sport ? { sport: wo.sport } : {}), dpr: 2 }, wo.width ? { width: wo.width, height: wo.height } : {})), p = x.p; await boxReady(p, phase(d), 'birthday');
    const lay = await p.evaluate(() => ({ run: document.documentElement.classList.contains('run-theme'), dk: document.documentElement.classList.contains('dk') })), tag = phase(d) + ', ' + where;
    ok(lay.run === !!wo.sport && lay.dk === !!wo.width, 'media: ' + tag + ': opened as ' + where, lay);
    const look = () => p.evaluate(() => { const W = document.getElementById('planSky'), g = W.querySelector('.rwx-g'), d = s => { const e = document.querySelector(s); return e ? getComputedStyle(e).display : 'gone'; }, P = [...g.children].filter(e => e.tagName === 'P'), q = document.createElement('span'); q.style.color = 'CanvasText'; W.append(q); const ct = getComputedStyle(q).color; q.remove();
      const pad = ['paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth'].reduce((n, k) => n + parseFloat(getComputedStyle(W)[k]), 0), K = getComputedStyle(document.getElementById('planSkyK'));
      return { h: +W.getBoundingClientRect().height.toFixed(1), run: document.documentElement.classList.contains('run-theme'), dk: document.documentElement.classList.contains('dk'), lines: +P.reduce((n, e) => n + e.getBoundingClientRect().height + parseFloat(getComputedStyle(e).marginTop) + parseFloat(getComputedStyle(e).marginBottom), 0).toFixed(1), pad, band: getComputedStyle(g).paddingBottom, box: d('#planSky'), edge: getComputedStyle(W).borderTopWidth + ' ' + getComputedStyle(W).borderTopStyle,
        ls: ['planSkyL', 'planSkyH', 'planSkyK'].map(id => { const e = document.getElementById(id); if (!e) return null; const s = getComputedStyle(e); return { id, d: s.display, v: s.visibility, o: s.opacity, h: +e.getBoundingClientRect().height.toFixed(1), c: s.color, fca: s.forcedColorAdjust, sh: s.textShadow }; }),
        kom: d('#planSky>.rwx-kom'), fred: d('#planSky>.rwx-fred'), art: [...W.querySelectorAll(':scope>.rwx-kom>*,:scope>.rwx-fred>*')].map(e => getComputedStyle(e).display), scene: d('#planSky>.rwx-scene'), line: K.display, vis: K.visibility, shadow: K.textShadow, color: K.color, ct, bg: getComputedStyle(W).backgroundColor, fca: K.forcedColorAdjust, n: P.length }; });
    await p.emulateMedia({ media: 'print' }); const pr = await look(); await p.emulateMedia({ media: 'screen' });
    ok(pr.box !== 'none' && pr.line !== 'none' && pr.vis === 'visible' && pr.kom === 'none' && pr.fred === 'none' && pr.scene === 'none' && pr.shadow === 'none' && pr.n === 3, 'print (' + tag + ', the birthday): the art hidden (Kitty, fred, the sky), the three lines kept, without the feather', pr);
    ok(pr.h <= pr.lines + pr.pad + 2 && pr.band === '0px', 'print (' + tag + '): the box the lines\' height and its padding (' + pr.h + ' px; no band kept for the art)', pr);
    ok(pr.ls.every(l => !!l && l.d !== 'none' && l.v === 'visible' && l.o === '1' && l.h > 0 && l.sh === 'none'), 'print (' + tag + '): every line printed: item 100\'s line, the day\'s line and the season\'s (build check round 2: only the season line was read)', pr.ls);
    for (const cs of ['light', 'dark']) { await p.emulateMedia({ forcedColors: 'active', colorScheme: cs }); const fc = await look();
      ok(fc.box !== 'none' && / solid$/.test(fc.edge) && parseFloat(fc.edge) >= 1 && (fc.kom === 'none' || fc.art.every(v => v === 'none')) && (fc.fred === 'none' || fc.art.every(v => v === 'none')) && fc.scene === 'none' && fc.line !== 'none' && fc.vis === 'visible' && fc.color === fc.ct && fc.color !== fc.bg && fc.fca !== 'none' && fc.band === '0px',
        'forced colours (' + cs + ', ' + tag + '): the art hidden, the box\'s edge kept, the season line in the system\'s text colour (' + fc.color + ' on ' + fc.bg + '), no band', fc);
      ok(fc.ls.every(l => !!l && l.d !== 'none' && l.v === 'visible' && l.h > 0 && l.c === fc.ct && l.fca !== 'none'), 'forced colours (' + cs + ', ' + tag + '): every line (item 100\'s, the day\'s, the season\'s) in the system\'s text colour ' + fc.ct + ', forced-color-adjust kept (build check round 2: only the season line was read)', fc.ls); }
    await p.emulateMedia({ forcedColors: 'none' }); await x.close(); }
});

section('desk', async () => {
  for (const d of ['2027-01-03', '2027-02-02']) { const x = await openH(at(d), { width: 1280, height: 800 }), p = x.p, B = await boxReady(p, phase(d)) || await boxOf(p), dk = await p.evaluate(() => document.documentElement.classList.contains('dk')), F = await freds(p), T = await kitties(p);
    const F2 = await fitOfP(p), bad = fitRule(F2), under = await p.evaluate(() => { const t = document.getElementById('rideSec'), b = document.getElementById('planSky'); return !!t && !!b && b.getBoundingClientRect().top >= t.getBoundingClientRect().bottom && Math.abs(b.getBoundingClientRect().left - t.getBoundingClientRect().left) < 2; });
    ok(dk && B.kom === phase(d) && B.kd && B.fd && B.K === LINE && J(F) === J(['planSky']) && T.every(i => i === 'planSky') && under && !bad.length, 'desk: the computer layout (1280 x 800): the box under the ticket in the ' + phase(d) + ', the line, one fred, Kitty only there, the fit rules', { dk, B, F, T, under, bad });
    /* the line seen there (build check round 2: its text was read, never its ink; a line in the panel's own colour passed) */
    const g = await p.evaluate(() => { const e = document.getElementById('planSkyK'), s = getComputedStyle(e); return { color: s.color, op: s.opacity, bg: getComputedStyle(document.getElementById('planSky')).backgroundColor }; }), k = await ink(p, '#planSkyK'), Tw = await wordsOf(p);
    ok(B.Kshown && cr(g.color, g.bg, g.op) >= 4.5 && inked(k), 'desk: the season line shown in the ' + phase(d) + ', ' + cr(g.color, g.bg, g.op).toFixed(1) + ':1 on the panel, painted on top (its glyphs ' + (k && k.core) + ':1 against what is under them)', { g, k, Kshown: B.Kshown });
    ok(titlesOnly(Tw), 'titles only (item 76): the computer layout\'s box in the ' + phase(d) + ': its words, shown and read, are its lines and nothing more', Tw); await x.close(); }
  const y = await openH(at('2027-02-02'), { width: 1440, height: 900 }), q = y.p; await boxReady(q, 'takeover'); await crunch(q); await sleep(700); const K = await cardOf(q, 'rWeather'), F = await freds(q), T = await kitties(q), out = await q.evaluate(() => document.getElementById('planSky').hidden);
  ok(out && K.look === '' && K.same && K.kitty === 0 && J(F) === J(['rWeather']) && !T.length, 'desk (1440 x 900) after Crunch: the box out, the card beside the plan in the weather look, no Kitty, one fred', { out, K, F, T }); await y.close();
});

section('copy', async () => {
  for (const [w, sc] of [[390, 1], [320, 1]]) { const x = await openH(at('2027-02-02'), { width: w }), p = x.p; await boxReady(p, 'takeover'); const before = await p.evaluate(() => window.__q102.dbgDump()); await crunch(p); await sleep(500); const after = await p.evaluate(() => window.__q102.dbgDump());
    const has = s => /KOM Kitty|fred is back|kitty|KITTY/i.test(String(s));
    ok(!!before && !!after && !has(before) && !has(after), 'copy: Copy for troubleshooting on Feb 2 (' + w + ' px), before and after Crunch: no season line, no Kitty (the box is not in the copied screen text; the season is date-only, the report\'s date already says it)', { before: has(before), after: has(after) }); await x.close(); }
});

section('wording', async () => {
  let added = ''; try { added = execFileSync('git', ['-C', REPO, 'diff', '-U0', BASE, TIP, '--', 'index.html'], { encoding: 'utf8', maxBuffer: 64 << 20 }).split('\n').filter(l => l.startsWith('+') && !l.startsWith('+++')).join('\n'); } catch (e) { added = 'git: ' + e.message; }
  const hits = (added.match(/.{0,40}(strava|segment|zwift).{0,40}/gi) || []);
  ok(added.length > 0 && !/^git:/.test(added) && !hits.length, '102.3: no Strava, segment or Zwift wording in the item\'s lines of index.html (' + added.split('\n').length + ' lines added in ' + BASE + '..' + TIP + ')', hits.slice(0, 5));
  for (const d of ['2027-01-03', '2027-02-02']) { const x = await openH(at(d)), p = x.p; await boxReady(p, phase(d)); const t = await p.locator('#planSky').ariaSnapshot(), v = await p.evaluate(() => document.getElementById('planSky').innerText);
    ok(!/strava|segment|zwift|leaderboard/i.test(t + v), '102.3: the box in the ' + phase(d) + ': no Strava, segment, Zwift or leaderboard wording (read or shown)', t); await x.close(); }
});

section('webkit', async () => {
  const wk = await webkit.launch();
  /* review round 3: the Mac's own Safari text (WebKit's -apple-system-body root, 13 px: no override), on the computer layout and at 390 and
     430 px, and an iPhone at 430 px with a smaller text size (15 px), with the birthday's takeover among them: there the season line fits on
     one row beside Kitty, over the peeking fred's column, and the party hat rises above his spot (the band kept the rows clear of his spot
     only); the earlier cases (320 px / 200%, 390 px / 17 px) wrap the line and never saw it */
  const BD = { settings: { birthday: '1984-02-20' } }, WC = [];
  for (const [w, h, sc] of [[320, 568, 2], [390, 844, 17 / 16]]) for (const d of ['2027-01-03', '2027-02-02']) WC.push([w, h, sc, d, '', {}]);
  for (const [w, h, sc] of [[1280, 800, 1], [1440, 900, 1], [430, 932, 1], [430, 932, 15 / 16], [390, 844, 1]]) WC.push([w, h, sc, '2027-02-20', 'birthday', BD]);
  for (const [w, h, sc] of [[1280, 800, 1], [430, 932, 1]]) WC.push([w, h, sc, '2027-02-02', '', {}], [w, h, sc, '2027-01-03', '', {}]);
  try { for (const [w, h, sc, d, look, o] of WC) {
    const x = await openH(at(d), Object.assign({ browser: wk, noErrs: true, width: w, height: h, scale: sc, settle: 600 }, o)), p = x.p, B = await boxReady(p, phase(d), look) || await boxOf(p); await p.evaluate(() => document.getElementById('planSky').scrollIntoView({ block: 'start' })); await sleep(200);
    const F = await fitOfP(p), bad = fitRule(F), S = phase(d) === 'chase' ? await speedOf(p) : null; if (S && !speedOk(S)) bad.push('the speed lines ' + J(S));
    ok(B.kom === phase(d) && B.look === look && B.kd && B.fd && B.K === LINE && !bad.length, 'webkit: ' + w + ' px at ' + F.root + ' px text' + (sc === 1 ? ' (no override: the Mac\'s own)' : '') + ', the ' + phase(d) + (look ? ' on the birthday (the party hat)' : '') + ': drawn, the line, the fit rules' + (S ? ', the speed lines in the box\'s ink trailing Kitty' : '') + ' (box ' + F.h + ' px)', { bad: bad.slice(0, 6), B: [B.kom, B.look, B.kd, B.fd, B.K] });
    await x.close(); ERRS.push(x.errors.filter(e => !/^console: Not allowed to load local resource: file:/.test(e))); } } /* (WebKit's own word on a file:// page's fonts and manifest, as q101 webkit) */
  finally { await wk.close(); }
});

section('main', async () => {
  for (const [what, pg] of [['main', MAIN], ['item 101\'s page', PREV && fs.existsSync(PREV) ? PREV : null]]) {
    if (!pg) { console.log('  note: no ' + what + ' given: its check is skipped'); continue; }
    for (const [d, phase] of [['2027-01-03', 'chase'], ['2027-02-02', 'takeover']]) { const x = await open(pg, { athlete: 'A', browser, now: at(d), route: WX, query: '?sky=sun', repo: REPO, settle: 1500 }), p = x.p;
      if (what === 'main' && await p.evaluate(() => document.documentElement.innerHTML.includes('const KOM_LINE='))) {
        /* item 102 on main (merged as b55b7a5, v126, Dec 4 2026): main has all of it, not a part: on Jan 3 the chase and on Feb 2 the
           takeover in the box, live, Kitty's spot drawn in that phase beside fred's, the season line word for word and shown (item
           101's page, PREV, still has none of it) */
        const build = await p.evaluate(() => +((/fred-shell-v(\d+)/.exec(document.documentElement.innerHTML) || [])[1] || 0));
        const b = await until(() => p.evaluate(([L, ph]) => { const W = document.getElementById('planSky'), K = document.getElementById('planSkyK'), k = W && W.querySelector(':scope>.rwx-kom[data-k="' + ph + '"] svg'), f = W && W.querySelector(':scope>.rwx-fred:not(.rwx-out) svg');
          const line = K ? K.textContent.replace(/\s+/g, ' ').trim() : null; return !!W && W.dataset.wx === 'live' && W.dataset.kom === ph && !!k && !!f && line === L && K.getClientRects().length > 0 && { kom: W.dataset.kom, line, kitty: k.getAttribute('class') }; }, [LINE, phase]), 20000);
        ok(build >= 126 && !!b, 'main: item 102 merged (v' + build + '): on ' + d + ' the ' + phase + ' in the box, Kitty and fred drawn, "' + LINE + '" shown', { build, b });
        await x.close(); continue; }
      const m = await p.evaluate(() => ({ kom: document.querySelectorAll('[data-kom],.rwx-kom,#planSkyK,.fw-kitty-svg,.fw-bike-svg').length, box: !!document.getElementById('planSky') }));
      ok(!m.kom, what + ': no Kitty and no season line on ' + d + ' (the item 102 screens skip there)', m); await x.close(); } }
});

for (const [n, f] of sections) {
  if (ONLY.length && !ONLY.includes(n)) continue;
  console.log('-- ' + n);
  try { await f(); } catch (e) { ok(false, n + ': threw', String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
}
if (KPS.cases) console.log('  kpaint note: what Kitty\'s spot paints read on ' + KPS.cases + ' takeover cases in ' + KPS.reads + ' reads; ' + KPS.again.length + ' needed more than two reads or were not read' + (KPS.again.length ? ' (above)' : ''));
const errs = ERRS.flat().filter(e => !/net::ERR|Failed to load resource/.test(e));
ok(!errs.length, 'no page errors or console errors', errs.slice(0, 8));
await browser.close();
for (const f of MADE) fs.rmSync(f, { force: true });
C.done('item 102: KOM Kitty season');
