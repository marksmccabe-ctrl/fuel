// node q104.test.mjs <null.html> [main null.html]   (cd into this folder first) -- item 104: Races, the race-site win.
// Every numbered point, QA line and decision (QUEUE.md item 104; DECISIONS.md "Item 104", Build):
//   cache    sw.js CACHE = APP_BUILD = fred-shell-v128 or later; the fred world bundle (both blocks) byte for byte main's (v9 unchanged)
//   trigger  104.1: which races show the race site: a PR by the graffiti's rule (its "Overall PR" line, all-time or in its age group, among
//            the wins saved with it, or worked out for a race saved before wins were: kitr3, kitr5 and kitr7, an older PR beaten later
//            keeping its own) or a place 1-3 (AG, gender or overall); never the first race at a distance with no podium (kitr1, kitr2,
//            kitr4), a slower race, a place 4 or worse, an upcoming race, a podium with no finish time; the banner's words (PR, AG PR,
//            #1 of 170 AG, #2 gender, #3 of 2200 overall: the placings order, a place as the app words places, never the hero's
//            percentile chips' ordinals) and the time; a spreadsheet Replace that changes a race's time: the PR follows the time it now
//            has (slower: no PR, no site; faster: a PR, its site); titles only: every word in the site is the banner's, and the hero
//            says exactly what main's says for the same race beside it; 104.2: on the race's own detail, at its hero's foot (under
//            the chips, to the hero's edges), nowhere else (not on the Races tab, not on Ready, Freddy: that screen after a win's Save, its graffiti and all, byte for byte
//            main's); the Races page's order and the Last race card's markup exactly main's for the same races
//   once     104.1 / QA: a new PR plays once (every figure moves in its own way, then settles in 5.5-9.5 s, nothing left running); its mark per race on this
//            device (bluebird.raceSite.v1 done[id]) spent when its figures start to move (a site under the fold at 320 px / 200%, never
//            scrolled to: kept, and it plays the next time it is seen); then still for good: Back and See race, the Races tab and Plan and
//            back, a new app open while it shows (it does not move again) and after it, a reload, a new width that draws it again (four
//            crew); another new race plays for itself;
//            Reduce Motion lands it still (no move, the mark spent: back with motion, still); Animate the world off the same; a race
//            already on this device when its mark began never plays (the kit's seed without a mark: 'old'), nor one saved before the mark
//            that reached it later (its first showing saving its wins, a win line ticked: still each time); imported races never play:
//            source csv (the spreadsheet importer, the AI's file), a races file brought in on this device (raceJsonApply marks the ids
//            it stored: a bare array whose rows carry no id too) and a full backup restored (Restore a backup: restoreAll marks them,
//            the graffiti too), whatever their place or time, their site still; a race to come in that backup or file is not (its results
//            were not imported): typed in here later through Add your results, a PR and AG 2, its site plays once, and after a restore
//            its graffiti on Ready, Freddy too, the finished races beside it still; a device with no races and no mark (a new rider): its
//            mark begins at boot, before any detail or sync, so its first win saved there plays once (also reloaded before its showing);
//            review round 7: a race to come already here whose results come in a races file (its id with a newer save, or another id with
//            its name and date, Replace) or a backup (its id): imported, marked at the import, the site still, the graffiti never playing on
//            the Races tab; a race opened from another's detail (a race to come's Last time here, Open that race): its site drawn, seen,
//            playing once (phone) or landing still (Reduce Motion, the computer layout), the views parked and put back, still the next time
//   edit     a played race edited (saved again): still, its figures there; a race finished before the mark edited into a win (kitr2, AG
//            place 2 added): still; one saved after the mark edited into a win plays at its next showing, '#2 of 170 AG'; a race to come
//            entered before the mark, given its results now: plays; an upcoming race saved now, its detail shown (no site: its mark untouched), then given its results (a PR): plays; a new
//            race with no win, its detail shown: no mark; an older PR beaten by a newer race: the new one plays ('PR'), the old one
//            keeps its still site; a race deleted from its detail: the detail closes with no art left, its mark goes at the next write
//   graffiti the Races tab's graffiti keeps item 1's rule and its own once (bluebird.graffitiSeen.v1): its card's draw plays the first time
//            the tab shows the new PR and not again; the race site playing first (the detail opened from Plan) leaves the graffiti's mark
//            alone, and the graffiti's leaves the site's alone; each plays once for itself
//   html     104.3: the time and what it won are visible HTML in the banner (in the accessibility tree), the art and the arch aria-hidden;
//            white on the banner 4.5:1 or more against the brightest pixel under its letters (320 px / 200%, 390 px at 100 and 150%, 430
//            px, the computer layout); the detail's 44 px targets kept; titles only (no new explanation line in the hero); the finish
//            arch laid out (two posts at the art's sides reaching its foot, the chequered beam across them behind the banner, 20 px of it
//            showing each side of the banner, the longest too, at 320/375/430 px with 200% text and the computer layout) and painted (review
//            round 7: it and its parts seen, each post taken out changing 60% of its box, the beam beside the banner navy and white each
//            side, at every width, under the longest banner too); the site at the
//            hero's foot and edges at every width; the art 150-210 px tall (46vw clamped) at the hero's foot, every figure standing on
//            it at its own height (a friend 80%, the rider 92%, fred 66% of the art's), none cut at its top, each at its own place across the arch (decision 2: half the crew at each side, the rider left of the
//            middle, fred right of it), under the longest banner too; no red in
//            the arch or the banner but coral #F26B5B; at 320 px / 200% the longest banner (PR and all three places) wraps inside the site
//   fred     fred at most once on screen (the site's; Plan's parked), signed in with a built rider after a Crunch, phone and computer
//            layout; Coach Ashley in no drawing (no ashley part, no scene); the figures: the rider (the user's own: RIDER99's kit) with a
//            medal, fred with his champagne, the crew with no medal; no holiday dress (Dec 24's winter look, item 101's race-day look on
//            the race's own date): fred's drawing exactly FW.bird({champ:true}), the rider's exactly riderOutfit(rider, [], the medal)
//   crew     the crew are the race date's five of item 100 (data-i: crewOf(crewDay(date)), the first two, four on the computer layout),
//            every one in docs/LEGAL.md's "Crew likenesses", none glum (Marc's flat tyre and frown: the next of the five stands there), each
//            cheering (rwCheer: arms up, thumbs, horns or a wave; no straight face, frown or knitted brows; drawn exactly so, on dates whose
//            five hold Marc); Show the crew off: the rider and fred only, at their own places, and it still plays (both move, their arms and
//            wings too, settle, the mark spent); on the run's
//            side the detail wears no graphite and the crew stand there (decided)
//   media    print and forced colours: the arch and the art out, the banner's words shown (an edge in forced colours); a win opened in
//            forced colours, then forced colours off with the detail open: its figures drawn there (no reopen), playing then with motion
//            (the mark spent only then), still under Reduce Motion, rwDraw not looping while the art has no width
//   motion   built after the detail's first paint (no figure when openRaceDetail returns; a frame drawn before the build); every figure moves
//            (the first friend and the rider pumping both arms, the second friend the right one, fred flapping, all bobbing); at most 30 FW
//            animations running while it moves (phone 2 crew, computer layout 4); every figure painted: while it moves, once it settled and at the
//            next showing (nothing of it or over it see-through, hidden or clipped, and a share of its box changes in a screenshot when it is
//            taken out), motion on, phone and computer layout; none targets a spot itself (no self-animating wrapper);
//            nothing running or left in the page once the detail closes; nothing running while the page is hidden (loopWhileVisible);
//            while the site shows, the views not showing are parked (Plan's art emptied, in FWP) and come back as they were once it closes
//            (after a Crunch too, every spot of every tab: the same drawing, key and stillness, the rider on Plan's Closet card among them)
//            (the World chosen: the site drawn all the same, fred once; they stay parked, the World's own rule); no confetti: every
//            drawing under the arch is one of its figures; with motion on, Plan's art that moved comes back still once a site closes (a
//            played race's, a new one's, and with the World chosen: parked, still seen), and so does the Journal's World header; on the computer layout 1-5 and / switch no tab
//            behind an open detail (still and moving, the World chosen and not: Races and the detail kept, fred once, the budgets), nor behind
//            Compare age groups or the race flow, and all work again once each closes (Esc, Back, Close)
//   budgets  signed in with a built rider after a Crunch (the avatars and Plan's art), phone and computer layout: at most 1,200 FW nodes on
//            the page; the site's build at 6x (rwDraw: the strings, the inserts and a forced layout) at most 50 ms (median of 5, each
//            drawn anew), and the close (rwClose: the views' art put back) at most 50 ms
//   parts    each figure an FW call (rwFig) returning an svg with xmlns that FW.plain makes free of var(), and one an <img> can draw
//            to a canvas that stays readable (item 105's share card); the rider's medal (gold disc and coral ribbon) on that canvas for every
//            hair style (Covered held while the bundle is v9: its head covering is drawn over the medal, design-chat Ask 3)
//   copy     the troubleshooting copy and a backup carry no once-mark (bluebird.raceSite.v1 is device-local): both the same before and
//            after a site plays and after one lands still, the times they were made aside
//   devices  two devices on q91's Firebase stand-in: a PR saved on A plays once on A, reaches B and plays once on B for itself, then
//            still on both; the races already on B before its mark (A's seed, synced down) never play there; no once-mark in the cloud;
//            an old race B saved again (its wins) reaching C, which held it, and D, whose mark began after it was made and which first gets
//            it now: still on both; the spreadsheet importer on A replacing a race already in the list (an upcoming race given its results)
//            and adding one that is not (2019, AG 2): source csv, still on A and, synced, on B; a device holding its own data (or another account's) taking the account's data at sign-in
//            (Replace: syncReplace and a reload): an old race first arriving with a later save's stamp is old there, still; a new one plays
//   main     (with [main null.html]) main before item 104, and the page before the merge (Q104_PREV, default
//            ../../fred/null-2fb6e2e-v127.html: main 2fb6e2e's, v127): the race detail with no race site (no #rdWin, no fred world spot);
//            (the merge, Dec 9 2026: main 26db949, v128) main with item 104 (any one of its parts in the page: the site's box #rdWin, the
//            banner's .rw-ban rule, rwOpen or rwDraw, the once-mark's key bluebird.raceSite.v1) must have the rest, not a part, read
//            from main's own page (no hook): the build v128 or later (APP_BUILD = sw.js CACHE beside it); a winning race's detail
//            (kitr7, a PR) opened from the Races list at 390 x 844 with motion on: the site the hero's last part, at its foot and edges
//            under the chips; the finish arch (aria-hidden: two posts reaching the art's foot at its sides, the chequered beam across
//            them behind the banner, 20 px of it each side); the banner's real text (PR 5:03:30: white on navy, in the accessibility
//            tree); the art 150-210 px; the crew's two, the rider with the medal and fred with his champagne drawn, seen and standing on
//            the art's foot; every figure moving once (the friends and the rider pumping, fred flapping), the race's mark on this device
//            spent then (bluebird.raceSite.v1), settled, nothing left in the page after Back; still the next time and after a reload
//            (the mark kept); a race with no win (kitr1) and a race to come (kitr8): no site; a place 1-3 with no PR (kitr6): its site
//            drawn and seen, the banner #3 of 30 AG 1:11:10; a race the spreadsheet importer brought in (a PR, source csv), here and on
//            another device (reaching this one saved after its mark began, no mark for it here): its site drawn, still; another device
//            holding the same races when its mark began: the PR still there, marked old; (a skeptic, Dec 9) at 1280 x 800 (the 760 px
//            dialog) four crew, the rider and fred (ccccrf) drawn, seen and on the art's foot under the arch and banner, the site at the
//            hero's foot and edges, each moving once; the crew switched off: the rider and fred only; a new PR under Reduce Motion, and
//            with Animate the world off, lands still with its mark spent then, and motion back on later (Reduce Motion off; Animate on,
//            the page again with the mark kept) leaves it still; (a second skeptic, Dec 9) each friend their own drawing, cheering, with
//            no medal of their own (friend 3, who wears one, at a restored backup's race) and none Coach Ashley, no scene cut, nothing
//            under the arch but its figures, each an svg with xmlns, at most 30 loops; a backup (Download a backup) after the play
//            naming none of the mark (its key; its start and the spent time as found by value, skeptics 3-6's lines below) and
//            the troubleshooting copy as it was before the play; 1-5 and / switch no tab behind the open detail (1280 px); a win on
//            Oct 5: Marc (flat tyre, frown) not there, the next of the
//            five standing in; a 2nd in gender and a 1st overall win, a podium with no time does not; built after the detail opens (no
//            figure when the click returns); a 2019 race made and saved after the mark plays once, every figure paused while the page is
//            hidden; a race saved before the mark (from Oct 1) old at its first showing; kitr2 (old) edited into a win by hand: still,
//            old; Dec 24 and the race's own date: no holiday dress (fred exactly FW.bird({champ:true}), the rider their kit and the
//            medal); 320 px / 200%: under the fold the move and the mark kept until it is scrolled to; the site played first (over
//            Plan) leaves the graffiti's mark alone and the Races tab then plays the graffiti, the graffiti first leaves the site's and
//            See race plays the site; Plan's art parked while the site shows, back on Back; print and forced colours: the arch and the
//            art out, the banner's words shown; the run's side: no graphite, the crew there; a spreadsheet Replace (source csv), a
//            races file and a backup restored (the graffiti marked too): still; a race to come in a races file on an empty device: its
//            results typed in later play its site once; (skeptic 3, Dec 9) the mark by value: a backup and the troubleshooting copy
//            the same before kitr7 plays, after it and after kitr6 lands still, and the same as on a device whose mark holds every race
//            old (their times aside), none holding the mark's start or a spent time (whole or as ms) under any key; (skeptic 4, Dec 9)
//            that other device's mark begun on Feb 1, not Jan 1, so the start in any spelling the comparison keeps (seconds, its day)
//            shows as a difference, and each time it sets aside (ISO in any zone, ms, the date string) read back: none holds either
//            start (to the second) or a spent time (to the ms) [skeptic 5: the comparison then set aside every time by its shape, so the
//            start's day as ms, ISO or the date string, and a time whose '+0900' it left outside, passed]; (skeptic 5, Dec 10) only
//            the times each writes about itself set aside, by place (the backup's "exported", the copy's head line and "when"), each
//            the time it was made, and every other time compared, so the start in any spelling that tells Jan 1 from Feb 1 (its day
//            in any shape) differs, and a spent time to the second differs from what its place held before the play (kitr7 opened
//            1.1 s after); a zone with no colon ('+0900') read back too [skeptic 6: those places took any digits, any zone and the
//            zone's name, and only the instant was read back, so the start's day and a spent time passed inside them]; (skeptic 6,
//            Dec 15) each such place, whole, is the page's own spelling (toISOString's; the head line its Date's string) of a moment
//            between the page's clock just before and just after the text was made. Not seen: a spent time coarser than the second
//            (10 s, a minute or more) in a place that held the time the text was made before the play; a start in a spelling that
//            does not tell Jan 1 from Feb 1 (its year, its day of the month or its time of day alone); which moment of that span the
//            text's own time names; the backup's file name (only its text is read); on Dec 24 and the
//            race's own date each friend their own drawing, cheering (none Coach Ashley), no scene cut, nothing else under the arch; a
//            win on Sep 26 (friends 3 and 4): friend 4's own straight face a grin, friend 3's own medal off; no page errors.
//            What main is held to: the build's decisions 1-13 and 19 of the 22 choices for Mark (QUEUE_LOG) each have a case or more
//            sampled on main's own page, not every case of each. Not on main: choice 16 (the account's data taken at sign-in keeps the
//            mark) and choice 15's sync (its rule is sampled without sync), which need a signed-in device pair (devices); choices 21
//            and 22 (item 1's graffiti holes; the medal on a coral kit and under v9's head covering: nothing of item 104's to see); the
//            cheer's frown, brows and flat tyre (Marc's alone, who never stands at a win: the rule written out, never reached on
//            main). The other cases (the budgets, the measured contrast and paint, the banner's wrap, the hero's words, Ready, Freddy
//            and the Races page against PREV, the parts on a canvas, every tab parked after a Crunch, the World chosen, the shortcuts after
//            each panel, a new width, a new app open, sync) are q104's other sections, which runkit runs on each later item's page.
//            Once main has item 104, cache and trigger match the page before the merge (PREV), not main: main's own page there would
//            be the page matched against itself
// Every check a "still" site makes needs its figures drawn and to be seen (an empty site, or an invisible one, is never still). Q104_ONLY=section,section runs some sections.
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
const PREV = process.env.Q104_PREV === undefined ? path.resolve(HERE, '../../fred/null-2fb6e2e-v127.html') : process.env.Q104_PREV; /* main's page before the merge (2fb6e2e, v127): the main section, and the page cache and trigger match once main has item 104 */
/* item 104 in a page: any one of its parts (the site's box, the banner's rule, rwOpen or rwDraw, the once-mark's key), so a main with a part
   of it is held to all of it */
const has104 = s => s.includes('id="rdWin"') || s.includes('.rw-ban{') || /\nfunction rw(Open|Draw)\(/.test(s) || s.includes('bluebird.raceSite.v1');
/* main's page: the bundle blocks, the Races page and the card to match (main before item 104; once main has it, the page before the merge,
   PREV: main's own would be the page matched against itself) */
const MAIN0 = MAIN || path.resolve(HERE, '../../fred/null.html'), MAINREF = fs.existsSync(MAIN0) && has104(fs.readFileSync(MAIN0, 'utf8')) ? PREV : MAIN0;
const refGone = name => { if (MAINREF && fs.existsSync(MAINREF)) { if (MAINREF !== MAIN0) console.log('  note: ' + name + ': main has item 104, so the page matched here is the one before the merge (' + MAINREF + ')'); return false; } ok(false, name + ': main has item 104, and the page before it (Q104_PREV, ' + PREV + ') is not there', { MAIN: MAIN0, PREV }); return true; };
const C = checker('q104 '), ok = C.ok, ERRS = [];
const SRC = fs.readFileSync(PAGE, 'utf8');
const HAS = /\nfunction rwDraw\(/.test(SRC) && SRC.includes('.rw-ban{');
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function until(fn, ms = 15000, step = 100) { const t = Date.now(); let v; while (Date.now() - t < ms) { try { v = await fn(); } catch (e) { v = null; } if (v) return v; await sleep(step); } return v; }
const J = v => JSON.stringify(v);
const browser = await chromium.launch();

// the hooked copy: the app's own state handed out (as q97-q103 do); every rwDraw run timed (its build, inserts and a forced layout of the
// site; whether it drew, and how many frames had been drawn since the detail opened); openRaceDetail noted (the site's art when it returns)
const HOOK = "\nObject.defineProperty(window,'__q104',{configurable:true,get(){ return {FWM, FWP, fwMount, RW, RW_KEY, GF_KEY, rwWin, rwFresh, rwState, rwMark, rwComp, rwFig, rwCheer: typeof rwCheer==='function' ? rwCheer : undefined, rwGlum: typeof rwGlum==='function' ? rwGlum : undefined, rwLabels, holCur, upsertRace, rfWins, getRace, deleteRace, openRaceDetail, rdClose, normalizeRace, gfFresh, dbgDump, backupData, raceJsonApply, crewOf, crewDay, riderNow, goTo, get races(){ return races; }, get settings(){ return settings; }, get RWPK(){ return RWPK; }, get FWPON(){ return FWPON; }}; }});\n"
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
/* (review round 6: seen: the figures whose svg can be seen, not only there: laid out, visible, and it and every box over it opaque, unfiltered, unclipped, unmasked) */
const S = p => p.evaluate(() => { const seen = s => { const v = s.querySelector('svg'); if (!v || !v.getClientRects().length || getComputedStyle(v).visibility !== 'visible') return false; let o = 1; for (let e = v; e; e = e.parentElement) { const c = getComputedStyle(e); o *= +c.opacity; if (c.filter !== 'none' || c.clipPath !== 'none' || (c.maskImage || 'none') !== 'none') return false; } return o > .99; };
  const Q = window.__q104, b = document.getElementById('rdWin'), sp = b ? [...b.querySelectorAll('.rw-s')] : [], A = document.getAnimations().filter(a => String(a.animationName || '').startsWith('fw-') && a.playState === 'running');
  let mark = {}; try { mark = JSON.parse(localStorage.getItem(Q.RW_KEY) || '{}').done || {}; } catch (e) {}
  return { open: !document.querySelector('.rd-modal') ? false : !document.querySelector('.rd-modal').hidden, id: Q.RW.id, has: !!b, ban: b ? b.querySelector('.rw-ban').textContent : null, n: sp.length, drawn: sp.filter(s => s.querySelector('svg')).length, seen: sp.filter(seen).length,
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
  return (await until(async () => { const s = await S(p); return s.open && s.id === id && s.drawn === (n || s.n) && s.n > 0 ? s : null; }, 15000)) || S(p); /* (not drawn as asked: the site as it stands, for the check to read) */
}
const back = async p => { await p.click('.rd-modal .rd-back'); await until(() => p.evaluate(() => document.querySelector('.rd-modal').hidden)); await sleep(150); };
const hidePage = (p, hidden) => p.evaluate(h => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => h ? 'hidden' : 'visible' }); document.dispatchEvent(new Event('visibilitychange')); }, hidden);
const appOpen = async p => { await hidePage(p, true); await p.evaluate(() => { const D = Date.now; window.__q104now = D; Date.now = () => D() + 31 * 60e3; }); await hidePage(p, false); await p.evaluate(() => { Date.now = window.__q104now; }); };
/* moving: some figure in .fwm-go within ms; still: none for ms */
const moves = (p, ms = 2500) => until(async () => (await S(p)).go > 0, ms, 50);
/* review round 5: what each figure does while the site moves. moves() is content with one figure, and the figures start some 50-300 ms apart,
   their loops at phases of their own: so a sampler in the page (from before the race opens), every 50 ms: the most in .fwm-go at once with
   none still, and per figure the loops it ran and the arms that pumped. Decision 2: all bob; the first friend and the rider pump both arms,
   the second friend its right one, the others none; fred flaps */
const figWatch = p => p.evaluate(() => { const Q = window.__q104, W = window.__q104f = { all: 0, f: [] }; clearInterval(window.__q104fi); window.__q104fi = setInterval(() => { const sp = [...document.querySelectorAll('#rdWin .rw-s')]; if (!sp.length) return;
  const go = sp.filter(s => s.classList.contains('fwm-go')).length; if (!sp.some(s => { const r = Q.FWM.get(s); return r && r.s; })) W.all = Math.max(W.all, go);
  sp.forEach((s, j) => { const f = W.f[j] || (W.f[j] = { k: s.className.match(/rw-([crf])\b/)[1], run: {}, arms: {} }); s.getAnimations({ subtree: true }).forEach(a => { if (a.playState !== 'running') return; f.run[a.animationName] = 1; const t = a.effect.target;
    if (a.animationName === 'fw-ch-pump') ['l', 'r'].forEach(k => { if (t.classList.contains('fw-ch-arm-' + k)) f.arms[k] = 1; }); }); }); }, 50); });
const figRead = p => p.evaluate(() => ({ all: window.__q104f.all, f: window.__q104f.f.map(f => f.k + ':' + Object.keys(f.run).map(k => k.replace('fw-ch-', '')).sort().join('+') + ':' + Object.keys(f.arms).sort().join('')) }));
const figsOk = (w, n) => w.all === n && w.f.length === n && w.f.every((t, j) => { const [k, run, arms] = t.split(':'), L = run.split('+'); return L.includes('bob') && (k === 'f' ? L.includes('flap') : arms === (k === 'r' || j === 0 ? 'lr' : j === 1 ? 'r' : '')); });
const figsAll = async (p, n, ms = 4000) => (await until(async () => { const w = await figRead(p); return figsOk(w, n) ? w : null; }, ms, 100)) || figRead(p);
/* (round 2: a site shown is never "still" with no figures in it; with n, exactly n drawn; review round 6: nor with figures that cannot be seen) */
const staysStill = async (p, ms = 2500, n) => { const t = Date.now(); let m = 0; while (Date.now() - t < ms) { const s = await S(p); m = Math.max(m, s.go, s.mine); await sleep(100); } const s = await S(p);
  return m === 0 && (!s.has || s.n > 0 && s.drawn === s.n && s.seen === s.n) && (n == null || s.drawn === n); };
/* a race the app saves now (as rfCommit does: upsertRace, then its wins) */
const save = (p, r) => p.evaluate(r => { const Q = window.__q104; let x = Q.upsertRace(r); if (x.status === 'done') x = Q.rfWins(x); return x.id; }, r);
const R70 = (id, date, sec, o = {}) => Object.assign({ id, date, name: 'IRONMAN 70.3 Kit Lake', type: '70.3', location: 'Kit Lake, WI', startTime: '07:00', swim: { dist: 1900, unit: 'm', sec: 2080 }, t1: { sec: 200 }, bike: { dist: 56, sec: 9300, avgWatts: 199 }, t2: { sec: 130 }, run: { dist: 13.1, sec: sec - 11710 }, overall: { sec, place: 300, finishers: 2200, agPlace: 15, agFinishers: 170 }, weather: { tempF: 72, humidity: 60 } }, o);

/* results typed in for a race to come, as a rider does (its detail, Add your results, Save): stands on Ready, Freddy, its graffiti there */
const fill = (p, f, v) => p.evaluate(([f, v]) => { const el = document.querySelector('.rf-modal:not(.rd-modal) [data-f="' + f + '"]'); el.value = v; ['input', 'change'].forEach(t => el.dispatchEvent(new Event(t, { bubbles: true }))); }, [f, v]);
async function results(p, v) { await p.click('.rd-modal [data-rd="results"]'); await until(() => p.evaluate(() => !!document.querySelector('.rf-modal:not(.rd-modal) [data-f="overall.sec"]')), 5000);
  for (const k in v) await fill(p, k, v[k]); await p.evaluate(() => document.querySelector('.rf-modal:not(.rd-modal) [data-rf="save"]').click()); await until(() => p.evaluate(() => !!document.querySelector('.rf-cele .gf-pr')), 6000); }
/* what of the race site is on Ready, Freddy (item 104.2: nothing; null: no such screen) */
const onCele = p => p.evaluate(() => { const c = document.querySelector('.rf-cele'); return c ? c.querySelectorAll('[class^="rw-"], .rw, #rdWin').length : null; });
const TOC = { id: 'toc1', date: '2026-10-25', name: 'IRONMAN 70.3 Kit Lake', type: '70.3', location: 'Kit Lake, WI', startTime: '07:00', status: 'upcoming', createdAt: '2026-08-01T18:00:00.000Z', updatedAt: '2026-08-01T18:00:00.000Z' }, WON = { 'overall.sec': '4:58:20', 'overall.agPlace': '2', 'overall.agFinishers': '40' };

const sections = [];
const section = (name, fn) => sections.push([name, fn]);

/* ---------------------------------------------------------------- cache, bundle */
section('cache', async () => {
  const sw = fs.readFileSync(path.join(path.dirname(PAGE), 'sw.js'), 'utf8'), cache = (/const CACHE = '([^']+)'/.exec(sw) || [])[1], build = (/const APP_BUILD='([^']+)'/.exec(SRC) || [])[1], v = s => +((/v(\d+)$/.exec(s || '') || [])[1] || 0);
  ok(cache && cache === build && v(build) >= 128, 'cache: sw.js CACHE = APP_BUILD, v128 or later (' + build + ')', { cache, build });
  if (refGone('cache')) return;
  const blk = s => [(/<style id="fwCss">[\s\S]*?<\/style>/.exec(s) || [''])[0], (/<script id="fwJs">[\s\S]*?<\/script>/.exec(s) || [''])[0]], m = fs.readFileSync(MAINREF, 'utf8'), a = blk(SRC), b = blk(m);
  ok(a[0].length > 1000 && a[1].length > 1000 && a[0] === b[0] && a[1] === b[1] && /fred world v9 start/.test(a[1]), 'cache: the fred world bundle, both blocks, byte for byte main’s (v9 unchanged)', { css: a[0] === b[0], js: a[1] === b[1] });
});

/* ---------------------------------------------------------------- which races, where */
section('trigger', async () => {
  if (refGone('trigger')) return;
  const x = await openR({ motion: false }), p = x.p;
  const chips = () => p.evaluate(() => [...document.querySelectorAll('.rd-modal:not([hidden]) .rd-hero .rd-chip')].map(e => e.textContent.replace(/\s+/g, ' ').trim()));
  const W = {}, CH = {}; for (const id of ['kitr1', 'kitr2', 'kitr3', 'kitr4', 'kitr5', 'kitr6', 'kitr7', 'kitr8']) { W[id] = (await race(p, id, null, { direct: true })).ban; CH[id] = await chips(); await back(p); }
  ok(J(W) === J({ kitr1: null, kitr2: null, kitr3: 'PR 5:16:50', kitr4: null, kitr5: 'PR 5:07:20', kitr6: '#3 of 30 AG 1:11:10', kitr7: 'PR 5:03:30', kitr8: null }),
    'trigger: a PR by the graffiti’s rule (kitr3, kitr5, kitr7: each faster than every 70.3 before it, the older ones keeping theirs) or a place 1-3 (kitr6: #3 of 30 AG, its first sprint); none for a first race at a distance with no podium (kitr1, kitr2, kitr4) or a race to come (kitr8)', W);
  /* more races, saved now */
  const add = [R70('q1', '2026-09-01', 19000, { overall: { sec: 19000, genderPlace: 2, genderFinishers: 600, agPlace: 7 } }), R70('q2', '2026-09-08', 19100, { overall: { sec: 19100, place: 1, finishers: 900 } }), R70('q3', '2026-09-15', 19200, { overall: { sec: 19200, agPlace: 4, agFinishers: 30, place: 150 } }),
    R70('q4', '2026-09-22', 18100, { overall: { sec: 18100, place: 3, genderPlace: 2, agPlace: 1 } }), Object.assign(R70('q5', '2026-09-29', 0), { swim: {}, t1: {}, bike: {}, t2: {}, run: {}, overall: { agPlace: 1, agFinishers: 30 }, status: 'done' })];
  for (const r of add) await save(p, r);
  const M = {}; for (const r of add) { M[r.id] = (await race(p, r.id, null, { direct: true })).ban; await back(p); }
  ok(J(M) === J({ q1: '#2 of 600 gender 5:16:40', q2: '#1 of 900 overall 5:18:20', q3: null, q4: 'PR · #1 AG · #2 gender · #3 overall 5:01:40', q5: null }), 'trigger: 2nd in gender, 1st overall, every place in the order AG, gender, overall after the PR; none for a 4th in AG with a slower time, nor a podium with no finish time', M);
  /* a place in the app's place words (the Wins line's "#3 of 30 AG"), never the hero's percentile chips' ("90th AG") right above it */
  const words = Object.values(W).concat(Object.values(M)).filter(Boolean).map(b => b.replace(/ \d+:\d\d(:\d\d)?$/, '').split(' · ')), ch6 = CH.kitr6 || [];
  const bad = words.flat().filter(t => !(t === 'PR' || t === 'AG PR' || /^#\d+( of \d+)? (AG|gender|overall)$/.test(t)));
  ok(words.length === 7 && !bad.length && ch6.some(c => /^\d+(st|nd|rd|th) AG$/.test(c)) && !ch6.some(c => (W.kitr6 || '').includes(c)), 'trigger: the banner words a place as the app does (#3 of 30 AG), never as the percentile chips above it do (kitr6’s chips ' + J(ch6) + ')', { bad, ch6, kitr6: W.kitr6 });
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
  const leaves = await p.evaluate(() => { const b = document.getElementById('rdWin'), w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT), out = []; let n; while ((n = w.nextNode())) if (n.nodeValue.trim()) out.push({ in: !!n.parentElement.closest('.rw-ban'), cls: n.parentElement.className, t: n.nodeValue.trim().slice(0, 60) }); return out; });
  ok(J(leaves.map(l => l.cls)) === J(['rw-l', 'rw-t']) && leaves.every(l => l.in), 'trigger: titles only (round 2): every word in the race site is the banner’s (its label and its time), in no other element', leaves);
  await back(p);
  /* not on the Races tab (Ready, Freddy: below, after a real Save) */
  await tab(p, 'races'); const onTab = await p.evaluate(() => document.querySelectorAll('#view-races .rw, #view-races [class^="rw-"]').length);
  ok(onTab === 0, 'trigger: nothing of it on the Races tab', onTab);
  /* the Races page's order and the Last race card exactly main's (the same races, the card's graffiti seen) */
  const heroTx = async q => { await q.evaluate(() => window.scrollTo(0, 0)); return q.evaluate(() => { const h = document.querySelector('.rd-modal:not([hidden]) .rd-hero'), b = h && h.querySelector('#rdWin'); if (b) b.style.display = 'none'; const t = h ? h.innerText.replace(/\s+/g, ' ').trim() : null; if (b) b.style.removeProperty('display'); return t; }); };
  const look = async q => q.evaluate(() => { const v = document.getElementById('view-races'); return { order: [...v.querySelectorAll('#raceSummary > *, #view-races > *')].map(e => e.id || e.className.split(' ')[0]).join(','), card: (document.querySelector('#raceSummary .lr-card') || {}).outerHTML || null }; });
  await x.close();
  const m = await open(MAINREF, { athlete: 'A', browser, motion: false, now: NOW, settings: RSET, storage: Object.assign({}, SEED, { 'bluebird.graffitiSeen.v1': { since: '2027-01-01T00:00:00.000Z', seen: {} } }), route: () => null });
  await tab(m.p, 'races'); const theirs = await look(m.p);
  await m.p.evaluate(() => document.querySelector('[data-race-open="kitr7"]').click()); await sleep(800); const heroMain = await heroTx(m.p); await m.close();
  const y = await openR({ motion: false, storage: { 'bluebird.graffitiSeen.v1': { since: '2027-01-01T00:00:00.000Z', seen: {} } } }); await tab(y.p, 'races'); const mine2 = await look(y.p);
  const y7 = await race(y.p, 'kitr7', 4), heroMine = await heroTx(y.p); await y.close();
  ok(!!theirs.card && mine2.order === theirs.order && mine2.card === theirs.card, 'trigger: the Races page’s order and the Last race card’s markup exactly main’s (item 1’s)', { mine: mine2.order, main: theirs.order, card: mine2.card === theirs.card });
  ok(!!heroMain && heroMine === heroMain && y7.ban === 'PR 5:03:30', 'trigger: titles only (round 2): the detail’s hero, its race site aside, says exactly what main’s says for the same race (the banner the only new words)', { heroMine, heroMain, ban: y7.ban });
  /* review round 6: Ready, Freddy (item 1's after-Save screen: no .rf-cele before one, so the Races tab above could not say): the same race to
     come given the same winning results through the form on main's page and on this one: not a part of the race site there, its markup main's */
  { const H = [], st = Object.assign({}, SEED, { 'bluebird.races.v1': SEED['bluebird.races.v1'].concat([TOC]) });
    for (const f of [MAINREF, HOOKED]) { const z = f === MAINREF ? await open(f, { athlete: 'A', browser, motion: false, now: NOW, settings: RSET, storage: st, route: () => null }) : await openR({ motion: false, storage: st }), q = z.p;
      await tab(q, 'races'); await q.evaluate(() => document.querySelector('[data-race-open="toc1"]').click()); await until(() => q.evaluate(() => !!document.querySelector('.rd-modal:not([hidden]) [data-rd="results"]')), 5000); await results(q, WON);
      H.push({ n: await onCele(q), html: await q.evaluate(() => (document.querySelector('.rf-cele') || {}).outerHTML || null) }); await z.close(); }
    const [a, b] = H; let i = 0; while (a.html && b.html && i < a.html.length && a.html[i] === b.html[i]) i++;
    ok(!!a.html && /gf-pr/.test(a.html) && /4:58:20/.test(a.html) && b.n === 0 && b.html === a.html, 'trigger (review round 6): nothing of it on Ready, Freddy: the screen after a win’s Save (4:58:20, a PR and AG 2 of 40) byte for byte main’s, the graffiti and all', { n: b.n, len: [a.html && a.html.length, b.html && b.html.length], at: b.html === a.html ? null : i, main: a.html && a.html.slice(Math.max(0, i - 40), i + 80), mine: b.html && b.html.slice(Math.max(0, i - 40), i + 80) }); }
  /* round 2: the spreadsheet importer's Replace gives a race a new time; the PR follows the time it now has, not the wins saved before */
  { const z = await openR({ motion: false }), q = z.p;
    await save(q, R70('q3x', '2026-09-15', 19200, { overall: { sec: 19200, agPlace: 4, agFinishers: 30, place: 150, finishers: 2200 } }));
    const pre = await q.evaluate(() => { const Q = window.__q104; Q.rfWins(Q.getRace('kitr7')); const a = Q.getRace('kitr7'); /* (its wins saved, as Save does: the PR line "(5:03:30)") */
      return { k7: !!Q.rwWin(a), k7line: a.wins.generated.some(g => g.id === 'w-overall' && /\(5:03:30\)/.test(g.text)), q3: !!Q.rwWin(Q.getRace('q3x')), q3wins: Q.getRace('q3x').wins.generated.length }; });
    await tab(q, 'races'); await q.evaluate(() => document.getElementById('raceImportBtn').click()); await sleep(400);
    await q.setInputFiles('#riFile', { name: 'results.csv', mimeType: 'text/csv', buffer: Buffer.from('Race name,Date,Type,Overall time\nIRONMAN 70.3 Kit Lake,2026-06-07,70.3,5:15:00\nIRONMAN 70.3 Kit Lake,2026-09-15,70.3,4:59:00\n') }); await sleep(800);
    await q.click('#riModal [data-ri="preview"]'); await sleep(500); const dups = await q.$$('#riModal [data-ri-dup][data-v="replace"]'); for (const d of dups) { await d.click(); await sleep(150); }
    await q.click('#riModal [data-ri="commit"]'); await until(() => q.evaluate(() => window.__q104.getRace('kitr7').overall.sec === 18900 && window.__q104.getRace('q3x').overall.sec === 17940), 8000);
    const post = await q.evaluate(() => { const Q = window.__q104, a = Q.getRace('kitr7'), b = Q.getRace('q3x'); return { k7: { sec: a.overall.sec, src: a.source, line: a.wins.generated.some(g => g.id === 'w-overall') }, q3: { sec: b.overall.sec, src: b.source, line: b.wins.generated.some(g => g.id === 'w-overall') } }; });
    const s7 = await race(q, 'kitr7', null, { direct: true }); await back(q); const s3 = await race(q, 'q3x', 4, { direct: true }); await back(q);
    ok(pre.k7 && pre.k7line && !pre.q3 && pre.q3wins > 0 && dups.length === 2 && post.k7.sec === 18900 && post.k7.line && post.k7.src === 'csv' && !s7.has && s7.ban === null,
      'trigger (round 2): a spreadsheet Replace giving the June PR a slower time (5:15:00, slower than kitr5’s 5:07:20): no PR and no race site, its saved “Overall PR … (5:03:30)” line not taken for the new time', { pre, dups: dups.length, post, ban: s7.ban });
    ok(post.q3.sec === 17940 && post.q3.src === 'csv' && s3.ban === 'PR 4:59:00' && s3.drawn === 4, 'trigger (round 2): a Replace giving a race with saved wins (no PR) a faster time (4:59:00): a PR, its site shown (worked out again from the races before it)', { post: post.q3, ban: s3.ban, drawn: s3.drawn });
    await z.close(); }
});

/* ---------------------------------------------------------------- once per race per device */
section('once', async () => {
  { const x = await openR(), p = x.p;
    await figWatch(p); const s0 = await race(p, 'kitr7', 4); const t0 = Date.now(), mv = await moves(p);
    const s1 = await S(p), fg = await figsAll(p, 4);
    ok(!!mv && typeof s1.mark.kitr7 === 'string' && s1.mark.kitr7 !== 'old', 'once: a new PR’s detail: its figures move, the race’s mark spent on this device', { go: s1.go, mark: s1.mark.kitr7, ban: s0.ban });
    ok(figsOk(fg, 4), 'once (review round 5): all four play, none left standing: the first friend and the rider pump both arms, the second friend the right one, fred flaps', fg);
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
    await back(p); await race(p, 'kitr6', 4); ok(!!(await moves(p)), 'once: another new race (kitr6, #3 of 30 AG) plays for itself');
    await x.close(); }
  /* review round 3: a device with no races and no mark (a new rider): the mark begins at boot, before any detail or sync, so the first win
     saved here (a podium: the first race at its distance is no PR) plays once, also after a reload between its save and its first showing */
  { const x = await openR({ races: false, mark: false }), p = x.p;
    const m0 = await p.evaluate(k => { const v = localStorage.getItem(k); return { v: v && JSON.parse(v), t: new Date().toISOString(), n: window.__q104.races.length }; }, 'bluebird.raceSite.v1');
    await sleep(300); const id = await save(p, R70('first1', '2026-10-25', 17800, { overall: { sec: 17800, place: 300, finishers: 2200, agPlace: 2, agFinishers: 40 } }));
    const s1 = await race(p, id, 4); const mv = await moves(p), s2 = await S(p); await back(p);
    const id2 = await save(p, R70('first2', '2026-10-26', 17700, { name: 'Harbor 70.3', overall: { sec: 17700, place: 300, finishers: 2200, agPlace: 1, agFinishers: 40 } })); await reload(p); await sleep(500);
    const s3 = await race(p, id2, 4); const mv2 = await moves(p), s4 = await S(p);
    ok(m0.n === 0 && !!m0.v && typeof m0.v.since === 'string' && m0.v.since <= m0.t && J(m0.v.done) === '{}' && s1.ban === '#2 of 40 AG 4:56:40' && !!mv && typeof s2.mark.first1 === 'string' && s2.mark.first1 !== 'old'
      && /^PR · #1 of 40 AG/.test(s3.ban || '') && !!mv2 && typeof s4.mark.first2 === 'string' && s4.mark.first2 !== 'old', 'once (review round 3): a device with no races: its mark begins at boot (before any detail or sync); the first win saved here plays once, and one saved then reloaded before its first showing', { m0, ban: s1.ban, mv: !!mv, m1: s2.mark.first1, ban2: s3.ban, mv2: !!mv2, m2: s4.mark.first2 });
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
  /* round 2: a finished race saved before this device's mark began that reached it later (sync, an older device's copy): never new here.
     kitr7 saved Jun 7 with no wins saved; the mark began Oct 1 with nothing in it. The first showing saves its wins (the Wins card), a tick
     saves it again: still every time, marked 'old' */
  { const x = await openR({ storage: { 'bluebird.raceSite.v1': { since: '2026-10-01T00:00:00.000Z', done: {} } } }), p = x.p;
    const w0 = await p.evaluate(() => (window.__q104.getRace('kitr7').wins.generated || []).length);
    await race(p, 'kitr7', 4); const a1 = await staysStill(p, 2500, 4); await back(p); const u1 = await p.evaluate(() => { const r = window.__q104.getRace('kitr7'); return { at: r.updatedAt, wins: r.wins.generated.length }; });
    await race(p, 'kitr7', 4); const a2 = await staysStill(p, 2500, 4);
    const tk = await p.evaluate(() => { const c = document.querySelector('.rd-modal:not([hidden]) input[data-w-act="tick"]'); if (!c) return null; c.click(); return true; }); await sleep(300); await back(p);
    const u2 = await p.evaluate(() => window.__q104.getRace('kitr7').updatedAt);
    await race(p, 'kitr7', 4); const a3 = await staysStill(p, 2500, 4), s3 = await S(p); await back(p);
    ok(w0 === 0 && u1.wins > 0 && u1.at > '2026-10-01' && a1 && a2 && a3 && !!tk && u2 > u1.at && s3.mark.kitr7 === 'old', 'once (round 2): a race saved before this device’s mark began (Jun 7; the mark Oct 1, empty): its first showing (its wins saved then), the next, and after a win line ticked: still each time, never new here (old)', { w0, u1, a1, a2, tk, u2, a3, mark: s3.mark.kitr7 });
    await x.close(); }
  /* imported: source csv, and a races file brought in here (raceJsonApply) */
  { const x = await openR(), p = x.p;
    await save(p, Object.assign(R70('csv1', '2026-10-01', 17000), { source: 'csv' }));
    const csvF = await p.evaluate(() => window.__q104.rwFresh(window.__q104.getRace('csv1')));
    await race(p, 'csv1', 4); const c1 = await staysStill(p, 2500, 4), sc = await S(p); await back(p);
    await p.evaluate(r => window.__q104.raceJsonApply([Object.assign({}, r, { createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() })]), R70('json1', '2026-10-10', 16900, { overall: { sec: 16900, agPlace: 1, agFinishers: 170 } }));
    await race(p, 'json1', 4); const j1 = await staysStill(p, 2500, 4), sj = await S(p);
    ok(!csvF && c1 && sc.ban === 'PR 4:43:20' && sc.still === 4, 'once: an imported race (source csv: the spreadsheet importer, the AI’s file) never plays, whatever its time: its site still', { csvF, sc: sc.ban, still: sc.still });
    ok(j1 && /#1 of 170 AG/.test(sj.ban || '') && typeof sj.mark.json1 === 'string', 'once: a race brought in from a races file on this device never plays (marked at its import): its site still', { ban: sj.ban, mark: sj.mark.json1 });
    await back(p);
    /* a full backup restored through the real picker (Settings › Restore a backup: restoreAll), a race in it saved after this device's mark began */
    const bk = await p.evaluate(r => { const d = JSON.parse(JSON.stringify(window.__q104.backupData())), t = new Date().toISOString(); d.races = [Object.assign({}, r, { status: 'done', createdAt: t, updatedAt: t })]; return d; }, R70('bk1', '2026-10-11', 16950, { name: 'Harvest 70.3', overall: { sec: 16950, agPlace: 2, agFinishers: 170 } }));
    await p.setInputFiles('#backupFile', { name: 'fred-backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(bk)) });
    await until(() => p.evaluate(() => !!window.__q104.getRace('bk1')), 8000);
    const gb = await p.evaluate(() => { const Q = window.__q104, r = Q.getRace('bk1'); return { win: !!Q.rwWin(r), fresh: Q.rwFresh(r), gf: Q.gfFresh(r) }; });
    await race(p, 'bk1', 4); const b1 = await staysStill(p, 2500, 4), sb = await S(p); await back(p);
    ok(gb.win && !gb.fresh && !gb.gf && b1 && typeof sb.mark.bk1 === 'string', 'once: a race restored from a full backup (Restore a backup) never plays, the graffiti neither (both marked at the restore): its site still', { gb, ban: sb.ban, mark: sb.mark.bk1 });
    /* a races file that is a bare array whose row carries no id (Import races accepts it): the race stored under a new id, marked by it */
    const { id: _n, ...noid } = R70('x', '2026-10-18', 16900, { name: 'Lakeside 70.3', status: 'done', overall: { sec: 16900, agPlace: 1, agFinishers: 170 } });
    await p.setInputFiles('#raceJsonFile', { name: 'races.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify([noid])) });
    const nid = await until(() => p.evaluate(() => (window.__q104.races.find(r => r.name === 'Lakeside 70.3') || {}).id), 8000);
    const gn = nid ? await p.evaluate(id => { const Q = window.__q104, r = Q.getRace(id); return { win: !!Q.rwWin(r), fresh: Q.rwFresh(r), gf: Q.gfFresh(r) }; }, nid) : null;
    let n1 = false, sn = {}; if (nid) { await race(p, nid, 4, { direct: true }); n1 = await staysStill(p, 2500, 4); sn = await S(p); }
    ok(!!nid && gn.win && !gn.fresh && !gn.gf && n1 && typeof sn.mark[nid] === 'string', 'once: a races file whose rows carry no id (a bare array): the race marked under the id it was stored by, never plays, the graffiti neither', { nid, gn, mark: nid && sn.mark[nid] });
    await x.close(); }
  /* review round 5: a race to come in the backup restored (or the races file brought in) on an empty device: only its entry was imported. Its
     results typed in here after the race (Add your results, Save, Done: a PR and AG 2 of 40): the site plays once, and after a restore the
     graffiti on Ready, Freddy too (a races file's race to come: item 1 marks its graffiti seen, as on main); the finished races beside it
     are imported, their site still */
  { const list = SEED['bluebird.races.v1'].filter(r => r.id !== 'kitr8').concat([TOC]);
    for (const how of ['backup', 'file']) {
      const x = await openR({ races: false, mark: false }), p = x.p; await tab(p, 'races');
      if (how === 'backup') { const bk = await p.evaluate(l => Object.assign(JSON.parse(JSON.stringify(window.__q104.backupData())), { races: l }), list); await p.setInputFiles('#backupFile', { name: 'fred-backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(bk)) }); }
      else await p.setInputFiles('#raceJsonFile', { name: 'races.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(list)) });
      await until(() => p.evaluate(n => window.__q104.races.length === n, list.length), 8000); await sleep(400);
      const m0 = await p.evaluate(() => { const Q = window.__q104, g = JSON.parse(localStorage.getItem(Q.GF_KEY) || '{}').seen || {}, d = JSON.parse(localStorage.getItem(Q.RW_KEY)).done; return { st: (Q.getRace('toc1') || {}).status, site: d.toc1 || null, gf: g.toc1 || null, k7: d.kitr7 || null, gf7: g.kitr7 || null }; });
      await reload(p); await sleep(500); const u = await race(p, 'toc1', 0); await results(p, WON); const oc = await onCele(p), gp = await p.evaluate(() => { const g = document.querySelector('.rf-cele .gf-pr'); return { pr: !!g, play: !!g && g.classList.contains('gf-play') }; });
      await p.evaluate(() => document.querySelector('.rf-cele [data-rf="done"]').click()); await until(async () => { const s = await S(p); return s.id === 'toc1' && s.drawn === 4; }, 8000);
      const mv = await moves(p), s1 = await S(p); await back(p); await race(p, 'toc1', 4); const st = await staysStill(p, 2000, 4); await back(p); await race(p, 'kitr7', 4); const st7 = await staysStill(p, 2000, 4);
      ok(m0.st === 'upcoming' && !m0.site && !u.has && (how === 'file' || !m0.gf && gp.play) && gp.pr && oc === 0 && s1.ban === 'PR · #2 of 40 AG 4:58:20' && !!mv && typeof s1.mark.toc1 === 'string' && s1.mark.toc1 !== 'old' && st && !!m0.k7 && m0.k7 !== 'old' && !!m0.gf7 && st7,
        `once (review round 5): a race to come in ${how === 'backup' ? 'a backup restored' : 'a races file brought in'} here is not marked; its results typed in later (Add your results: a PR, AG 2 of 40): ${how === 'backup' ? 'the graffiti on Ready, Freddy and the race site play' : 'the race site plays'} once (nothing of the site on Ready, Freddy before it), the finished races beside it still`, { m0, gp, oc, ban: s1.ban, mv: !!mv, mark: s1.mark.toc1 || null, st, st7 });
      await x.close(); } }
  /* review round 7: a race to come already on this device (toc1, saved Aug 1; both marks from Oct 1) whose results come in a races file or a
     backup (typed in on another device): the merge updates the race here (its id with a newer save; or another id with its name and date, the
     Replace accepted), the toast's "1 updated". Imported all the same: marked at the import (a time, not 'old'), never playing, the site nor the
     graffiti (watched on the Races tab from before the import: the Last race card would play it there, then mark it seen itself) */
  { const t = '2026-10-28T20:00:00.000Z', ON = Object.assign({}, TOC, { status: 'done', overall: { sec: 17900, agPlace: 2, agFinishers: 40 }, updatedAt: t });
    for (const how of ['file', 'name', 'backup']) {
      const x = await openR({ storage: { 'bluebird.races.v1': SEED['bluebird.races.v1'].concat([TOC]), 'bluebird.raceSite.v1': { since: '2026-10-01T00:00:00.000Z', done: {} }, 'bluebird.graffitiSeen.v1': { since: '2026-10-01T00:00:00.000Z', seen: {} } } }), p = x.p, id = how === 'name' ? 'toc2' : 'toc1', row = Object.assign({}, ON, { id });
      await tab(p, 'races'); await p.evaluate(() => { window.__q104g = 0; const v = document.getElementById('view-races'), f = () => { if (v.querySelector('.gf-play')) window.__q104g++; }; f(); new MutationObserver(f).observe(v, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] }); });
      if (how === 'backup') { const bk = await p.evaluate(r => Object.assign(JSON.parse(JSON.stringify(window.__q104.backupData())), { races: [r] }), row); await p.setInputFiles('#backupFile', { name: 'fred-backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(bk)) }); }
      else await p.setInputFiles('#raceJsonFile', { name: 'races.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ app: 'bluebird-fuel', kind: 'races', version: 1, races: [row] })) });
      await until(() => p.evaluate(id => (window.__q104.getRace(id) || {}).status === 'done', id), 8000); await sleep(600);
      const m = await p.evaluate(id => { const Q = window.__q104, r = Q.getRace(id) || {}; return { st: r.status, same: Q.races.filter(x => x.name === r.name && x.date === r.date).map(x => x.id), site: JSON.parse(localStorage.getItem(Q.RW_KEY)).done[id] || null, fresh: Q.rwFresh(r), gf: Q.gfFresh(r), play: window.__q104g }; }, id);
      const s = await race(p, id, 4), st = await staysStill(p, 2500, 4), s2 = await S(p);
      ok(m.st === 'done' && J(m.same) === J([id]) && typeof m.site === 'string' && m.site !== 'old' && !m.fresh && !m.gf && m.play === 0 && s.ban === 'PR · #2 of 40 AG 4:58:20' && st && s2.mark[id] === m.site,
        `once (review round 7): a race to come already here given its results by ${how === 'backup' ? 'a backup restored (the same id, a newer save)' : how === 'name' ? 'a races file (another id, the same name and date: Replace)' : 'a races file (the same id, a newer save)'}: marked at the import, never plays, the site nor the graffiti on the Races tab: its site still`, { m, ban: s.ban, st, mark: s2.mark[id] || null });
      await x.close(); } }
  /* review round 7: a race opened from another race's detail (a race to come's Last time here, Open that race: the one way openRaceDetail runs
     with the detail open): kitr8 to come (no site), then kitr7 from it. Motion on, the phone: the site drawn and seen, all four playing, the
     mark spent, the views not showing parked while it shows and back once it closes; Back, kitr8 and the button again: still. Reduce Motion,
     the computer layout: it lands still, its six figures there, the mark spent */
  for (const [w, h, n, mo] of [[390, 844, 4, true], [1280, 800, 6, false]]) {
    const x = await openR({ width: w, height: h, motion: mo }), p = x.p; await settle(p, 400);
    const plan = () => p.evaluate(() => { const Q = window.__q104, sp = [...document.querySelectorAll('#view-plan .fwm, #view-plan [class*="crew-a"]')]; return { drawn: sp.filter(s => s.querySelector('svg')).length, rw: Q.RWPK }; });
    const tap = async () => { await p.evaluate(() => { const b = document.querySelector('.rd-modal:not([hidden]) .rd-body [data-race-open="kitr7"]'); if (b) b.click(); }); return (await until(async () => { const s = await S(p); return s.open && s.id === 'kitr7' && s.n > 0 && s.drawn === s.n ? s : null; }, 8000)) || S(p); };
    const p0 = await plan(), u8 = await race(p, 'kitr8', 0); if (mo) await figWatch(p);
    const s1 = await tap(), mv = mo ? await moves(p) : null, fg = mo ? await figsAll(p, n) : null, st1 = mo ? true : await staysStill(p, 2500, n), s2 = await S(p), pk = await plan();
    await back(p); await sleep(200); const pb = await plan(), sb = await S(p);
    await race(p, 'kitr8', 0); const s3 = await tap(), st3 = await staysStill(p, 2500, n), s4 = await S(p);
    ok(p0.drawn >= 2 && !u8.has && !('kitr8' in u8.mark) && s1.ban === 'PR 5:03:30' && s1.n === n && s2.seen === n && (mo ? !!mv && figsOk(fg, n) : st1 && s2.rm === n) && typeof s2.mark.kitr7 === 'string' && s2.mark.kitr7 !== 'old'
      && pk.drawn === 0 && pk.rw && pb.drawn === p0.drawn && !pb.rw && sb.n === 0 && s3.n === n && st3 && s4.mark.kitr7 === s2.mark.kitr7,
      `once (review round 7): ${w} px${mo ? '' : ', Reduce Motion'}: a race opened from a race to come’s detail (Last time here, Open that race): its site drawn there (${n} figures, seen), ${mo ? 'all playing' : 'landing still'}, the mark spent, the views not showing parked while it shows and back on Back; the same tap later: still`, { p0, u8: { has: u8.has, mark: u8.mark.kitr8 || null }, s1: { ban: s1.ban, n: s1.n, drawn: s1.drawn }, seen: s2.seen, mv: !!mv, fg, st1, mark: s2.mark.kitr7 || null, pk, pb, sb: sb.n, s3: s3.n, st3 });
    await x.close(); }
  /* a site under the fold (320 px, 200% text) that is never scrolled to keeps its one move: the mark is spent when its figures start to move */
  { const x = await openR({ width: 320, height: 568, scale: 2 }), p = x.p;
    await race(p, 'kitr7', 4); await sleep(1500); const f0 = await p.evaluate(() => ({ top: Math.round(document.querySelector('#rdWin .rw-art').getBoundingClientRect().top), vh: innerHeight })), s0 = await S(p);
    await back(p); await race(p, 'kitr7', 4); const s1 = await S(p);
    await appOpen(p); await sleep(400); const s1b = await S(p); /* round 2: a new app open while it waits unseen: it keeps its move */
    await p.evaluate(() => document.querySelector('#rdWin .rw-art').scrollIntoView({ block: 'end' })); const mv = await moves(p, 5000), s2 = await S(p);
    ok(f0.top >= f0.vh && !('kitr7' in s0.mark) && s0.go === 0 && !('kitr7' in s1.mark) && !('kitr7' in s1b.mark) && s1b.go === 0 && !!mv && typeof s2.mark.kitr7 === 'string', 'once: a site under the fold (320 px, 200% text) not scrolled to keeps its mark (Back, the race again, a new app open while it waits); scrolled to, it moves, and only then is the mark spent', { f0, m0: s0.mark.kitr7 || null, m1: s1.mark.kitr7 || null, m1b: s1b.mark.kitr7 || null, mv: !!mv, m2: s2.mark.kitr7 || null });
    await x.close(); }
  /* after it played: a new width (four crew) draws it again, still */
  { const x = await openR({ width: 390, height: 844 }), p = x.p; await race(p, 'kitr7', 4); const mv = await moves(p);
    await until(async () => { const s = await S(p); return s.go === 0 && s.mine === 0; }, 12000, 100);
    await p.setViewportSize({ width: 800, height: 900 }); const w = await until(async () => { const s = await S(p); return s.drawn === 6 ? s : null; }, 8000);
    ok(!!mv && !!w && w.kinds === 'ccccrf' && await staysStill(p, 3000), 'once: after it played, a new width draws it again (four crew), still: it never plays twice on this device', w && w.kinds);
    await x.close(); }
});

/* ---------------------------------------------------------------- edited, deleted, beaten */
section('edit', async () => {
  const x = await openR(), p = x.p;
  await race(p, 'kitr7', 4); await moves(p); await back(p);
  const r7 = await p.evaluate(() => window.__q104.getRace('kitr7')); await save(p, Object.assign({}, r7, { notes: { howItWent: 'Strong run.', learned: '' } }));
  const e7 = await race(p, 'kitr7', 4); ok(await staysStill(p, 2500, 4), 'edit: a played race edited (saved again): still, its figures all there', { drawn: e7.drawn }); await back(p);
  /* round 2: a race finished before this device's mark began (kitr2, 2023: 'old' since the mark's first read), edited into a win: still */
  const r2 = await p.evaluate(() => window.__q104.getRace('kitr2')); await save(p, Object.assign({}, r2, { overall: Object.assign({}, r2.overall, { agPlace: 2 }) }));
  const s2 = await race(p, 'kitr2', 4); const st2 = await staysStill(p, 2500, 4), s2b = await S(p);
  ok(s2.ban === '#2 of 44 AG 2:28:20' && st2 && s2b.mark.kitr2 === 'old', 'edit: a race finished before this device’s mark began (kitr2, 2023), edited into a win (AG place 2 added): its site “#2 of 44 AG”, still (never new here)', { ban: s2.ban, st2, mark: s2b.mark.kitr2 || null }); await back(p);
  /* as the app's flow goes: a race to come saved now, its detail shown (Add your results starts there): no site, so its mark untouched */
  const r8 = await p.evaluate(() => window.__q104.getRace('kitr8')); await save(p, Object.assign({}, r8, { notes: { howItWent: '', learned: 'Taper well.' } }));
  const u8 = await race(p, 'kitr8', 0, { direct: true }); await back(p);
  await save(p, R70('slow1', '2026-10-20', 19900)); const u9 = await race(p, 'slow1', 0, { direct: true }); await back(p);
  await save(p, Object.assign({}, r8, R70('kitr8', '2027-06-06', 17900), { status: 'done' }));
  const s8 = await race(p, 'kitr8', 4); const m8 = await moves(p), s8b = await S(p);
  ok(!u8.has && !('kitr8' in u8.mark) && !u9.has && !('slow1' in u9.mark), 'edit: a race to come saved now, and a new race with no win: their detail shows no site and leaves the mark alone', { kitr8: u8.mark.kitr8 || null, slow1: u9.mark.slow1 || null });
  ok(s8.ban === 'PR 4:58:20' && !!m8 && typeof s8b.mark.kitr8 === 'string', 'edit: that race to come given its results (a PR): its next showing plays, the mark spent then', { ban: s8.ban, mark: s8b.mark.kitr8 }); await back(p);
  /* a race saved after the mark with no win (slow1, shown above with no site), edited into a win: its next showing plays */
  const r9 = await p.evaluate(() => window.__q104.getRace('slow1')); await save(p, Object.assign({}, r9, { overall: Object.assign({}, r9.overall, { agPlace: 2 }) }));
  const s9 = await race(p, 'slow1', 4); const m9 = await moves(p);
  ok(s9.ban === '#2 of 170 AG 5:31:40' && !!m9, 'edit: a race edited into a win (AG place 2 added): its next showing plays, “#2 of 170 AG”', s9.ban); await back(p);
  /* round 2: a race to come entered before this device's mark began (created Dec 2025), given its results now (a PR): plays */
  await save(p, { id: 'up0', date: '2026-10-11', name: 'Harvest 70.3', type: '70.3', status: 'upcoming', createdAt: '2025-12-01T18:00:00.000Z' });
  const c0 = await p.evaluate(() => window.__q104.getRace('up0').createdAt); await save(p, Object.assign(R70('up0', '2026-10-11', 18000, { name: 'Harvest 70.3' }), { status: 'done', createdAt: c0 }));
  const s0 = await race(p, 'up0', 4); const m0 = await moves(p);
  ok(c0 === '2025-12-01T18:00:00.000Z' && s0.ban === 'PR 5:00:00' && !!m0, 'edit (round 2): a race to come entered before the mark began, given its results now (a PR): plays (what counts is when it was saved as a win)', { c0, ban: s0.ban, m0: !!m0 }); await back(p);
  /* an older PR beaten: kitr7's PR stays its own (as raced), still; the new one plays */
  await save(p, R70('beat', '2026-09-20', 17950));
  const sb = await race(p, 'beat', 4); const mb = await moves(p); await back(p);
  const s7 = await race(p, 'kitr7', 4); const st7 = await staysStill(p, 2500, 4); await back(p);
  ok(sb.ban === 'PR 4:59:10' && !!mb && s7.ban === 'PR 5:03:30' && st7, 'edit: an older PR beaten by a newer race: the new one plays (PR), the old one keeps its site, still, its figures all there', { sb: sb.ban, s7: s7.ban, drawn: s7.drawn });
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
/* the finish arch as laid out: its two posts and beam (rects), the banner, the art and the site; and every colour the site's own CSS paints
   (the arch, the banner: not the art's drawings, q97's) that reads red: hue within 20° of red, saturation over .4, but coral #F26B5B */
const ARCH = p => p.evaluate(() => { const b = document.getElementById('rdWin'), R = e => { const r = e.getBoundingClientRect(); return { l: Math.round(r.left), r: Math.round(r.right), t: Math.round(r.top), b: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) }; };
  const ps = [...b.querySelectorAll('.rw-arch .rw-p')].map(R), bm = b.querySelector('.rw-arch .rw-b'), beam = bm ? R(bm) : null, ban = R(b.querySelector('.rw-ban')), art = R(b.querySelector('.rw-art')), site = R(b), z = e => +getComputedStyle(e).zIndex || 0;
  const hsl = (r, g, v) => { r /= 255; g /= 255; v /= 255; const mx = Math.max(r, g, v), mn = Math.min(r, g, v), d = mx - mn, l = (mx + mn) / 2; if (!d) return [0, 0]; let h = mx === r ? ((g - v) / d) % 6 : mx === g ? (v - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; return [h, d / (1 - Math.abs(2 * l - 1))]; };
  const red = []; [b, ...b.querySelectorAll('*')].filter(e => !e.closest('.rw-art')).forEach(e => { const cs = getComputedStyle(e);
    ['color', 'backgroundColor', 'backgroundImage', 'borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor', 'outlineColor'].forEach(k => { for (const m of String(cs[k]).matchAll(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/g)) { if (m[4] !== undefined && +m[4] === 0) continue;
      const [hh, ss] = hsl(+m[1], +m[2], +m[3]); if ((hh <= 20 || hh >= 340) && ss > .4 && !(+m[1] === 242 && +m[2] === 107 && +m[3] === 91)) red.push((e.className || e.tagName) + ' ' + k + ' ' + m[0]); } }); });
  /* review round 7: the arch and its parts seen (round 6's seen(): laid out, visible, it and every box over it opaque, unfiltered, unclipped, unmasked) */
  const seen = [...b.querySelectorAll('.rw-arch, .rw-arch > *')].filter(e => { if (!e.getClientRects().length || getComputedStyle(e).visibility !== 'visible') return false; let o = 1; for (let q = e; q; q = q.parentElement) { const c = getComputedStyle(q); o *= +c.opacity; if (c.filter !== 'none' || c.clipPath !== 'none' || (c.maskImage || 'none') !== 'none') return false; } return o > .99; }).length;
  return { ps, beam, ban, art, site, seen, behind: !!bm && z(bm.closest('.rw-arch')) < z(b.querySelector('.rw-ban')), red, banOver: b.querySelector('.rw-ban').scrollWidth - b.querySelector('.rw-ban').clientWidth }; });
/* round 2: the chequer seen past the banner on both sides (it covers the beam's height) */
const beamOk = a => !!a.beam && a.ban.l - a.beam.l >= 20 && a.beam.r - a.ban.r >= 20;
/* where the site sits: the hero's last part, to its edges and its foot (each within 1 px) */
const GEO = p => p.evaluate(() => { const b = document.getElementById('rdWin'), h = b.closest('.rd-hero'), hr = h.getBoundingClientRect(), br = b.getBoundingClientRect(), cs = getComputedStyle(h);
  return { last: h.lastElementChild === b, foot: Math.abs(hr.bottom - parseFloat(cs.borderBottomWidth) - br.bottom), left: Math.abs(hr.left + parseFloat(cs.borderLeftWidth) - br.left), right: Math.abs(hr.right - parseFloat(cs.borderRightWidth) - br.right), dk: document.documentElement.classList.contains('dk') }; });
/* review round 3: the art 150-210 px tall (46vw clamped) at the hero's foot, every figure standing on its foot (the hero's bottom edge), none
   cut at its top (decision 2; 6: the art keeps its height under a wrapped banner) */
/* review round 5: where each stands across the arch, from fixed numbers (decision 2; never rwComp's own): in % of the art's width, a friend's
   outer edge from its side (l, r), the rider's and fred's middle (m); px each figure is off its place */
const PLACE = { 2: [['r', 'm', 38], ['f', 'm', 61]], 4: [['c', 'l', 1], ['c', 'r', 1], ['r', 'm', 41], ['f', 'm', 61]], 6: [['c', 'l', 1], ['c', 'l', 14], ['c', 'r', 14], ['c', 'r', 1], ['r', 'm', 43], ['f', 'm', 59]] };
const ACROSS = async (p, n) => { const q = await p.evaluate(() => { const a = document.querySelector('#rdWin .rw-art').getBoundingClientRect(); return [...document.querySelectorAll('#rdWin .rw-s')].map(s => { const r = s.getBoundingClientRect(); return { k: s.className.match(/rw-([crf])\b/)[1], W: a.width, l: r.left - a.left, r: a.right - r.right, m: (r.left + r.right) / 2 - a.left }; }); });
  return q.length === n ? PLACE[n].map(([k, at, x], j) => q[j].k === k && q[j].W > 0 ? +(q[j][at] - x * q[j].W / 100).toFixed(1) : null) : null; };
const acrossOk = a => !!a && a.every(v => v !== null && Math.abs(v) <= 2);
/* review round 6: each figure's height, from fixed numbers too (decision 2), in % of the art's: tall: px the furthest is off it */
const FEET = p => p.evaluate(() => { const HT = { c: 80, r: 92, f: 66 }; const b = document.getElementById('rdWin'), a = b.querySelector('.rw-art').getBoundingClientRect(), h = b.closest('.rd-hero'), hr = h.getBoundingClientRect(), sp = [...b.querySelectorAll('.rw-s')].map(s => s.getBoundingClientRect());
  return { h: +a.height.toFixed(1), want: +Math.min(210, Math.max(150, .46 * innerWidth)).toFixed(1), foot: +Math.abs(hr.bottom - parseFloat(getComputedStyle(h).borderBottomWidth) - a.bottom).toFixed(1), feet: +Math.max(0, ...sp.map(r => Math.abs(r.bottom - a.bottom))).toFixed(1), heads: +Math.max(0, ...sp.map(r => a.top - r.top)).toFixed(1), tall: +Math.max(0, ...[...b.querySelectorAll('.rw-s')].map(s => Math.abs(s.querySelector('svg').getBoundingClientRect().height - HT[s.className.match(/rw-([crf])\b/)[1]] * a.height / 100))).toFixed(1), n: sp.length }; });
const feetOk = (f, n) => f.n === n && Math.abs(f.h - f.want) <= 1 && f.foot <= 1 && f.feet <= 1 && f.heads <= 1 && f.tall <= 2;
const archOk = a => a.ps.length === 2 && a.ps.every(q => q.w >= 6 && q.t <= a.ban.b && q.b >= a.art.b - 2) && a.ps[0].l - a.site.l <= .1 * a.site.w && a.site.r - a.ps[1].r <= .1 * a.site.w && a.ps[1].l - a.ps[0].r >= .6 * a.site.w
  && !!a.beam && a.beam.h >= 8 && a.beam.l <= a.ps[0].l + 2 && a.beam.r >= a.ps[1].r - 2 && a.beam.b > a.ban.t && a.beam.t < a.ban.b && a.behind && a.seen === 4;
/* review round 6: what is painted. The art shot as it stands, then with one figure at a time taken out (visibility): the share of that figure's
   box that changed, in %. An svg there but see-through, covered, clipped or with nothing in it changes nothing (35-44% on the real page) */
const PAINT = async p => { await p.$eval('#rdWin .rw-art', e => e.scrollIntoView({ block: 'center' })); await sleep(200);
  const g = await p.evaluate(() => { const a = document.querySelector('#rdWin .rw-art').getBoundingClientRect(); return { clip: { x: a.left, y: a.top, width: a.width, height: a.height }, f: [...document.querySelectorAll('#rdWin .rw-s')].map(s => { const r = s.getBoundingClientRect(); return { k: s.className.match(/rw-([crf])\b/)[1], share: r.width * r.height / (a.width * a.height) }; }) }; }), shot = async () => (await p.screenshot({ clip: g.clip })).toString('base64'), A = await shot(), out = [];
  for (let j = 0; j < g.f.length; j++) { const vis = v => p.evaluate(([j, v]) => { const s = document.querySelectorAll('#rdWin .rw-s')[j]; if (v) s.style.visibility = v; else s.style.removeProperty('visibility'); }, [j, v]); await vis('hidden'); await sleep(60); const B = await shot(); await vis('');
    const d = await p.evaluate(async ([A, B, dec]) => { const px = eval(dec), a = await px(A), b = await px(B); let n = 0; for (let i = 0; i < a.d.length; i += 4) if (Math.abs(a.d[i] - b.d[i]) + Math.abs(a.d[i + 1] - b.d[i + 1]) + Math.abs(a.d[i + 2] - b.d[i + 2]) > 60) n++; return n / (a.w * a.h); }, [A, B, decode]);
    out.push(g.f[j].k + Math.round(100 * d / g.f[j].share)); }
  return out; };
const paintOk = (a, n) => a.length === n && a.every(t => +t.slice(1) >= 25);
/* review round 7: the arch painted (ARCH reads boxes: an arch laid out but see-through passed it). The site shot as it stands, then each post
   and the beam taken out in turn (visibility): a post, the share of its box outside the banner and the figures that changed, in %; the beam
   beside the banner (inside its edge, outside the figures): as shown, the share that is the chequer's navy (each channel under 80) and its
   white (each 250 or more), each side */
const ARCHPAINT = async p => { await p.$eval('#rdWin', e => e.scrollIntoView({ block: 'center' })); await sleep(200);
  const g = await p.evaluate(() => { const b = document.getElementById('rdWin'), s = b.getBoundingClientRect(), R = e => { const r = e.getBoundingClientRect(); return [r.left - s.left, r.top - s.top, r.right - s.left, r.bottom - s.top]; };
    return { clip: { x: s.left, y: s.top, width: s.width, height: s.height }, parts: [...b.querySelectorAll('.rw-arch .rw-p, .rw-arch .rw-b')].map(R), ban: R(b.querySelector('.rw-ban')), figs: [...b.querySelectorAll('.rw-s svg')].map(R) }; });
  if (g.parts.length !== 3) return { posts: [], beam: [], n: g.parts.length };
  const shot = async () => (await p.screenshot({ clip: g.clip })).toString('base64'), A = await shot(), H = [];
  for (let j = 0; j < 2; j++) { const vis = v => p.evaluate(([j, v]) => { const e = document.querySelectorAll('#rdWin .rw-arch .rw-p')[j]; if (v) e.style.visibility = v; else e.style.removeProperty('visibility'); }, [j, v]); await vis('hidden'); await sleep(60); H.push(await shot()); await vis(''); }
  return p.evaluate(async ([A, H, g, dec]) => { const px = eval(dec), a = await px(A), k = a.w / g.clip.width, inR = (x, y, r) => x >= r[0] && x < r[2] && y >= r[1] && y < r[3], out = { posts: [], beam: [], n: 3 };
    const each = (r, f) => { for (let y = Math.ceil(r[1] * k); y < Math.floor(r[3] * k); y++) for (let x = Math.ceil(r[0] * k); x < Math.floor(r[2] * k); x++) if (x >= 0 && y >= 0 && x < a.w && y < a.h && !inR((x + .5) / k, (y + .5) / k, g.ban) && !g.figs.some(q => inR((x + .5) / k, (y + .5) / k, q))) f((y * a.w + x) * 4); };
    for (let j = 0; j < 2; j++) { const b = await px(H[j]); let n = 0, c = 0; each(g.parts[j], i => { n++; if (Math.abs(a.d[i] - b.d[i]) + Math.abs(a.d[i + 1] - b.d[i + 1]) + Math.abs(a.d[i + 2] - b.d[i + 2]) > 60) c++; }); out.posts.push(n ? Math.round(100 * c / n) : 0); }
    const bm = g.parts[2]; for (const [x0, x1] of [[bm[0] + 3, g.ban[0] - 2], [g.ban[2] + 2, bm[2] - 3]]) { let n = 0, d = 0, w = 0; each([x0, bm[1] + 3, x1, bm[3] - 3], i => { n++; if (a.d[i] < 80 && a.d[i + 1] < 80 && a.d[i + 2] < 80) d++; else if (a.d[i] >= 250 && a.d[i + 1] >= 250 && a.d[i + 2] >= 250) w++; }); out.beam.push(n ? [Math.round(100 * d / n), Math.round(100 * w / n), n] : [0, 0, 0]); }
    return out; }, [A, H, g, decode]); };
const archPaintOk = a => a.posts.length === 2 && a.posts.every(v => v >= 60) && a.beam.length === 2 && a.beam.every(([d, w, n]) => n >= 20 && d >= 35 && w >= 35); /* (the real page: posts 79-94%, the beam 49-51% each) */
const archPaintTx = a => 'posts ' + a.posts.join('/') + '%, beam navy/white ' + a.beam.map(b => b[0] + '/' + b[1]).join(', ') + '%';
section('html', async () => {
  for (const [w, h, sc, id, n] of [[320, 568, 2, 'kitr6', 4], [375, 667, 2, 'kitr6', 4], [390, 844, 1, 'kitr7', 4], [390, 844, 1.5, 'kitr6', 4], [430, 932, 1, 'kitr7', 4], [430, 932, 2, 'kitr6', 4], [1280, 800, 1, 'kitr7', 6], [1280, 800, 2, 'kitr7', 6]]) {
    const x = await openR({ motion: false, width: w, height: h, scale: sc }), p = x.p; await race(p, id, n);
    const t = await p.evaluate(() => { const b = document.querySelector('#rdWin .rw-ban'), cs = getComputedStyle(b); return { text: b.innerText.replace(/\s+/g, ' ').trim(), vis: b.getClientRects().length > 0 && cs.visibility === 'visible' && +cs.opacity === 1, fs: parseFloat(getComputedStyle(b.querySelector('.rw-t')).fontSize), targets: [...document.querySelectorAll('.rd-modal .rd-top button')].map(e => Math.round(e.getBoundingClientRect().height)) }; });
    const aria = await p.locator('#rdWin').ariaSnapshot().catch(e => String(e));
    const aa = await textAA(p, '#rdWin .rw-ban');
    const want = id === 'kitr6' ? '#3 of 30 AG 1:11:10' : 'PR 5:03:30';
    ok(t.text === want && t.vis && aria.includes(want.split(' ').slice(-1)[0]) && aria.includes(want.split(' ')[0]) && !/img|svg/i.test(aria), `html: ${w} px / ${sc * 100}%: the banner’s words are visible HTML (“${want}”), in the accessibility tree, the art not`, { t: t.text, aria });
    ok(aa != null && aa >= 4.5, `html: ${w} px / ${sc * 100}%: white on the banner ${aa}:1 against the brightest under its letters (4.5:1 or more)`, aa);
    ok(t.targets.length >= 3 && t.targets.every(v => v >= 44), `html: ${w} px / ${sc * 100}%: the detail’s buttons keep 44 px`, t.targets);
    const a = await ARCH(p);
    ok(archOk(a), `html: ${w} px / ${sc * 100}%: the finish arch laid out: two posts at the art’s sides down to its foot, the chequered beam across them, behind the banner, all seen (review round 7: ${a.seen} of 4)`, { ps: a.ps, beam: a.beam, ban: a.ban, art: a.art, site: a.site, behind: a.behind, seen: a.seen });
    const ap = await ARCHPAINT(p); ok(archPaintOk(ap), `html: ${w} px / ${sc * 100}% (review round 7): the arch painted: each post taken out changes 60% or more of its box, the beam beside the banner a chequer, 35% or more navy and 35% white each side (${archPaintTx(ap)})`, ap);
    ok(!a.red.length, `html: ${w} px / ${sc * 100}%: no red in the arch or the banner (red is warnings only; festive red is coral #F26B5B)`, a.red.slice(0, 4));
    ok(beamOk(a), `html: ${w} px / ${sc * 100}% (round 2): the chequered beam shows at least 20 px each side of the banner (${a.beam ? (a.ban.l - a.beam.l) + ' / ' + (a.beam.r - a.ban.r) : 'no beam'} px)`, { beam: a.beam, ban: a.ban });
    const geo = await GEO(p), ft = await FEET(p);
    ok(feetOk(ft, n), `html: ${w} px / ${sc * 100}% (review round 3): the art ${ft.h} px tall (46vw within 150-210: ${ft.want}) at the hero’s foot, its ${n} figures standing on it, none cut at the top, each its own height (review round 6: a friend 80%, the rider 92%, fred 66% of the art’s)`, ft);
    const ac = await ACROSS(p, n); ok(acrossOk(ac), `html: ${w} px / ${sc * 100}% (review round 5): across the arch half the crew stand at each side, the rider left of the middle, fred right of it (each within 2 px of its place)`, ac);
    ok(geo.last && geo.foot <= 1 && geo.left <= 1 && geo.right <= 1 && geo.dk === (w >= 1100 && sc === 1), `html: ${w} px / ${sc * 100}% (round 2): the site at the hero’s foot and to its edges${geo.dk ? ' (the computer layout)' : w >= 1100 ? ' (200% text: the phone layout, as main)' : ''}`, geo);
    /* the longest banner: a PR and all three places */
    await back(p); await save(p, R70('long', '2026-09-22', 18100, { overall: { sec: 18100, place: 3, finishers: 2200, genderPlace: 2, genderFinishers: 600, agPlace: 1, agFinishers: 170 } }));
    const sl = await race(p, 'long', n, { direct: true }); await p.$eval('#rdWin .rw-ban', e => e.scrollIntoView({ block: 'center' })); const L = await ARCH(p);
    ok(sl.ban === 'PR · #1 of 170 AG · #2 of 600 gender · #3 of 2200 overall 5:01:40' && L.banOver <= 0 && L.ban.l >= L.site.l && L.ban.r <= L.site.r && (w > 500 || sc < 2 || L.ban.h > 40) && archOk(L) && beamOk(L), `html: ${w} px / ${sc * 100}%: the longest banner (a PR and all three places) wraps inside the site, nothing cut, the chequer showing each side (${L.beam ? (L.ban.l - L.beam.l) + ' / ' + (L.beam.r - L.ban.r) : 'no beam'} px)`, { ban: sl.ban, over: L.banOver, b: L.ban, beam: L.beam, site: L.site });
    const fL = await FEET(p), aL = await ACROSS(p, n); ok(feetOk(fL, n) && acrossOk(aL), `html: ${w} px / ${sc * 100}% (review round 3): under the longest banner the art keeps its height (${fL.h} px), the figures on the hero’s foot, each its own height and at its place across the arch (review rounds 5, 6)`, { fL, aL });
    const aaL = await textAA(p, '#rdWin .rw-ban');
    ok(aaL != null && aaL >= 4.5, `html: ${w} px / ${sc * 100}%: the longest banner’s white 4.5:1 or more (${aaL}:1)`, aaL);
    const apL = await ARCHPAINT(p); ok(archPaintOk(apL), `html: ${w} px / ${sc * 100}% (review round 7): under the longest banner the arch painted, the chequer each side of it (${archPaintTx(apL)})`, apL);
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
      const friends = [...b.querySelectorAll('.rw-c')].every((s, j) => { const d = document.createElement('div'); d.innerHTML = FW.friend(+s.dataset.i, window.__q104.rwCheer(+s.dataset.i, j)); return d.querySelectorAll('*').length === s.querySelectorAll('*').length && !!s.querySelector('svg.fw-person-svg'); }); /* each crew figure is its friend's own drawing, cheering (no one else in that place) */
      return { ashley: all + (friends ? 0 : 1), scene: b.querySelectorAll('.fw-scene').length, rider: !!svg('r') && svg('r').classList.contains('fw-person-svg') && svg('r').outerHTML.includes('#D94F92') && svg('r').outerHTML.includes('#F2C14E'), fred: !!svg('f') && !!svg('f').querySelector('.fw-ch-fizz'), crewMedal: [...b.querySelectorAll('.rw-c svg')].filter(s => s.outerHTML.includes('#F2C14E')).length + Array.from({ length: 19 }, (_, i) => [0, 1, 2, 3].filter(j => window.__q104.rwFig({ t: 'c', i, p: window.__q104.rwCheer(i, j) }, window.__q104.riderNow()).includes('#F2C14E')).length).reduce((a, b) => a + b, 0), birds: b.querySelectorAll('svg.fw-bird-svg').length }; });
    ok(before >= 1 && f === 1 && inPage === 1, `fred: ${w} px: fred once on screen with the site, and once in the page (Plan’s fred${before > 1 ? 's' : ''} before it: ${before}, parked)`, { before, f, inPage });
    ok(r.ashley === 0 && r.scene === 0, `fred: ${w} px: no Coach Ashley anywhere (each crew figure its own friend’s drawing), no scene cut`, r);
    ok(r.rider && r.fred && r.crewMedal === 0 && r.birds === 1, `fred: ${w} px: the user’s own rider (RIDER99’s berry kit) with the medal, fred with his champagne, no medal on any friend (all 19 drawn as the site draws them)`, r);
    await x.close(); }
  /* no holiday dress: Dec 24 (the winter look on Plan's fred) and the race's own date (item 101's race-day look) */
  for (const [now, look] of [['2026-12-24T10:00:00-08:00', 'winter'], ['2026-06-07T10:00:00-07:00', 'race-day']]) {
    const x = await openR({ motion: false, now, settings: { rider: RIDER99, holidayLooks: true, holidayCare: true } }), p = x.p; await race(p, 'kitr7', 4, { direct: true });
    const r = await p.evaluate(() => { const Q = window.__q104, b = document.getElementById('rdWin'), el = h => { const t = document.createElement('div'); t.innerHTML = h; return t.firstElementChild; };
      const d = s => s ? [...s.querySelectorAll('*')].map(e => e.tagName + (e.getAttribute('d') || '') + (e.getAttribute('fill') && !/url/.test(e.getAttribute('fill')) ? e.getAttribute('fill') : '')).join('|') : '', L = Q.holCur();
      return { look: L && L.id, fred: d(b.querySelector('.rw-f svg')) === d(el(FW.bird({ champ: true }))), rider: d(b.querySelector('.rw-r svg')) === d(el(FW.riderOutfit(Q.riderNow(), [], { medal: true, armL: 'up', armR: 'up' }))), plain: d(el(FW.bird({ champ: true }))).length > 100 }; });
    ok(r.look === look && r.plain && r.fred && r.rider, `fred: ${now.slice(0, 10)} (${look} on Plan’s fred): no holiday dress on the race site: fred exactly FW.bird({champ:true}), the rider exactly their kit and the medal`, r);
    await x.close(); }
});

/* ---------------------------------------------------------------- the crew */
section('crew', async () => {
  const legal = fs.readFileSync(path.join(REPO, 'docs/LEGAL.md'), 'utf8'), sec = legal.slice(legal.indexOf('## Crew likenesses'), legal.indexOf('### How to withdraw'));
  const OK = new Set([...sec.matchAll(/^\| (\d+) \| [A-Z][a-z]+ \| [A-Z][a-z]{2} \d+, \d{4} \|/gm)].map(m => +m[1]));
  for (const [w, h, id, n] of [[390, 844, 'kitr7', 4], [390, 844, 'kitr6', 4], [1280, 800, 'kitr7', 6]]) {
    const x = await openR({ motion: false, width: w, height: h }), p = x.p; const s = await race(p, id, n);
    const want = await p.evaluate(([id, n]) => { const Q = window.__q104, r = Q.getRace(id), [y, m, d] = r.date.split('-').map(Number); return Q.crewOf(Q.crewDay(new Date(y, m - 1, d))).filter(i => !Q.rwGlum(i)).slice(0, n); }, [id, n - 2]);
    ok(J(s.crew) === J(want) && s.crew.every(i => OK.has(i)) && OK.size === 19, `crew: ${w} px, ${id}: the race date’s five of item 100, the first ${n - 2} (${s.crew}), each with recorded consent (docs/LEGAL.md)`, { crew: s.crew, want, legal: OK.size });
    await x.close(); }
  /* cheering, none glum: dates whose five hold Marc (flat tyre, frown): first on Oct 5, second on Oct 20, fourth on Oct 12 (the computer layout) */
  for (const [w, h, d, n, at] of [[390, 844, '2026-10-05', 4, 0], [390, 844, '2026-10-20', 4, 1], [1280, 800, '2026-10-12', 6, 3]]) {
    const x = await openR({ motion: false, width: w, height: h }), p = x.p, id = 'g' + d.slice(5).replace('-', '');
    await save(p, R70(id, d, 19900, { overall: { sec: 19900, agPlace: 1, agFinishers: 170 } })); const s = await race(p, id, n, { direct: true });
    const r = await p.evaluate(([id, n]) => { const Q = window.__q104, r = Q.getRace(id), [y, m, dd] = r.date.split('-').map(Number), five = Q.crewOf(Q.crewDay(new Date(y, m - 1, dd))), CH = ['up', 'thumb', 'horn', 'wave'];
      const ds = sv => sv ? [...sv.querySelectorAll('path')].map(e => e.getAttribute('d')).join('|') : '', el = h => { const t = document.createElement('div'); t.innerHTML = h; return t.firstElementChild; };
      const spots = [...document.querySelectorAll('#rdWin .rw-c')].map((sp, j) => { const i = +sp.dataset.i, o = Object.assign({}, FW.FRIENDS[i].o, Q.rwCheer(i, j)), svg = sp.querySelector('svg'), dd2 = ds(svg);
        return { i, drawn: dd2 === ds(el(FW.friend(i, Q.rwCheer(i, j)))), cheer: CH.includes(o.armL) && CH.includes(o.armR) && !o.flat && !o.brows && o.mouth !== 'frown' && o.mouth !== 'flat', glum: /M86 142Q100 128 114 142|M88 138H112|M160 186V266/.test(dd2) }; });
      return { five, want: five.filter(i => i !== 10).slice(0, n), spots }; }, [id, n - 2]);
    ok(r.five.includes(10) && J(r.spots.map(x => x.i)) === J(r.want) && r.spots.every(x => x.drawn && x.cheer && !x.glum), `crew: ${w} px, a win on ${d} (Marc ${['first', 'second', '', 'fourth'][at]} of the date’s five): he is not there (the next of the five stands in), and every friend is drawn cheering (arms up, thumbs, horns or a wave; no frown, straight face or flat tyre)`, r);
    await x.close(); }
  { const x = await openR({ settings: { crewShow: false } }), p = x.p; await figWatch(p); const s = await race(p, 'kitr7', 2); const t0 = Date.now(), mv = await moves(p), m1 = await S(p), fg = await figsAll(p, 2), ac = await ACROSS(p, 2), ft = await FEET(p);
    const end = await until(async () => { const q = await S(p); return q.go === 0 && q.mine === 0 ? Date.now() - t0 : null; }, 12000, 100);
    ok(s.kinds === 'rf' && s.crew.length === 0 && !!mv && typeof m1.mark.kitr7 === 'string' && end != null && end >= 5500 && end <= 9500, 'crew: Show the crew off: the site still plays without them (the rider and fred move, settle in 5.5-9.5 s, the mark spent)', { kinds: s.kinds, mv: !!mv, mark: m1.mark.kitr7 || null, end });
    ok(figsOk(fg, 2) && acrossOk(ac) && feetOk(ft, 2), 'crew (review round 5): Show the crew off: both play (the rider pumps both arms, fred flaps), the rider left of the middle, fred right of it, each its own height (review round 6)', { fg, ac, ft }); await x.close(); }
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
  /* review round 3: a win opened in forced colours (no art laid out), then forced colours turned off with the detail open (a contrast theme
     switched off): its figures drawn there, no reopen; with motion on they play then and only then is the mark spent; Reduce Motion: still;
     and rwDraw not running over and over while the art has no width */
  for (const [w, h, n, mo] of [[390, 844, 4, true], [1280, 800, 6, false]]) {
    const x = await openR({ motion: mo, width: w, height: h }), p = x.p; await p.emulateMedia({ forcedColors: 'active' }); await p.evaluate(() => { window.__q104d = []; });
    await race(p, 'kitr7', 0); await sleep(1500); const runs = await p.evaluate(() => window.__q104d.length), s1 = await S(p);
    await p.emulateMedia({ forcedColors: 'none' }); const s2 = await until(async () => { const s = await S(p); return s.n === n && s.drawn === n ? s : null; }, 6000);
    const mv = mo ? await moves(p, 4000) : null, st = mo ? true : await staysStill(p, 2000, n), s3 = await S(p);
    ok(s1.n === 0 && runs <= 3 && !!s2 && (mo ? !('kitr7' in s1.mark) && !!mv && typeof s3.mark.kitr7 === 'string' && s3.mark.kitr7 !== 'old' : st && s3.still === n), `media (review round 3): ${w} px${mo ? '' : ', Reduce Motion'}: opened in forced colours, then forced colours off with the detail open: its ${n} figures drawn there (no reopen)${mo ? ', playing then, the mark spent only then' : ', still'}; rwDraw not looping meanwhile (${runs} runs)`, { runs, n1: s1.n, m1: s1.mark.kitr7 || null, drawn: s2 && s2.drawn, mv: !!mv, still: s3.still, m3: s3.mark.kitr7 || null });
    await x.close(); }
});

/* ---------------------------------------------------------------- motion: after first paint, budgets of loops, nothing hidden, parking */
section('motion', async () => {
  for (const [w, h, n] of [[390, 844, 4], [1280, 800, 6]]) {
    const x = await openR({ width: w, height: h }), p = x.p; await tab(p, 'races');
    await p.evaluate(() => { window.__q104d = []; }); await figWatch(p); await race(p, 'kitr7', n); await moves(p);
    let maxRun = 0, self = 0, deco = null; for (let k = 0; k < 20; k++) { const s = await S(p); maxRun = Math.max(maxRun, s.run); self = Math.max(self, s.self); await sleep(150);
      if (k === 2) deco = await p.evaluate(() => { const b = document.getElementById('rdWin'); return { deco: b.querySelectorAll('.fw-fall, .fw-deco, [class*="fw-hol"], [class*="confetti"]').length, fwm: b.querySelectorAll('.fwm').length, spots: b.querySelectorAll('.rw-art > .rw-s').length,
        other: [...b.querySelectorAll('.rw-art > *')].filter(e => !e.classList.contains('rw-s')).length, anims: document.getAnimations().filter(a => a.effect && a.effect.target && b.contains(a.effect.target) && /hol|fall|confetti/.test(a.animationName || '')).length }; }); }
    const o = await p.evaluate(() => ({ o: window.__q104o, d: window.__q104d.filter(x => x.drew) })), fg = await figsAll(p, n, 1500);
    ok(figsOk(fg, n), `motion (review round 5): ${w} px: every one of the ${n} figures moves, none left standing: all bob, the first friend and the rider pump both arms, the second friend the right one, fred flaps`, fg);
    ok(o.o && o.o.sync === 0 && o.d.length >= 1 && o.d[0].frames >= 1, `motion: ${w} px: built after the detail’s first paint (no figure when it opens; a frame drawn before the build)`, o);
    ok(maxRun > 0 && maxRun <= 30, `motion: ${w} px: at most 30 FW animations running while it moves (${maxRun})`, maxRun);
    ok(self === 0, `motion: ${w} px: no animation on a spot itself (no self-animating wrapper)`, self);
    ok(deco && deco.deco === 0 && deco.anims === 0 && deco.other === 0 && deco.fwm === deco.spots && deco.spots === n, `motion: ${w} px (round 2): no confetti (nothing falling, no decoration): every drawing under the arch is one of its ${n} figures`, deco);
    /* review round 6: with motion on, the figures are seen while they move, once they settled and at the next showing (a transition let end) */
    const s1 = await S(p), end = await until(async () => { const s = await S(p); return s.go === 0 && s.mine === 0; }, 12000, 100); await sleep(800); const s2 = await S(p), p2 = await PAINT(p);
    await back(p); await race(p, 'kitr7', n); const st = await staysStill(p, 1500, n), s3 = await S(p), p3 = await PAINT(p);
    ok(s1.go === n && s1.seen === n && !!end && s2.seen === n && paintOk(p2, n) && st && s3.seen === n && paintOk(p3, n), `motion (review round 6): ${w} px: the ${n} figures are seen while they move, still there once they settled and at the next showing, each painted (taken out, 25% or more of its box changes: ${p2.concat(p3).map(t => +t.slice(1)).sort((x, y) => x - y).filter((v, j, l) => !j || j === l.length - 1).join('-')}%)`, { moving: [s1.go, s1.seen], end: !!end, settled: s2.seen, p2, still: st, again: s3.seen, p3 });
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
  /* review round 3: with motion on, Plan's art that already moved in this app open comes back still once a site closes (item 103's put-back,
     the round's rule a): after a played race's site (still), a new one's (it plays), and with the World chosen (the views stay parked,
     each keeping that it was seen; Plan shown again) */
  for (const [mk, world] of [['done', false], ['fresh', false], ['done', true]]) {
    const x = await openR({ storage: mk === 'fresh' ? {} : { 'bluebird.raceSite.v1': { since: '2026-01-01T00:00:00.000Z', done: { kitr7: '2026-06-08T09:00:00.000Z' } } }, settings: world ? { journalHeader: { style: 'world', updatedAt: 1 } } : {} }), p = x.p;
    const plan = () => p.evaluate(() => { const Q = window.__q104, sp = [...document.querySelectorAll('#view-plan .fwm')]; return { drawn: sp.filter(s => s.querySelector('svg')).length, go: sp.filter(s => s.classList.contains('fwm-go')).length,
      due: sp.filter(s => { const r = Q.FWM.get(s); return r && r.due; }).length, seen: [...Q.FWP.entries()].filter(([e, v]) => e.closest('#view-plan') && v.seen).length, plan: document.getElementById('view-plan').classList.contains('active') }; });
    const watch = async ms => { const t = Date.now(); let m = 0; while (Date.now() - t < ms) { m = Math.max(m, (await plan()).go); await sleep(50); } return m; };
    const p0 = await plan(), mv0 = await until(async () => (await plan()).go > 0, 6000, 50), st0 = await until(async () => (await plan()).go === 0, 15000, 200); await sleep(600); const a = await plan();
    await tab(p, 'races'); const w1 = await plan(); await race(p, 'kitr7', 4); const sm = mk === 'fresh' ? await moves(p) : true; await sleep(800); await back(p); const c = await plan();
    await tab(p, 'plan'); const g = await watch(3000), d = await plan();
    ok(p0.plan && !!mv0 && !!st0 && !!sm && (world ? w1.seen >= 1 && c.seen === w1.seen : c.due === a.due && c.drawn === a.drawn) && g === 0 && d.drawn === a.drawn, `motion (review round 3): with motion on, Plan’s art that moved comes back still once ${mk === 'fresh' ? 'a new race’s site (it played)' : 'a played race’s site'} closes${world ? ' (the World chosen: parked, still seen)' : ''}`, { a, w1: world ? w1.seen : undefined, c, g, d: d.drawn, sm: !!sm });
    await x.close(); }
  /* review round 6: the same after a Crunch with a built rider, every tab shown once: each spot of the views not showing by its key, stillness and
     drawing: the rider on Plan's Closet card (#rRider, o.still: nothing but a Crunch draws it again) among them; and Plan shown again */
  { const x = await openR({ motion: false, settings: { rider: RIDER99 } }), p = x.p; await p.click('#calcBtn'); await until(() => p.evaluate(() => !!document.querySelector('#rRider svg')), 30000); await settle(p, 800);
    for (const v of await p.evaluate(() => [...document.querySelectorAll('nav.tabs button[data-view]')].filter(b => !b.hidden && !['plan', 'races'].includes(b.dataset.view)).map(b => b.dataset.view))) { await tab(p, v); await settle(p, 400); }
    await tab(p, 'races');
    const L = () => p.evaluate(() => { const Q = window.__q104, at = new Map(); [...document.querySelectorAll('.view *')].forEach((e, i) => at.set(e, i)); const id = e => e.closest('.view').id + ' ' + (e.id || e.className.split(' ')[0]);
      return { on: [...Q.FWM.entries()].filter(([e]) => e.closest('.view') && !e.closest('#view-races') && e.querySelector('svg')).sort((a, b) => at.get(a[0]) - at.get(b[0])).map(([e, r]) => ({ id: id(e), k: r.k, still: r.s, c: r.c.join(' '), h: e.innerHTML })), parked: [...Q.FWP.keys()].filter(e => e.isConnected && !e.querySelector('svg')).map(id).sort() }; });
    const a = await L(); await race(p, 'kitr7', 4); await sleep(200); const b = await L(); await back(p); const c = await L(); await tab(p, 'plan'); await settle(p, 400); const d = await L(), plan = l => l.on.filter(q => q.id.startsWith('view-plan')), ids = l => l.on.map(q => q.id), rr = a.on.find(q => q.id === 'view-plan rRider');
    ok(!!rr && rr.still && plan(a).length >= 7 && b.on.length === 0 && J(b.parked) === J(ids(a).sort()) && J(c.on) === J(a.on) && c.parked.length === 0 && J(plan(d)) === J(plan(a)), `motion (review round 6): after a Crunch every drawing of the views not showing is parked while a site shows and back as it was once it closes, the rider on Plan’s Closet card too (${a.on.length} spots, ${plan(a).length} of them Plan’s: the same drawing, key and stillness), and Plan shown again`, { before: ids(a), parked: b.parked, gone: ids(a).filter(i => !ids(c).includes(i)), changed: a.on.filter((q, j) => c.on[j] && J(q) !== J(c.on[j])).map(q => q.id), plan: plan(d).map(q => q.id) });
    await x.close(); }
  /* review round 6: with the World chosen, its header on the Journal moves once in an app open (rule a): a visit to Races (the control), a new race's
     site and a played one's, then the Journal again: the same cut (key and fit), still */
  { const x = await openR({ settings: { journalHeader: { style: 'world', updatedAt: 1 } } }), p = x.p;
    const W = () => p.evaluate(() => { const e = document.getElementById('jWorld'), v = e && e.querySelector('svg'), r = e && window.__q104.FWM.get(e); return { k: r ? r.k : null, fit: v ? v.getAttribute('preserveAspectRatio') : null, box: v ? v.getAttribute('viewBox') : null, go: !!e && e.classList.contains('fwm-go') }; });
    const watch = async ms => { const t = Date.now(); let g = false; while (Date.now() - t < ms) { g = (await W()).go || g; await sleep(50); } return g; }, look = w => J([w.k, w.fit, w.box]);
    await tab(p, 'journal'); const mv = await until(async () => (await W()).go, 6000, 50), st = await until(async () => !(await W()).go, 15000, 200); await sleep(600); const w0 = await W(), out = [];
    for (const how of ['no site', 'a new race', 'a played race']) { await tab(p, 'races'); let pl = null; if (how !== 'no site') { await race(p, 'kitr7', 4); pl = !!(await moves(p, 1500)); await back(p); }
      await tab(p, 'journal'); const g = await watch(3000), w1 = await W(); out.push({ how, pl, moved: g, same: look(w1) === look(w0) }); }
    ok(!!mv && !!st && !!w0.k && !!w0.box && J(out.map(o => o.pl)) === J([null, true, false]) && out.every(o => !o.moved && o.same), 'motion (review round 6): with the World chosen, the Journal’s World header that moved and settled is the same and still after a race site closes (a new race’s, a played one’s), as after the Races tab alone', { mv: !!mv, st: !!st, w0: Object.assign({}, w0, { k: String(w0.k).slice(0, 60) }), out });
    await x.close(); }
  { const x = await openR({ motion: false, settings: { journalHeader: { style: 'world', updatedAt: 1 } } }), p = x.p; await settle(p, 800);
    const sw = await race(p, 'kitr7', 4); await sleep(200); const wf = await freds(p), wk = await p.evaluate(() => ({ on: window.__q104.FWPON, rw: window.__q104.RWPK }));
    ok(sw.drawn === 4 && sw.n === 4 && sw.kinds === 'ccrf' && wf === 1 && wk.on && wk.rw, 'motion (round 2): with the World header chosen the site is drawn all the same (two friends, the rider, fred: fred once on screen), the views parked', { drawn: sw.drawn, kinds: sw.kinds, freds: wf, wk });
    await back(p); await sleep(200); const on = await p.evaluate(() => ({ on: window.__q104.FWPON, rw: window.__q104.RWPK, planNodes: document.querySelectorAll('#view-plan .fwm *').length }));
    ok(on.on && !on.rw && on.planNodes === 0, 'motion: with the World chosen the views stay parked once the site closes (item 103’s rule)', on); await x.close(); }
  /* review round 4: the computer layout's shortcuts (1-5, /) while a site shows, still and moving, the World chosen and not: no tab switched
     behind the detail (that view's art was put back under the site: Plan's fred beside the dialog, fred twice; the World 1,234 nodes, 51 running) */
  for (const [mo, world] of [[false, false], [false, true], [true, false], [true, true]]) {
    const x = await openR({ width: 1280, height: 800, motion: mo, settings: world ? { journalHeader: { style: 'world', updatedAt: 1 } } : {} }), p = x.p; await settle(p, 800);
    await race(p, 'kitr7', 6); const mv = mo ? await moves(p) : true, seen = [];
    for (const k of ['1', '2', '3', '4', '5', '/']) { await p.keyboard.press(k); const t = Date.now(); let m = { nodes: 0, run: 0, freds: 0 };
      while (Date.now() - t < 500) { const s = await S(p), f = await freds(p); m = { nodes: Math.max(m.nodes, s.page), run: Math.max(m.run, s.run), freds: Math.max(m.freds, f) }; await sleep(100); }
      const v = await p.evaluate(() => (document.querySelector('.view.active') || {}).id), s = await S(p); seen.push(Object.assign({ k, v, open: s.open, id: s.id, drawn: s.drawn }, m)); }
    ok(!!mv && seen.every(r => r.v === 'view-races' && r.open && r.id === 'kitr7' && r.drawn === 6 && r.freds === 1 && r.nodes <= 1200 && r.run <= 30), `motion (review round 4): 1280 px ${mo ? 'while the site moves' : 'with the site still'}${world ? ', the World chosen' : ''}: 1-5 and / switch no tab behind the detail (Races and the detail as they were, fred once, at most 1,200 FW nodes and 30 running)`, seen);
    await x.close(); }
  /* review round 6: and they work again once the panel closes (each is built once and stays in the page, hidden): 1-5 before any panel was opened,
     then the same after the detail closed by Esc and by Back, Compare age groups and the race flow; none acts while those two are open (focus
     on a button of theirs: in a field a digit is typed); / last (it goes to Settings' search, where digits are typed) */
  { const x = await openR({ motion: false, width: 1280, height: 800 }), p = x.p; await settle(p, 800); const V = () => p.evaluate(() => (document.querySelector('.view.active') || {}).id);
    const keys = async L => { const o = {}; for (const k of L) { await p.keyboard.press(k); await sleep(200); o[k] = await V(); } return o; }, ALL = ['2', '3', '5', '1', '4'], WANT = J({ 1: 'view-plan', 2: 'view-journal', 3: 'view-journal', 4: 'view-races', 5: 'view-news' });
    const shut = s => until(() => p.evaluate(s => { const e = document.querySelector(s); return !e || e.hidden; }, s), 4000), up = s => until(() => p.evaluate(s => { const e = document.querySelector(s); return !!e && !e.hidden; }, s), 4000), FLOW = '.rf-modal:not(.rd-modal):not(.che-modal):not(.bc-modal)';
    const none = await p.evaluate(() => document.querySelectorAll('.rf-modal, .cag-modal').length), r = [['before any panel', null, null, await keys(ALL)]];
    const after = async (how, open, close, shutSel, btn) => { await open(); const u = await up(shutSel); let hold = null; if (btn) { await p.evaluate(s => { const b = document.querySelector(s); if (b) b.focus(); }, btn); const f = await p.evaluate(() => document.activeElement && document.activeElement.tagName); hold = [f, ...new Set(Object.values(await keys(['1', '2', '5'])))]; } await close(); const c = await shut(shutSel); r.push([how, !!u && !!c, hold, await keys(ALL)]); };
    const esc = () => p.keyboard.press('Escape'), det = () => race(p, 'kitr7', 6);
    await after('the detail, Esc', det, esc, '.rd-modal'); await after('the detail, Back', det, () => back(p), '.rd-modal');
    await after('Compare age groups, Esc', () => p.evaluate(() => document.querySelector('#view-races [data-cag-open]').click()), esc, '.cag-modal', '.cag-modal [data-cag="close"]');
    await after('the race flow, Close', () => p.click('#raceLogBtn'), () => p.evaluate(s => document.querySelector(s + ' .rf-x').click(), FLOW), FLOW, FLOW + ' .rf-x');
    await p.keyboard.press('/'); await sleep(300); const sl = await p.evaluate(() => [(document.querySelector('.view.active') || {}).id, (document.activeElement || {}).id]);
    ok(none === 0 && r.length === 5 && r.every(([h, u, hold, k]) => J(k) === WANT && u !== false && (!hold || J(hold) === J(['BUTTON', 'view-races']))) && J(sl) === J(['view-profile', 'setSearch']), 'motion (review round 6): 1280 px: 1-5 and / work as before any panel was opened once the race detail (Esc, Back), Compare age groups and the race flow have closed, and switch no tab behind those two', { none, r, sl });
    await x.close(); }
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
  /* review round 4: the medal shows on every hair style the rider can pick: the site's rider (rwFig) drawn through FW.plain to a canvas
     (item 105's path), the gold disc and the coral ribbon in the medal's box against the same rider with no medal (the bundle's default
     kit: a coral kit hides the ribbon, a known look). Covered: v9 draws the head covering over the medal (cast.js person(), design-chat
     Ask 3; the bundle is not edited here): held while FW.version is 9 (the app still asks for the medal), a hard check from the next bundle */
  const md = await p.evaluate(async () => { const Q = window.__q104, F = window.FW, out = {};
    const px = async svg => { const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(F.plain(svg)); await img.decode(); const c = document.createElement('canvas'); c.width = 400; c.height = 600; const g = c.getContext('2d'); g.drawImage(img, 0, 0, 400, 600);
      const d = g.getImageData(160, 300, 80, 120).data; let gold = 0, coral = 0; for (let i = 0; i < d.length; i += 4) { const R = d[i], G = d[i + 1], B = d[i + 2]; if (Math.abs(R - 0xF2) < 14 && Math.abs(G - 0xC1) < 14 && Math.abs(B - 0x4E) < 14) gold++; if (Math.abs(R - 0xF2) < 10 && Math.abs(G - 0x6B) < 10 && Math.abs(B - 0x5B) < 10) coral++; } return { gold, coral }; };
    for (const h of Object.keys(F.RIDER_OPTIONS.hairStyle)) { const rd = Object.assign({}, F.RIDER_DEFAULT, { hairStyle: h }), s = Q.rwFig({ t: 'r' }, rd), a = await px(s), b = await px(F.riderOutfit(rd, [], { armL: 'up', armR: 'up' }));
      out[h] = { gold: a.gold - b.gold, coral: a.coral - b.coral, asks: s.includes('M84 152L100 190L116 152') && s.includes('fill="#F2C14E"') }; }
    return { v: F.version, out }; });
  const mdOk = m => m.gold >= 600 && m.coral >= 1000, mdBad = Object.keys(md.out).filter(h => h !== 'covered' && !mdOk(md.out[h])), cov = md.out.covered;
  ok(Object.keys(md.out).length >= 7 && mdBad.length === 0, `parts (review round 4): the site rider’s medal shows on every hair style but Covered (${Object.keys(md.out).filter(h => h !== 'covered').join(', ')}): the gold disc and the coral ribbon on its canvas, against no medal`, md);
  ok(!!cov && cov.asks && (mdOk(cov) || md.v === '9'), `parts (review round 4): Covered: ${cov && mdOk(cov) ? 'the medal shows over the head covering' : 'the medal asked for but the v9 head covering drawn over it (gold ' + (cov && cov.gold) + ', ribbon ' + (cov && cov.coral) + '): held for the design chat (Ask 3) while the bundle is v9, a hard check from the next'}`, md);
  await x.close();
});

/* ---------------------------------------------------------------- the troubleshooting copy, backups */
section('copy', async () => {
  const x = await openR(), p = x.p;
  /* round 2: the troubleshooting copy and a backup made before and after a site plays (and after one lands still under Reduce Motion) are
     the same apart from the times they were made: nothing of the once-mark reaches them, under any name. The two races' wins saved first
     (as Save does), so that showing them saves nothing */
  await p.evaluate(() => { const Q = window.__q104; ['kitr6', 'kitr7'].forEach(id => Q.rfWins(Q.getRace(id))); });
  const snap = () => p.evaluate(() => { const Q = window.__q104, T = v => String(v).replace(/\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?(Z|[+-]\d\d:\d\d)?/g, '<t>').replace(/\b1\d{12}\b/g, '<t>').replace(/[A-Z][a-z]{2} [A-Z][a-z]{2} \d\d \d{4} \d\d:\d\d:\d\d GMT[+-]\d{4}( \([^)]*\))?/g, '<t>'), d = Q.dbgDump();
    return { dbg: T(typeof d === 'string' ? d : JSON.stringify(d)), bk: T(JSON.stringify(Q.backupData())), mark: localStorage.getItem(Q.RW_KEY) || '' }; });
  const s0 = await snap(); await race(p, 'kitr7', 4); const mv = await moves(p); await back(p); const s1 = await snap();
  await p.emulateMedia({ reducedMotion: 'reduce' }); await sleep(200); await race(p, 'kitr6', 4); await sleep(600); await back(p); const s2 = await snap();
  const diff = (a, b) => { if (a === b) return null; let i = 0; while (i < a.length && a[i] === b[i]) i++; return { at: i, a: a.slice(Math.max(0, i - 60), i + 80), b: b.slice(Math.max(0, i - 60), i + 80) }; };
  const m1 = JSON.parse(s1.mark || '{}').done || {}, m2 = JSON.parse(s2.mark || '{}').done || {};
  ok(!!mv && typeof m1.kitr7 === 'string' && m1.kitr7 !== 'old' && typeof m2.kitr6 === 'string' && m2.kitr6 !== 'old' && s0.dbg === s1.dbg && s1.dbg === s2.dbg && s0.bk === s1.bk && s1.bk === s2.bk,
    'copy: the once-mark stays on the device: the troubleshooting copy and a backup are the same before and after a site plays and after one lands still (the times they were made aside)', { mv: !!mv, m1: m1.kitr7, m2: m2.kitr6, dbg01: diff(s0.dbg, s1.dbg), dbg12: diff(s1.dbg, s2.dbg), bk01: diff(s0.bk, s1.bk), bk12: diff(s1.bk, s2.bk) });
  const r = await p.evaluate(() => { const Q = window.__q104, d = Q.dbgDump(), b = JSON.stringify(Q.backupData()); return { mark: !!localStorage.getItem(Q.RW_KEY), dbg: /raceSite|\"done\"\s*:\s*\{/.test(d), bk: /raceSite/.test(b) || /"since":"2026-01-01/.test(b) }; });
  ok(r.mark && !r.dbg && !r.bk, 'copy: neither names the mark nor carries its start', r);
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
  const C3 = await openSync(NEW, be, { label: 'C', browser, now: NOW, motion: true, athlete: null }); /* round 2: a third device that holds A's races (synced down) and shows none of them before B saves kitr7 again */
  ERRS.push(A.errors, B.errors, C3.errors); await netWatch([A.p, B.p, C3.p]); await sleep(1500);
  const got7 = await converge([A.p, B.p, C3.p], async () => (await B.p.evaluate(() => !!window.__q104.getRace('kitr7'))) && (await C3.p.evaluate(() => !!window.__q104.getRace('kitr7'))));
  if (got7) { const s = await race(B.p, 'kitr7', 4, { direct: true }); const st = await staysStill(B.p, 2500, 4); await back(B.p);
    const sv = await B.p.evaluate(() => { const r = window.__q104.getRace('kitr7'); return { at: r.updatedAt, wins: r.wins.generated.length }; });
    const s2 = await race(B.p, 'kitr7', 4, { direct: true }); const st2 = await staysStill(B.p, 2500, 4), m2 = (await S(B.p)).mark.kitr7 || null; await back(B.p);
    ok(st && s.ban === 'PR 5:03:30' && sv.wins > 0 && st2 && m2 === 'old', 'devices: a race A had before B’s mark began, synced down to B: its site still there, never played: its first showing saves its wins (a new save), its next still too (round 2)', { ban: s.ban, sv, st2, m2 });
    /* round 2: B's save (the wins) reaches C, which held the race from before: still there; and D, a device whose mark began Jul 1 that
       first gets the race now, with B's new stamp (made Jun 7): still there */
    const gotC = await converge([A.p, B.p, C3.p], () => C3.p.evaluate(at => (window.__q104.getRace('kitr7') || {}).updatedAt === at, sv.at));
    let sc = {}, stc = false; if (gotC) { sc = await race(C3.p, 'kitr7', 4, { direct: true }); stc = await staysStill(C3.p, 2500, 4); sc = await S(C3.p); await back(C3.p); }
    ok(!!gotC && stc && sc.mark.kitr7 === 'old', 'devices (round 2): B’s save of that old race reaches C, which held it before: still on C (old), never played', { gotC: !!gotC, stc, mark: sc.mark && sc.mark.kitr7 });
    const D = await openSync(NEW, be, { label: 'D', browser, now: NOW, motion: true, athlete: null, storage: { 'bluebird.raceSite.v1': { since: '2026-07-01T00:00:00.000Z', done: {} } } }); ERRS.push(D.errors); await netWatch([D.p]);
    const gotD = await converge([A.p, D.p], () => D.p.evaluate(at => (window.__q104.getRace('kitr7') || {}).updatedAt === at, sv.at));
    let sd = {}, std = false; if (gotD) { await race(D.p, 'kitr7', 4, { direct: true }); std = await staysStill(D.p, 2500, 4); sd = await S(D.p); await back(D.p); }
    ok(!!gotD && sv.at > '2026-07-01' && std && sd.mark.kitr7 === 'old', 'devices (round 2): a device whose mark began Jul 1 first gets that race (made Jun 7) with B’s newer stamp: still there (old), never played', { gotD: !!gotD, at: sv.at, std, mark: sd.mark && sd.mark.kitr7 });
    await D.close(); }
  else ok(false, 'devices: A’s races never reached B and C');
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
  /* the spreadsheet importer on A replacing a race already in the list (a race to come, saved now, given its results by the file): imported on every device;
     review round 5: and, by the same file, adding a race that is not in it (2019, AG 2; slower than every other, so no other race's PR changes): on B only its
     source keeps it still (made and saved after B's mark began, never marked there) */
  await save(A.p, { id: 'up1', date: '2026-10-25', name: 'Fall Classic 70.3', type: '70.3', status: 'upcoming' });
  const gotU = await converge([A.p, B.p], () => B.p.evaluate(() => !!window.__q104.getRace('up1')));
  await A.p.evaluate(() => document.getElementById('raceImportBtn').click()); await sleep(400);
  await A.p.setInputFiles('#riFile', { name: 'results.csv', mimeType: 'text/csv', buffer: Buffer.from('Race name,Date,Type,Overall time,AG place\nFall Classic 70.3,2026-10-25,70.3,4:50:00,2\nOld Harbor 70.3,2019-09-15,70.3,5:40:00,2\n') }); await sleep(800);
  await A.p.click('#riModal [data-ri="preview"]'); await sleep(500); const dup = await A.p.$('#riModal [data-ri-dup][data-v="replace"]'); if (dup) { await dup.click(); await sleep(200); }
  await A.p.click('#riModal [data-ri="commit"]'); await until(() => A.p.evaluate(() => { const r = window.__q104.getRace('up1'); return r && r.status === 'done'; }), 8000);
  const ra = await A.p.evaluate(() => { const Q = window.__q104, r = Q.getRace('up1'); return { status: r.status, source: r.source, win: !!Q.rwWin(r), fresh: Q.rwFresh(r) }; });
  const sa = await race(A.p, 'up1', 4, { direct: true }); const sta = await staysStill(A.p, 2500); await back(A.p);
  const gotR = await converge([A.p, B.p], () => B.p.evaluate(() => { const r = window.__q104.getRace('up1'); return r && r.status === 'done'; }));
  let rb = null, stb = false, sb2 = {}; if (gotR) { rb = await B.p.evaluate(() => { const Q = window.__q104, r = Q.getRace('up1'); return { source: r.source, fresh: Q.rwFresh(r), gf: Q.gfFresh(r) }; }); sb2 = await race(B.p, 'up1', 4, { direct: true }); stb = await staysStill(B.p, 2500); await back(B.p); }
  ok(!!gotU && !!dup && ra.status === 'done' && ra.source === 'csv' && ra.win && !ra.fresh && sta && !!gotR && rb.source === 'csv' && !rb.fresh && !rb.gf && stb && /#2 AG/.test(sb2.ban || ''), 'devices: the spreadsheet importer replacing a race already in the list: the race is source csv (imported), still on A and, synced, on B (the graffiti neither)', { gotU: !!gotU, dup: !!dup, ra, sa: sa.ban, sta, gotR: !!gotR, rb, ban: sb2.ban, stb });
  const old = p => p.evaluate(() => { const Q = window.__q104, r = Q.races.find(x => x.name === 'Old Harbor 70.3'), m = JSON.parse(localStorage.getItem(Q.RW_KEY)); return r ? { id: r.id, source: r.source, win: !!Q.rwWin(r), after: String(r.createdAt) > m.since && String(r.updatedAt) > m.since, mark: m.done[r.id] || null, fresh: Q.rwFresh(r), gf: Q.gfFresh(r) } : null; });
  const oa = await old(A.p); let soa = {}, sta2 = false, ob = null, sob = {}, stb2 = false;
  if (oa) { soa = await race(A.p, oa.id, 4, { direct: true }); sta2 = await staysStill(A.p, 2500, 4); await back(A.p); ob = await converge([A.p, B.p], () => old(B.p)); }
  if (ob) { sob = await race(B.p, ob.id, 4, { direct: true }); stb2 = await staysStill(B.p, 2500, 4); await back(B.p); }
  ok(!!oa && oa.source === 'csv' && oa.win && !oa.fresh && sta2 && !!ob && ob.id === oa.id && ob.source === 'csv' && ob.win && ob.after && !ob.mark && !ob.fresh && !ob.gf && sob.ban === '#2 AG 5:40:00' && stb2,
    'devices (review round 5): the spreadsheet importer adding a race not in the list (2019, AG 2): source csv, still on A and, synced, on B (the graffiti neither), though made and saved after B’s mark began and not marked there', { oa, sta2, ob, ban: sob.ban, stb2 });
  await A.close(); await B.close(); await C3.close();
  /* review round 3: a device holding data of its own (its mark from Oct 1) signs in and takes the account's data (Use only this account's
     data here: syncReplace, then a reload), from "This device has data too" and from another account's data: kitr7 (made Jun 7, saved again
     on another device Oct 20) arrives there for the first time: old, still; a race made and saved after the mark (rpl1) still plays once */
  for (const how of ['unowned', 'switch']) {
    const be2 = new Backend(), up = Math.floor((Date.now() - 864e5) / 1e3), recs = SEED['bluebird.races.v1'].map(r => r.id === 'kitr7' ? Object.assign({}, r, { updatedAt: '2026-10-20T16:00:00.000Z' }) : r)
      .concat([Object.assign(R70('rpl1', '2026-10-25', 17800), { status: 'done', createdAt: '2026-10-26T15:00:00.000Z', updatedAt: '2026-10-26T15:00:00.000Z' })]);
    for (const r of recs) be2.fs.set('users/u1/races/' + r.id, Object.assign({}, r, { updatedAt: Date.parse(r.updatedAt), schemaVersion: 1, syncedAt: { seconds: up, nanoseconds: 0 } }));
    be2.fs.set('users/u1', { schemaVersion: 1, createdAt: Date.now() - 864e5 * 30 });
    const own = { id: 'bown1', date: '2026-10-25', title: 'Own ride', type: 'ride', createdAt: '2026-10-25T15:00:00.000Z', updatedAt: '2026-10-25T15:00:00.000Z' };
    const st = { 'bluebird.journal.v1': [own], 'bluebird.raceSite.v1': { since: '2026-10-01T00:00:00.000Z', done: {} } }; if (how === 'switch') st['bluebird.owner.v1'] = { uid: 'u0', name: 'Other', email: 'u0@example.com', photo: '', signedIn: false };
    const E = await openSync(NEW, be2, { label: 'E', uid: null, who: { uid: 'u1', email: 'u1@example.com', displayName: 'Test u1' }, browser, now: NOW, motion: true, settings: RSET, storage: st }), p = E.p; ERRS.push(E.errors); p.on('dialog', d => d.accept()); await sleep(800);
    await p.evaluate(() => document.getElementById('gSignIn').click());
    const asked = await until(() => p.evaluate(() => document.getElementById('syncAskModal').classList.contains('open') && document.getElementById('syncAskTitle').textContent), 20000);
    await Promise.all([p.waitForEvent('load', { timeout: 20000 }).catch(() => null), p.click('#syncAskReplace')]); await p.waitForLoadState('load'); if (await p.evaluate(() => window.__kitFresh === true)) await reload(p);
    const got = await until(() => p.evaluate(() => { const Q = window.__q104; return Q.races.length === 9 && !!Q.getRace('kitr7') && !!Q.getRace('rpl1') && !Q.races.some(r => r.id === 'bown1'); }), 15000); await sleep(1500);
    const m = await p.evaluate(() => { const Q = window.__q104, r = Q.getRace('kitr7'); return { u: r && r.updatedAt, fresh: r && Q.rwFresh(r), win: r && !!Q.rwWin(r), owner: (JSON.parse(localStorage.getItem('bluebird.owner.v1') || 'null') || {}).uid }; });
    const s7 = await race(p, 'kitr7', 4); const st7 = await staysStill(p, 2500, 4), s7b = await S(p); await back(p);
    const sr = await race(p, 'rpl1', 4); const mvr = await moves(p), srb = await S(p); await back(p);
    ok(!!asked && (how === 'switch' ? /another account/i.test(asked) : /data too/i.test(asked)) && !!got && m.owner === 'u1' && String(m.u).startsWith('2026-10-20') && m.win && !m.fresh && st7 && s7b.mark.kitr7 === 'old' && !!mvr && typeof srb.mark.rpl1 === 'string' && srb.mark.rpl1 !== 'old',
      `devices (review round 3): ${how === 'switch' ? 'another account’s data on the device' : 'a device with data of its own'}, the account’s data taken at sign-in (Replace): an old race first arriving with a later save’s stamp is old there, still; one made after the mark plays once`, { asked, got: !!got, m, ban: s7.ban, st7, m7: s7b.mark.kitr7, mvr: !!mvr, mr: srb.mark.rpl1 });
    await E.close(); }
});

/* ---------------------------------------------------------------- main */
/* main's page read from the page alone (main's own page, as built: no hook): the race detail's site, its parts and its figures, the
   modal's race-site parts and fred world spots, the race-site spots left anywhere, the once-mark */
const MS0 = p => p.evaluate(() => { const seen = s => { const v = s.querySelector('svg'); if (!v || !v.getClientRects().length || getComputedStyle(v).visibility !== 'visible') return false; let o = 1; for (let e = v; e; e = e.parentElement) { const c = getComputedStyle(e); o *= +c.opacity; if (c.filter !== 'none' || c.clipPath !== 'none' || (c.maskImage || 'none') !== 'none') return false; } return o > .99; };
  const m = document.querySelector('.rd-modal'), b = document.getElementById('rdWin'), sp = b ? [...b.querySelectorAll('.rw-s')] : [], A = b ? b.getAnimations({ subtree: true }).filter(a => String(a.animationName || '').startsWith('fw-') && a.playState === 'running') : [];
  let mark = null; try { mark = JSON.parse(localStorage.getItem('bluebird.raceSite.v1') || 'null'); } catch (e) {}
  return { open: !!m && !m.hidden, has: !!b, parts: m ? m.querySelectorAll('#rdWin, .rw-ban, .rw-arch, .rw-art, .rw-s').length : 0, fwm: m ? m.querySelectorAll('.fwm').length : 0, left: document.querySelectorAll('.rw-s').length,
    ban: b && b.querySelector('.rw-ban') ? b.querySelector('.rw-ban').textContent.replace(/\s+/g, ' ').trim() : null, n: sp.length, drawn: sp.filter(s => s.querySelector('svg')).length, seen: sp.filter(seen).length,
    go: sp.filter(s => s.classList.contains('fwm-go')).length, run: A.length, kinds: sp.map(s => (/rw-([crf])\b/.exec(s.className) || [, '?'])[1]).join(''), mark }; });
/* where it stands and what it is made of: the hero's foot; the arch's posts and beam, the banner, the art; each figure's drawing */
const MGEO = p => p.evaluate(() => { const b = document.getElementById('rdWin'), h = b && b.closest('.rd-hero'); if (!b || !h) return null;
  const R = e => e.getBoundingClientRect(), bx = e => { if (!e) return null; const r = R(e), c = getComputedStyle(e); return { l: +r.left.toFixed(1), r: +r.right.toFixed(1), t: +r.top.toFixed(1), b: +r.bottom.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), vis: c.display !== 'none' && c.visibility === 'visible' && +c.opacity === 1, bg: c.backgroundColor, img: c.backgroundImage.slice(0, 32) }; };
  const hr = R(h), br = R(b), cs = getComputedStyle(h), ch = h.querySelector('.rd-chips'), ban = b.querySelector('.rw-ban'), arch = b.querySelector('.rw-arch'), art = b.querySelector('.rw-art'), bc = ban && getComputedStyle(ban), tx = s => { const e = ban && ban.querySelector(s); return e ? e.textContent.trim() : null; };
  return { place: { inHero: !!h.parentElement && h.parentElement.classList.contains('rd-body') && h === h.parentElement.firstElementChild, last: h.lastElementChild === b, afterChips: !!ch && br.top >= R(ch).bottom - .5,
      foot: +Math.abs(hr.bottom - parseFloat(cs.borderBottomWidth) - br.bottom).toFixed(1), left: +Math.abs(hr.left + parseFloat(cs.borderLeftWidth) - br.left).toFixed(1), right: +Math.abs(hr.right - parseFloat(cs.borderRightWidth) - br.right).toFixed(1) },
    arch: arch ? { hidden: arch.getAttribute('aria-hidden'), posts: [...arch.querySelectorAll('.rw-p')].map(bx), beam: bx(arch.querySelector('.rw-b')) } : null,
    art: art ? Object.assign(bx(art), { hidden: art.getAttribute('aria-hidden') }) : null,
    ban: ban ? Object.assign(bx(ban), { label: tx('.rw-l'), time: tx('.rw-t'), color: bc.color, hidden: !!ban.closest('[aria-hidden="true"]') }) : null,
    figs: [...b.querySelectorAll('.rw-s')].map(s => { const v = s.querySelector('svg'); return { k: (/rw-([crf])\b/.exec(s.className) || [, '?'])[1], i: s.dataset.i == null ? null : s.dataset.i, svg: v ? v.getAttribute('class') : null,
      medal: !!s.querySelector('circle[fill="#F2C14E"]'), champ: !!s.querySelector('rect[fill="#F7D774"]'), foot: art ? +Math.abs(R(s).bottom - R(art).bottom).toFixed(1) : null, h: +R(s).height.toFixed(1),
      gold: !!v && v.outerHTML.includes('#F2C14E'), xmlns: v ? v.getAttribute('xmlns') : null }; }),
    /* (a second skeptic, Dec 9) Coach Ashley anywhere in the page, a scene cut in the site, anything under the arch but its figures */
    ashley: document.querySelectorAll('[class*="ashley"]').length, scene: b.querySelectorAll('.fw-scene').length, other: art ? [...art.children].filter(e => !e.classList.contains('rw-s')).length : null }; });
const archOK = g => { const a = g && g.arch, P = a && a.posts, m = g && g.ban, t = g && g.art; if (!a || !P || P.length !== 2 || !a.beam || !m || !t) return false; const mid = (t.l + t.r) / 2;
  return a.hidden === 'true' && P.every(q => q.vis && q.w >= 8 && q.h >= t.h * .5 && Math.abs(q.b - t.b) <= 1.5 && q.bg === 'rgb(23, 155, 204)') && P[0].r < mid && P[1].l > mid && P[1].r - P[0].l >= t.w * .6
    && a.beam.vis && /conic-gradient/.test(a.beam.img) && a.beam.l <= P[0].l + 1 && a.beam.r >= P[1].r - 1 && a.beam.t < m.b && a.beam.b > m.t && m.l - a.beam.l >= 20 && a.beam.r - m.r >= 20; };
/* the race's detail opened from the Races list as a rider opens it; with a site, until its figures are drawn */
const mRace = async (p, id, site = true) => { if (!(await p.evaluate(() => document.getElementById('view-races').classList.contains('active')))) await tab(p, 'races');
  await p.evaluate(id => (document.querySelector('#raceList [data-race-open="' + id + '"]') || document.querySelector('[data-race-open="' + id + '"]')).click(), id);
  if (!site) { await until(async () => (await MS0(p)).open, 8000); await sleep(800); return MS0(p); }
  return (await until(async () => { const s = await MS0(p); return s.open && s.n > 0 && s.drawn === s.n ? s : null; }, 15000)) || MS0(p); };
const mStill = async (p, ms = 2500) => { const t = Date.now(); let m = 0; while (Date.now() - t < ms) { const s = await MS0(p); m = Math.max(m, s.go, s.run); await sleep(100); } const s = await MS0(p); return m === 0 && s.n > 0 && s.drawn === s.n && s.seen === s.n; };
/* each figure while it moves (a sampler in the page every 50 ms): in .fwm-go, and the loops it ran */
const mWatch = p => p.evaluate(() => { const W = window.__q104m = { f: [], max: 0 }; clearInterval(window.__q104mi); window.__q104mi = setInterval(() => { const b = document.getElementById('rdWin'); if (b) W.max = Math.max(W.max, b.getAnimations({ subtree: true }).filter(a => String(a.animationName || '').startsWith('fw-') && a.playState === 'running').length);
  [...document.querySelectorAll('#rdWin .rw-s')].forEach((s, j) => {
  const f = W.f[j] || (W.f[j] = { k: (/rw-([crf])\b/.exec(s.className) || [, '?'])[1], go: 0, run: {} }); if (s.classList.contains('fwm-go')) f.go = 1; s.getAnimations({ subtree: true }).forEach(a => { if (a.playState === 'running') f.run[String(a.animationName).replace('fw-ch-', '')] = 1; }); }); }, 50); });
const mRead = p => p.evaluate(() => ((window.__q104m || {}).f || []).map(f => f.k + ':' + f.go + ':' + Object.keys(f.run).sort().join('+')));
const mMax = p => p.evaluate(() => (window.__q104m || {}).max || 0); /* the most FW loops running in the site at once while it moved */
/* (a second skeptic, Dec 9) each crew figure as drawn: its friend's own drawing, cheering (FW.friend(i, the cheer): decision 2's
   rule, rwCheer's as built, written out here since main's app code is closed to the test: the first spot both arms up, the second
   its right up, an own cheering arm kept where the spot leaves it free, a flat mouth or frown a grin, no brows, no flat tyre, no
   medal of its own), or the gold of a medal on it, or Coach Ashley's drawing (FW.ashley) in its place. (skeptic 3, Dec 9) The face
   cases: a flat mouth is friend 4's alone (sampled at a Sep 26 win); a frown and brows are Marc's alone (friend 10), who never
   stands at a win (rwGlum), so those are the rule written out, never reached on main; (skeptic 4, Dec 9) so is the flat tyre
   (flat:false), Marc's alone too: the frown, the brows and the flat tyre, three */
const mCrew = p => p.evaluate(() => { const ARMS = [['up', 'up'], ['thumb', 'up'], ['thumb', 'thumb'], ['wave', 'up']], CH = ['up', 'thumb', 'horn', 'wave'];
  const cheer = (i, j) => { const o = ((FW.FRIENDS || [])[i] || {}).o || {}, A = ARMS[j] || ARMS[2], arm = (v, d, own) => own && CH.includes(v) ? v : d; return { medal: false, armL: arm(o.armL, A[0], j > 0), armR: arm(o.armR, A[1], j > 1), mouth: o.mouth === 'flat' || o.mouth === 'frown' ? 'grin' : o.mouth, brows: false, flat: false }; };
  const ds = v => v ? [...v.querySelectorAll('*')].map(e => e.tagName + (e.getAttribute('d') || '') + (e.getAttribute('fill') && !/url/.test(e.getAttribute('fill')) ? e.getAttribute('fill') : '')).join('|') : '', el = h => { const t = document.createElement('div'); t.innerHTML = h; return t.firstElementChild; }, ash = ds(el(FW.ashley({})));
  return [...document.querySelectorAll('#rdWin .rw-c')].map((s, j) => { const i = +s.dataset.i, v = s.querySelector('svg'), d = ds(v); return { i, own: !!v && d.length > 100 && d === ds(el(FW.friend(i, cheer(i, j)))), gold: !!v && v.outerHTML.includes('#F2C14E'), ashley: !!v && d === ash }; }); });
const crewOk = c => c.length > 0 && c.every(f => f.own && !f.gold && !f.ashley);
/* (a second skeptic, Dec 9) the troubleshooting copy as Copy for troubleshooting hands it to the clipboard (navigator.clipboard
   stood in for), its times made <t> (as q104 copy) [skeptic 5: now its own times only, TS]; (skeptic 3, Dec 9) as it is (dbgRaw),
   and a backup as Download a backup saves it (bkRaw: the file's text, '' if none came). (skeptic 5, Dec 10) Each made with the
   page's clock read just before and just after (MADE: its kind, text and that span) */
/* (skeptic 4, Dec 9) TT's three spellings, in TT's order (ISO, ms, the date string), kept here so ttAt reads back the same ones;
   (skeptic 5, Dec 10) an ISO zone with or without its colon ('+09:00', '+0900': strftime's %z). TT no longer sets anything aside
   in a comparison here (TS below does, by place, and dbgCopy, the copy with TT's times made <t>, is gone); TTR stays for ttAt */
const TTR = [/\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?(Z|[+-]\d\d:?\d\d)?/g, /\b1\d{12}\b/g, /[A-Z][a-z]{2} [A-Z][a-z]{2} \d\d \d{4} \d\d:\d\d:\d\d GMT[+-]\d{4}( \([^)]*\))?/g];
const TT = s => TTR.reduce((t, r) => t.replace(r, '<t>'), String(s));
/* (skeptic 4, Dec 9) each time TT sets aside, read back to its instant: [ms, whether its spelling holds ms]; an ISO time with no zone
   read as UTC and as the page's Pacific time (-07:00, -08:00), the date string by its GMT offset */
const ttAt = s => { const t = String(s); return [...t.matchAll(TTR[0])].flatMap(m => (m[2] ? [m[0]] : [m[0] + 'Z', m[0] + '-07:00', m[0] + '-08:00']).map(v => [Date.parse(v), !!m[1]]))
  .concat([...t.matchAll(TTR[1])].map(m => [+m[0], true]), [...t.matchAll(TTR[2])].map(m => [Date.parse(m[0].replace(/ \(.*$/, '')), false])); };
/* (skeptic 5, Dec 10) the times a backup and the copy write about themselves, set aside by place, not by shape: the backup's
   "exported" (its first), the copy's head line's date and its "when" (its first). TT set aside every time-shaped value, so the
   start's day as ms, ISO or the date string (and a time whose '+0900' TT left outside) read '<t>' on both devices and passed.
   Every other time now stays in the comparison; each time set aside here is held to the span its text was made in (selfBad).
   If main later writes its own time under another key, or more on the head line, this fails: the places here are then to be
   named again, never a shape put back.
   (skeptic 6, Dec 15) The places took more than main writes there (any fraction digits, any zone, the zone's name) and selfBad read
   only the instant, so the start's day and a spent time passed inside them (more digits, a zone of its own with the clock face
   moved to match, words in the zone's name). Now a place is its whole value (up to its closing quote; the rest of the head line),
   set aside (TS) only in the shape main writes: toISOString's for "exported" and "when"; for the head line 'Www Mmm dd yyyy
   hh:mm:ss GMT+hhmm', its zone's name compared. And selfBad holds the whole value to the page's own spelling: toISOString's of
   a moment between the page's clock just before and just after the text was made; for the head line one of the strings the
   page's own Date writes for the seconds of that span (own). Which moment of the span it names is not checked */
const ISO1 = /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/, DS1 = /^[A-Z][a-z]{2} [A-Z][a-z]{2} \d\d \d{4} \d\d:\d\d:\d\d GMT[+-]\d{4}/;
const isoOwn = (v, m) => { const t = Date.parse(v); return t >= m.tb && t <= m.ta && new Date(t).toISOString() === v; }, strOwn = (v, m) => m.own.includes(v);
const SELF = { bk: [[/("exported"\s*:\s*")([^"\n]*)/, ISO1, isoOwn]], dbg: [[/(copy for troubleshooting · [^·\n]* · )([^\n]*)/, DS1, strOwn], [/("when"\s*:\s*")([^"\n]*)/, ISO1, isoOwn]] };
const TS = (s, k) => SELF[k].reduce((t, [r, sh]) => t.replace(r, (m, a, v) => a + v.replace(sh, '<t>')), String(s));
/* each of those places that is there, whole, not the page's own spelling of a moment its text was made in: named */
const selfBad = m => SELF[m.k].flatMap(([r, , own]) => { const x = r.exec(m.t); return !x || own(x[2], m) ? [] : [m.k + ': ' + x[2] + ' is not the page\'s own time between ' + new Date(m.tb).toISOString() + ' and ' + new Date(m.ta).toISOString()]; });
const MADE = [], clk = p => p.evaluate(() => Date.now());
const made = async (p, k, tb, t) => { MADE.push(Object.assign({ k, t, tb }, await p.evaluate(tb => { const ta = Date.now(), own = []; for (let s = Math.floor(tb / 1000) * 1000; s <= ta; s += 1000) own.push(new Date(s).toString()); return { ta, own }; }, tb))); return t; };
const dbgRaw = async p => { const tb = await clk(p), t = await p.evaluate(() => { window.__q104clip = ''; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: t => { window.__q104clip = String(t); return Promise.resolve(); } } });
  document.getElementById('dbgCopyBtn').click(); return String(window.__q104clip || ''); }); return made(p, 'dbg', tb, t); };
const bkRaw = async p => { const tb = await clk(p), t = await Promise.all([p.waitForEvent('download', { timeout: 10000 }), p.evaluate(() => document.getElementById('backupDownload').click())]).then(([d]) => d.path()).then(f => fs.readFileSync(f, 'utf8')).catch(() => '');
  return made(p, 'bk', tb, t); };
/* (n figures: the first two friends and the rider pump, fred flaps, all bob; the computer layout's third and fourth friends only bob) */
const mFigsOk = (w, n = 4) => w.length === n && w.every((t, j) => { const [k, go, run] = t.split(':'), L = run.split('+'); return go === '1' && L.includes('bob') && (k === 'f' ? L.includes('flap') : k === 'r' || j < 2 ? L.includes('pump') : true); });
/* (skeptic 3, Dec 9) the once-mark by value, under any key: its start (FRESH's, Jan 1: to the second, and as ms) and each spent time
   given (whole, and as ms: a race's own save can fall in the same second), the values found in s. (skeptic 4, Dec 9) The other
   device's start too (Y0S, Feb 1: the by-value sample's device whose mark holds every race old), and each time TT sets aside read
   back (ttAt): one at either start's second, or one holding ms at a spent time's ms, is found in those three spellings (ISO: with
   Z, '+09:00' or '+0900', or no zone, as UTC or Pacific). A time with no ms is not held to a spent time: a copy made just before a
   play can fall in its second */
const Y0S = '2026-02-01T00:00:00.000Z', STARTS = [FRESH['bluebird.raceSite.v1'].since, Y0S];
const markIn = (s, ...at) => { const sp = at.filter(a => typeof a === 'string' && a !== 'old'), T = ttAt(s);
  return STARTS.flatMap(v => [v.slice(0, 19), String(Date.parse(v))]).concat(sp.flatMap(a => [a, String(Date.parse(a))])).filter(v => v && v !== 'NaN' && s.includes(v))
    .concat(STARTS.filter(v => T.some(([t]) => Math.floor(t / 1000) * 1000 === Date.parse(v))).map(v => 'a time set aside at the start ' + v),
      sp.filter(a => T.some(([t, ms]) => ms && t === Date.parse(a))).map(a => 'a time set aside at the spent ' + a)); };
section('main', async () => {
  for (const [what, pg] of [['main', MAIN], ['main before item 104 (2fb6e2e, PREV)', PREV && fs.existsSync(PREV) ? PREV : null]]) {
    if (!pg) { console.log('  note: no ' + what + ' page given: its check is skipped'); continue; }
    const MS = fs.readFileSync(pg, 'utf8');
    if (what === 'main' && has104(MS)) {
      /* item 104 on main (merged as 26db949, v128, Dec 9 2026): main with a part of it must have the rest: the build; a winning race's
         detail with its site (where it stands, the arch, the banner's words, the figures drawn and seen); its one play on this device,
         its mark spent then and kept (still the next time and after a reload); no site for a race with no win or one to come; a place
         1-3 with no PR, a site; an imported race still; a race already here when another device's mark began, still there; the computer
         layout's four crew; the crew switched off; Reduce Motion and Animate the world off landing it still, the mark spent; (a second
         skeptic) a case or more of each other logged decision but choices 16, 21 and 22 and choice 15's sync, as the header lists
         (main 2fb6e2e's page, PREV, still has none of it). The other cases of item 104's rules are q104's other sections, run on each
         later page */
      const build = +((/const APP_BUILD='fred-shell-v(\d+)'/.exec(MS) || [])[1] || 0), swf = path.join(path.dirname(pg), 'sw.js'), cache = fs.existsSync(swf) ? (fs.readFileSync(swf, 'utf8').match(/const CACHE = '([^']+)'/) || [])[1] || null : null;
      ok(build >= 128 && cache === 'fred-shell-v' + build, 'main: item 104 merged: the build v128 or later, sw.js CACHE = APP_BUILD (v' + build + ')', { build, cache });
      const o = await open(pg, { athlete: 'A', browser, motion: true, now: NOW, width: 390, height: 844, settings: RSET, storage: Object.assign({}, SEED, FRESH), route: () => null }); const p = o.p; ERRS.push(o.errors); p.on('dialog', d => d.accept());
      await tab(p, 'races'); const M1 = MADE.length, db0 = TS(await dbgRaw(p), 'dbg'); await mWatch(p); const s0 = await mRace(p, 'kitr7'), g = s0.has ? await MGEO(p) : null, pl = g && g.place;
      ok(!!pl && pl.inHero && pl.last && pl.afterChips && pl.foot <= 1 && pl.left <= 1 && pl.right <= 1, 'main: a winning race’s detail (kitr7, a PR) opened from the Races list: the race site at its hero’s foot (its last part, under the chips, to the hero’s edges and bottom)', { has: s0.has, pl });
      ok(archOK(g), 'main: the finish arch (aria-hidden): two posts reaching the art’s foot at its sides, the chequered beam across them behind the banner, 20 px or more of it each side', g && { arch: g.arch, ban: g.ban, art: g.art });
      ok(!!g && !!g.ban && g.ban.label === 'PR' && g.ban.time === '5:03:30' && s0.ban === 'PR 5:03:30' && g.ban.vis && !g.ban.hidden && g.ban.color === 'rgb(255, 255, 255)' && g.ban.bg === 'rgb(28, 36, 64)' && !!g.art && g.art.hidden === 'true' && g.art.h >= 150 && g.art.h <= 210,
        'main: the banner’s real text (PR 5:03:30: what it won and its time, white on navy, in the accessibility tree), the art aria-hidden, 150-210 px', g && { ban: g.ban, art: g.art, text: s0.ban });
      const F = g ? g.figs : [], cr = F.filter(f => f.k === 'c');
      ok(s0.kinds === 'ccrf' && s0.drawn === 4 && s0.seen === 4 && cr.length === 2 && cr.every(f => /^\d+$/.test(f.i || '') && f.svg === 'fw-person-svg') && cr[0].i !== cr[1].i && F[2].svg === 'fw-person-svg' && F[2].medal && F[3].svg === 'fw-bird-svg' && F[3].champ && F.every(f => f.foot <= 1.5 && f.h > 50),
        'main: its figures drawn and seen: the crew’s two, the rider with the medal, fred with his champagne, each standing on the art’s foot', { kinds: s0.kinds, drawn: s0.drawn, seen: s0.seen, figs: F });
      /* (a second skeptic, Dec 9) choice 5: each friend in their own likeness, cheering, their own medal off (the gold is the rider's
         alone); decision 8: Coach Ashley in no drawing, no scene cut; decision 13: each figure an svg with xmlns; no confetti: nothing
         under the arch but its figures */
      const cw0 = await mCrew(p);
      ok(!!g && cr.length === 2 && crewOk(cw0) && cw0.length === 2 && !!F[2] && F[2].gold && g.ashley === 0 && g.scene === 0 && g.other === 0 && F.length === 4 && F.every(f => f.xmlns === 'http://www.w3.org/2000/svg'),
        'main: each friend their own drawing, cheering, with no medal (the gold only on the rider), none of them Coach Ashley, no scene cut, nothing under the arch but its four figures, each an svg with xmlns', g && { crew: cw0, figs: F.map(f => ({ k: f.k, i: f.i, gold: f.gold, xmlns: f.xmlns })), ashley: g.ashley, scene: g.scene, other: g.other });
      const fg = (await until(async () => { const w = await mRead(p); return mFigsOk(w) ? w : null; }, 6000, 100)) || await mRead(p), s1 = await MS0(p), at = s1.mark && s1.mark.done ? s1.mark.done.kitr7 : null;
      ok(mFigsOk(fg) && typeof at === 'string' && at !== 'old', 'main: a new PR’s site plays once: every figure moves (the friends and the rider pump, fred flaps, all bob), the race’s mark on this device spent then (bluebird.raceSite.v1)', { fg, mark: s1.mark });
      const end = await until(async () => { const s = await MS0(p); return s.go === 0 && s.run === 0 ? true : null; }, 12000, 100); await back(p); const shut = await MS0(p);
      ok(!!end && !shut.open && shut.left === 0, 'main: it settles with nothing left running; Back: no figure of it left in the page', { end, shut: { open: shut.open, left: shut.left } });
      /* (a second skeptic, Dec 9) choice 7's local only, decision 12: a backup made after the site played (Settings' Download a backup,
         the file it saves) names none of the mark (its key, its start, the race's spent time); the troubleshooting copy (Copy for
         troubleshooting, the text it hands the clipboard) is the same as before the site played, its times aside (as q104 copy).
         (skeptic 3, Dec 9) The start and the spent time looked for by value under any key (markIn), not only the start under "since";
         the backup before and after a play, and beside another device's, is compared further down (a list of the races played here
         passed the word search). (skeptic 4, Dec 9) markIn reads back each time set aside (ISO in any zone, ms, the date string),
         and the copy is searched as it is (dbgRaw) too, not only with its times made <t>, where no time could be found; the start
         spelt as nothing set aside (seconds, its day) is the by-value check's below, whose other device has a start of its own.
         (skeptic 5, Dec 10) The copy before and after compared with only its own times aside, by place (TS), each of those the time
         it was made (selfBad), and the backup's own time too; the start's day in a shape TT would set aside is the by-value
         check's below (one device here has nothing to tell it from). (skeptic 6, Dec 15) Each of those times, whole, in the page's
         own spelling: read by its instant only, other words or digits inside it passed */
      const bkt = await bkRaw(p), db1r = await dbgRaw(p), db1 = TS(db1r, 'dbg'), has = s => /raceSite/.test(s) || /"since"\s*:\s*"2026-01-01/.test(s) || (!!at && s.includes(at)) || markIn(s, at).length > 0;
      const cp = { bk: has(bkt), races: /"kitr7"/.test(bkt), dbg: has(db1r) || /"done"\s*:\s*\{/.test(db1r), same: db0 === db1, sizes: [bkt.length, db0.length, db1.length], diff: db0 === db1 ? null : (k => [db0.slice(Math.max(0, k - 60), k + 80), db1.slice(Math.max(0, k - 60), k + 80)])([...db0].findIndex((c, k) => c !== db1[k])),
        found: { bk: markIn(bkt, at), dbg: markIn(db1r, at) }, self: MADE.slice(M1).flatMap(selfBad) };
      ok(typeof at === 'string' && !cp.bk && cp.races && !cp.dbg && cp.same && !cp.self.length && cp.sizes.every(n => n > 200), 'main: the once-mark stays on the device: a backup made after the site played, and the troubleshooting copy then, name none of it (its key; under any key, its start to the second as ISO (Z, “+09:00” or “+0900”), as ms or as the date string, or the race’s spent time to the ms: the start spelt otherwise, its day say, is the by-value check’s below), and the copy is as it was before it played (only its own times aside, by place; those and the backup’s own, whole, the page’s own spelling of a moment while each text was made)', cp);
      const s2 = await mRace(p, 'kitr7'), st2 = await mStill(p); await back(p); await reload(p); await sleep(500); const s3 = await mRace(p, 'kitr7'), st3 = await mStill(p); await back(p);
      ok(st2 && st3 && s2.drawn === 4 && s3.drawn === 4 && !!s3.mark && !!s3.mark.done && s3.mark.done.kitr7 === at, 'main: the once-mark kept on this device: the race again, and after a reload, still (its figures drawn and seen), the mark as it was spent', { st2, st3, at, now: s3.mark && s3.mark.done && s3.mark.done.kitr7 });
      const n1 = await mRace(p, 'kitr1', false); await back(p); const n8 = await mRace(p, 'kitr8', false); await back(p);
      ok(n1.open && n8.open && !n1.has && !n8.has && n1.parts === 0 && n8.parts === 0 && n1.fwm === 0 && n8.fwm === 0, 'main: a race with no win (kitr1, the first at its distance) and a race to come (kitr8): their details with no race site', { n1: { open: n1.open, parts: n1.parts, fwm: n1.fwm }, n8: { open: n8.open, parts: n8.parts, fwm: n8.fwm } });
      /* (a skeptic, Dec 9) decision 1's other half: a place 1-3 with no PR wins too */
      const k6 = await mRace(p, 'kitr6'); await back(p);
      ok(k6.ban === '#3 of 30 AG 1:11:10' && k6.kinds === 'ccrf' && k6.drawn === 4 && k6.seen === 4, 'main: a place 1-3 with no PR (kitr6, #3 of 30 AG, its first sprint) opened from the Races list: its site drawn and seen, the banner its place and time', { ban: k6.ban, kinds: k6.kinds, drawn: k6.drawn, seen: k6.seen });
      /* the spreadsheet importer bringing in a race faster than every 70.3 here: a PR, imported (source csv): its site drawn, still */
      await tab(p, 'races'); await p.evaluate(() => document.getElementById('raceImportBtn').click()); await sleep(400);
      await p.setInputFiles('#riFile', { name: 'results.csv', mimeType: 'text/csv', buffer: Buffer.from('Race name,Date,Type,Overall time\nIRONMAN 70.3 Harbor,2026-10-10,70.3,4:50:00\n') }); await sleep(800);
      await p.click('#riModal [data-ri="preview"]'); await sleep(500); await p.click('#riModal [data-ri="commit"]');
      const imp = await until(() => p.evaluate(() => { const r = (JSON.parse(localStorage.getItem('bluebird.races.v1') || '[]') || []).find(r => r && r.date === '2026-10-10'); return r ? { id: r.id, source: r.source || null } : null; }), 8000);
      const si = imp ? await mRace(p, imp.id) : null, sti = si ? await mStill(p, 3000) : false;
      ok(!!imp && imp.source === 'csv' && !!si && si.ban === 'PR 4:50:00' && si.kinds === 'ccrf' && sti, 'main: a race the spreadsheet importer brought in (a PR, source csv): its site drawn and seen, still (an imported race never plays)', { imp, ban: si && si.ban, kinds: si && si.kinds, still: sti });
      await o.close();
      /* another device holding the same races when its mark began (no mark yet): the PR there is old, still */
      const o2 = await open(pg, { athlete: 'A', browser, motion: true, now: NOW, width: 390, height: 844, settings: RSET, storage: SEED, route: () => null }); ERRS.push(o2.errors);
      await tab(o2.p, 'races'); const d0 = await mRace(o2.p, 'kitr7'), dst = await mStill(o2.p, 3000), d1 = await MS0(o2.p);
      ok(d0.drawn === 4 && dst && !!d1.mark && !!d1.mark.done && d1.mark.done.kitr7 === 'old', 'main: a device whose mark began with the race already on it: the PR’s site there still, marked old (it never plays)', { drawn: d0.drawn, still: dst, mark: d1.mark });
      /* (a second skeptic, Dec 9) choice 9: there, a race finished before the mark (kitr2, 2023, no win) edited into a win by hand (its
         detail, Edit, AG place 2, Save, Done): its site "#2 of 44 AG", still, still old */
      { const q = o2.p; q.on('dialog', d => d.accept()); await back(q); const e0 = await mRace(q, 'kitr2', false);
        await q.click('.rd-modal [data-rd="edit"]'); await until(() => q.evaluate(() => !!document.querySelector('.rf-modal:not(.rd-modal) [data-f="overall.agPlace"]')), 5000); await fill(q, 'overall.agPlace', '2');
        await q.evaluate(() => document.querySelector('.rf-modal:not(.rd-modal) [data-rf="save"]').click()); const ce = await until(() => q.evaluate(() => !!document.querySelector('.rf-cele [data-rf="done"]')), 6000);
        if (ce) await q.evaluate(() => document.querySelector('.rf-cele [data-rf="done"]').click());
        const e1 = (await until(async () => { const s = await MS0(q); return s.open && s.n > 0 && s.drawn === s.n ? s : null; }, 8000)) || await MS0(q), est = await mStill(q, 3000), e2 = await MS0(q);
        ok(e0.open && !e0.has && !!ce && e1.ban === '#2 of 44 AG 2:28:20' && e1.drawn === 4 && est && !!e2.mark && !!e2.mark.done && e2.mark.done.kitr2 === 'old', 'main: there, a race finished before the mark (kitr2, no win) edited into a win by hand (Edit, AG place 2, Save, Done): its site “#2 of 44 AG 2:28:20”, still, marked old', { e0: { open: e0.open, has: e0.has }, ce: !!ce, ban: e1.ban, drawn: e1.drawn, still: est, mark: e2.mark && e2.mark.done && e2.mark.done.kitr2 }); }
      await o2.close();
      /* a race the spreadsheet importer brought in on another device, reaching this one (source csv, saved after this device's mark began,
         no mark for it here: the importer's own mark is that device's): still here too (imported never plays, on any device) */
      const CX = Object.assign(R70('csvx', '2026-09-20', 17400), { source: 'csv', createdAt: '2026-09-21T18:00:00.000Z', updatedAt: '2026-09-21T18:00:00.000Z' });
      const o3 = await open(pg, { athlete: 'A', browser, motion: true, now: NOW, width: 390, height: 844, settings: RSET, storage: Object.assign({}, SEED, FRESH, { 'bluebird.races.v1': SEED['bluebird.races.v1'].concat([CX]) }), route: () => null }); ERRS.push(o3.errors);
      await tab(o3.p, 'races'); const c0 = await mRace(o3.p, 'csvx'), cst = await mStill(o3.p, 3000), c1 = await MS0(o3.p);
      ok(c0.ban === 'PR 4:50:00' && c0.kinds === 'ccrf' && cst, 'main: a race the spreadsheet importer brought in on another device, reaching this one (source csv, saved after this device’s mark began, no mark for it here): its site drawn and seen, still', { ban: c0.ban, kinds: c0.kinds, still: cst, mark: c1.mark && c1.mark.done && c1.mark.done.csvx });
      await o3.close();
      /* (a skeptic, Dec 9) decision 2's widths and the crew switch: the computer layout (the 760 px dialog: four crew from 560 px), all
         six drawn, seen, standing on the art's foot under the arch and banner, each moving once; the crew switched off: the rider and
         fred only */
      const mo = (o = {}) => open(pg, Object.assign({ athlete: 'A', browser, motion: true, now: NOW, width: 390, height: 844, route: () => null }, o, { settings: Object.assign({}, RSET, o.settings || {}), storage: o.bare ? (o.storage || {}) : Object.assign({}, SEED, o.storage || FRESH) })).then(x => { ERRS.push(x.errors); x.p.on('dialog', d => d.accept()); return x; });
      { const z = await mo({ width: 1280, height: 800 }), q = z.p; await tab(q, 'races'); await mWatch(q); const w0 = await mRace(q, 'kitr7'), wg = w0.has ? await MGEO(q) : null, wf = wg ? wg.figs : [], wc = wf.filter(f => f.k === 'c');
        const wfg = (await until(async () => { const w = await mRead(q); return mFigsOk(w, 6) ? w : null; }, 8000, 100)) || await mRead(q), wp = wg && wg.place;
        ok(w0.kinds === 'ccccrf' && w0.drawn === 6 && w0.seen === 6 && w0.ban === 'PR 5:03:30' && wc.length === 4 && new Set(wc.map(f => f.i)).size === 4 && wc.every(f => /^\d+$/.test(f.i || '')) && wf.every(f => f.foot <= 1.5 && f.h > 50)
          && !!wp && wp.inHero && wp.last && wp.afterChips && wp.foot <= 1 && wp.left <= 1 && wp.right <= 1 && archOK(wg) && mFigsOk(wfg, 6),
          'main: the computer layout (1280 x 800, the 760 px dialog): kitr7’s site with four crew, the rider and fred, six drawn, seen and standing on the art’s foot, under the arch and banner at the hero’s foot and edges; each moves once', { kinds: w0.kinds, drawn: w0.drawn, seen: w0.seen, ban: w0.ban, crew: wc.map(f => f.i), place: wp, arch: archOK(wg), figs: wfg });
        /* (a second skeptic, Dec 9) the four crew's own medals off too; decision 2's loops (at most 27 planned: 30 allowed, as q104
           motion); no confetti; choice 20: the computer layout's 1-5 and / switch no tab behind the open detail */
        const wmax = await mMax(q), wcr = await mCrew(q), keys = [];
        for (const k of ['1', '2', '3', '4', '5', '/']) { await q.keyboard.press(k); await sleep(250); const v = await q.evaluate(() => (document.querySelector('.view.active') || {}).id), s = await MS0(q); keys.push({ k, v, open: s.open, drawn: s.drawn }); }
        ok(!!wg && wcr.length === 4 && crewOk(wcr) && wg.ashley === 0 && wg.other === 0 && wmax > 0 && wmax <= 30 && keys.every(r => r.v === 'view-races' && r.open && r.drawn === 6),
          'main: the computer layout: the four friends each their own drawing, cheering, no medal, none Coach Ashley; nothing under the arch but its six figures; at most 30 FW loops running while it moves; 1-5 and / switch no tab behind the open detail', { crew: wcr, ashley: wg && wg.ashley, other: wg && wg.other, loops: wmax, keys });
        await z.close(); }
      { const z = await mo({ settings: { crewShow: false } }), q = z.p; await tab(q, 'races'); const c0 = await mRace(q, 'kitr7');
        ok(c0.kinds === 'rf' && c0.drawn === 2 && c0.seen === 2 && c0.ban === 'PR 5:03:30', 'main: the crew switched off: kitr7’s site with the rider and fred only, drawn and seen', { kinds: c0.kinds, drawn: c0.drawn, seen: c0.seen, ban: c0.ban });
        await z.close(); }
      /* (a skeptic, Dec 9) decision 3's still landing: a new PR shown under Reduce Motion, or with Animate the world off, lands still and
         spends its mark then, so motion back on later never plays it */
      { const z = await mo({ motion: false }), q = z.p; await tab(q, 'races'); const r0 = await mRace(q, 'kitr7'), rst = await mStill(q, 3000), r1 = await MS0(q), rat = r1.mark && r1.mark.done ? r1.mark.done.kitr7 : null;
        await back(q); await q.emulateMedia({ reducedMotion: 'no-preference' }); await sleep(300); const r2 = await mRace(q, 'kitr7'), rst2 = await mStill(q, 3000), r3 = await MS0(q);
        ok(r0.drawn === 4 && rst && typeof rat === 'string' && rat !== 'old' && r2.drawn === 4 && rst2 && !!r3.mark && !!r3.mark.done && r3.mark.done.kitr7 === rat, 'main: Reduce Motion: a new PR’s site (kitr7) lands still, drawn and seen, the race’s mark spent then; Reduce Motion turned off afterwards: the race again still, the mark as it was', { drawn: [r0.drawn, r2.drawn], still: [rst, rst2], at: rat, now: r3.mark && r3.mark.done && r3.mark.done.kitr7 });
        await z.close(); }
      { const z = await mo({ settings: { worldMotion: false } }), q = z.p; await tab(q, 'races'); const a0 = await mRace(q, 'kitr7'), ast = await mStill(q, 3000), a1 = await MS0(q), aat = a1.mark && a1.mark.done ? a1.mark.done.kitr7 : null; await z.close();
        const y = await mo({ storage: { 'bluebird.raceSite.v1': a1.mark || {} } }), u = y.p; await tab(u, 'races'); const a2 = await mRace(u, 'kitr7'), ast2 = await mStill(u, 3000), a3 = await MS0(u);
        ok(a0.drawn === 4 && ast && typeof aat === 'string' && aat !== 'old' && a2.drawn === 4 && ast2 && !!a3.mark && !!a3.mark.done && a3.mark.done.kitr7 === aat, 'main: Animate the world off: a new PR’s site (kitr7) lands still, drawn and seen, the race’s mark spent then; Animate the world back on (the page again, the mark kept): still', { drawn: [a0.drawn, a2.drawn], still: [ast, ast2], at: aat, now: a3.mark && a3.mark.done && a3.mark.done.kitr7 });
        await y.close(); }
      /* (skeptic 3, Dec 9) choice 7's local only, decision 12, by value and not by name: a backup (the file Download a backup saves) and
         the troubleshooting copy (the text it hands the clipboard) made before kitr7 plays, after it plays and after kitr6 lands still
         (Reduce Motion) are the same, their times aside, and the same as on a device whose mark holds every finished race old; none of
         them holds the mark's start or a spent time, whole or as ms, under any key (markIn). kitr6's and kitr7's wins are saved first,
         as their first showing saves them (on that device, still), so the showings here save nothing to compare. (skeptic 4, Dec 9)
         That device's mark begins on Feb 1 (Y0S), not on Jan 1 as here: with the same start on both, the comparison could not see
         the start in any spelling, so a backup carrying it as seconds and a copy carrying its day passed. Now the start in any
         spelling the comparison keeps differs between B0 and b2 (D0 and d2), and each time it sets aside is read back (markIn: either
         start to the second, a spent time to the ms); that device keeping its own start is checked. (skeptic 5, Dec 10) Its times
         were set aside by shape (TT), so the start's day as ms, ISO or the date string (and a time whose '+0900' TT left outside)
         read '<t>' on both devices and passed. Now only the times each text writes about itself are set aside, by place (TS: the
         backup's "exported", the copy's head line and "when"), and each of those is the time it was made (selfBad): any other time
         stays in, so the start in any spelling that tells Jan 1 from Feb 1 (its day, its month, in any shape) differs between B0 and
         b2 (D0 and d2). kitr7 is opened 1.1 s after b0 and d0 are made, so its spent time falls in a later second than their own
         times: a spent time to the second in any place differs between b0 and b1 (d0 and d1), and in their own places is not the
         time they were made. (skeptic 6, Dec 15) Not so inside those places: they took any digits, any zone and the zone's name,
         and only their instant was read back, so six pages passed with the start's day, its month or a spent time there (or a
         spent time to 10 s elsewhere). Now each place, whole, is the page's own spelling of a moment while its text was made, and
         TS sets aside only that shape. Still not seen, and said so: a spent time coarser than the second (10 s, a minute or more)
         in a place that held the time its text was made before the play (b0 and kitr7's play are a second or two apart); which
         moment of the span between the two clock readings a text's own time names */
      { const M2 = MADE.length, y0 = await mo({ motion: false, storage: { 'bluebird.raceSite.v1': { since: Y0S, done: { kitr6: 'old', kitr7: 'old' } } } }), q0 = y0.p;
        await tab(q0, 'races'); for (const id of ['kitr7', 'kitr6']) { await mRace(q0, id); await back(q0); }
        const RS = await q0.evaluate(() => JSON.parse(localStorage.getItem('bluebird.races.v1') || '[]')), B0 = await bkRaw(q0), D0 = await dbgRaw(q0), MK0 = (await MS0(q0)).mark || {}, M0 = MK0.done || {}; await y0.close();
        const y = await mo({ storage: Object.assign({}, FRESH, { 'bluebird.races.v1': RS }) }), q = y.p; await tab(q, 'races'); const b0 = await bkRaw(q), d0 = await dbgRaw(q), t0 = MADE[MADE.length - 1].ta; await sleep(1100); await mRace(q, 'kitr7');
        const pl = await until(async () => { const s = await MS0(q); return s.go > 0 && s.mark && s.mark.done && typeof s.mark.done.kitr7 === 'string' && s.mark.done.kitr7 !== 'old' ? s : null; }, 6000, 50);
        await until(async () => { const s = await MS0(q); return s.go === 0 && s.run === 0 ? true : null; }, 12000, 100); await back(q); const b1 = await bkRaw(q), d1 = await dbgRaw(q);
        await q.emulateMedia({ reducedMotion: 'reduce' }); await sleep(200); const v6 = await mRace(q, 'kitr6'), st6 = await mStill(q, 1500); await back(q);
        const b2 = await bkRaw(q), d2 = await dbgRaw(q), m2 = ((await MS0(q)).mark || {}).done || {}, at7 = m2.kitr7, at6 = m2.kitr6; await y.close();
        const df = (a, b, k) => { a = TS(a, k); b = TS(b, k); if (a === b) return null; let i = 0; while (i < a.length && a[i] === b[i]) i++; return [a.slice(Math.max(0, i - 60), i + 80), b.slice(Math.max(0, i - 60), i + 80)]; };
        const all = { B0, b0, b1, b2, D0, d0, d1, d2 }, found = Object.fromEntries(Object.entries(all).map(([k, t]) => [k, markIn(t, at7, at6)]).filter(([, v]) => v.length));
        const cmp = { b01: df(b0, b1, 'bk'), b12: df(b1, b2, 'bk'), bOld: df(B0, b2, 'bk'), d01: df(d0, d1, 'dbg'), d12: df(d1, d2, 'dbg'), dOld: df(D0, d2, 'dbg') }, w7 = (RS.find(r => r && r.id === 'kitr7') || {}).wins;
        const self = MADE.slice(M2).flatMap(selfBad), later = typeof at7 === 'string' && Math.floor(Date.parse(at7) / 1000) > Math.floor(t0 / 1000);
        ok(MK0.since === Y0S && M0.kitr6 === 'old' && M0.kitr7 === 'old' && !!w7 && (w7.generated || []).length > 0 && !!pl && pl.mark.done.kitr7 === at7 && v6.drawn === 4 && st6 && typeof at6 === 'string' && at6 !== 'old'
          && Object.values(all).every(t => t.length > 200) && /"kitr7"/.test(b1) && Object.values(cmp).every(v => v === null) && !Object.keys(found).length && !self.length && later,
          'main: the once-mark stays on the device, by value: the text of a backup and of the troubleshooting copy made before kitr7 plays, after it plays and after kitr6 lands still is the same (only their own times aside, by place: the backup’s “exported”, the copy’s head line date and “when”, each, whole, the page’s own spelling of a moment while its text was made), and the same as on a device whose mark began on Feb 1, not Jan 1, and holds every race old, so the start in any spelling that tells the two apart (its day, in any shape) differs, and a spent time to the second differs from the time its text was made before the play (one coarser than the second may not); none holds either start to the second (as ISO, ms or the date string) or a spent time (whole, or to the ms) under any key',
          { since0: MK0.since, old: [M0.kitr6, M0.kitr7], wins7: !!w7, played: !!pl, at7, at6, still6: [v6.drawn, st6], sizes: Object.fromEntries(Object.entries(all).map(([k, t]) => [k, t.length])), cmp, found, self, later: [later, t0 && new Date(t0).toISOString()] }); }
      /* (a second skeptic, Dec 9) the rest of the logged choices and the build's decisions, each sampled on main's own page (its app code
         is inside one closure, so only its DOM, its storage and the bundle's window.FW are read; item 100's crewOf(crewDay(date)) is
         worked out here from its rule, 19 friends) */
      /* choice 1: a 2nd in gender and a 1st overall win too, a podium with no finish time never; choice 5: a glum friend (Marc's flat
         tyre and frown) gives way to the next of the date's five; decision 10: built after the detail opens (no figure when the row's
         click returns); choice 10: a race made and saved after this device's mark began plays here once, raced long ago or not (2019);
         104.3: nothing of it runs while the page is hidden; (skeptic 3, Dec 9) choice 5's face: a win on Sep 26, the date's first two
         friends 3 and 4 (friend 4 the one with a straight face of their own, friend 3 a medal of their own): each their own drawing,
         cheering, friend 4's face a grin */
      { const T = { createdAt: '2026-10-06T18:00:00.000Z', updatedAt: '2026-10-06T18:00:00.000Z' };
        const add = [Object.assign(R70('mg1', '2026-10-05', 19900, { overall: { sec: 19900, agPlace: 1, agFinishers: 170 } }), T), Object.assign(R70('mq1', '2026-09-01', 19000, { overall: { sec: 19000, genderPlace: 2, genderFinishers: 600, agPlace: 7 } }), T),
          Object.assign(R70('mq2', '2026-09-08', 19100, { overall: { sec: 19100, place: 1, finishers: 900 } }), T), Object.assign(R70('mq5', '2026-09-29', 0), { swim: {}, t1: {}, bike: {}, t2: {}, run: {}, overall: { agPlace: 1, agFinishers: 30 }, status: 'done' }, T),
          Object.assign(R70('m19', '2019-09-15', 20400, { name: 'Old Harbor 70.3', overall: { sec: 20400, agPlace: 2, agFinishers: 170 } }), T),
          Object.assign(R70('mf4', '2026-09-26', 21000, { overall: { sec: 21000, agPlace: 3, agFinishers: 170 } }), T)]; /* (skeptic 3: slower than all, no PR moved) */
        const z = await mo({ motion: false, storage: Object.assign({}, FRESH, { 'bluebird.races.v1': SEED['bluebird.races.v1'].concat(add) }) }), q = z.p; await tab(q, 'races');
        const sync = await q.evaluate(() => { document.querySelector('#raceList [data-race-open="mg1"]').click(); const a = document.querySelector('#rdWin .rw-art'); return { open: !document.querySelector('.rd-modal').hidden, art: a ? a.childElementCount : null }; });
        const g1 = (await until(async () => { const s = await MS0(q); return s.open && s.n > 0 && s.drawn === s.n ? s : null; }, 15000)) || await MS0(q);
        const gl = await q.evaluate(() => { const glum = i => { const o = ((FW.FRIENDS || [])[i] || {}).o || {}; return !!o.flat || o.mouth === 'frown'; }, n = (FW.FRIENDS || []).length, day = Math.round(Date.UTC(2026, 9, 5) / 864e5), s0 = ((day * 5) % n + n) % n;
          const five = [0, 1, 2, 3, 4].map(k => (s0 + k) % n), sp = [...document.querySelectorAll('#rdWin .rw-c')];
          return { n, five, glum: five.filter(glum), want: five.filter(i => !glum(i)).slice(0, 2), crew: sp.map(s => +s.dataset.i), drawn: sp.filter(s => !!s.querySelector('svg.fw-person-svg')).length,
            mishap: sp.filter(s => /M86 142Q100 128 114 142|M88 138H112|M160 186V266/.test([...s.querySelectorAll('path')].map(e => e.getAttribute('d')).join('|'))).length }; });
        await back(q);
        ok(sync.open && sync.art === 0 && g1.kinds === 'ccrf' && g1.drawn === 4 && g1.ban === '#1 of 170 AG 5:31:40' && gl.n === 19 && gl.five.slice(0, 2).some(i => gl.glum.includes(i)) && J(gl.crew) === J(gl.want) && gl.drawn === 2 && gl.mishap === 0,
          'main: a win on Oct 5 (Marc, flat tyre and frown, among the date’s first two): he is not there, the next of the five stands in, no mishap drawn; the site built after the detail opened (no figure when the row’s click returns)', { sync, kinds: g1.kinds, ban: g1.ban, gl });
        const B = {}; for (const id of ['mq1', 'mq2', 'mq5']) { const s = await mRace(q, id, id !== 'mq5'); B[id] = { ban: s.ban, has: s.has, drawn: s.drawn }; await back(q); }
        ok(J(B) === J({ mq1: { ban: '#2 of 600 gender 5:16:40', has: true, drawn: 4 }, mq2: { ban: '#1 of 900 overall 5:18:20', has: true, drawn: 4 }, mq5: { ban: null, has: false, drawn: 0 } }), 'main: a 2nd in gender and a 1st overall win (#2 of 600 gender, #1 of 900 overall); a podium with no finish time does not', B);
        const f4 = await mRace(q, 'mf4'), fc = await mCrew(q), fo = await q.evaluate(() => { const F = FW.FRIENDS || [], n = F.length, glum = i => { const o = (F[i] || {}).o || {}; return !!o.flat || o.mouth === 'frown'; };
          const day = Math.round(Date.UTC(2026, 8, 26) / 864e5), s0 = ((day * 5) % n + n) % n, o4 = (F[4] || {}).o || {};
          return { want: [0, 1, 2, 3, 4].map(k => (s0 + k) % n).filter(i => !glum(i)).slice(0, 2), mouth: o4.mouth || null, shows: FW.friend(4, { mouth: 'flat' }) !== FW.friend(4, { mouth: 'grin' }) }; }); await back(q);
        ok(f4.ban === '#3 of 170 AG 5:50:00' && f4.drawn === 4 && fo.want.includes(4) && fo.mouth === 'flat' && fo.shows && J(fc.map(f => f.i)) === J(fo.want) && crewOk(fc),
          'main: a win on Sep 26 (the date’s first two friends 3 and 4): each their own drawing, cheering, with no medal (friend 3 wears one of their own), friend 4’s own straight face a grin', { ban: f4.ban, drawn: f4.drawn, fo, crew: fc });
        await q.emulateMedia({ reducedMotion: 'no-preference' }); await sleep(300); const o0 = await mRace(q, 'm19'), mv19 = await until(async () => (await MS0(q)).go > 0, 4000, 50);
        await hidePage(q, true); await sleep(300); const hid = await q.evaluate(() => { const sp = [...document.querySelectorAll('#rdWin .rw-s')], b = document.getElementById('rdWin'); return { n: sp.length, off: sp.filter(s => s.classList.contains('mo-off')).length, run: b ? b.getAnimations({ subtree: true }).filter(a => String(a.animationName || '').startsWith('fw-') && a.playState === 'running').length : -1 }; });
        await hidePage(q, false); const o1 = await MS0(q), m19 = o1.mark && o1.mark.done ? o1.mark.done.m19 : null;
        ok(o0.ban === '#2 of 170 AG 5:40:00' && o0.drawn === 4 && !!mv19 && typeof m19 === 'string' && m19 !== 'old' && hid.n === 4 && hid.off === 4 && hid.run === 0, 'main: a race from 2019 made and saved after this device’s mark began (as one entered on another device reaches it): it plays here once, its mark spent; the page hidden while it moves: every figure paused, nothing running', { ban: o0.ban, drawn: o0.drawn, mv: !!mv19, mark: m19, hid });
        await z.close(); }
      /* choice 9's other half (round 2), and choice 15's rule without sync: a finished race saved before this device's mark began that
         reaches it later (the mark from Oct 1, kitr7 saved Jun 7: an older device's copy arriving): its first showing still, marked old */
      { const z = await mo({ storage: { 'bluebird.raceSite.v1': { since: '2026-10-01T00:00:00.000Z', done: {} } } }), q = z.p; await tab(q, 'races'); const l0 = await mRace(q, 'kitr7'), lst = await mStill(q, 3000), l1 = await MS0(q);
        ok(l0.drawn === 4 && lst && !!l1.mark && !!l1.mark.done && l1.mark.done.kitr7 === 'old', 'main: a race saved before this device’s mark began (kitr7, Jun 7; the mark from Oct 1): its first showing still, marked old', { drawn: l0.drawn, still: lst, mark: l1.mark });
        await z.close(); }
      /* choice 6: no holiday look on the site (Dec 24's winter look, and item 101's race-day look on the race's own date, both on Plan's
         fred then): fred exactly FW.bird({champ:true}), the rider exactly their kit and the medal, arms up; no Coach Ashley: (skeptic 3,
         Dec 9) each friend their own drawing, cheering (mCrew: none FW.ashley's), no scene cut, nothing under the arch but its four
         figures (the [class*=ashley] count alone cannot see FW.ashley's drawing, an fw-person-svg as every person's) */
      for (const [now, look] of [['2026-12-24T10:00:00-08:00', 'winter'], ['2026-06-07T10:00:00-07:00', 'race-day']]) {
        const z = await mo({ motion: false, now, settings: { holidayLooks: true, holidayCare: true } }), q = z.p; await tab(q, 'races'); const h0 = await mRace(q, 'kitr7');
        const r = await q.evaluate(() => { const b = document.getElementById('rdWin'), el = h => { const t = document.createElement('div'); t.innerHTML = h; return t.firstElementChild; };
          const d = s => s ? [...s.querySelectorAll('*')].map(e => e.tagName + (e.getAttribute('d') || '') + (e.getAttribute('fill') && !/url/.test(e.getAttribute('fill')) ? e.getAttribute('fill') : '')).join('|') : '', sky = document.getElementById('planSky');
          return { look: sky ? sky.dataset.look || null : null, fred: d(b.querySelector('.rw-f svg')) === d(el(FW.bird({ champ: true }))), rider: d(b.querySelector('.rw-r svg')) === d(el(FW.riderOutfit(FW.RIDER_DEFAULT, [], { medal: true, armL: 'up', armR: 'up' }))), plain: d(el(FW.bird({ champ: true }))).length > 100, ashley: document.querySelectorAll('[class*="ashley"]').length }; });
        const hc = await mCrew(q), hg = await MGEO(q);
        ok(h0.drawn === 4 && r.look === look && r.plain && r.fred && r.rider && r.ashley === 0 && hc.length === 2 && crewOk(hc) && !!hg && hg.scene === 0 && hg.other === 0 && hg.figs.length === 4,
          `main: ${now.slice(0, 10)} (${look} on Plan’s fred, #planSky): no holiday dress on the race site: fred exactly FW.bird({champ:true}), the rider (none built: the bundle’s default) exactly their kit and the medal; no Coach Ashley: each friend their own drawing, cheering, no scene cut, nothing under the arch but its four figures`, Object.assign({ drawn: h0.drawn, crew: hc, scene: hg && hg.scene, other: hg && hg.other }, r));
        await z.close(); }
      /* choice 8: at 320 px / 200% text the site is under the fold: it keeps its move, and its mark, until it is scrolled to */
      { const z = await mo({ width: 320, height: 568, scale: 2 }), q = z.p; await tab(q, 'races'); const f0 = await mRace(q, 'kitr7'); await sleep(1500);
        const fa = await q.evaluate(() => ({ top: Math.round(document.querySelector('#rdWin .rw-art').getBoundingClientRect().top), vh: innerHeight })), fs0 = await MS0(q), k0 = fs0.mark && fs0.mark.done ? fs0.mark.done.kitr7 : null;
        await q.evaluate(() => document.querySelector('#rdWin .rw-art').scrollIntoView({ block: 'end' })); const fmv = await until(async () => (await MS0(q)).go > 0, 5000, 50), fs1 = await MS0(q), k1 = fs1.mark && fs1.mark.done ? fs1.mark.done.kitr7 : null;
        ok(f0.drawn === 4 && fa.top >= fa.vh && fs0.go === 0 && fs0.run === 0 && !k0 && !!fmv && typeof k1 === 'string' && k1 !== 'old', 'main: 320 px, 200% text: kitr7’s site under the fold keeps its move and its mark until it is scrolled to; scrolled to, it moves, the mark spent then', { drawn: f0.drawn, fa, go: fs0.go, run: fs0.run, k0, mv: !!fmv, k1 });
        await z.close(); }
      /* choice 17: the two once-marks apart: the site played first (kitr7's detail opened over Plan: its Races list row clicked in the page
         while Plan shows, so the Races tab is never shown first, as q104's graffiti section opens it from Plan) leaves the Last race card's
         graffiti mark alone, and the Races tab then plays the card's graffiti once; the graffiti played first (the Races tab) leaves the
         site's alone, and See race then plays the site */
      { const GF = { 'bluebird.graffitiSeen.v1': { since: '2026-01-01T00:00:00.000Z', seen: {} } }, gseen = q => q.evaluate(() => (JSON.parse(localStorage.getItem('bluebird.graffitiSeen.v1') || '{}') || {}).seen || {});
        const z = await mo({ storage: Object.assign({}, FRESH, GF) }), q = z.p; await settle(q, 300);
        await q.evaluate(() => { if (document.getElementById('view-plan').classList.contains('active')) document.querySelector('#raceList [data-race-open="kitr7"]').click(); }); const a0 = await until(async () => { const s = await MS0(q); return s.open && s.drawn === 4 && s.go > 0 && s.mark && s.mark.done && typeof s.mark.done.kitr7 === 'string' ? s : null; }, 10000);
        await back(q); const ga = await gseen(q); await tab(q, 'races'); const gp = await until(() => q.evaluate(() => !!document.querySelector('#raceSummary .lr-card .gf-pr.gf-play')), 4000), gb = await gseen(q);
        await z.close();
        const y = await mo({ storage: Object.assign({}, FRESH, GF) }), u = y.p; await tab(u, 'races'); const gp2 = await until(() => u.evaluate(() => !!document.querySelector('#raceSummary .lr-card .gf-pr.gf-play')), 4000), m0 = await MS0(u), gc = await gseen(u);
        await u.click('#raceSummary .lr-see'); const a1 = await until(async () => { const s = await MS0(u); return s.open && s.drawn === 4 && s.go > 0 ? s : null; }, 10000), m1 = await MS0(u);
        await y.close(); const k = s => s && s.mark && s.mark.done ? s.mark.done.kitr7 || null : null;
        ok(!!a0 && !('kitr7' in ga) && !!gp && typeof gb.kitr7 === 'string' && !!gp2 && typeof gc.kitr7 === 'string' && !k(m0) && !!a1 && typeof k(m1) === 'string' && k(m1) !== 'old',
          'main: the two once-marks apart: kitr7’s site played first leaves the graffiti’s mark alone, and the Races tab then plays the Last race card’s graffiti once; the graffiti played first leaves the site’s mark alone, and See race then plays the site', { site: !!a0, ga: ga.kitr7 || null, gp: !!gp, gb: gb.kitr7 || null, gp2: !!gp2, gc: gc.kitr7 || null, m0: k(m0), a1: !!a1, m1: k(m1) }); }
      /* decision 9, choice 19: parking: while the site shows, Plan's art (a view not showing) is emptied, and back as it was on Back;
         decision 11: print and forced colours: the arch and the art out, the banner's words shown (an edge in forced colours); choice
         18: on the run's side the detail wears no graphite and the crew stand there */
      { const z = await mo({ motion: false }), q = z.p; await settle(q, 800);
        const plan = () => q.evaluate(() => { const sp = [...document.querySelectorAll('#view-plan .fwm, #view-plan [class*="crew-a"]')]; return { drawn: sp.filter(s => s.querySelector('svg')).length, nodes: document.querySelectorAll('#view-plan .fwm *').length }; });
        const p0 = await plan(), k0 = await mRace(q, 'kitr7'); await sleep(200); const p1 = await plan(); await back(q); await sleep(300); const p2 = await plan();
        ok(p0.drawn >= 2 && p0.nodes > 0 && k0.drawn === 4 && p1.drawn === 0 && p1.nodes === 0 && p2.drawn === p0.drawn && p2.nodes === p0.nodes, 'main: while kitr7’s site shows, the views not showing are parked (Plan’s art emptied), and back as they were on Back', { p0, drawn: k0.drawn, p1, p2 });
        await mRace(q, 'kitr7'); const md = [];
        for (const m of [{ media: 'print' }, { forcedColors: 'active' }]) { await q.emulateMedia(m); await sleep(250);
          md.push(await q.evaluate(() => { const b = document.getElementById('rdWin'), d = s => getComputedStyle(b.querySelector(s)).display, ban = b.querySelector('.rw-ban'); return { art: d('.rw-art'), arch: d('.rw-arch'), ban: d('.rw-ban'), text: ban.innerText.replace(/\s+/g, ' ').trim(), edge: parseFloat(getComputedStyle(ban).borderTopWidth), shown: ban.getClientRects().length > 0 }; }));
          await q.emulateMedia({ media: 'screen', forcedColors: 'none' }); await sleep(150); }
        ok(md.length === 2 && md.every(r => r.art === 'none' && r.arch === 'none' && r.ban !== 'none' && r.shown && r.text === 'PR 5:03:30') && md[1].edge >= 1, 'main: print and forced colours: the arch and the art out, the banner’s words shown (with an edge in forced colours)', md);
        await back(q); await tab(q, 'plan'); await q.click('#sportBtn'); await q.click('#sportMenu [data-sport=run]'); const rt = await until(() => q.evaluate(() => document.documentElement.classList.contains('run-theme')), 4000);
        const rs = await mRace(q, 'kitr7'), rv = await q.evaluate(() => ({ th: document.documentElement.classList.contains('run-theme'), crew: [...document.querySelectorAll('#rdWin .rw-c')].filter(e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden').length }));
        ok(!!rt && !rv.th && rs.kinds === 'ccrf' && rs.drawn === 4 && rs.seen === 4 && rv.crew === 2, 'main: on the run’s side the race detail wears no graphite and the crew stand in its site', { rt: !!rt, th: rv.th, kinds: rs.kinds, drawn: rs.drawn, seen: rs.seen, crew: rv.crew });
        await z.close(); }
      /* choices 11 to 13: imported never plays: a spreadsheet Replace (a race to come given its results there: source csv), a races file
         and a full backup restored here (each marked at the import), their sites still; the restore marks the graffiti too; (choice 5)
         each friend there their own drawing, cheering, no medal of their own (the backup's race, Oct 11: friend 3, who wears one) */
      { const z = await mo({ storage: Object.assign({}, FRESH, { 'bluebird.races.v1': SEED['bluebird.races.v1'].concat([TOC]) }) }), q = z.p, T2 = { status: 'done', createdAt: '2026-10-28T20:00:00.000Z', updatedAt: '2026-10-28T20:00:00.000Z' };
        const LS = id => q.evaluate(id => { const r = (JSON.parse(localStorage.getItem('bluebird.races.v1') || '[]') || []).find(r => r && r.id === id), m = JSON.parse(localStorage.getItem('bluebird.raceSite.v1') || '{}') || {}, g = JSON.parse(localStorage.getItem('bluebird.graffitiSeen.v1') || '{}') || {};
          return r ? { status: r.status, source: r.source || null, site: (m.done || {})[id] || null, gf: (g.seen || {})[id] || null } : null; }, id);
        const shown = async id => { const s = await mRace(q, id), c = await mCrew(q), st = await mStill(q, 2500); await back(q); return { ban: s.ban, drawn: s.drawn, still: st, crew: c }; };
        await tab(q, 'races'); await q.evaluate(() => document.getElementById('raceImportBtn').click()); await sleep(400);
        await q.setInputFiles('#riFile', { name: 'results.csv', mimeType: 'text/csv', buffer: Buffer.from('Race name,Date,Type,Overall time,AG place\nIRONMAN 70.3 Kit Lake,2026-10-25,70.3,4:45:00,2\n') }); await sleep(800);
        await q.click('#riModal [data-ri="preview"]'); await sleep(500); const dup = await q.$('#riModal [data-ri-dup][data-v="replace"]'); if (dup) { await dup.click(); await sleep(200); } await q.click('#riModal [data-ri="commit"]');
        const rp = await until(async () => { const r = await LS('toc1'); return r && r.status === 'done' ? r : null; }, 8000); await sleep(400); const sp = rp ? await shown('toc1') : {};
        await q.setInputFiles('#raceJsonFile', { name: 'races.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ app: 'bluebird-fuel', kind: 'races', version: 1, races: [Object.assign(R70('mj1', '2026-10-12', 18500, { name: 'Lakeside 70.3', overall: { sec: 18500, agPlace: 1, agFinishers: 170 } }), T2)] })) });
        const rj = await until(async () => { const r = await LS('mj1'); return r && r.status === 'done' ? r : null; }, 8000); await sleep(400); const sj = rj ? await shown('mj1') : {};
        const bf = await Promise.all([q.waitForEvent('download', { timeout: 10000 }), q.evaluate(() => document.getElementById('backupDownload').click())]).then(([d]) => d.path()).catch(() => null); /* this device's own backup (Download a backup), its races swapped for one */
        const bk = Object.assign(bf ? JSON.parse(fs.readFileSync(bf, 'utf8')) : {}, { races: [Object.assign(R70('mb1', '2026-10-11', 18600, { name: 'Harvest 70.3', overall: { sec: 18600, agPlace: 2, agFinishers: 170 } }), T2)] });
        await q.setInputFiles('#backupFile', { name: 'fred-backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(bk)) });
        const rb = await until(async () => { const r = await LS('mb1'); return r && r.status === 'done' ? r : null; }, 8000); await sleep(400); if (rb) await tab(q, 'races'); const sb = rb ? await shown('mb1') : {};
        ok(!!dup && !!rp && rp.source === 'csv' && sp.drawn === 4 && sp.still && !!rj && typeof rj.site === 'string' && rj.site !== 'old' && sj.drawn === 4 && sj.still && !!rb && typeof rb.site === 'string' && rb.site !== 'old' && typeof rb.gf === 'string' && sb.drawn === 4 && sb.still && [sp, sj, sb].every(x => x.crew && x.crew.length === 2 && crewOk(x.crew)),
          'main: imported never plays: a spreadsheet Replace (a race to come given its results: source csv), a races file and a full backup restored here (each marked at the import, the restore marking the graffiti too): their sites drawn, still, each friend their own drawing with no medal', { dup: !!dup, rp, sp, rj, sj, rb, sb });
        await z.close(); }
      /* choice 14: a race to come in a races file brought in on an empty device is not marked: its results typed in later (Add your
         results: a PR, AG 2 of 40) play its site once (nothing of it on Ready, Freddy), the finished races beside it still */
      { const list = SEED['bluebird.races.v1'].filter(r => r.id !== 'kitr8').concat([TOC]), z = await mo({ bare: true }), q = z.p; await tab(q, 'races');
        await q.setInputFiles('#raceJsonFile', { name: 'races.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(list)) });
        const n = await until(() => q.evaluate(n => (JSON.parse(localStorage.getItem('bluebird.races.v1') || '[]') || []).length === n, list.length), 8000); await sleep(400);
        await reload(q); await sleep(500); const u0 = await mRace(q, 'toc1', false); await results(q, WON); const oc = await onCele(q);
        await q.evaluate(() => document.querySelector('.rf-cele [data-rf="done"]').click()); const t1 = await until(async () => { const s = await MS0(q); return s.open && s.n > 0 && s.drawn === s.n ? s : null; }, 8000);
        const mv = await until(async () => (await MS0(q)).go > 0, 4000, 50), t2 = await MS0(q), mk = t2.mark && t2.mark.done ? t2.mark.done.toc1 : null; await back(q);
        const t3 = await mRace(q, 'toc1'), st3 = await mStill(q, 2000); await back(q); const k7 = await mRace(q, 'kitr7'), st7 = await mStill(q, 2000);
        ok(!!n && u0.open && !u0.has && oc === 0 && !!t1 && t1.ban === 'PR · #2 of 40 AG 4:58:20' && !!mv && typeof mk === 'string' && mk !== 'old' && t3.drawn === 4 && st3 && k7.drawn === 4 && st7,
          'main: a race to come in a races file brought in on an empty device: its results typed in later (a PR, AG 2 of 40) play its site once (nothing of it on Ready, Freddy), then still; the finished races beside it still', { n: !!n, u0: { open: u0.open, has: u0.has }, oc, ban: t1 && t1.ban, mv: !!mv, mark: mk, again: [t3.drawn, st3], kitr7: [k7.drawn, st7] });
        await z.close(); }
      continue; }
    const o = await open(pg, { athlete: 'A', browser, motion: false, now: NOW, settings: RSET, storage: SEED, route: () => null }); const p = o.p;
    await tab(p, 'races'); await p.evaluate(() => document.querySelector('[data-race-open="kitr7"]').click()); await sleep(800);
    const r = await p.evaluate(() => ({ open: !document.querySelector('.rd-modal').hidden, site: !!document.getElementById('rdWin'), art: document.querySelectorAll('.rd-modal .fwm').length }));
    ok(r.open && !r.site && r.art === 0, (what === 'main' ? 'main’s page' : what) + ': the race detail with no race site', r); await o.close(); }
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
