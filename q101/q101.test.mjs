// node q101.test.mjs <null.html> [main null.html]   (cd into this folder first) -- item 101: Holidays and the birthday look.
// Every numbered point, QA line and decision (DECISIONS.md "Item 101", Build):
//   cache    sw.js CACHE = APP_BUILD, v125 or later; fred world v9 or later (FW.HOLIDAYS names every id the item uses)
//   dates    101.1, QA: every day 2026-2031 at 0:00, 12:00, 15:00, 16:00 and 23:00 (local), the look holAt gives is the one this file works
//            out on its own (each holiday on its days and not the day before or after; Hanukkah from 16:00 the evening before its first day
//            through its eighth day; Easter Saturday and Sunday by a second Computus, Gauss's in Lichtenberg's form; the nth weekdays by a
//            walk over the month; the five-year table's rows (the research rows both checks confirmed); the Tour from its announced dates,
//            else the first Saturday of July to the Sunday 22 days later); the same with Cultural and religious holidays off; Easter
//            1900-2200 against the second Computus; the nth-weekday holidays 2032-2040; the table runs through HOL_THRU with two Eids,
//            one Lunar New Year, Diwali and Hanukkah in every year, and at least 12 months of it are left (today's real date)
//   overlap  101.2, QA: every day 2026-2031 with two holidays (or Hanukkah's eve on a holiday) listed here, each resolved by the order
//            (care > other; inside a tier the shorter span, then FW.HOLIDAYS order), and some of them on the screen
//   order    101.2: care holidays > birthday > the rider's race day > KOM Kitty (item 102's slot: a stand-in Kitty through the hook sits
//            between the race day and the other holidays, under Holiday looks) > other holidays > the weather look; Memorial Day weekend
//            (Saturday to Monday) never shows a race look; on the screen: the weekend's Saturday with a race (the weather look), Monday
//            (Memorial Day), the Friday before (race day), Halloween with a birthday and a race (the birthday), with a race (race day),
//            Diwali with a birthday (Diwali), the Tour in its colours
//   birthday 101.4: settings.birthday's month and day; Feb 29 on Feb 28 in other years and on Feb 29 in a leap year (not Mar 1, not Feb 28
//            then); nothing when empty; a birthday set or cleared in Profile with the page open: the look follows
//   raceday  a race in Races dated today: race day; one tomorrow: none; a restored backup with a race today, the page open: race day
//   looks    101.3: wherever fred appears (the box, the weather card, the run's box and card): fred wears the look (his drawing is FW.bird
//            of the holiday's wear, and the Tour's colours), keyed per look (wx:hol:<id>), the sky still the forecast's (data-sky and its
//            layer), the cap's place with no forecast, still on a clear night (wx:hol:<id>:n), each with its line, word for word, seen
//            (opacity and visibility too); fred at most once on screen
//   line     101.5: the line names the day ("Happy Diwali", "Eid Mubarak", "Memorial Day": no "Happy"), real text in the accessibility
//            tree inside the box's region, never inside the art (aria-hidden) and never as art; the box's other text is item 100's line;
//            every look's line (HOL_LINE) word for word this file's (dates); the Easter weekend "Happy spring" (the design's name: no faith)
//   midnight 101.3 (the date decision): the look changes at midnight with the app open (no reload, no tap), at 16:00 for Hanukkah's eve,
//            and when the app comes back to the front on a new day; fred is drawn again only when the look changes (the same svg kept
//            otherwise); on the device's clock (Playwright's): open at 15:59:30, 16:00 then midnight pass with the app in front (the timer
//            armed again each time), and the clock set back or forward a day with the app in front: the look follows within a minute; the
//            date is today's, not the planned ride's (a ride planned for Halloween or Diwali shows no look the day before; one planned
//            for Nov 2 on Halloween shows Halloween); the run open over midnight: its card (#runWx) dressed too; the box changed in place
//            from look to look (review round 5: the birthday to Halloween at midnight, winter to Hanukkah at 16:00, the Tour to the 4th
//            of July): the same line element, the new day's words, fred drawn in the new look
//   switch   101.6: Settings › fred world › "Holiday looks" and "Cultural and religious holidays", after item 100's two rows, on, 44 px; not
//            stored nor in DEFAULT_SETTINGS until tapped; Holiday looks off: no holiday, birthday or race look; Cultural and religious off:
//            no Hanukkah, Diwali, Lunar New Year or Eid, Memorial Day stays, the Easter weekend "Happy spring"; a reload keeps them;
//            Copy for troubleshooting leaves holidayCare out (DBG_DROP_SET), and its screen text after Crunch is the same with the look as
//            without it (the birthday, at 390 and 320 px; a race today; Hanukkah with Cultural and religious on and off: no day's line, no art text);
//            review round 5: on Dec 25 2027 the care switch off then on with the page open: the box in place winter "Happy holidays"
//            (no "Happy Hanukkah" left, shown or read), then Hanukkah
//   sync     QA: two devices (q91's Firebase stand-in): each switch reaches the other as its own key with its own stamp, and the look follows
//   backup   a backup carries the switches; one without them keeps this device's; one with them off turns them off
//   media    print: the art hidden, the line kept (the box the line's and the day's line's height and its padding); forced colours (light
//            and dark): the art hidden, the box's edge kept, the line (box and card) shown in the system's text colour (the card's:
//            CanvasText, forced-color-adjust not none, no feather); the card's line on paper with the screen's fit frozen
//            (a real print runs no script): under the reading, meeting no word, no negative margin, no padding, no narrowed width
//   fit      320 / 375 / 390 / 430 px at 150% and 200% text: item 100's fit rules still hold for its line (inside, beside fred clear of
//            him, no word over two rows, no row beside him empty or short, no row starting with a dot) and the day's line is inside the
//            box, its rows beside fred clear of him, no word over two rows, no row short while the next word fits (beside him the room,
//            under him the box's width), whole (beside him all of it or none: never split around him), nothing cut, no sideways scroll,
//            and where the flow puts it or, too wide for the room beside him, at the room's end 3 px above his feet, no lower (kit step)
//   card     the card and the run's card (cardRule): every look's line on four forecasts (the kit's "Sunny"
//            61° → 70°, "Partly cloudy", 100° → 104°, both), 375 / 390 / 414 / 428 / 430 px at 100% and 150%, and a 13 px root (430 px and
//            1440 px: a reading shorter than fred, the line moved down to his feet, never into them): under his feet (0-6 px), or
//            in a listed case with no place there (FALL) 0-10 px under the big temperatures, the sub-line all under it (the band); 1.5em
//            clear of a word of the sub-line's size on a shared row, 4 px (3.5) from the big temperatures and the drawings; the day's name
//            whole (one row, or "Happy" over it); meeting nothing, inside, the tiles under both; its box over no word of the reading (hit
//            test: each word's centre the reading's, the line's own words the line's); where he does not
//            show (item 98's cut), no line; measured again after a resize and a text-size change, and with motion after the entrance;
//            fred drawn in each look as the day moves on in place (review round 5; webkit too)
//   webkit   review round 4: WebKit (the iPhone's engine) under the same rules, by the root it measured (scale 1 is the Mac's 13 px,
//            17/16 the iPhone's default 17 px): the box at 320 px / 200%, 375 and 390 px at 150%, 375 and 390 px at 17 px and 430 px at
//            150% (Lunar New Year, Valentine's Day), item 100's line and the day's line under the fit section's rules (whole, no row
//            short); the card and the run's card under cardRule, every look, at 17 px (375 / 390 / 393 / 402 / 430 px; the hot and cloudy
//            forecasts at 390 and 430), 24 px (375 / 390 / 430) and 13 px (430, 1440), FALL_WK the cases WebKit puts under the temperatures
//   translate review round 5: a page Chrome's Translate rewrote (each text node of the results in two <font>, the line in another
//            language; 390 and 1440 px): after a resize no error, the card's line at fred's feet, fitAll's later fits still run
//   theme    the ride's light and the run's graphite: the line seen (opacity 1) on the panel at 4.5:1 or more as drawn (its colour's alpha
//            and opacity composited over the panel), with the feather other
//            words have over the sky (20 shadows in light, 30 or more in graphite), in the box and on the card; painted: the line the first
//            thing at its rows (every element taking pointer events) and its glyphs, shot with and without them, 4.5:1 or more against what
//            is under them
//   motion   round rule a: fred moves when first seen in a look, is still by 9.5 s, and moves again only when the look changes (at
//            midnight); at most 30 running fred world animations with the busiest looks; still under Reduce Motion and with Animate the
//            world off (the New Year's champagne too)
//   desk     the computer layout: the look in the box (1280 x 800), and on the card beside the plan after Crunch (1440 x 900), one fred
//   main     (with [main null.html]) main before item 101 has no holiday rows and no look; main with item 101 (merged as f3d8c1e, v125)
//            has all of it: on Diwali the box's look and line, the card's after Crunch, both switches on; item 100's page (Q101_PREV,
//            default ../../fred100/null.html) has none
//   (item 102's page: dates and overlap read holAt with the real KOM Kitty season, 'kom' Jan 2 - Mar 6 over the other holidays; the
//   screen sections open a copy with Kitty's slot empty, so item 101's own box and card rules hold on the season's days; q102 the rest)
// Q101_ONLY=section,section runs some sections. Q101_DUMP=<file> appends the card section's measurements there (one JSON line a case).
import fs from 'node:fs';
import path from 'node:path';
import { chromium, webkit } from 'playwright';
import { checker, open, reload } from '../lib/open.mjs';
import { crunch, settle, tab, weatherRouteFor } from '../lib/screens.mjs';
import { Backend, syncPageSource } from '../q91/fbmock.mjs';

const PAGE = path.resolve(process.argv[2] || '../../fred101/null.html'), MAIN = process.argv[3] ? path.resolve(process.argv[3]) : null;
const ONLY = (process.env.Q101_ONLY || '').split(',').filter(Boolean);
const HERE = path.dirname(new URL(import.meta.url).pathname);
const REPO = process.env.Q101_REPO || path.resolve(HERE, '../../wt-q101');
const PREV = process.env.Q101_PREV === undefined ? path.resolve(HERE, '../../fred100/null.html') : process.env.Q101_PREV;
const C = checker('q101 '), ok = C.ok, ERRS = [];
const SRC = fs.readFileSync(PAGE, 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function until(fn, ms = 15000, step = 100) { const t = Date.now(); let v; while (Date.now() - t < ms) { try { v = await fn(); } catch (e) { v = null; } if (v) return v; await sleep(step); } return v; }
const browser = await chromium.launch();

// the hooked copy: some of the app's own state handed out (as q97-q100 do), and item 102's Kitty slot replaceable (the order section)
const HOOK = "\nObject.defineProperty(window,'__q101',{configurable:true,get(){ return {FWM, holAt, holSpans, holEaster, holNth, HOL_TABLE, HOL_THRU, HOL_EVE, HOL_LINE, HOL_FAITH, backupData, dbgDump, DEFAULT_SETTINGS, KEYS, get settings(){ return settings; }, set kitty(f){ holKitty=f; }}; }});\n";
function hooked(page, name) { const src = fs.readFileSync(page, 'utf8'), k = src.indexOf("\n'use strict';\n"); if (k < 0) throw new Error("no 'use strict' line in " + page);
  const f = path.join(path.dirname(page), name), at = k + "\n'use strict';".length; fs.writeFileSync(f, src.slice(0, at) + HOOK + src.slice(at)); return f; }
const HOOKED = hooked(PAGE, 'q101-hook.html'), MADE = [HOOKED];
/* item 102 (KOM Kitty season, Jan 2 - Mar 6) fills Kitty's slot. On its page (KOM) the dates and overlap sections read holAt with the
   real season (want() gives 'kom' in it: over the other holidays, under the care ones, the birthday and race day), and every screen
   section opens a copy with Kitty's slot empty from the first line (HOOKED_NK: holKitty null), so item 101's own box and card rules are
   still held on the days the season covers (Lunar New Year, Valentine's Day, Eid in 2028-2031); q102 holds the season's screens */
const KOM = /\nfunction holKitty\(t, o\)\{ (?!return null;)/.test(SRC);
const HOOKED_NK = !KOM ? HOOKED : (() => { const g = HOOKED.replace(/\.html$/, '-nk.html'), s = fs.readFileSync(HOOKED, 'utf8'), k = s.indexOf(HOOK) + HOOK.length; fs.writeFileSync(g, s.slice(0, k) + 'holKitty=function(){ return null; };\n' + s.slice(k)); MADE.push(g); return g; })();
const SYNCED = (() => { const g = HOOKED.replace(/\.html$/, '-sync.html'); fs.writeFileSync(g, syncPageSource(fs.readFileSync(HOOKED_NK, 'utf8'))); MADE.push(g); return g; })();

const WX = weatherRouteFor();
/* a local time in Los Angeles (open()'s zone) as an instant: day d at h:mi there, daylight saving or not */
const LA = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
function at(d, h = 10, mi = 0) { const [y, m, dd] = d.split('-').map(Number), W = Date.UTC(y, m - 1, dd, h, mi); let t = W;
  for (let i = 0; i < 3; i++) { const P = Object.fromEntries(LA.formatToParts(new Date(t)).map(x => [x.type, x.value])); t += W - Date.UTC(+P.year, +P.month - 1, +P.day, +P.hour, +P.minute); } return new Date(t).toISOString(); }
const openH = (now, o = {}) => open(o.file || HOOKED_NK, Object.assign({ athlete: 'A', browser, motion: false, repo: REPO, now, settle: 800 }, o, {
  route: (r, u) => (o.route && o.route(r, u)) || (o.forecast === false ? null : WX(r, u)) })).then(x => { if (!o.noErrs) ERRS.push(x.errors); x.p.on('dialog', d => d.accept()); return x; });
const J = v => JSON.stringify(v);
const race = (date, id = 'kq' + date.replace(/-/g, '')) => ({ id, date, name: 'Kit Crit', type: 'sprint', location: 'Carmel, IN', createdAt: date + 'T18:00:00.000Z', updatedAt: date + 'T18:00:00.000Z' });
const RACES = (...d) => ({ 'bluebird.races.v1': d.map(x => race(x)) });
// the line each look names (titles only, item 76; Memorial Day quiet), worked out here
const LINES = { 'new-year': 'Happy New Year', valentines: 'Happy Valentine’s Day', 'st-patricks': 'Happy St. Patrick’s Day', spring: 'Happy spring', 'memorial-day': 'Memorial Day', 'july-4': 'Happy 4th of July',
  'labor-day': 'Happy Labor Day', halloween: 'Happy Halloween', thanksgiving: 'Happy Thanksgiving', winter: 'Happy holidays', hanukkah: 'Happy Hanukkah', diwali: 'Happy Diwali', 'lunar-new-year': 'Happy Lunar New Year',
  eid: 'Eid Mubarak', 'running-day': 'Global Running Day', 'bike-to-work': 'Bike to Work Day', tour: 'Tour de France', 'race-day': 'Race day', birthday: 'Happy birthday' };

// a fred spot as it stands (the box #planSky, the cards #rWeather and #runWx): its look, sky, fred's key and drawing (FW.bird of the look's
// wear and colours, or of the weather wear; ids aside), the line and where it sits
const spotOf = (p, id) => p.evaluate(id => { const W = document.getElementById(id), Q = window.__q101; if (!W) return null;
  const f = W.querySelector(':scope>.rwx-fred:not(.rwx-out)'), r = f && Q.FWM.get(f), g = W.querySelector(':scope>.rwx-g'), svg = f && f.querySelector('svg');
  const nm = s => String(s).replace(/\b(fw-[a-z]+)\d+/g, '$1#').replace(/\bid="[^"]*"/g, 'id').replace(/url\(#[^)]*\)/g, 'url(#)').replace(/href="#[^"]*"/g, 'href');
  const H = W.dataset.look ? FW.HOLIDAYS.flatMap(x => x[1]).find(h => h.id === W.dataset.look) : null;
  const want = H ? FW.bird(Object.assign({ wear: H.wear.slice(), champ: H.champ }, H.col || {})) : g && FW.WX_WEAR[g.dataset.fred] ? FW.bird({ wear: FW.WX_WEAR[g.dataset.fred] }) : null;
  const L = id === 'planSky' ? document.getElementById('planSkyH') : W.querySelector('.rwx-hol'), layer = W.querySelector(':scope>.rwx-scene>.rwx-layer:not(.rwx-out)');
  return { look: W.dataset.look || '', fred: g ? g.dataset.fred : null, wx: W.dataset.wx || null, sky: W.dataset.sky || null, gsky: g && g.dataset.sky || null, layer: layer ? layer.dataset.k || 'on' : null, key: r ? r.k : null, still: r ? r.s : null,
    same: !!svg && !!want && nm(f.innerHTML) === nm(Object.assign(document.createElement('div'), { innerHTML: want }).innerHTML), drawn: !!svg && getComputedStyle(f).display !== 'none', on: !W.hidden && getComputedStyle(W).display !== 'none',
    line: L ? L.textContent : null, lineShown: !!L && getComputedStyle(L).display !== 'none' && L.getClientRects().length > 0 && (!L.checkVisibility || L.checkVisibility({ opacityProperty: true, visibilityProperty: true })), lineInArt: !!L && !!L.closest('.rwx-fred,[aria-hidden="true"]'), artHidden: !!svg && svg.getAttribute('aria-hidden') === 'true',
    artText: f ? f.textContent.trim() : '' }; }, id);
const boxReady = (p, wx = 'live') => until(() => p.evaluate(wx => { const W = document.getElementById('planSky'); return !!W && W.dataset.wx === wx && !!W.querySelector(':scope>.rwx-fred:not(.rwx-out) svg'); }, wx), 20000);
const lookIs = (p, id, look, ms = 15000) => until(async () => { const s = await spotOf(p, id); return s && s.look === look && s.drawn !== undefined && (look ? s.line === LINES[look] : s.line === null) && s; }, ms);
/* review round 5: the box's line marked, then asked whether it is the same element (holLine changed it in place, not anew) */
const tagH = p => p.evaluate(() => { const h = document.getElementById('planSkyH'); if (h) h.__q101 = 1; return !!h; }), sameH = p => p.evaluate(() => { const h = document.getElementById('planSkyH'); return !!h && h.__q101 === 1; });
const freds = p => p.evaluate(() => [...document.querySelectorAll('.rwx-fred')].filter(f => !f.classList.contains('rwx-out') && f.getClientRects().length && f.querySelector('svg') && getComputedStyle(f).display !== 'none').map(f => f.parentElement.id));
/* a weather card's line as it stands (#rWeather, or the run's #runWx): where fred's feet are (near: its first row's top less his box's
   bottom), how far under the reading (low), whether it meets a word or drawing of the reading (hit), the least sideways gap to a word of
   the reading near its own size (the sub-line: under 1.5em) on a row they share (gap, px; the line's font size em), the day's name whole (one row, or "Happy" over the name), inside
   the card, the tiles under both */
const cardOf = (p, id = 'rWeather') => p.evaluate(id => { const W = document.getElementById(id); if (!W) return null; const Wr = W.getBoundingClientRect(), f = W.querySelector(':scope>.rwx-fred'), H = W.querySelector('.rwx-hol'), t = W.querySelector('.rwx-tile'), m = W.querySelector('.rwx-main');
  const shows = !!f && getComputedStyle(f).display !== 'none', sx = document.documentElement.scrollWidth > innerWidth;
  if (!H || getComputedStyle(H).display === 'none') return { look: W.dataset.look || '', shows, line: false, sx };
  m.scrollIntoView({ block: 'center', behavior: 'instant' }); /* (the hit test reads what is on screen) */
  const rs = n => { const g = document.createRange(); g.selectNodeContents(n); return [...g.getClientRects()].filter(q => q.width > 1.5); }, T = rs(H), Wd = [], O = []; const tw = document.createTreeWalker(m, NodeFilter.SHOW_TEXT); let n; while ((n = tw.nextNode())) { const small = parseFloat(getComputedStyle(n.parentElement).fontSize) < 1.5 * parseFloat(getComputedStyle(H).fontSize); Wd.push(...rs(n).map(q => Object.assign(q.toJSON(), { small }))); } O.push(...Wd); m.querySelectorAll('svg').forEach(e => O.push(e.getBoundingClientRect()));
  const fb = f.getBoundingClientRect().bottom, top = Math.min(...T.map(q => q.top)), tt = t.getBoundingClientRect().top, hit = T.filter(a => O.some(b => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0)).length;
  const em = parseFloat(getComputedStyle(H).fontSize), gaps = T.flatMap(a => Wd.filter(b => b.small && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 4).map(b => Math.max(b.left - a.right, a.left - b.right)));
  const U = [], hw = document.createTreeWalker(H, NodeFilter.SHOW_TEXT); for (let tn; (tn = hw.nextNode());) [...tn.data.matchAll(/\S+/g)].forEach(w => { const g = document.createRange(); g.setStart(tn, w.index); g.setEnd(tn, w.index + w[0].length); const Q = [...new Set([...g.getClientRects()].filter(q => q.width > .5).map(q => Math.round(q.top)))]; U.push({ w: w[0], t: Q[0], n: Q.length }); }); /* (every text node: a translated page, review round 5) */
  const rows = [...new Set(U.map(u => u.t))];
  const l = Math.min(...T.map(q => q.left)) - 4, r = Math.max(...T.map(q => q.right)) + 4, A = O.filter(q => q.bottom <= top + 1 && q.right > l && q.left < r);
  /* review round 3: the big temperatures and the drawings 4 px clear (tgap: sideways on a shared row, up or down where they share columns);
     in a listed case, how far under the temperatures and drawings above it (riseT) and the sub-line all under it (subBelow: the band); the
     hit test: a reading word's centre that lands on the line (cover: its empty box over the forecast takes a tap, a selection, a screen
     reader's finger), the line's own words reachable (own) */
  const big = Wd.filter(b => !b.small).concat([...m.querySelectorAll('svg')].map(e => e.getBoundingClientRect()).filter(q => q.width > 0 && q.height > 0)), tg = [];
  T.forEach(a => big.forEach(b => { if (Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0) tg.push(Math.max(b.left - a.right, a.left - b.right)); else if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0) tg.push(Math.max(b.top - a.bottom, a.top - b.bottom)); }));
  const AT = big.filter(q => q.bottom <= top + 1 && q.right > l && q.left < r), lb = Math.max(...T.map(q => q.bottom)), sub = m.querySelector('.rwx-sub');
  const hitAt = q => document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2), cover = Wd.filter(q => { const e = hitAt(q); return !!e && H.contains(e); }).length, own = T.every(q => { const e = hitAt(q); return !!e && H.contains(e); });
  return { look: W.dataset.look || '', line: true, shows, text: H.textContent, under: T.every(r => r.top >= fb - 2), near: +(top - fb).toFixed(1), low: +(top - Math.max(...O.map(q => q.bottom))).toFixed(1), rise: A.length ? +(top - Math.max(...A.map(q => q.bottom))).toFixed(1) : null, hit, inside: T.every(r => r.left >= Wr.left && r.right <= Wr.right), above: T.every(r => r.bottom <= tt + .5), tiles: tt >= m.getBoundingClientRect().bottom - .5, sx,
    gap: gaps.length ? +Math.min(...gaps).toFixed(1) : null, em, name: U.every(u => u.n === 1) && (rows.length === 1 || rows.length === 2 && U[0].w === 'Happy' && U[1].t !== U[0].t), words: rows.map(r => U.filter(u => u.t === r).map(u => u.w).join(' ')).join(' / '),
    tgap: tg.length ? +Math.min(...tg).toFixed(1) : null, riseT: AT.length ? +(top - Math.max(...AT.map(q => q.bottom))).toFixed(1) : null, subBelow: !sub || rs(sub).every(q => q.top >= lb - .5), cover, own,
    sub: (m.querySelector('.rwx-sub') || {}).textContent, vars: ['--hol-up', '--hol-w', '--hol-dn'].map(k => H.style.getPropertyValue(k) || '-').join(' '), fb: Math.round(fb) }; }, id);
/* the card's rule: where fred shows, the line under his feet (0-6 px), or, for a case listed as one with no such place (fall: the big
   temperatures reach below his feet), right under the temperatures (0-10 px under the big temperatures and drawings above it) with the
   whole sub-line moved under it (the band; review round 3: not under the whole reading, which "0-10 px under what is above it" let pass);
   meeting no word or drawing of the reading, the big temperatures and the drawings 4 px clear (3.5: sub-pixel rounding; review round 3), a
   row shared with a word of the sub-line's size 1.5em clear of it (not read as one sentence: "by 10:30 Memorial Day"), the day's name
   whole, inside the card, the tiles under both, its box over no word of the reading (each word's centre hits the reading, the line's own
   words hit the line; review round 3); where he does not (item 98's cut), no line */
const cardRule = (c, fall) => !!c && (c.shows ? c.line && c.under && c.inside && c.above && c.tiles && !c.hit && !c.sx && c.name && (c.gap === null || c.gap >= 1.5 * c.em) && (c.tgap === null || c.tgap >= 3.5) && !c.cover && c.own &&
  (c.near >= 0 && c.near <= 6 || !!fall && c.riseT !== null && c.riseT >= 0 && c.riseT <= 10 && c.subBelow) : !c.line && !c.sx);
const atFeet = c => !!c && c.shows && c.near >= 0 && c.near <= 6;
/* a trusted tap on Crunch (the entrance runs, with motion), then the results */
async function tapCrunch(p) { await p.evaluate(() => document.getElementById('calcBtn').scrollIntoView({ block: 'center', behavior: 'instant' })); await sleep(400);
  const r = await p.evaluate(() => { const q = document.getElementById('calcBtn').getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; }); await p.mouse.click(r[0], r[1]);
  await until(() => p.evaluate(() => !document.getElementById('calcBtn').disabled && (getComputedStyle(document.getElementById('results')).display !== 'none' || !document.getElementById('runResults').hidden)), 30000); await sleep(300); }
async function toSettings(p) { await p.click('#syncHdrIn:visible, #syncHdr:visible, #sbAcct:visible'); await until(() => p.evaluate(() => document.getElementById('view-profile').classList.contains('active'))); await settle(p, 150); }
const swOf = p => p.evaluate(() => Object.fromEntries(['holidaylooks', 'holidaycare'].map(k => { const b = document.getElementById('prowBtn-' + k); return [k, b ? b.getAttribute('aria-pressed') + ' ' + (b.classList.contains('on') ? 'on' : 'off') : null]; })));
const shiftDays = (p, n) => p.evaluate(n => { const D = Date; globalThis.Date = class extends D { constructor(...a) { super(...(a.length ? a : [D.now() + n * 864e5])); } static now() { return D.now() + n * 864e5; } }; document.dispatchEvent(new Event('visibilitychange')); }, n);
const sheet = async (p, f) => { await p.click('#locRow'); await until(() => p.evaluate(() => document.getElementById('planSheet').classList.contains('open'))); await f(); await p.click('#psAct'); await until(() => p.evaluate(() => !document.getElementById('planSheet').classList.contains('open'))); };
const setField = async (p, sel, v) => { await p.fill(sel, v); await p.dispatchEvent(sel, 'change'); };
const sport = async (p, s) => { await p.click('#sportBtn'); await p.click('#sportMenu [data-sport=' + s + ']'); await until(() => p.evaluate(s => document.documentElement.classList.contains('run-theme') === (s === 'run'), s)); await settle(p, 300); };

/* this file's own calendar: the research rows (probe101/dates-research.json; every row both checks confirmed, Nov 23-24 2026), a second
   Computus, the nth weekday by a walk over the month, the order */
const ROWS = { 'lunar-new-year': ['2026-02-17', '2027-02-06', '2028-01-26', '2029-02-13', '2030-02-03', '2031-01-23'], diwali: ['2026-11-08', '2027-10-28', '2028-10-17', '2029-11-05', '2030-10-25', '2031-11-13'],
  hanukkah: [['2026-12-05', '2026-12-12'], ['2027-12-25', '2028-01-01'], ['2028-12-13', '2028-12-20'], ['2029-12-02', '2029-12-09'], ['2030-12-21', '2030-12-28'], ['2031-12-10', '2031-12-17']],
  fitr: ['2026-03-20', '2027-03-09', '2028-02-26', '2029-02-14', '2030-02-04', '2031-01-24'], adha: ['2026-05-27', '2027-05-16', '2028-05-05', '2029-04-24', '2030-04-13', '2031-04-02'],
  easter: ['2026-04-05', '2027-03-28', '2028-04-16', '2029-04-01', '2030-04-21', '2031-04-13'], tour: { 2026: ['2026-07-04', '2026-07-26'], 2027: ['2027-07-02', '2027-07-25'], 2028: ['2028-06-24', '2028-07-16'] } };
const iso = (y, m, d) => new Date(Date.UTC(y, m - 1, d)).toISOString().slice(0, 10);
const add = (s, n) => { const t = new Date(s + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
const span = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
function nth(y, m, dow, n) { const L = []; for (let d = 1; d <= 31; d++) { const t = new Date(Date.UTC(y, m - 1, d)); if (t.getUTCMonth() !== m - 1) break; if (t.getUTCDay() === dow) L.push(t.toISOString().slice(0, 10)); } return n > 0 ? L[n - 1] : L[L.length - 1]; }
function gauss(y) { const K = Math.floor(y / 100), M = 15 + Math.floor((3 * K + 3) / 4) - Math.floor((8 * K + 13) / 25), S = 2 - Math.floor((3 * K + 3) / 4), A = y % 19, D = (19 * A + M) % 30, R = Math.floor((D + Math.floor(A / 11)) / 29), OG = 21 + D - R, SZ = 7 - (y + Math.floor(y / 4) + S) % 7, OE = 7 - (OG - SZ) % 7, OS = OG + OE; return OS > 31 ? iso(y, 4, OS - 31) : iso(y, 3, OS); }
function spans(y) { // every holiday that starts in year y: [id, first day, last day]
  const E = gauss(y), T = ROWS.tour[y] || [nth(y, 7, 6, 1), add(nth(y, 7, 6, 1), 22)], k = y - 2026, has = k >= 0 && k < 6, L = [
    ['new-year', iso(y, 12, 31), iso(y + 1, 1, 1)], ['valentines', iso(y, 2, 14)], ['st-patricks', iso(y, 3, 17)], ['spring', add(E, -1), E], ['memorial-day', nth(y, 5, 1, -1)], ['july-4', iso(y, 7, 4)],
    ['labor-day', nth(y, 9, 1, 1)], ['halloween', iso(y, 10, 31)], ['thanksgiving', nth(y, 11, 4, 4)], ['winter', iso(y, 12, 20), iso(y, 12, 26)], ['running-day', nth(y, 6, 3, 1)], ['bike-to-work', nth(y, 5, 5, 3)], ['tour', T[0], T[1]]];
  if (has) L.push(['lunar-new-year', ROWS['lunar-new-year'][k]], ['diwali', ROWS.diwali[k]], ['hanukkah', ROWS.hanukkah[k][0], ROWS.hanukkah[k][1]], ['eid', ROWS.fitr[k]], ['eid', ROWS.adha[k]]);
  return L.map(([id, a, b]) => ({ id, a, b: b || a })); }
const CARE = ['memorial-day', 'hanukkah', 'diwali', 'lunar-new-year', 'eid'], FAITH = ['hanukkah', 'diwali', 'lunar-new-year', 'eid'];
let ORDER = []; /* FW.HOLIDAYS' ids in order (read from the page) */
function onAt(d, h) { const y = +d.slice(0, 4), S = [...spans(y - 1), ...spans(y), ...spans(y + 1)], nx = add(d, 1); return S.filter(s => (s.a <= d && d <= s.b) || (s.id === 'hanukkah' && h >= 16 && s.a === nx)); }
function want(d, h, o = {}) { if (o.looks === false) return '';
  const on = onAt(d, h).filter(s => o.care !== false || !FAITH.includes(s.id)), by = (a, b) => span(a.a, a.b) - span(b.a, b.b) || ORDER.indexOf(a.id) - ORDER.indexOf(b.id);
  const c = on.filter(s => CARE.includes(s.id)).sort(by)[0]; if (c) return c.id;
  const bd = /^\d{4}-(\d{2}-\d{2})$/.exec(o.birthday || ''), md = d.slice(5), y = +d.slice(0, 4), leap = y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
  if (bd && (bd[1] === md || (bd[1] === '02-29' && md === '02-28' && !leap))) return 'birthday';
  const mem = nth(y, 5, 1, -1); if ((o.races || []).includes(d) && !(add(mem, -2) <= d && d <= mem)) return 'race-day';
  if (o.kitty) return 'kitty';
  if (KOM && o.kom !== false && md >= '01-02' && md <= '03-06') return 'kom'; /* item 102's season (its page): Valentine's Day never shows */
  const x = on.filter(s => !CARE.includes(s.id)).sort(by)[0]; return x ? x.id : ''; }
// every overlap 2026-2031 the table gives (two holidays on a day, or Hanukkah's eve on a holiday from 16:00), and the look the order gives
const OVERLAPS = [['2026-07-04', 'july-4+tour', 'july-4'], ['2027-07-04', 'july-4+tour', 'july-4'], ['2027-12-24', 'winter (Hanukkah from 16:00)', 'winter, hanukkah from 16:00'], ['2027-12-25', 'winter+hanukkah', 'hanukkah'], ['2027-12-26', 'winter+hanukkah', 'hanukkah'],
  ['2027-12-31', 'new-year+hanukkah', 'hanukkah'], ['2028-01-01', 'new-year+hanukkah', 'hanukkah'], ['2028-07-04', 'july-4+tour', 'july-4'], ['2028-12-20', 'winter+hanukkah', 'hanukkah'], ['2029-02-14', 'valentines+eid', 'eid'],
  ['2030-12-20', 'winter (Hanukkah from 16:00)', 'winter, hanukkah from 16:00'], ...['21', '22', '23', '24', '25', '26'].map(d => ['2030-12-' + d, 'winter+hanukkah', 'hanukkah'])];

const sections = [];
const section = (n, f) => sections.push([n, f]);

section('cache', async () => {
  const swf = fs.readFileSync(path.join(path.dirname(PAGE), 'sw.js'), 'utf8');
  const b = (SRC.match(/const APP_BUILD='([^']+)'/) || [])[1], c = (swf.match(/const CACHE = '([^']+)'/) || [])[1];
  ok(!!b && b === c && +(b.match(/v(\d+)$/) || [])[1] >= 125, 'cache: APP_BUILD = sw.js CACHE, v125 or later', { b, c });
  const ver = (/window\.FW = \{ version: '(\d+)'/.exec(SRC) || [])[1];
  ok(+ver >= 9, 'cache: fred world v9 or later (FW.version ' + ver + ')', ver);
});

section('dates', async () => {
  const x = await openH(at('2026-10-29'), { settle: 300, file: HOOKED }), p = x.p; /* (the real Kitty slot: item 102's season on its page) */
  ORDER = await p.evaluate(() => FW.HOLIDAYS.flatMap(g => g[1]).map(h => h.id));
  ok(['new-year', 'valentines', 'st-patricks', 'spring', 'memorial-day', 'july-4', 'labor-day', 'halloween', 'thanksgiving', 'winter', 'hanukkah', 'diwali', 'lunar-new-year', 'eid', 'running-day', 'bike-to-work', 'tour', 'race-day', 'birthday'].every(i => ORDER.includes(i)) && ORDER.filter(i => /halloween/.test(i)).length === 1,
    '101.1: FW.HOLIDAYS names every id the item uses (one Halloween)', ORDER);
  // every day of the table's years, five times a day: the app's look is this file's
  const days = []; for (let d = '2026-01-01'; d <= '2031-12-31'; d = add(d, 1)) days.push(d);
  for (const [what, o] of [['both switches on', {}], ['Cultural and religious holidays off', { care: false }]]) {
    const got = await p.evaluate(([D, o]) => { const Q = window.__q101, out = []; for (const d of D) for (const h of [0, 12, 15, 16, 23]) { const [y, m, dd] = d.split('-').map(Number), L = Q.holAt(new Date(y, m - 1, dd, h, h === 23 ? 59 : 0), Object.assign({ looks: true, care: true }, o)); out.push(L ? L.id : ''); } return out; }, [days, o]);
    const bad = []; let k = 0; for (const d of days) for (const h of [0, 12, 15, 16, 23]) { const w = want(d, h, o); if (got[k++] !== w) bad.push(d + ' ' + h + ':00 ' + got[k - 1] + ' (want ' + (w || 'none') + ')'); }
    ok(!bad.length, '101.1, QA: every day 2026-2031 at 0:00, 12:00, 15:00, 16:00 and 23:59 (' + days.length * 5 + ' times), ' + what + ': the look is this file\'s (each holiday on its days and not the day before or after, Hanukkah from 16:00 its eve, the order)', bad.slice(0, 12));
  }
  // each holiday on its own: its first day, its last day, the day before and after, by holSpans (alone, without the order)
  const S = await p.evaluate(() => { const Q = window.__q101, L = []; for (let y = 2026; y <= 2031; y++) L.push(...Q.holSpans(y)); return L; });
  const mine = []; for (let y = 2026; y <= 2031; y++) mine.push(...spans(y));
  const key = s => s.id + ' ' + s.a + ' ' + s.b, A = S.map(key).sort(), B = mine.map(key).sort();
  ok(J(A) === J(B), '101.1, QA: holSpans 2026-2031 is this file\'s list: every holiday\'s first and last day (' + B.length + ' spans: the table\'s rows, the Computus, the nth weekdays, the Tour)', { app: A.filter(a => !B.includes(a)).slice(0, 8), mine: B.filter(b => !A.includes(b)).slice(0, 8) });
  // Hanukkah's eve: 15:59 no, 16:00 yes, the eighth day's 23:59 yes, the next day's 0:00 no
  const eve = await p.evaluate(R => R.map(([a, b]) => { const Q = window.__q101, f = (s, h, mi) => { const [y, m, d] = s.split('-').map(Number), L = Q.holAt(new Date(y, m - 1, d, h, mi), { looks: true, care: true }); return L ? L.id : ''; }, prev = s => { const t = new Date(s + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() - 1); return t.toISOString().slice(0, 10); }, next = s => { const t = new Date(s + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() + 1); return t.toISOString().slice(0, 10); };
    return [f(prev(a), 15, 59), f(prev(a), 16, 0), f(b, 23, 59), f(next(b), 0, 0)]; }), ROWS.hanukkah);
  ok(eve.every(r => r[0] !== 'hanukkah' && r[1] === 'hanukkah' && r[2] === 'hanukkah' && r[3] !== 'hanukkah'), '101.1: Hanukkah from 16:00 the evening before its first day (not 15:59) through 23:59 on its eighth day (not the next day), every year', eve);
  ok(await p.evaluate(() => window.__q101.HOL_EVE) === 16, '101.1: the eve hour is 16:00 (HOL_EVE)');
  { const HL = await p.evaluate(() => window.__q101.HOL_LINE), srt = o => J(Object.entries(o).sort((a, b) => a[0] < b[0] ? -1 : 1));
    ok(srt(HL) === srt(LINES), '101.5: every look\'s line is this file\'s, word for word (titles only, item 76; Memorial Day quiet; the Easter weekend "Happy spring", the design\'s name, so it greets no faith)', Object.entries(HL).filter(([k, v]) => LINES[k] !== v)); }
  // the Computus over three centuries, the nth weekdays past the table
  const E = await p.evaluate(() => { const L = []; for (let y = 1900; y <= 2200; y++) L.push(window.__q101.holEaster(y)); return L; }), eb = [];
  for (let y = 1900; y <= 2200; y++) if (E[y - 1900] !== gauss(y)) eb.push(y + ' ' + E[y - 1900] + ' (' + gauss(y) + ')');
  ok(!eb.length && J(E.slice(126, 132)) === J(ROWS.easter), '101.1: Easter by the Computus: 1900-2200 as Gauss\'s (Lichtenberg), and the research rows 2026-2031 (US Naval Observatory, timeanddate)', eb.slice(0, 6));
  const N = await p.evaluate(() => { const L = []; for (let y = 2032; y <= 2040; y++) L.push(...window.__q101.holSpans(y).filter(s => ['memorial-day', 'labor-day', 'thanksgiving', 'running-day', 'bike-to-work', 'spring', 'tour'].includes(s.id)).map(s => s.id + ' ' + s.a + ' ' + s.b)); return L.sort(); });
  const NW = []; for (let y = 2032; y <= 2040; y++) NW.push(...spans(y).filter(s => ['memorial-day', 'labor-day', 'thanksgiving', 'running-day', 'bike-to-work', 'spring', 'tour'].includes(s.id)).map(key)); NW.sort();
  ok(J(N) === J(NW), '101.1: past the table (2032-2040): the last Monday in May, the first Monday in September, the fourth Thursday in November, the first Wednesday in June, the third Friday in May, Easter weekend, the Tour\'s usual weeks', { app: N.filter(a => !NW.includes(a)).slice(0, 6) });
  // the table: its rows, through HOL_THRU, and 12 months left from today (the real date)
  const T = await p.evaluate(() => ({ T: window.__q101.HOL_TABLE, thru: window.__q101.HOL_THRU }));
  const ly = +T.thru.slice(0, 4), yrs = []; for (let y = 2026; y <= ly; y++) yrs.push(y);
  const each = yrs.every(y => T.T['lunar-new-year'].filter(s => +s.slice(0, 4) === y).length === 1 && T.T.diwali.filter(s => +s.slice(0, 4) === y).length === 1 && T.T.hanukkah.filter(s => +s.slice(0, 4) === y).length === 1 && T.T.eid.filter(s => +s.slice(0, 4) === y).length === 2);
  const left = Math.floor((Date.parse(T.thru + 'T23:59:59') - Date.now()) / 864e5);
  ok(each && /^\d{4}-12-31$/.test(T.thru) && left >= 365, 'QA: the five-year table runs through ' + T.thru + ' (a Lunar New Year, a Diwali, a Hanukkah and both Eids in each year) and ' + left + ' days of it are left (12 months or more)', { thru: T.thru, each, left });
  ok(J(T.T['lunar-new-year']) === J(ROWS['lunar-new-year']) && J(T.T.diwali) === J(ROWS.diwali) && J(T.T.hanukkah) === J(ROWS.hanukkah.map(r => r[0])) && J(T.T.eid.slice().sort()) === J([...ROWS.fitr, ...ROWS.adha].sort()) && J(T.T.tour) === J(Object.values(ROWS.tour)),
    '101.1: the table is the research rows (Lunar New Year China time, Diwali the US date, Hanukkah\'s first day, Eid al-Fitr and al-Adha by Umm al-Qura, the Tour\'s announced dates)', T.T);
  await x.close();
});

section('overlap', async () => {
  if (!ORDER.length) { const x = await openH(at('2026-10-29'), { settle: 300 }); ORDER = await x.p.evaluate(() => FW.HOLIDAYS.flatMap(g => g[1]).map(h => h.id)); await x.close(); }
  const found = []; for (let d = '2026-01-01'; d <= '2031-12-31'; d = add(d, 1)) { const on = onAt(d, 12), eve = onAt(d, 16).length > on.length; if (on.length > 1 || (eve && on.length)) found.push(d); }
  ok(J(found) === J(OVERLAPS.map(r => r[0])), 'QA: every overlap 2026-2031 (' + found.length + ' days) is the list here: ' + OVERLAPS.map(r => r[0] + ' ' + r[1] + ': ' + r[2]).join('; '), found);
  const x = await openH(at('2026-10-29'), { settle: 300, file: HOOKED }), p = x.p;
  const got = await p.evaluate(D => D.map(([d, h]) => { const [y, m, dd] = d.split('-').map(Number), L = window.__q101.holAt(new Date(y, m - 1, dd, h, 30), { looks: true, care: true }); return L ? L.id : ''; }), OVERLAPS.flatMap(([d]) => [[d, 12], [d, 16]]));
  const wantL = OVERLAPS.flatMap(([d, , r]) => /from 16:00/.test(r) ? [r.split(',')[0], 'hanukkah'] : [r, r]);
  ok(J(got) === J(wantL), '101.2, QA: each overlap resolved by the order, at 12:30 and 16:30 (care > other; the shorter span: the 4th of July over the Tour; Hanukkah over the winter holidays and New Year\'s, from 16:00 its eve; Eid over Valentine\'s Day)', { got, want: wantL });
  await x.close();
  // on the screen: the look in the box on some of those days
  for (const [d, h, look] of [['2026-07-04', 10, 'july-4'], ['2029-02-14', 10, 'eid'], ['2027-12-25', 10, 'hanukkah'], ['2030-12-20', 12, 'winter'], ['2030-12-20', 17, 'hanukkah']]) {
    const y = await openH(at(d, h), { query: '?sky=sun' }); await boxReady(y.p); const s = await lookIs(y.p, 'planSky', look, 8000) || await spotOf(y.p, 'planSky');
    ok(s.look === look && s.same && s.line === LINES[look], 'overlap on the screen: ' + d + ' ' + h + ':00, the box shows ' + look + ' (fred in its look, "' + LINES[look] + '")', s); await y.close(); }
});

section('order', async () => {
  const x = await openH(at('2026-10-29'), { settle: 300 }), p = x.p; if (!ORDER.length) ORDER = await p.evaluate(() => FW.HOLIDAYS.flatMap(g => g[1]).map(h => h.id));
  /* item 102's slot: a stand-in Kitty (any look) through the hook, between the race day and the other holidays, under Holiday looks */
  const K = await p.evaluate(() => { const Q = window.__q101; Q.kitty = () => ({ id: 'kitty', line: 'Kitty' }); const f = (d, o) => { const [y, m, dd] = d.split('-').map(Number), L = Q.holAt(new Date(y, m - 1, dd, 12), Object.assign({ looks: true, care: true }, o)); return L ? L.id : ''; };
    const r = [f('2026-10-31', {}), f('2026-11-12', {}), f('2026-11-08', {}), f('2026-10-31', { birthday: '1984-10-31' }), f('2026-10-30', { races: [{ date: '2026-10-30' }] }), f('2026-10-30', { looks: false }), f('2026-05-25', {})]; Q.kitty = () => null; return r; });
  ok(J(K) === J(['kitty', 'kitty', 'diwali', 'birthday', 'race-day', '', 'memorial-day']), '101.2: KOM Kitty\'s slot (item 102): a stand-in Kitty shows over Halloween and a plain day, under Diwali, the birthday, a race day and Memorial Day, and not with Holiday looks off', K);
  const cases = [['2026-11-08', { birthday: '1984-11-08' }], ['2026-05-25', { birthday: '1990-05-25', races: ['2026-05-25'] }], ['2026-10-31', { birthday: '1984-10-31' }], ['2026-10-31', { races: ['2026-10-31'] }], ['2026-10-31', { birthday: '1984-10-31', races: ['2026-10-31'] }],
    ['2026-07-04', { races: ['2026-07-04'] }], ['2026-05-23', { races: ['2026-05-23'] }], ['2026-05-24', { races: ['2026-05-24'] }], ['2026-05-25', { races: ['2026-05-25'] }], ['2026-05-22', { races: ['2026-05-22'] }], ['2026-05-26', { races: ['2026-05-26'] }],
    ['2026-05-23', { birthday: '1990-05-23', races: ['2026-05-23'] }], ['2027-05-29', { races: ['2027-05-29'] }], ['2027-05-30', { races: ['2027-05-30'] }], ['2027-05-31', { races: ['2027-05-31'] }], ['2027-05-28', { races: ['2027-05-28'] }], ['2026-11-12', { races: ['2026-11-13', '2026-11-11'] }], ['2026-12-25', { races: ['2026-12-25'] }]];
  const got = await p.evaluate(C => C.map(([d, o]) => { const [y, m, dd] = d.split('-').map(Number), L = window.__q101.holAt(new Date(y, m - 1, dd, 12), { looks: true, care: true, birthday: o.birthday || '', races: (o.races || []).map(date => ({ date })) }); return L ? L.id : ''; }), cases);
  const exp = cases.map(([d, o]) => want(d, 12, o));
  ok(J(got) === J(exp) && J(exp) === J(['diwali', 'memorial-day', 'birthday', 'race-day', 'birthday', 'race-day', '', '', 'memorial-day', 'race-day', 'race-day', 'birthday', '', '', 'memorial-day', 'race-day', '', 'race-day']),
    '101.2: the order, care > birthday > race day > other holidays (Diwali over a birthday; Memorial Day over a birthday and a race; a birthday over Halloween and a race; a race over Halloween, the 4th of July and Christmas); Memorial Day weekend, Saturday to Monday, never a race look (2026 and 2027); the Friday before and the Tuesday after do', { got, exp });
  await x.close();
  // on the screen
  for (const [d, o, look, sp] of [['2026-05-23', { storage: RACES('2026-05-23') }, ''], ['2026-05-25', { storage: RACES('2026-05-25') }, 'memorial-day'], ['2026-05-22', { storage: RACES('2026-05-22') }, 'race-day'],
    ['2026-10-31', { storage: RACES('2026-10-31'), settings: { birthday: '1984-10-31' } }, 'birthday'], ['2026-10-31', { storage: RACES('2026-10-31') }, 'race-day', 'run'], ['2026-11-08', { settings: { birthday: '1984-11-08' } }, 'diwali'], ['2027-07-10', {}, 'tour']]) {
    const y = await openH(at(d), Object.assign({ query: '?sky=sun' }, o)), q = y.p; if (sp) await sport(q, 'run'); await boxReady(q); await sleep(400); const s = await lookIs(q, 'planSky', look, 8000) || await spotOf(q, 'planSky');
    const col = look === 'tour' ? await q.evaluate(() => { const svg = document.querySelector('#planSky>.rwx-fred:not(.rwx-out) svg'); return svg ? (svg.outerHTML.match(/#F7D046/gi) || []).length : 0; }) : null;
    ok(s.look === look && (look ? s.same && s.line === LINES[look] : s.same && s.line === null && s.key === 'wx:sun') && (look !== 'tour' || col > 0), 'order on the screen: ' + d + ' ' + J(o.settings || {}) + (o.storage ? ' a race that day' : '') + (sp ? ' (the run)' : '') + ': ' + (look || 'the weather look') + (look === 'tour' ? ' (fred in the Tour\'s yellow)' : ''), { s, col });
    await y.close(); }
});

section('birthday', async () => {
  for (const [d, b, look] of [['2027-02-28', '1988-02-29', 'birthday'], ['2027-03-01', '1988-02-29', ''], ['2028-02-29', '1988-02-29', 'birthday'], ['2028-02-28', '1988-02-29', ''], ['2026-10-29', '', ''], ['2026-10-29', '1984-10-29', 'birthday'], ['2026-10-28', '1984-10-29', '']]) {
    const x = await openH(at(d), { settings: { birthday: b }, query: '?sky=rain' }), p = x.p; await boxReady(p); await sleep(300); const s = await lookIs(p, 'planSky', look, 6000) || await spotOf(p, 'planSky');
    ok(s.look === look && s.same, '101.4: birthday ' + (b || '(empty)') + ' on ' + d + ': ' + (look ? 'the birthday look ("Happy birthday")' : 'none'), s); await x.close(); }
  // set and cleared in Profile with the page open: the look follows (the Birthday field's own change)
  const x = await openH(at('2026-10-29'), { query: '?sky=rain' }), p = x.p; await boxReady(p);
  await p.evaluate(() => { const i = document.getElementById('pBirthday'); i.value = '1984-10-29'; i.dispatchEvent(new Event('change', { bubbles: true })); });
  const a = await lookIs(p, 'planSky', 'birthday', 6000);
  await p.evaluate(() => { const i = document.getElementById('pBirthday'); i.value = ''; i.dispatchEvent(new Event('change', { bubbles: true })); });
  const b = await lookIs(p, 'planSky', '', 6000);
  ok(!!a && a.same && !!b && b.same && b.key === 'wx:rain', '101.4: a birthday set in Profile with the page open brings the look at once; cleared, the weather look is back', { a, b: b || await spotOf(p, 'planSky') }); await x.close();
});

section('raceday', async () => {
  for (const [d, R, look] of [['2026-11-12', ['2026-11-12'], 'race-day'], ['2026-11-12', ['2026-11-13'], ''], ['2026-11-12', ['2026-11-11', '2026-11-13'], '']]) {
    const x = await openH(at(d), { storage: RACES(...R), query: '?sky=sun' }), p = x.p; await boxReady(p); await sleep(300); const s = await lookIs(p, 'planSky', look, 6000) || await spotOf(p, 'planSky');
    ok(s.look === look && s.same, 'race day: races on ' + R.join(', ') + ', today ' + d + ': ' + (look || 'none'), s); await x.close(); }
  // a race dated today restored with the page open: the look follows
  const x = await openH(at('2026-11-12'), { query: '?sky=sun' }), p = x.p; await boxReady(p);
  const d = await p.evaluate(() => JSON.parse(JSON.stringify(window.__q101.backupData()))); d.races = [race('2026-11-12', 'kqr1')];
  await restore(p, d); await tab(p, 'plan'); const s = await lookIs(p, 'planSky', 'race-day', 6000);
  ok(!!s && s.same, 'race day: a race dated today restored with the page open: the race-day look, no reload', s || await spotOf(p, 'planSky')); await x.close();
  // that race deleted in Races (its detail's Delete, confirmed): the look goes at once, read before Plan is shown again (the Races code's own
  // redraw, renderRaces, asks: no tab change, no settings change)
  const y = await openH(at('2026-11-12'), { storage: RACES('2026-11-12'), query: '?sky=sun' }), q = y.p; await boxReady(q); const a = await lookIs(q, 'planSky', 'race-day', 6000);
  await tab(q, 'races'); await q.click('#raceList [data-race-open="kq20261112"]'); await until(() => q.evaluate(() => { const m = document.querySelector('.rd-modal'); return !!m && !m.hidden; }), 8000);
  await q.click('.rd-modal [data-rd=delete]'); const b = await lookIs(q, 'planSky', '', 6000), gone = await q.evaluate(() => !JSON.parse(localStorage.getItem('bluebird.races.v1') || '[]').some(r => r.date === '2026-11-12'));
  ok(!!a && !!b && b.same && gone, 'race day: the race deleted in Races (the page open, Plan not shown again): the race-day look goes at once', { a: !!a, b: b || await spotOf(q, 'planSky'), gone }); await y.close();
});

section('looks', async () => {
  // a care holiday, a fixed one and the Tour: the box, the card, the run's box and card; the sky the forecast's
  for (const [d, look, sky] of [['2026-11-08', 'diwali', 'rain'], ['2026-10-31', 'halloween', 'snow'], ['2027-07-10', 'tour', 'sun'], ['2026-12-31', 'new-year', 'sun']]) for (const sp of ['ride', 'run']) {
    const x = await openH(at(d), { query: '?sky=' + sky }), p = x.p; if (sp === 'run') await sport(p, 'run'); await boxReady(p); const B = await lookIs(p, 'planSky', look, 6000) || await spotOf(p, 'planSky');
    ok(B.look === look && B.same && B.key === 'wx:hol:' + look && B.sky === sky && B.gsky === sky && B.fred === sky && !!B.layer && B.lineShown && B.line === LINES[look], '101.3: ' + look + ' on the ' + sp + '\'s box: fred in the look (FW.bird of its wear' + (look === 'tour' ? ' and colours' : '') + ', key wx:hol:' + look + '), the sky still the forecast\'s (' + sky + ', its layer), the line "' + LINES[look] + '" shown', B);
    await crunch(p); await sleep(600); const cid = sp === 'run' ? 'runWx' : 'rWeather', K = await lookIs(p, cid, look, 6000) || await spotOf(p, cid);
    ok(K.look === look && K.same && K.key === 'wx:hol:' + look && K.sky === sky && !!K.layer && K.lineShown && K.line === LINES[look] && K.drawn, '101.3: ' + look + ' on the ' + sp + '\'s weather card (#' + cid + '): fred in the look, the sky the forecast\'s (' + sky + '), the line under him', K);
    const F = await freds(p); ok(F.length === 1 && F[0] === cid, '101.3: fred at most once on the page after Crunch (item 100\'s rule)', F);
    await x.close(); }
  // no forecast: the cap's place; a clear night: still
  { const x = await openH(at('2026-12-24'), { forecast: false }), p = x.p; await boxReady(p, 'none'); const B = await lookIs(p, 'planSky', 'winter', 6000) || await spotOf(p, 'planSky');
    ok(B.look === 'winter' && B.same && B.key === 'wx:hol:winter' && !B.sky && B.fred === 'clouds' && B.lineShown && B.line === LINES.winter, '101.3: no forecast: the winter look in the cap\'s place, no sky, its line "' + LINES.winter + '" shown', B); await x.close(); }
  { const x = await openH(at('2027-02-06')), p = x.p; await sheet(p, () => setField(p, '#startTime', '20:00')); await boxReady(p); await sleep(400); const B = await lookIs(p, 'planSky', 'lunar-new-year', 6000) || await spotOf(p, 'planSky');
    ok(B.look === 'lunar-new-year' && B.same && B.key === 'wx:hol:lunar-new-year:n' && B.still === true && !B.sky && B.fred === 'night' && B.lineShown && B.line === LINES['lunar-new-year'], '101.3: a clear night (8 pm): the look, still (as item 98\'s night), no sky, its line "' + LINES['lunar-new-year'] + '" shown', B); await x.close(); }
  // before Crunch fred is in the box only, with the look
  { const x = await openH(at('2026-11-08'), { query: '?sky=sun' }), p = x.p; await boxReady(p); await lookIs(p, 'planSky', 'diwali', 6000); const F = await freds(p);
    ok(J(F) === J(['planSky']), '101.3: before Crunch fred is in the box only (once on screen)', F); await x.close(); }
});

section('line', async () => {
  for (const [d, look] of [['2026-11-08', 'diwali'], ['2027-03-09', 'eid'], ['2026-05-25', 'memorial-day'], ['2026-12-06', 'hanukkah'], ['2027-02-06', 'lunar-new-year'], ['2026-10-31', 'halloween'], ['2027-03-28', 'spring']]) {
    const x = await openH(at(d), { query: '?sky=sun' }), p = x.p; await boxReady(p); const s = await lookIs(p, 'planSky', look, 6000) || await spotOf(p, 'planSky');
    const a = await p.evaluate(() => { const W = document.getElementById('planSky'), H = document.getElementById('planSkyH'), L = document.getElementById('planSkyL'); return { text: W.innerText.replace(/\s+/g, ' ').trim(), l: L ? L.innerText.replace(/\s+/g, ' ').trim() : '', h: H ? H.innerText.trim() : '', tag: H && H.tagName, out: !!H && !W.contains(H) }; });
    const snap = (await p.locator('#planSky').ariaSnapshot()).trim();
    ok(s.line === LINES[look] && s.lineShown && !s.lineInArt && s.artHidden && !s.artText, '101.5: ' + d + ': the line "' + LINES[look] + '" shown beside fred, outside the art; the art aria-hidden with no text of its own', s);
    ok(snap.includes(LINES[look]) && !/img|graphics/.test(snap) && a.text.toLowerCase() === (a.l + ' ' + a.h).toLowerCase(), '101.5: the accessibility tree reads the line in the box (real text, no image); the box\'s words are item 100\'s line and the day\'s line, nothing more (item 76)', { snap, a });
    if (look === 'memorial-day') ok(!/happy/i.test(s.line), '101.5: Memorial Day quiet: "Memorial Day", no "Happy"', s.line);
    await x.close(); }
  // the card's line, read too
  const x = await openH(at('2026-11-08'), { query: '?sky=sun' }), p = x.p; await boxReady(p); await crunch(p); await sleep(600); const K = await lookIs(p, 'rWeather', 'diwali', 6000) || await spotOf(p, 'rWeather');
  const snap = (await p.locator('#rWeather').ariaSnapshot()).trim();
  ok(K.lineShown && !K.lineInArt && snap.includes('Happy Diwali'), '101.5: the card\'s line "Happy Diwali" is real text in the accessibility tree, outside the art', { K, snap: snap.slice(0, 300) }); await x.close();
});

section('midnight', async () => {
  /* the device's clock (Playwright's, installed before the page loads: a timer keeps its elapsed time when the wall clock is set, as a real
     clock or time-zone change, or a laptop asleep, leaves it) */
  const openClock = async (t, o = {}) => { const x = await openH(null, Object.assign({ query: '?sky=sun', settle: 300 }, o)); await x.p.clock.install({ time: new Date(t) }); await reload(x.p); await sleep(800); return x; };
  // the app in front from the afternoon: 16:00 passes (no look), then midnight (Halloween), with no visibilitychange: the timer is armed again after each
  { const x = await openClock('2026-10-30T15:59:30-07:00'), p = x.p; await boxReady(p); const a = await spotOf(p, 'planSky');
    await p.clock.fastForward(60e3); await sleep(800); const b = await spotOf(p, 'planSky'); await p.clock.fastForward('08:00:00'); const c = await lookIs(p, 'planSky', 'halloween', 8000), t = await p.evaluate(() => new Date().toString().slice(0, 24));
    ok(a.look === '' && b.look === '' && !!c && c.same, '101 (date): open at 15:59:30 on Oct 30, the app in front: 16:00 passes (no look), then at midnight Halloween comes (no visibilitychange: the date is read again after each check; ' + t + ')', { a: a.look, b: b.look, c: c || await spotOf(p, 'planSky') }); await x.close(); }
  // the clock set back a day, then forward a day, with the app in front (no visibilitychange): the look follows within a minute
  for (const [t0, t1, l0, l1] of [['2026-10-31T10:00:00-07:00', '2026-10-30T10:00:00-07:00', 'halloween', ''], ['2026-10-30T10:00:00-07:00', '2026-10-31T10:00:00-07:00', '', 'halloween']]) {
    const x = await openClock(t0), p = x.p; await boxReady(p); const a = await lookIs(p, 'planSky', l0, 6000);
    await p.clock.setSystemTime(new Date(t1)); await p.clock.runFor(65e3); const b = await lookIs(p, 'planSky', l1, 6000), t = await p.evaluate(() => new Date().toString().slice(0, 24));
    ok(!!a && !!b && b.same, '101 (date): the device clock set from ' + t0.slice(0, 10) + ' to ' + t1.slice(0, 10) + ' with the app in front: within a minute ' + (l1 || 'the weather look') + ', its line ' + (l1 ? '"' + LINES[l1] + '"' : 'gone') + ' (' + t + ')', { a: !!a, b: b || await spotOf(p, 'planSky') }); await x.close(); }
  // the date is the device's today, not the planned ride's: a ride planned for Halloween or Diwali on Oct 30 shows no look; one planned
  // for Nov 2 on Halloween shows Halloween (in the box, back in front, and on the card after Crunch)
  { const x = await openH(at('2026-10-30'), { query: '?sky=sun' }), p = x.p; await boxReady(p); const R = [];
    for (const d of ['2026-10-31', '2026-11-08']) { await sheet(p, () => setField(p, '#wxDate', d)); await boxReady(p).catch(() => null); await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await sleep(1500); R.push([d, await p.evaluate(() => document.getElementById('wxDate').value), await spotOf(p, 'planSky')]); }
    await crunch(p); await sleep(700); const K = await spotOf(p, 'rWeather');
    ok(R.every(([d, v, s]) => v === d && !!s && s.look === '' && s.line === null) && K.look === '' && K.line === null, '101 (the date decision): Oct 30 with the ride planned for Halloween, then for Diwali (Nov 8): no look, no line, in the box (back in front too) and on the card after Crunch', { R: R.map(([d, v, s]) => [d, v, s && s.look, s && s.line]), K: [K.look, K.line] }); await x.close(); }
  { const x = await openH(at('2026-10-31'), { query: '?sky=sun' }), p = x.p; await boxReady(p); await sheet(p, () => setField(p, '#wxDate', '2026-11-02')); await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await sleep(1500);
    const v = await p.evaluate(() => document.getElementById('wxDate').value), B = await lookIs(p, 'planSky', 'halloween', 6000) || await spotOf(p, 'planSky'); await crunch(p); await sleep(700); const K = await lookIs(p, 'rWeather', 'halloween', 6000) || await spotOf(p, 'rWeather');
    ok(v === '2026-11-02' && B.look === 'halloween' && B.line === LINES.halloween && K.look === 'halloween' && K.line === LINES.halloween, '101 (the date decision): Halloween with the ride planned for Nov 2: Halloween in the box and on the card (today\'s look)', { v, B: [B.look, B.line], K: [K.look, K.line] }); await x.close(); }
  // the app open over midnight (Oct 30 to Halloween): the look comes with no reload and no tap, in the box, and on the card after Crunch
  { const x = await openH('2026-10-30T23:59:40-07:00', { query: '?sky=sun', settle: 300 }), p = x.p; await boxReady(p); const a = await spotOf(p, 'planSky');
    await p.evaluate(() => { window.__q101svg = document.querySelector('#planSky>.rwx-fred:not(.rwx-out) svg'); });
    await crunch(p); await sleep(300); const c0 = await spotOf(p, 'rWeather');
    const b = await lookIs(p, 'rWeather', 'halloween', 30000), B = await spotOf(p, 'planSky'), t = await p.evaluate(() => new Date().toTimeString().slice(0, 8));
    ok(a.look === '' && c0.look === '' && !!b && b.same && b.key === 'wx:hol:halloween' && B.look === 'halloween', '101 (date): open at 23:59:40 on Oct 30: the weather look, then at midnight Halloween on the card and in the box (no reload, no tap; ' + t + ')', { a: a.look, c0: c0.look, b: b || await spotOf(p, 'rWeather'), B: B.look });
    await x.close(); }
  // the run (graphite) open over midnight: the run's card (#runWx) dressed at midnight too, with no reload and no tap
  { const x = await openH('2026-10-30T23:59:40-07:00', { query: '?sky=sun', settle: 300, settings: { sport: 'run' } }), p = x.p; await boxReady(p).catch(() => null); await crunch(p); await sleep(300); const c0 = await spotOf(p, 'runWx');
    const b = await lookIs(p, 'runWx', 'halloween', 30000), t = await p.evaluate(() => new Date().toTimeString().slice(0, 8)), run = await p.evaluate(() => document.documentElement.classList.contains('run-theme'));
    ok(run && !!c0 && c0.look === '' && c0.line === null && !!b && b.same && b.key === 'wx:hol:halloween' && b.lineShown, '101 (date): the run open at 23:59:40 on Oct 30, after Crunch: the run\'s card in the weather look, then at midnight Halloween with its line (no reload, no tap; ' + t + ')', { c0: c0 && [c0.look, c0.line], b: b || await spotOf(p, 'runWx') });
    await x.close(); }
  // Hanukkah's eve at 16:00 with the app open
  { const x = await openH('2026-12-04T15:59:45-08:00', { query: '?sky=snow', settle: 300 }), p = x.p; await boxReady(p); const a = await spotOf(p, 'planSky'); const b = await lookIs(p, 'planSky', 'hanukkah', 30000);
    ok(a.look === '' && !!b && b.same, '101.1: Dec 4 2026, 15:59:45, the app open: no look, then Hanukkah at 16:00 (its eve)', { a: a.look, b: b || await spotOf(p, 'planSky') }); await x.close(); }
  /* review round 5: the box changed in place from one look to another (holLine's own update: the same #planSkyH, its words the new day's;
     every check above went between a look and none, which builds the line anew, so a line keeping the old day's words passed): the
     birthday then Halloween at midnight, the winter holidays then Hanukkah at 16:00 (Dec 24 2027), the Tour then the 4th of July back in
     front the next day (2027) */
  for (const [t0, o, l0, l1, step, what] of [['2026-10-30T23:59:40-07:00', { settings: { birthday: '1984-10-30' } }, 'birthday', 'halloween', null, 'the birthday (Oct 30) open at 23:59:40, Halloween at midnight'],
    ['2027-12-24T15:59:45-08:00', {}, 'winter', 'hanukkah', null, 'Dec 24 2027 open at 15:59:45, the winter holidays then Hanukkah at 16:00 (its eve)'],
    [at('2027-07-03'), {}, 'tour', 'july-4', p => shiftDays(p, 1), 'Jul 3 2027 (the Tour), back in front the next day, the 4th of July']]) {
    const x = await openH(t0, Object.assign({ query: '?sky=sun', settle: 300 }, o)), p = x.p; await boxReady(p); const a = await lookIs(p, 'planSky', l0, 6000), tg = await tagH(p);
    if (step) await step(p); const b = await lookIs(p, 'planSky', l1, 30000), same = await sameH(p), aria = await p.locator('#planSky').ariaSnapshot().catch(() => '');
    ok(!!a && a.same && tg && !!b && b.same && same && aria.includes(LINES[l1]) && !aria.includes(LINES[l0]), 'review round 5: the box changed in place, ' + what + ': the same line (#planSkyH) now "' + LINES[l1] + '", not "' + LINES[l0] + '" (shown or read), fred drawn in the new look', { a: a && [a.look, a.line, a.same], tg, b: b || await spotOf(p, 'planSky'), same, aria });
    await x.close(); }
  // back in front on a new day; the same day back in front, Journal and back: fred kept (the same svg)
  { const x = await openH(at('2026-10-30'), { query: '?sky=sun' }), p = x.p; await boxReady(p); await p.evaluate(() => { window.__q101svg = document.querySelector('#planSky>.rwx-fred:not(.rwx-out) svg'); });
    await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await tab(p, 'journal'); await tab(p, 'plan'); await sleep(600);
    const same = await p.evaluate(() => document.querySelector('#planSky>.rwx-fred:not(.rwx-out) svg') === window.__q101svg);
    ok(same, '101.3: the same day, back in front and Journal and back: fred kept (the same drawing: he is drawn again only when the look changes)', same);
    await shiftDays(p, 1); const b = await lookIs(p, 'planSky', 'halloween', 8000);
    ok(!!b && b.same && await p.evaluate(() => document.querySelector('#planSky>.rwx-fred:not(.rwx-out) svg') !== window.__q101svg), '101 (date): back in front on a new day (Halloween): the look comes, fred drawn again', b || await spotOf(p, 'planSky'));
    await shiftDays(p, 1); const c = await lookIs(p, 'planSky', '', 8000);
    ok(!!c && c.same && /^wx:[a-z]+$/.test(c.key), '101 (date): back in front the day after: the weather look again (' + (c && c.key) + ': the new day\'s ride, its forecast or the cap)', c || await spotOf(p, 'planSky')); await x.close(); }
});

section('switch', async () => {
  const x = await openH(at('2026-11-08'), { query: '?sky=sun' }), p = x.p; await boxReady(p); await lookIs(p, 'planSky', 'diwali', 6000); await toSettings(p);
  const s = await p.evaluate(() => { const g = document.querySelector('#view-profile .sg-fw'), row = id => { const b = document.getElementById(id); return b && { in: g.contains(b), pressed: b.getAttribute('aria-pressed'), on: b.classList.contains('on'), label: b.querySelector('.prow-l').textContent, h: b.getBoundingClientRect().height }; };
    const R = [...g.querySelectorAll('.prow')].map(r => r.dataset.prow), st = JSON.parse(localStorage.getItem('bluebird.settings.v2') || '{}'), Q = window.__q101;
    return { looks: row('prowBtn-holidaylooks'), care: row('prowBtn-holidaycare'), rows: R, stored: ['holidayLooks', 'holidayCare'].filter(k => k in st || k in Q.settings), def: ['holidayLooks', 'holidayCare'].filter(k => k in Q.DEFAULT_SETTINGS) }; });
  ok(s.looks && s.looks.in && s.looks.label === 'Holiday looks' && s.looks.pressed === 'true' && s.looks.on && s.looks.h >= 44, '101.6: Settings › fred world › "Holiday looks", on, 44 px', s.looks);
  ok(s.care && s.care.in && s.care.label === 'Cultural and religious holidays' && s.care.pressed === 'true' && s.care.on && s.care.h >= 44, '101.6: Settings › fred world › "Cultural and religious holidays", on, 44 px', s.care);
  ok(J(s.rows.slice(-4)) === J(['crewshow', 'crewnames', 'holidaylooks', 'holidaycare']), '101.6: after item 100\'s two rows (Show the crew, Show their names)', s.rows);
  ok(!s.stored.length && !s.def.length, '101.6: neither is stored, nor in DEFAULT_SETTINGS, until tapped', s);
  // Cultural and religious off on Diwali: the weather look; on Memorial Day it stays
  await p.click('#prowBtn-holidaycare'); await settle(p, 150); const w1 = await swOf(p), st1 = await p.evaluate(() => JSON.parse(localStorage.getItem('bluebird.settings.v2'))); await tab(p, 'plan'); const a = await lookIs(p, 'planSky', '', 6000);
  ok(st1.holidayCare === false && !('holidayLooks' in st1) && w1.holidaycare === 'false off' && !!a && a.same && a.key === 'wx:sun', '101.6: Cultural and religious holidays tapped off on Diwali: stored (holidayCare false, holidayLooks still not stored), the switch off, the weather look (no Diwali)', { st: [st1.holidayLooks, st1.holidayCare], w1, a: a || await spotOf(p, 'planSky') });
  await reload(p); await boxReady(p); await sleep(400); const r = await spotOf(p, 'planSky'); await toSettings(p); const w2 = await swOf(p);
  ok(r.look === '' && w2.holidaycare === 'false off' && w2.holidaylooks === 'true on', 'switch: a reload keeps it (no Diwali, the switch off)', { r: r.look, w2 });
  await p.click('#prowBtn-holidaycare'); await settle(p, 150); await tab(p, 'plan'); const b = await lookIs(p, 'planSky', 'diwali', 6000);
  ok(!!b && b.same, 'switch: on again: Diwali is back', b || await spotOf(p, 'planSky'));
  // Holiday looks off: no look at all
  await toSettings(p); await p.click('#prowBtn-holidaylooks'); await settle(p, 150); const st2 = await p.evaluate(() => JSON.parse(localStorage.getItem('bluebird.settings.v2'))); await tab(p, 'plan'); const c = await lookIs(p, 'planSky', '', 6000);
  ok(st2.holidayLooks === false && !!c && c.same, '101.6: Holiday looks tapped off: stored false, no look (the weather look)', { st: st2.holidayLooks, c: c || await spotOf(p, 'planSky') }); await x.close();
  /* review round 5: Dec 25 2027 (Hanukkah's first day, in the winter holidays), Cultural and religious holidays tapped off then on with the
     page open: the box changed in place (the same #planSkyH) to the winter look, "Happy holidays" (no "Happy Hanukkah" left there, shown
     or read), then Hanukkah again */
  { const y = await openH(at('2027-12-25'), { query: '?sky=sun' }), q = y.p; await boxReady(q); const a0 = await lookIs(q, 'planSky', 'hanukkah', 6000), tg = await tagH(q);
    await toSettings(q); await q.click('#prowBtn-holidaycare'); await settle(q, 150); await tab(q, 'plan'); const b0 = await lookIs(q, 'planSky', 'winter', 6000), sb = await sameH(q), ab = await q.locator('#planSky').ariaSnapshot().catch(() => '');
    await toSettings(q); await q.click('#prowBtn-holidaycare'); await settle(q, 150); await tab(q, 'plan'); const c0 = await lookIs(q, 'planSky', 'hanukkah', 6000), sc = await sameH(q);
    ok(!!a0 && a0.same && tg && !!b0 && b0.same && sb && ab.includes(LINES.winter) && !/Hanukkah/.test(ab) && !!c0 && c0.same && sc, 'review round 5: Dec 25 2027, Cultural and religious holidays tapped off then on with the page open: the box in place (the same line) the winter look, "Happy holidays" (no "Happy Hanukkah" left, shown or read), then Hanukkah again, fred drawn in each', { a: a0 && [a0.look, a0.line], tg, b: b0 || await spotOf(q, 'planSky'), sb, ab, c: c0 || await spotOf(q, 'planSky'), sc });
    await y.close(); }
  for (const [d, o, look, what] of [['2026-10-31', { settings: { holidayLooks: false } }, '', 'Halloween'], ['2026-10-29', { settings: { holidayLooks: false, birthday: '1984-10-29' } }, '', 'the birthday'], ['2026-11-12', { settings: { holidayLooks: false }, storage: RACES('2026-11-12') }, '', 'a race day'],
    ['2026-05-25', { settings: { holidayCare: false } }, 'memorial-day', 'Memorial Day (civic, not cultural or religious)'], ['2026-12-06', { settings: { holidayCare: false } }, '', 'Hanukkah'], ['2027-02-06', { settings: { holidayCare: false } }, '', 'Lunar New Year'], ['2027-03-09', { settings: { holidayCare: false } }, '', 'Eid'],
    ['2026-10-29', { settings: { holidayCare: false, birthday: '1984-10-29' } }, 'birthday', 'the birthday'], ['2026-12-24', { settings: { holidayCare: false } }, 'winter', 'the winter holidays'],
    ['2027-03-28', { settings: { holidayCare: false } }, 'spring', 'Easter Sunday (the spring look, "Happy spring": no faith greeted)'], ['2027-03-27', { settings: { holidayCare: false } }, 'spring', 'Easter Saturday ("Happy spring")']]) {
    const y = await openH(at(d), Object.assign({ query: '?sky=sun' }, o)), q = y.p; await boxReady(q); await sleep(400); const s2 = await lookIs(q, 'planSky', look, 6000) || await spotOf(q, 'planSky');
    ok(s2.look === look && s2.same && (look ? s2.lineShown && s2.line === LINES[look] : s2.line === null), '101.6: ' + (o.settings.holidayLooks === false ? 'Holiday looks off' : 'Cultural and religious holidays off') + ', ' + what + ': ' + (look ? look + ', its line "' + LINES[look] + '"' : 'no look, no line'), s2); await y.close(); }
  // the decision (privacy): holidayCare stays out of Copy for troubleshooting (DBG_DROP_SET), as item 99's rider; holidayLooks goes in
  { const y = await openH(at('2026-11-08'), { settings: { holidayCare: false, holidayLooks: false } }), d = await y.p.evaluate(() => window.__q101.dbgDump()); await y.close();
    const j = JSON.parse((/```json\n([\s\S]*?)\n```/.exec(d) || [])[1] || '{}');
    ok(!!j.settings && !('holidayCare' in j.settings) && !/holidayCare/.test(d) && j.settings.holidayLooks === false && Object.keys(j.settings).length > 10, 'the decision: Copy for troubleshooting leaves holidayCare out (DBG_DROP_SET: no key, no mention; it says something of the rider\'s beliefs), holidayLooks in', { keys: j.settings && Object.keys(j.settings).length, care: j.settings && j.settings.holidayCare, looks: j.settings && j.settings.holidayLooks }); }
  /* review round 3: its screen text too (as item 99's rider strip). After Crunch, "What Results shows" is the same with the look as without
     it (Holiday looks off; on Hanukkah Cultural and religious holidays off): no day's line (with the copy's date it gives the birthday, a race
     today, or the care switch by being there or not) and no text of fred's art (the race-day bib "26"); the birthday at 320 px too, where
     item 98's cut hides the line on screen but the copy is laid out at 390 px */
  { const part = d => (/## What Results shows\n([\s\S]*?)\n## Under the hood/.exec(d) || [])[1] || null;
    const copy = async (d, o, w) => { const y = await openH(at(d), Object.assign({ query: '?sky=sun', width: w, height: 844 }, o)); await crunch(y.p); await sleep(600);
      const r = await y.p.evaluate(() => ({ t: window.__q101.dbgDump(), look: (document.getElementById('rWeather') || { dataset: {} }).dataset.look || '' })); await y.close(); return { t: part(r.t), look: r.look }; };
    const bd = { birthday: '1984-11-12' };
    for (const [what, d, o, off, look, w] of [['the birthday', '2026-11-12', { settings: bd }, { settings: Object.assign({ holidayLooks: false }, bd) }, 'birthday', 390], ['the birthday at 320 px', '2026-11-12', { settings: bd }, { settings: Object.assign({ holidayLooks: false }, bd) }, 'birthday', 320],
      ['a race today', '2026-11-13', { storage: RACES('2026-11-13') }, { storage: RACES('2026-11-13'), settings: { holidayLooks: false } }, 'race-day', 390], ['Hanukkah, Cultural and religious holidays on against off', '2026-12-06', {}, { settings: { holidayCare: false } }, 'hanukkah', 390]]) {
      const a = await copy(d, o, w), b = await copy(d, off, w), lines = Object.values(LINES).filter(l => l !== 'Race day' && a.t && a.t.includes(l));
      ok(a.look === look && !b.look && !!a.t && a.t === b.t && !lines.length && !/^\s*26\s*$/m.test(a.t), 'privacy: Copy for troubleshooting after Crunch, ' + what + ' (' + w + ' px): "What Results shows" the same with the look as without it (no line naming the day, no text from the art)', { looks: [a.look, b.look], lines, diff: a.t && b.t ? a.t.split('\n').filter(x => !b.t.split('\n').includes(x)).concat(b.t.split('\n').filter(x => !a.t.split('\n').includes(x)).map(x => '-' + x)).slice(0, 6) : [a.t, b.t] }); } }
});

section('sync', async () => {
  const be = new Backend(), WHO = { uid: 'u1', email: 'u1@example.com', displayName: 'Test u1' };
  const signedIn = () => ({ '__mock_user': WHO, '__mock_auth': 'u1', 'bluebird.owner.v1': { uid: 'u1', name: WHO.displayName, email: WHO.email, photo: '', signedIn: true } });
  const synced = label => openH(at('2026-11-08'), { file: SYNCED, settle: 1200, storage: signedIn(), query: '?sky=sun', route: be.handler(label) });
  const doc = () => be.fs.get('users/u1') || {};
  const A = await synced('A'), B = await synced('B');
  for (const x of [A, B]) await until(() => x.p.evaluate(() => { const o = JSON.parse(localStorage.getItem('bluebird.synccursor.v1') || 'null'); return !!(o && o.full); }), 20000);
  await until(() => doc().settings, 15000);
  const nudge = async (cond, ms = 45000) => { const t = Date.now(); while (Date.now() - t < ms) { for (const x of [A, B]) await x.p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await sleep(1500); const v = await cond().catch(() => null); if (v) return v; } return null; };
  await boxReady(B.p); const b0 = await lookIs(B.p, 'planSky', 'diwali', 8000);
  await toSettings(A.p); await A.p.click('#prowBtn-holidaylooks'); await settle(A.p, 200);
  const up = await until(() => (doc().settings || {}).holidayLooks === false, 20000), at1 = doc().settingsAt || {};
  ok(!!b0 && !!up && typeof at1.holidayLooks === 'number' && !('holidayCare' in (doc().settings || {})), 'sync: A\'s Holiday looks off reaches the cloud as its own key (settings.holidayLooks, its own settingsAt stamp; holidayCare untouched, not stored)', { s: doc().settings && doc().settings.holidayLooks, at: Object.keys(at1) });
  const got = await nudge(() => B.p.evaluate(() => window.__q101.settings.holidayLooks === false)); await sleep(600); const b1 = await lookIs(B.p, 'planSky', '', 6000);
  ok(!!got && !!b1 && b1.same, 'QA: on B (on Plan) Diwali goes as soon as A\'s Holiday looks off arrives (the weather look)', b1 || await spotOf(B.p, 'planSky'));
  // B: Holiday looks on again and Cultural and religious off: both reach A
  await toSettings(B.p); { const w = await swOf(B.p); ok(w.holidaylooks === 'false off', 'sync: B\'s switch shows A\'s off', w); }
  await B.p.click('#prowBtn-holidaylooks'); await settle(B.p, 200); await B.p.click('#prowBtn-holidaycare'); await settle(B.p, 200);
  const up2 = await until(() => { const s = doc().settings || {}; return s.holidayLooks === true && s.holidayCare === false; }, 20000), at2 = doc().settingsAt || {};
  ok(!!up2 && typeof at2.holidayCare === 'number', 'sync: B\'s two taps reach the cloud, each its own key (holidayLooks true, holidayCare false, a stamp each)', { s: doc().settings, at: Object.keys(at2) });
  await tab(A.p, 'plan'); const gotA = await nudge(() => A.p.evaluate(() => window.__q101.settings.holidayLooks === true && window.__q101.settings.holidayCare === false)); await toSettings(A.p); const wA = await swOf(A.p); await tab(A.p, 'plan'); const a1 = await spotOf(A.p, 'planSky');
  ok(!!gotA && wA.holidaylooks === 'true on' && wA.holidaycare === 'false off' && a1.look === '', 'QA: A gets both (its switches shown: Holiday looks on, Cultural and religious off) and still no Diwali', { wA, a1: a1.look });
  await A.close(); await B.close();
});

async function restore(p, d) {
  await toSettings(p); await p.click('#prowBtn-backup'); await until(() => p.evaluate(() => document.getElementById('setSheet').classList.contains('open')));
  await p.setInputFiles('#backupFile', { name: 'fred-backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(d)) });
  await until(() => p.evaluate(() => { const t = document.getElementById('toast'); return !!t && /Restored/.test(t.textContent); }), 10000); await settle(p, 300);
  if (await p.evaluate(() => document.getElementById('setSheet').classList.contains('open'))) { await p.click('#setSheetDone'); await settle(p, 150); }
}
section('backup', async () => {
  for (const k of ['holidayLooks', 'holidayCare']) {
    const s = await openH(at('2026-11-08'), { settings: { [k]: false } }), e = await s.p.evaluate(() => JSON.parse(JSON.stringify(window.__q101.backupData()))); await s.close();
    ok(e.settings && e.settings[k] === false, 'backup: a backup made with ' + k + ' off carries it', e.settings && e.settings[k]);
    const u = await openH(at('2026-11-08'), { query: '?sky=sun' }), q = u.p; await boxReady(q); const a = await lookIs(q, 'planSky', 'diwali', 6000); await restore(q, e); await tab(q, 'plan');
    const b = await lookIs(q, 'planSky', '', 6000), st = await q.evaluate(k => ({ s: window.__q101.settings[k], ls: JSON.parse(localStorage.getItem('bluebird.settings.v2'))[k] }), k); await toSettings(q); const w = await swOf(q);
    ok(!!a && !!b && st.s === false && st.ls === false && w[k.toLowerCase()] === 'false off', 'backup: restored on a device with it on (Diwali shown): ' + k + ' off, stored, its switch off, no Diwali', { st, w, b: b || await spotOf(q, 'planSky') });
    // a backup without the switches keeps this device's (off stays off)
    const old = JSON.parse(JSON.stringify(e)); delete old.settings.holidayLooks; delete old.settings.holidayCare; await restore(q, old); await tab(q, 'plan'); await sleep(400);
    const c = await spotOf(q, 'planSky'), st2 = await q.evaluate(k => ({ s: window.__q101.settings[k], ls: JSON.parse(localStorage.getItem('bluebird.settings.v2'))[k] }), k);
    ok(c.look === '' && st2.s === false && st2.ls === false, 'backup: one without the switches keeps this device\'s (' + k + ' off stays off, as item 100\'s crew switches)', { st2, c: c.look });
    await u.close(); }
  // an old backup on a fresh device: nothing stored, the look shows
  const s = await openH(at('2026-11-08')), e = await s.p.evaluate(() => JSON.parse(JSON.stringify(window.__q101.backupData()))); await s.close(); delete e.settings.holidayLooks; delete e.settings.holidayCare;
  const u = await openH(at('2026-11-08'), { query: '?sky=sun' }), q = u.p; await boxReady(q); await restore(q, e); await tab(q, 'plan'); const c = await lookIs(q, 'planSky', 'diwali', 6000), st = await q.evaluate(() => JSON.parse(localStorage.getItem('bluebird.settings.v2')));
  ok(!!c && !('holidayLooks' in st) && !('holidayCare' in st), 'backup: an old backup on a device that never changed them: nothing stored, Diwali still shows', { st: [st.holidayLooks, st.holidayCare], c: !!c }); await u.close();
});

section('media', async () => {
  const x = await openH(at('2026-11-08'), { query: '?sky=sun', dpr: 2 }), p = x.p; await boxReady(p); await lookIs(p, 'planSky', 'diwali', 6000);
  const look = () => p.evaluate(() => { const W = document.getElementById('planSky'), d = s => { const e = document.querySelector(s); return e ? getComputedStyle(e).display : 'gone'; }, L = document.getElementById('planSkyL'), H = document.getElementById('planSkyH');
    const pad = ['paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth'].reduce((n, k) => n + parseFloat(getComputedStyle(W)[k]), 0), hs = getComputedStyle(H);
    return { h: +W.getBoundingClientRect().height.toFixed(1), lines: +(L.getBoundingClientRect().height + H.getBoundingClientRect().height + parseFloat(hs.marginTop) + parseFloat(hs.marginBottom)).toFixed(1), pad, box: d('#planSky'), edge: getComputedStyle(W).borderTopWidth + ' ' + getComputedStyle(W).borderTopStyle,
      fred: d('#planSky>.rwx-fred'), svg: d('#planSky>.rwx-fred>svg'), scene: d('#planSky>.rwx-scene'), line: hs.display, vis: hs.visibility, shadow: hs.textShadow, color: hs.color, bg: getComputedStyle(W).backgroundColor, fca: hs.forcedColorAdjust }; });
  await p.emulateMedia({ media: 'print' }); const pr = await look(); await p.emulateMedia({ media: 'screen' });
  ok(pr.box !== 'none' && pr.line !== 'none' && pr.vis === 'visible' && pr.fred === 'none' && pr.scene === 'none' && pr.shadow === 'none', 'print: the art hidden (fred, the sky), the line kept, without the feather', pr);
  ok(pr.h <= pr.lines + pr.pad + 2, 'print: the box the two lines\' height and its padding (' + pr.h + ' px; no height kept for fred)', pr);
  for (const cs of ['light', 'dark']) { await p.emulateMedia({ forcedColors: 'active', colorScheme: cs }); const fc = await look();
    ok(fc.box !== 'none' && / solid$/.test(fc.edge) && parseFloat(fc.edge) >= 1 && (fc.fred === 'none' || fc.svg === 'none') && fc.scene === 'none' && fc.line !== 'none' && fc.vis === 'visible' && fc.color !== fc.bg && fc.fca !== 'none', 'forced colours (' + cs + '): the art hidden, the box\'s edge kept, the line shown in the system\'s colours (' + fc.color + ' on ' + fc.bg + ')', fc); }
  await p.emulateMedia({ forcedColors: 'none' });
  await crunch(p); await sleep(600); await lookIs(p, 'rWeather', 'diwali', 6000);
  const card = () => p.evaluate(() => { const W = document.getElementById('rWeather'), H = W.querySelector('.rwx-hol'), f = W.querySelector('.rwx-fred'), q = document.createElement('span'); q.style.color = 'CanvasText'; W.append(q); const ct = getComputedStyle(q).color; q.remove();
    return { line: H ? getComputedStyle(H).display : 'gone', fred: f ? getComputedStyle(f).display : 'gone', svg: f && f.querySelector('svg') ? getComputedStyle(f.querySelector('svg')).display : 'gone', shadow: H ? getComputedStyle(H).textShadow : null, color: H ? getComputedStyle(H).color : null, fca: H ? getComputedStyle(H).forcedColorAdjust : null, ct, bg: getComputedStyle(W).backgroundColor }; });
  await p.emulateMedia({ media: 'print' }); const cp = await card(); await p.emulateMedia({ media: 'screen' });
  ok(cp.line !== 'none' && cp.fred === 'none' && cp.shadow === 'none', 'print: on the card fred hidden, the line kept, without the feather', cp);
  /* the card's line on paper: a real print runs no script between the screen and the paper, so the screen's fit (--hol-up, --hol-w,
     --hol-dn, inline) is what prints; frozen here (copied onto a print rule the page's refit cannot change), then printed: the line under
     the reading, meeting no word of it, with no negative margin, no padding and no narrowed width */
  const fit = await p.evaluate(() => { const H = document.querySelector('#rWeather .rwx-hol'), S = document.querySelector('#rWeather .rwx-sub'), v = ['--hol-up', '--hol-w', '--hol-dn'].map(k => [k, H.style.getPropertyValue(k)]), b = S.style.getPropertyValue('--hol-band') || '24px', s = document.createElement('style');
    s.textContent = '@media print{ #rWeather .rwx-hol{' + v.map(([k, x]) => k + ':' + (x || 'initial') + '!important').join(';') + '} #rWeather .rwx-sub{--hol-band:' + b + '!important} }'; document.head.append(s); return Object.assign(Object.fromEntries(v), { '--hol-band': b }); });
  await p.emulateMedia({ media: 'print' }); await sleep(300);
  const pf = await p.evaluate(() => { const W = document.getElementById('rWeather'), H = W.querySelector('.rwx-hol'), m = W.querySelector('.rwx-main'), s = getComputedStyle(H);
    const rs = n => { const g = document.createRange(); g.selectNodeContents(n); return [...g.getClientRects()].filter(q => q.width > 1.5); }, T = rs(H), O = []; const tw = document.createTreeWalker(m, NodeFilter.SHOW_TEXT); let n; while ((n = tw.nextNode())) O.push(...rs(n).map(r => ({ r, t: n.data.trim() })));
    const hits = []; T.forEach(a => O.forEach(({ r: b, t }) => { if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0) hits.push(t); }));
    return { band: getComputedStyle(W.querySelector('.rwx-sub')).paddingTop, marginTop: s.marginTop, paddingBottom: s.paddingBottom, paddingRight: s.paddingRight, maxWidth: s.maxWidth, top: T.length ? Math.min(...T.map(q => q.top)) : null, readingBottom: Math.max(...O.map(o => o.r.bottom)), hits }; });
  await p.emulateMedia({ media: 'screen' });
  ok(!!fit['--hol-up'] && pf.top !== null && !pf.hits.length && pf.top >= pf.readingBottom && parseFloat(pf.marginTop) >= 0 && parseFloat(pf.paddingBottom) === 0 && parseFloat(pf.paddingRight) === 0 && pf.maxWidth === 'none' && pf.band === '0px', 'print: the card\'s line under the reading (the screen\'s fit ' + JSON.stringify(fit) + ' frozen: no negative margin, no padding, no narrowed width, no band over the sub-line), meeting no word of it', pf);
  /* the card's line in the system's colours, light and dark (review round 3: its own colour kept, near-black in a white feather on the
     dark palette, passed when only its display was read): forced-color-adjust not none, no feather, CanvasText (a probe span's, as the
     system gives it), not the card's background */
  for (const cs of ['light', 'dark']) { await p.emulateMedia({ forcedColors: 'active', colorScheme: cs }); const cf = await card();
    ok(cf.line !== 'none' && (cf.fred === 'none' || cf.svg === 'none') && cf.fca !== 'none' && cf.shadow === 'none' && cf.color === cf.ct && cf.color !== cf.bg, 'forced colours (' + cs + '): on the card the art hidden, the line shown in the system text colour (' + cf.color + ' on ' + cf.bg + ', CanvasText ' + cf.ct + ', no feather)', cf); }
  await p.emulateMedia({ forcedColors: 'none' });
  await x.close();
});

// item 100's fit, its line (copied from q100): rows inside the box, beside fred clear of him, no word over two rows, none empty or short, no dot first
const fitOf = p => p.evaluate(() => { const W = document.getElementById('planSky'), Wr = W.getBoundingClientRect(), L = document.getElementById('planSkyL'), f = W.querySelector(':scope>.rwx-fred').getBoundingClientRect(), rg = document.createRange(); rg.selectNodeContents(L);
  const T = [...rg.getClientRects()].filter(r => r.width > .5), bodyL = f.left + f.width * .12, beside = T.filter(r => (r.top + r.bottom) / 2 < f.bottom), right = Math.max(...beside.map(r => r.right));
  const split = [], U = []; const tw = document.createTreeWalker(L, NodeFilter.SHOW_TEXT); let n; while ((n = tw.nextNode())) { const re = /[^ \t\n]+/g; let m; while ((m = re.exec(n.data))) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const Q = [...r.getClientRects()].filter(q => q.width > .5);
    if (new Set(Q.map(q => Math.round(q.top))).size > 1) split.push(m[0]); if (Q.length) U.push({ w: m[0], l: Math.min(...Q.map(q => q.left)), r: Math.max(...Q.map(q => q.right)), t: Math.min(...Q.map(q => q.top)), b: Math.max(...Q.map(q => q.bottom)) }); } }
  const R = []; U.slice().sort((a, b) => a.t - b.t).forEach(u => { const r = R.find(r => Math.min(r.b, u.b) - Math.max(r.t, u.t) > .5 * Math.min(r.b - r.t, u.b - u.t)); if (r) { r.u.push(u); r.t = Math.min(r.t, u.t); r.b = Math.max(r.b, u.b); } else R.push({ t: u.t, b: u.b, u: [u] }); });
  R.sort((a, b) => a.t - b.t).forEach(r => r.u.sort((a, b) => a.l - b.l)); const fl = getComputedStyle(L, '::before'), Lr = L.getBoundingClientRect(), roomL = Lr.right - parseFloat(getComputedStyle(L).paddingRight) - parseFloat(fl.width), roomB = Lr.top + parseFloat(fl.height), sp = parseFloat(getComputedStyle(L).fontSize);
  const short = R.slice(0, -1).map((r, k) => ({ r, nx: R[k + 1].u[0] })).filter(({ r, nx }) => r.t < roomB - .5 && nx.r - nx.l + .4 * sp < roomL - r.u[r.u.length - 1].r).map(({ r, nx }) => r.u.map(u => u.w).join(' ') + ' | ' + nx.w);
  const band = R.slice(1).filter((r, k) => R[k].t < roomB - .5 && r.t - R[k].b > sp && r.u[0].r - r.u[0].l < roomL - Lr.left).length;
  return { rows: R.map(r => r.u.map(u => u.w).join(' ')), band, dot: R.filter(r => /^\s*·/.test(r.u[0].w)).length, short, inside: T.every(r => r.left >= Wr.left && r.right <= Wr.right && r.top >= Wr.top && r.bottom <= Wr.bottom), clear: right <= bodyL + .5, split, fred: f.bottom <= Wr.bottom && f.top >= Wr.top && f.right <= Wr.right, cut: L.scrollWidth > L.clientWidth + 1 }; });
// the day's line: its rows inside the box, those beside fred clear of his body, no word over two rows, nothing cut
const holFit = p => p.evaluate(() => { const W = document.getElementById('planSky'), Wr = W.getBoundingClientRect(), H = document.getElementById('planSkyH'), f = W.querySelector(':scope>.rwx-fred').getBoundingClientRect(), bodyL = f.left + f.width * .12, rg = document.createRange(); rg.selectNodeContents(document.createTreeWalker(H, NodeFilter.SHOW_TEXT).nextNode()); /* (the words' rects: not the piece's own box) */
  const T = [...rg.getClientRects()].filter(r => r.width > .5), beside = T.filter(r => (r.top + r.bottom) / 2 < f.bottom), split = []; const tw = document.createTreeWalker(H, NodeFilter.SHOW_TEXT); let n;
  while ((n = tw.nextNode())) { const re = /[^ \t\n]+/g; let m; while ((m = re.exec(n.data))) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); if (new Set([...r.getClientRects()].filter(q => q.width > .5).map(q => Math.round(q.top))).size > 1) split.push(m[0]); } }
  /* a row that ends short while the next word would fit: beside fred (its letters' top, the text's own box, above his feet) the room is
     the box less his room; under him, the box's width (so a row whose first fraction of a pixel meets his room still takes the width) */
  const U = []; const t = document.createTreeWalker(H, NodeFilter.SHOW_TEXT).nextNode(); for (const m of t.data.matchAll(/\S+/g)) { const g = document.createRange(); g.setStart(t, m.index); g.setEnd(t, m.index + m[0].length); const Q = [...g.getClientRects()].filter(q => q.width > .5); if (Q.length) U.push({ w: m[0], l: Math.min(...Q.map(q => q.left)), r: Math.max(...Q.map(q => q.right)), t: Math.min(...Q.map(q => q.top)) }); }
  const Rw = []; U.forEach(u => { const r = Rw.find(r => Math.abs(r.t - u.t) < 4); if (r) { r.u.push(u); r.t = Math.min(r.t, u.t); } else Rw.push({ t: u.t, u: [u] }); }); Rw.sort((a, b) => a.t - b.t);
  const Hr = H.getBoundingClientRect(), roomW = parseFloat(getComputedStyle(document.getElementById('planSkyL'), '::before').width), sp = parseFloat(getComputedStyle(H).fontSize);
  const short = Rw.slice(0, -1).map((r, k) => ({ r, nx: Rw[k + 1].u[0], end: Math.max(...r.u.map(u => u.r)) })).filter(({ r, nx, end }) => nx.r - nx.l + .4 * sp < (r.t < f.bottom ? Hr.right - roomW : Hr.right) - end).map(({ r, nx }) => r.u.map(u => u.w).join(' ') + ' | ' + nx.w);
  /* whole: beside fred all of it or none of it (never "Happy" beside him and the name under him) */
  /* where the line starts (the kit step, Dec 1: the mutant roomfull, fred's room down to his feet, passed once the line became one piece in
     d257d2e): the piece (its span) where the flow puts it, the top of the line's box (6 px under the reading), or, too wide for the room
     beside him, pushed down to the room's end, 3 px above his feet (a row starting within 3 px of his feet takes the box's width, build
     check round 1). up: the piece below the line's top; drop: below the room's end, when pushed (0 when not) */
  const S = H.firstElementChild || H, St = S.getBoundingClientRect().top, up = St - Hr.top, drop = up > .25 ? St - (f.bottom - 3) : 0;
  return { text: H.textContent, rows: new Set(T.map(r => Math.round(r.top))).size, beside: beside.length, whole: !beside.length || beside.length === T.length, inside: T.every(r => r.left >= Wr.left - .5 && r.right <= Wr.right + .5 && r.top >= Wr.top && r.bottom <= Wr.bottom + .5), clear: beside.every(r => r.right <= bodyL + .5), split, short, cut: H.scrollWidth > H.clientWidth + 1, sx: document.documentElement.scrollWidth > innerWidth, up: +up.toFixed(2), drop: +drop.toFixed(2) }; });

section('fit', async () => {
  for (const [w, h] of [[320, 568], [375, 812], [390, 844], [430, 932]]) for (const sc of [1, 1.5, 2]) for (const [d, look, o] of [['2027-02-06', 'lunar-new-year'], ['2027-02-14', 'valentines'], ['2026-12-06', 'hanukkah'], ['2026-05-25', 'memorial-day'], ['2026-10-31', 'halloween'], ['2026-12-24', 'winter'], ['2026-11-26', 'thanksgiving'], ['2026-11-12', 'birthday', { settings: { birthday: '1984-11-12' } }]]) {
    if (sc === 1 && !['lunar-new-year', 'valentines'].includes(look) || w === 430 && sc !== 2) continue;
    const x = await openH(at(d), Object.assign({ query: '?sky=rain', width: w, height: h, scale: sc }, o)), p = x.p; await boxReady(p); await lookIs(p, 'planSky', look, 6000); await sleep(300);
    const g = await fitOf(p), k = await holFit(p), what = look + ', ' + w + ' px, ' + sc * 100 + '% text: ';
    ok(g.inside && g.clear && g.fred && !g.cut && !g.split.length && !g.short.length && !g.band && !g.dot, 'QA: ' + what + 'item 100\'s line still fits (inside the box, beside fred clear of him, no word over two rows, no row beside him empty or short, no row starting with a dot: ' + g.rows.join(' / ') + ')', g);
    ok(k.inside && k.clear && k.whole && !k.split.length && !k.short.length && !k.cut && !k.sx && k.text === LINES[look], 'QA: ' + what + 'the day\'s line inside the box, ' + k.rows + ' row(s), ' + k.beside + ' beside fred and clear of him (whole: beside him all of it or none), no word over two rows, no row short while the next word fits (under him the box\'s width), nothing cut, no sideways scroll', k);
    ok(k.drop <= .25, 'QA: ' + what + 'the day\'s line where the flow puts it (6 px under the reading) or, too wide for the room beside fred, at the room\'s end, 3 px above his feet, no lower (' + k.up + ' px below the flow, ' + k.drop + ' px below the room\'s end)', { up: k.up, drop: k.drop });
    await x.close(); }
});

/* the card section's forecasts and looks (the WebKit section's too) */
const FC = { kit: {}, cloudy: { cloud: 45 }, hot: { lo: 95, hi: 108 }, hotcloudy: { lo: 95, hi: 108, cloud: 45 } };
const DAYS = [['halloween', '2026-10-31'], ['diwali', '2026-11-08'], ['birthday', '2026-11-12'], ['thanksgiving', '2026-11-26'], ['hanukkah', '2026-12-06'], ['winter', '2026-12-24'], ['new-year', '2026-12-31'], ['lunar-new-year', '2027-02-06'], ['valentines', '2027-02-14'],
  ['eid', '2027-03-09'], ['st-patricks', '2027-03-17'], ['spring', '2027-03-28'], ['bike-to-work', '2027-05-21'], ['memorial-day', '2027-05-31'], ['running-day', '2027-06-02'], ['july-4', '2027-07-04'], ['tour', '2027-07-10'], ['labor-day', '2027-09-06']];

section('card', async () => {
  /* the card (#rWeather, and the run's #runWx on graphite): every look's line (Halloween to Labor Day: the day moved on with the page open,
     the app's own visibilitychange) on the kit's forecast (61° → 70°, "Sunny"), a longer sub-line ("Partly cloudy", cloud 45 all day),
     three-digit temperatures (100° → 104°: the widest reading) and both, 375 to 430 px at 100% and 150% text, and where item 98's cut
     leaves fred out (320 px, 200%), and at a 13 px root (430 px and the computer layout, 1440 px: the Mac's text size, review round 4),
     under cardRule. FALL lists every case with no place at his feet: 127 of the 666, each one where
     the big temperatures wrap and reach below his feet (375 and 390 px at 100%, 390 and 430 px at 150%) and the line, its name whole, does
     not fit beside them: there it sits right under them (4 px), the sub-line moved down under it (the band). Elsewhere the sub-line in
     the way moves down the same way and the line stays at his feet. '<forecast> <look> <w> <scale>[ run]' (build check round 2, Nov 30) */
  const FALL = new Set(Object.entries({ 'kit 375 1': 'lunar-new-year st-patricks running-day',
    'kit 390 1': 'lunar-new-year st-patricks',
    'kit 390 1.5': 'thanksgiving lunar-new-year valentines eid st-patricks bike-to-work memorial-day running-day july-4 tour',
    'kit 430 1.5': 'lunar-new-year valentines st-patricks bike-to-work running-day july-4',
    'cloudy 375 1': 'lunar-new-year st-patricks running-day',
    'cloudy 390 1': 'lunar-new-year st-patricks',
    'cloudy 390 1.5': 'thanksgiving lunar-new-year valentines eid st-patricks bike-to-work memorial-day running-day july-4 tour',
    'cloudy 430 1.5': 'lunar-new-year valentines st-patricks bike-to-work running-day july-4',
    'hot 375 1': 'lunar-new-year valentines st-patricks bike-to-work running-day july-4',
    'hot 390 1': 'lunar-new-year st-patricks running-day july-4',
    'hot 390 1.5': 'halloween birthday thanksgiving hanukkah winter new-year lunar-new-year valentines eid st-patricks bike-to-work memorial-day running-day july-4 tour labor-day',
    'hot 430 1': 'lunar-new-year st-patricks',
    'hot 430 1.5': 'thanksgiving lunar-new-year valentines eid st-patricks bike-to-work memorial-day running-day july-4 tour',
    'hotcloudy 375 1': 'lunar-new-year valentines st-patricks bike-to-work running-day july-4',
    'hotcloudy 390 1': 'lunar-new-year st-patricks running-day july-4',
    'hotcloudy 390 1.5': 'halloween birthday thanksgiving hanukkah winter new-year lunar-new-year valentines eid st-patricks bike-to-work memorial-day running-day july-4 tour labor-day',
    'hotcloudy 430 1': 'lunar-new-year st-patricks',
    'hotcloudy 430 1.5': 'thanksgiving lunar-new-year valentines eid st-patricks bike-to-work memorial-day running-day july-4 tour',
    'kit 375 1 run': 'lunar-new-year st-patricks running-day',
    'kit 430 1.5 run': 'lunar-new-year valentines st-patricks bike-to-work running-day july-4' }).flatMap(([k, v]) => v.split(' ').map(l => { const [fc, ...r] = k.split(' '); return [fc, l, ...r].join(' '); })));
  const PAGES = [...[375, 390, 430].flatMap(w => [1, 1.5].map(sc => ['kit', w, sc])), ['kit', 320, 1], ['kit', 320, 2], ['kit', 390, 2],
    ...[375, 390, 414, 428, 430].map(w => ['cloudy', w, 1]), ...[375, 390, 430].map(w => ['cloudy', w, 1.5]), ...['hot', 'hotcloudy'].flatMap(fc => [375, 390, 430].flatMap(w => [1, 1.5].map(sc => [fc, w, sc]))),
    ...[414, 428, 430].map(w => ['cloudy', w, 1, 'run']), ['kit', 375, 1, 'run'], ['kit', 430, 1, 'run'], ['kit', 430, 1.5, 'run'], ['kit', 430, 13 / 16], ['kit', 1440, 13 / 16]];
  const fell = [], key = (fc, look, w, sc, run) => [fc, look, w, sc].join(' ') + (run ? ' run' : '');
  for (const [fc, w, sc, run] of PAGES) {
    const id = run ? 'runWx' : 'rWeather', x = await openH(at('2026-10-31'), { query: '?sky=rain', width: w, height: 900, scale: sc, route: weatherRouteFor(FC[fc]), settings: Object.assign({ birthday: '1984-11-12' }, run ? { sport: 'run' } : {}) }), p = x.p;
    await boxReady(p).catch(() => null); await crunch(p); await sleep(700); let cur = DAYS[0][1], shows = 0; const bad = [];
    for (const [look, d] of DAYS) { const n = Math.round((Date.parse(d) - Date.parse(cur)) / 864e5); cur = d; if (n) await shiftDays(p, n);
      const s = await lookIs(p, id, look, 8000); await sleep(150); const c = await cardOf(p, id), k = key(fc, look, w, sc, run);
      if (c && c.shows) shows++; if (c && c.line && c.shows && !atFeet(c)) fell.push(k); if (process.env.Q101_DUMP) fs.appendFileSync(process.env.Q101_DUMP, J(Object.assign({ k }, c)) + '\n');
      if (!s || !cardRule(c, FALL.has(k)) || c.shows && !s.same) bad.push(Object.assign({ look, same: s && s.same }, c)); }
    ok(!bad.length, 'QA: the ' + (run ? 'run\'s card (graphite)' : 'card') + ', the ' + fc + ' forecast (' + (await p.evaluate(id => (document.querySelector('#' + id + ' .rwx-sub') || {}).textContent, id)) + '), ' + w + ' px, ' + (sc === 13 / 16 ? '13 px root' : sc * 100 + '% text') + ': ' + (shows ? 'every look (' + DAYS.length + ', each the day moved on in place: fred drawn in it) with its line under fred\'s feet or, where listed (the temperatures reaching below his feet), whole right under them, the sub-line moved under it; 1.5em clear of a word of the sub-line on a shared row, the day\'s name whole, meeting nothing, the tiles under both' : 'fred left out (item 98\'s cut): no line, ' + DAYS.length + ' looks'), bad);
    await x.close(); }
  console.log('  note: the card\'s line not at fred\'s feet (the temperatures reach below them: under them): ' + (fell.length ? fell.join(', ') : 'none'));
  ok(fell.every(k => FALL.has(k)), 'QA: the card: every case with the line not at fred\'s feet is one listed (FALL; ' + fell.length + ')', fell.filter(k => !FALL.has(k)));
  // measured again: after Crunch the page resized (375 to 430 px and back) or the text size changed (150% to 100% and back), the same rule
  for (const [w, h, sc, what, step, w1, sc1, run] of [[375, 812, 1, '375 to 430 px', p => p.setViewportSize({ width: 430, height: 932 }), 430, 1], [430, 932, 1, '430 to 375 px', p => p.setViewportSize({ width: 375, height: 812 }), 375, 1],
    [430, 932, 1.5, 'text 150% to 100%', p => p.evaluate(() => { document.documentElement.style.fontSize = '16px'; }), 430, 1], [430, 932, 1, 'text 100% to 150%', p => p.evaluate(() => { document.documentElement.style.fontSize = '24px'; }), 430, 1.5],
    [375, 812, 1, '375 to 430 px', p => p.setViewportSize({ width: 430, height: 932 }), 430, 1, 'run']]) {
    const id = run ? 'runWx' : 'rWeather', x = await openH(at('2026-10-31'), Object.assign({ query: '?sky=rain', width: w, height: h, scale: sc }, run ? { settings: { sport: 'run' } } : {})), p = x.p; await boxReady(p).catch(() => null); await crunch(p); await sleep(700); await lookIs(p, id, 'halloween', 6000);
    const a = await cardOf(p, id); await step(p); await sleep(1200); const b = await cardOf(p, id);
    ok(cardRule(a, FALL.has(key('kit', 'halloween', w, sc, run))) && cardRule(b, FALL.has(key('kit', 'halloween', w1, sc1, run))) && b.shows, 'QA: the ' + (run ? 'run\'s ' : '') + 'card, Halloween, after Crunch then ' + what + ': the line measured again (under fred\'s feet: ' + (a && a.near) + ' then ' + (b && b.near) + ' px; meeting nothing, the tiles under both)', { a, b });
    await x.close(); }
  // with motion: a real tap on Crunch, the entrance (the reading and the line rise 8 px) landed: the same rule
  for (const [w, h, sc] of [[375, 812, 1], [430, 932, 1.5]]) {
    const x = await openH(at('2026-10-31'), { query: '?sky=rain', width: w, height: h, scale: sc, motion: true }), p = x.p; await boxReady(p).catch(() => null); await tapCrunch(p); await sleep(4000);
    const c = await cardOf(p), tr = await p.evaluate(() => getComputedStyle(document.querySelector('#rWeather .rwx-hol')).transform);
    ok(cardRule(c, FALL.has(key('kit', 'halloween', w, sc))) && c.shows && /^(none|matrix\(1, 0, 0, 1, 0, 0\))$/.test(tr), 'QA: the card with motion, Halloween, ' + w + ' px, ' + sc * 100 + '% text: after the entrance the line under fred\'s feet (' + (c && c.near) + ' px), meeting nothing', { c, tr });
    await x.close(); }
});

section('webkit', async () => {
  /* review round 4: WebKit (the iPhone's engine) under the same rules as Chromium, at the iPhone's own text sizes: open()'s scale sets
     the root (17/16: the iPhone's default 17 px; 1.5: 24 px); at scale 1 WebKit keeps the app's -apple-system-body, the Mac's 13 px, so
     each case is labelled by the root it measured, never "100%". A WebKit-only rule (the app's own @supports (font:-apple-system-body))
     that moves the line off fred's feet or splits it around him passed every Chromium check (build check round 1's problem 3, round 2's) */
  const wk = await webkit.launch(), rootOf = p => p.evaluate(() => getComputedStyle(document.documentElement).fontSize);
  // the box: both lines' fit (item 100's rules, and the day's line whole, no row short), the longest line; 320 px / 200% and the sizes where it sits beside fred or under him
  for (const [w, h, sc] of [[320, 568, 2], [375, 812, 1.5], [390, 844, 1.5], [390, 844, 17 / 16], [375, 812, 17 / 16], [430, 932, 1.5]]) for (const [d, look] of [['2027-02-06', 'lunar-new-year'], ['2027-02-14', 'valentines']]) {
    const x = await openH(at(d), { browser: wk, noErrs: true, query: '?sky=rain', width: w, height: h, scale: sc }), p = x.p; await boxReady(p); await lookIs(p, 'planSky', look, 6000); await sleep(300);
    const g = await fitOf(p), k = await holFit(p), what = look + ', ' + w + ' px, ' + await rootOf(p) + ' root: ';
    if (process.env.Q101_DUMP) fs.appendFileSync(process.env.Q101_DUMP, J({ k: 'wkbox ' + what, g, h: k }) + '\n');
    ok(g.inside && g.clear && g.fred && !g.cut && !g.split.length && !g.short.length && !g.band && !g.dot && k.inside && k.clear && k.whole && !k.split.length && !k.short.length && !k.cut && !k.sx && k.text === LINES[look], 'QA: WebKit, the box, ' + what + 'item 100\'s line fits (' + g.rows.join(' / ') + ') and the day\'s line inside it, ' + k.rows + ' row(s), ' + k.beside + ' beside fred (whole: all of it or none), clear of him, no word over two rows, no row short, nothing cut', { g, k });
    await x.close(); ERRS.push(x.errors.filter(e => !/^console: Not allowed to load local resource: file:/.test(e))); }
  /* the card and the run's card under cardRule, every look (DAYS), at 17 px (375 to 430 px; the kit's, the hot and the cloudy forecasts)
     and 24 px, and the Mac's 13 px (430 px and the computer layout, 1440 px: a reading shorter than fred, where the line left where it
     fell rose 2.3 px into his feet on 51e26c3); FALL_WK the cases with no place at fred's feet (the big temperatures reach below them), as WebKit measures them
     ('wk<root> <forecast> <look> <w>[ run]') */
  const FALL_WK = new Set(Object.entries({ 'wk17 kit 375': 'lunar-new-year st-patricks bike-to-work running-day july-4',
    'wk17 kit 390': 'lunar-new-year st-patricks running-day',
    'wk17 kit 393': 'lunar-new-year st-patricks running-day',
    'wk17 kit 402': 'lunar-new-year st-patricks',
    'wk17 hot 390': 'lunar-new-year valentines st-patricks bike-to-work running-day july-4',
    'wk17 kit 390 run': 'lunar-new-year st-patricks running-day',
    'wk24 kit 390': 'thanksgiving lunar-new-year valentines eid st-patricks bike-to-work memorial-day running-day july-4 tour',
    'wk24 kit 430': 'lunar-new-year valentines st-patricks bike-to-work running-day july-4',
    'wk24 kit 390 run': 'thanksgiving lunar-new-year valentines eid st-patricks bike-to-work memorial-day running-day july-4 tour' }).flatMap(([k, v]) => v.split(' ').map(l => { const [r, fc, ...z] = k.split(' '); return [r, fc, l, ...z].join(' '); })));
  const fell = [], key = (root, fc, look, w, run) => ['wk' + parseFloat(root), fc, look, w].join(' ') + (run ? ' run' : '');
  for (const [fc, w, sc, run] of [...[375, 390, 393, 402, 430].map(w => ['kit', w, 17 / 16]), ['hot', 390, 17 / 16], ['cloudy', 430, 17 / 16], ['kit', 390, 17 / 16, 'run'], ['kit', 375, 1.5], ['kit', 390, 1.5], ['kit', 430, 1.5], ['kit', 390, 1.5, 'run'], ['kit', 430, 1], ['kit', 1440, 1], ['kit', 430, 1, 'run']]) {
    const id = run ? 'runWx' : 'rWeather', x = await openH(at(DAYS[0][1]), { browser: wk, noErrs: true, query: '?sky=sun', width: w, height: 900, scale: sc, route: weatherRouteFor(FC[fc]), settings: Object.assign({ birthday: '1984-11-12' }, run ? { sport: 'run' } : {}) }), p = x.p;
    await boxReady(p).catch(() => null); await crunch(p); await sleep(700); const root = await rootOf(p); let cur = DAYS[0][1], shows = 0; const bad = [];
    for (const [look, d] of DAYS) { const n = Math.round((Date.parse(d) - Date.parse(cur)) / 864e5); cur = d; if (n) await shiftDays(p, n);
      const s = await lookIs(p, id, look, 8000); await sleep(150); const c = await cardOf(p, id), k = key(root, fc, look, w, run);
      if (c && c.shows) shows++; if (c && c.line && c.shows && !atFeet(c)) fell.push(k); if (process.env.Q101_DUMP) fs.appendFileSync(process.env.Q101_DUMP, J(Object.assign({ k }, c)) + '\n');
      if (!s || !cardRule(c, FALL_WK.has(k)) || c.shows && !s.same) bad.push(Object.assign({ look, same: s && s.same }, c)); }
    ok(!bad.length, 'QA: WebKit, the ' + (run ? 'run\'s card' : 'card') + ', the ' + fc + ' forecast, ' + w + ' px, ' + root + ' root: ' + (shows ? 'every look (' + DAYS.length + ', each the day moved on in place: fred drawn in it) with its line under fred\'s feet or, where listed, whole right under the temperatures, the sub-line under it; 1.5em clear of the sub-line, the name whole, meeting nothing, its box over no word of the reading (hit test), its own words reachable' : 'fred left out (item 98\'s cut): no line, ' + DAYS.length + ' looks'), bad);
    await x.close(); ERRS.push(x.errors.filter(e => !/^console: Not allowed to load local resource: file:/.test(e))); }
  console.log('  note: WebKit, the card\'s line not at fred\'s feet (under the temperatures): ' + (fell.length ? fell.join(', ') : 'none'));
  ok(fell.every(k => FALL_WK.has(k)), 'QA: WebKit, the card: every case with the line not at fred\'s feet is one listed (FALL_WK; ' + fell.length + ')', fell.filter(k => !FALL_WK.has(k)));
  await wk.close();
});

section('translate', async () => {
  /* review round 5: a page Chrome or Edge translated (the page is lang="en" with no translate="no": a rider whose browser speaks another
     language is offered "Translate this page") holds each text node in two <font style="vertical-align: inherit;">, the line's words in
     another language. holCardFit read P.firstChild.data: an element there threw on every fit (7ae53c1: the line dropped from fred's
     feet to under the reading, 56.9 px at 390 px, and fitAll stopped at wxFitRows, so fitOne, mstFit, mxFit and whlFit never ran, a
     TypeError each time). Here, after Crunch on Diwali: every text node of #results wrapped as Translate does ("Feliz Diwali"), a FIT_SEL
     row planted with a stale fit class (fitOne takes it off when it runs), the page resized and back: no page or console error (a fit
     that fails is logged), the line under cardRule at his feet, the row refitted */
  for (const [w, h] of [[390, 844], [1440, 900]]) {
    const x = await openH(at('2026-11-08'), { query: '?sky=sun', width: w, height: h }), p = x.p; await boxReady(p).catch(() => null); await crunch(p); await sleep(700);
    const s = await lookIs(p, 'rWeather', 'diwali', 6000), a = await cardOf(p), n0 = x.errors.length;
    await p.evaluate(() => { const R = document.getElementById('results'), tw = document.createTreeWalker(R, NodeFilter.SHOW_TEXT), T = []; let n; while ((n = tw.nextNode())) if (n.data.trim() && !n.parentElement.closest('svg,style,script')) T.push(n);
      T.forEach(t => { const f = document.createElement('font'), g = document.createElement('font'); f.style.verticalAlign = g.style.verticalAlign = 'inherit'; g.textContent = t.parentElement.closest('.rwx-hol') ? 'Feliz Diwali' : t.data; f.append(g); t.replaceWith(f); });
      const r = document.createElement('div'); r.className = 'row fit-col'; r.id = 'q101fit'; r.textContent = 'x'; R.append(r); });
    await sleep(400); await p.setViewportSize({ width: w - 10, height: h }); await sleep(600); await p.setViewportSize({ width: w, height: h }); await sleep(1200);
    const b = await cardOf(p), fit = await p.evaluate(() => { const r = document.getElementById('q101fit'); return r ? r.className : null; }), errs = x.errors.slice(n0);
    ok(!!s && cardRule(a, false) && atFeet(a) && !!b && b.text === 'Feliz Diwali' && cardRule(b, false) && atFeet(b) && !errs.length && fit === 'row', 'review round 5: a page Translate rewrote (every text node of the results in <font>, the line "Feliz Diwali"), ' + w + ' px, after a resize: no error, the line still at fred\'s feet (' + (a && a.near) + ' then ' + (b && b.near) + ' px, meeting nothing), every later fit still run (a stale fit class taken off)', { a: a && [a.near, a.vars], b, fit, errs: errs.slice(0, 3) });
    await x.close(); }
});

section('theme', async () => {
  /* the colour as drawn: its alpha (and the line's opacity) composited over the panel, then the ratio */
  const rgba = c => { const v = (c.match(/[\d.]+/g) || []).map(Number); return [v[0], v[1], v[2], v.length > 3 ? v[3] : 1]; }, over = (fg, bg, op = 1) => { const a = rgba(fg), b = rgba(bg), k = a[3] * op; return 'rgb(' + [0, 1, 2].map(i => a[i] * k + b[i] * (1 - k)).join(', ') + ')'; };
  const lum = c => { const v = (c.match(/[\d.]+/g) || []).slice(0, 3).map(Number).map(x => x / 255).map(x => x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4)); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; }, cr0 = (a, b) => { const A = lum(a), B = lum(b); return (Math.max(A, B) + .05) / (Math.min(A, B) + .05); }, cr = (a, b, op) => cr0(over(a, b, op === undefined ? 1 : +op), b);
  // the ride's light: the line dark on the panel, seen (opacity 1, visible), with the light feather over the sky (8 rings of 1 px, 8 of
  // 1.5 px and 4 glows: 20 shadows; item 87's, the other words'), in the box and on the card
  /* painted (review round 3: the line left out of the words layer, under the sky and the fog, passed every check above): the running
     animations held, every element taking pointer events (as the contrast audit reads what is on top), the first element at each row of
     the line (its centre and a fifth in from each end; fred aside: he never meets the line, the card and fit sections hold that) is the
     line; each row shot as drawn and with its glyphs transparent (no feather): the pixels that change, against the same pixels without
     the line, the brightest 5% at 4.5:1 or more */
  const ink = async (p, sel) => { const R = await p.evaluate(sel => { const e = document.querySelector(sel); e.scrollIntoView({ block: 'center', behavior: 'instant' }); window.__q101held = document.getAnimations().filter(a => a.playState === 'running'); window.__q101held.forEach(a => a.pause());
      const st = document.createElement('style'); st.textContent = '*{pointer-events:auto!important}'; document.head.append(st); const g = document.createRange(); g.selectNodeContents(e); const T = [...g.getClientRects()].filter(q => q.width > 1 && q.height > 1);
      const nm = n => n ? n.tagName.toLowerCase() + (n.id ? '#' + n.id : '') + '.' + String(typeof n.className === 'string' ? n.className : '').trim().replace(/\s+/g, '.') : 'none';
      const top = T.flatMap(q => [.2, .5, .8].map(f => document.elementsFromPoint(q.left + q.width * f, q.top + q.height / 2).filter(n => !n.closest('.rwx-fred'))[0])).filter(n => !n || !e.contains(n)).map(nm); st.remove();
      const l = Math.min(...T.map(q => q.left)), t = Math.min(...T.map(q => q.top)); return { rows: T.length, top, clip: { x: Math.floor(l), y: Math.floor(t), width: Math.ceil(Math.max(...T.map(q => q.right)) - l) + 1, height: Math.ceil(Math.max(...T.map(q => q.bottom)) - t) + 1 } }; }, sel);
    await sleep(150); const A = await p.screenshot({ clip: R.clip }); await p.evaluate(sel => { const e = document.querySelector(sel); e.style.setProperty('color', 'transparent', 'important'); e.style.setProperty('text-shadow', 'none', 'important'); }, sel);
    await sleep(150); const B = await p.screenshot({ clip: R.clip }); await p.evaluate(sel => { const e = document.querySelector(sel); e.style.removeProperty('color'); e.style.removeProperty('text-shadow'); (window.__q101held || []).forEach(a => a.play()); }, sel);
    const px = b => p.evaluate(async b64 => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; const x = cv.getContext('2d'); x.drawImage(im, 0, 0); return [...x.getImageData(0, 0, im.width, im.height).data]; }, b.toString('base64'));
    const a = await px(A), b = await px(B), L = v => lum('rgb(' + v.join(',') + ')'), Q = [];
    for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 60) { const x = L([a[i], a[i + 1], a[i + 2]]), y = L([b[i], b[i + 1], b[i + 2]]); Q.push((Math.max(x, y) + .05) / (Math.min(x, y) + .05)); }
    Q.sort((x, y) => y - x); return { rows: R.rows, top: R.top, px: Q.length, core: Q.length ? +Q[Math.floor(Q.length * .05)].toFixed(2) : null }; };
  const inked = k => !!k && k.rows > 0 && !k.top.length && k.px > 0 && k.core >= 4.5;
  const seen = (p, sel) => p.evaluate(sel => { const H = document.querySelector(sel), W = H && H.closest('.r-wx'), s = H && getComputedStyle(H); if (!H) return null;
    return { color: s.color, bg: getComputedStyle(W).backgroundColor, shadow: s.textShadow, op: s.opacity, vis: H.checkVisibility({ opacityProperty: true, visibilityProperty: true }), sky: W.dataset.sky || null, run: document.documentElement.classList.contains('run-theme') }; }, sel);
  { const x = await openH(at('2027-03-09'), { query: '?sky=rain' }), p = x.p; await boxReady(p); await lookIs(p, 'planSky', 'eid', 6000);
    for (const [where, sel, id] of [['box', '#planSkyH', null], ['card', '#rWeather .rwx-hol', 'rWeather']]) { if (id) { await crunch(p); await sleep(600); await lookIs(p, id, 'eid', 6000); }
      const g = await seen(p, sel), n = g ? (g.shadow.match(/rgb\(/g) || []).length : 0;
      ok(!!g && !g.run && g.vis && g.op === '1' && cr(g.color, g.bg, g.op) >= 4.5 && n >= 20 && g.sky === 'rain', 'theme: the ride\'s light ' + where + ': the line ' + (g && g.color) + ' on the panel ' + (g && g.bg) + ' (' + (g ? cr(g.color, g.bg, g.op).toFixed(1) : '?') + ':1 as drawn, its alpha composited), seen (opacity 1), with the feather over the sky (' + n + ' shadows, 20 or more)', g);
      const k = await ink(p, sel); ok(inked(k), 'theme: the ride light ' + where + ': the line painted on top of the sky (the first thing at each of its rows) and its glyphs at ' + (k && k.core) + ':1 against what is under them (4.5 or more; ' + (k && k.px) + ' pixels drawn)', k); } await x.close(); }
  const x = await openH(at('2027-03-09'), { query: '?sky=rain', settings: { sport: 'run' } }), p = x.p; await boxReady(p); await lookIs(p, 'planSky', 'eid', 6000);
  const g = await p.evaluate(() => { const W = document.getElementById('planSky'), H = document.getElementById('planSkyH'), s = getComputedStyle(H); return { run: document.documentElement.classList.contains('run-theme'), color: s.color, op: s.opacity, bg: getComputedStyle(W).backgroundColor, shadow: s.textShadow, vis: H.checkVisibility({ opacityProperty: true, visibilityProperty: true }) }; });
  ok(g.run && g.vis && cr(g.color, g.bg, g.op) >= 4.5 && (g.shadow.match(/rgb\(/g) || []).length >= 30, 'theme: the run\'s graphite: the line ' + g.color + ' on the panel ' + g.bg + ' (' + cr(g.color, g.bg, g.op).toFixed(1) + ':1 as drawn), with graphite\'s feather over the sky (its rings to 2 px: 30 or more shadows)', g);
  { const k = await ink(p, '#planSkyH'); ok(inked(k), 'theme: the run graphite box: the line painted on top of the sky and its glyphs at ' + (k && k.core) + ':1 against what is under them (4.5 or more)', k); }
  await crunch(p); await sleep(600); await lookIs(p, 'runWx', 'eid', 6000);
  const k = await p.evaluate(() => { const W = document.getElementById('runWx'), H = W.querySelector('.rwx-hol'), s = getComputedStyle(H); return { color: s.color, op: s.opacity, bg: getComputedStyle(W).backgroundColor, shadow: s.textShadow, shown: s.display !== 'none' && H.checkVisibility({ opacityProperty: true, visibilityProperty: true }) }; });
  ok(k.shown && cr(k.color, k.bg, k.op) >= 4.5 && (k.shadow.match(/rgb\(/g) || []).length >= 30, 'theme: the run\'s card: the line ' + k.color + ' on ' + k.bg + ' (' + cr(k.color, k.bg, k.op).toFixed(1) + ':1 as drawn), with the feather', k);
  { const n = await ink(p, '#runWx .rwx-hol'); ok(inked(n), 'theme: the run card: the line painted on top of the sky and its glyphs at ' + (n && n.core) + ':1 against what is under them (4.5 or more)', n); }
  await x.close();
});

section('motion', async () => {
  // motion on: fred moves when first seen in the look, is still by 9.5 s; a look change (the app back in front on a new day) moves him again
  const watch = (p, ms) => p.evaluate(ms => new Promise(res => { const t0 = performance.now(), R = { go: 0, run: 0, max: 0 }; const look = () => { const f = document.querySelector('#planSky>.rwx-fred:not(.rwx-out)'), A = document.getAnimations().filter(a => a.playState === 'running' && /^fw-/.test(a.animationName || ''));
    R.max = Math.max(R.max, A.length); if (f && f.classList.contains('fwm-go')) R.go++; R.run = Math.max(R.run, f ? A.filter(a => f.contains(a.effect.target)).length : 0); if (performance.now() - t0 < ms) setTimeout(look, 100); else { R.end = { go: document.querySelectorAll('#planSky .fwm-go').length, run: f ? A.filter(a => f.contains(a.effect.target)).length : -1 }; res(R); } }; look(); }), ms);
  for (const [d, look] of [['2026-12-31', 'new-year'], ['2026-12-24', 'winter']]) {
    const x = await openH(at(d), { query: '?sky=snow', motion: true, width: 430, height: 932, settle: 50 }), p = x.p; const R = await watch(p, 9500); const s = await spotOf(p, 'planSky');
    ok(s.look === look && R.go > 0 && R.run > 0 && R.end.go === 0 && R.end.run === 0, 'round rule a: ' + look + ': fred moves when first seen in the look, then still by 9.5 s', R);
    ok(R.max <= 30, 'budget: at most 30 running fred world animations on the screen (' + look + ' in snow, and the crew: ' + R.max + ')', R.max);
    if (look === 'new-year') { await shiftDays(p, 2); const b = await lookIs(p, 'planSky', '', 8000); const R2 = await watch(p, 9500);
      ok(!!b && R2.go > 0 && R2.end.go === 0 && R2.end.run === 0, 'round rule a: the look changed (Jan 2, back in front): fred moves again, then still', R2);
      await p.evaluate(() => { window.__q101svg = document.querySelector('#planSky>.rwx-fred:not(.rwx-out) svg'); document.dispatchEvent(new Event('visibilitychange')); }); const R3 = await watch(p, 1500);
      ok(R3.go === 0 && R3.run === 0 && await p.evaluate(() => document.querySelector('#planSky>.rwx-fred:not(.rwx-out) svg') === window.__q101svg), 'round rule a: back in front the same day: nothing moves, the drawing kept', R3); }
    await x.close(); }
  for (const [what, o] of [['Reduce Motion', { motion: false }], ['Animate the world off', { motion: true, settings: { worldMotion: false } }]]) for (const [d, look] of [['2026-12-31', 'new-year'], ['2026-11-08', 'diwali']]) {
    const y = await openH(at(d), Object.assign({ query: '?sky=sun', settle: 50 }, o)), q = y.p; const R = await watch(q, 3000); const s = await spotOf(q, 'planSky'), rm = await q.evaluate(() => { const f = document.querySelector('#planSky>.rwx-fred:not(.rwx-out)'); return !!f && f.classList.contains('fw-rm'); });
    ok(s.look === look && R.go === 0 && R.run === 0 && rm, 'motion: ' + what + ': ' + look + (look === 'new-year' ? ' (the champagne too)' : '') + ': fred still (no .fwm-go, nothing running, .fw-rm)', { R, rm }); await y.close(); }
});

section('desk', async () => {
  const x = await openH(at('2026-11-08'), { query: '?sky=sun', width: 1280, height: 800 }), p = x.p; await boxReady(p); const B = await lookIs(p, 'planSky', 'diwali', 6000) || await spotOf(p, 'planSky');
  const dk = await p.evaluate(() => document.documentElement.classList.contains('dk'));
  ok(dk && B.look === 'diwali' && B.same && B.lineShown, 'the computer layout (1280 x 800): the box under the ticket shows the look and its line', B); await x.close();
  const y = await openH(at('2026-11-08'), { query: '?sky=sun', width: 1440, height: 900 }), q = y.p; await boxReady(q); await crunch(q); await sleep(700); const K = await lookIs(q, 'rWeather', 'diwali', 6000) || await spotOf(q, 'rWeather'), F = await freds(q);
  ok(K.look === 'diwali' && K.same && K.lineShown && J(F) === J(['rWeather']), 'the computer layout (1440 x 900) after Crunch: the card beside the plan in the look, with its line; the box out, one fred', { K, F }); await y.close();
});

section('main', async () => {
  for (const [what, pg] of [['main', MAIN], ['item 100\'s page', PREV && fs.existsSync(PREV) ? PREV : null]]) {
    if (!pg) { console.log('  note: no ' + what + ' given: its check is skipped'); continue; }
    const x = await open(pg, { athlete: 'A', browser, now: at('2026-11-08'), route: WX, query: '?sky=sun', repo: REPO, settle: 1500 }), p = x.p;
    if (what === 'main' && await p.evaluate(() => !!document.getElementById('prowBtn-holidaylooks'))) {
      /* item 101 on main (merged as f3d8c1e, v125, Dec 3 2026; item 102's log): main has all of it, not a part: on Diwali the box
         live with the look and its line, the card's look and line after Crunch, Settings › fred world's two switches on (item 100's
         page, PREV, still has none of it) */
      const build = await p.evaluate(() => +((/fred-shell-v(\d+)/.exec(document.documentElement.innerHTML) || [])[1] || 0));
      const box = await until(() => p.evaluate(() => { const W = document.getElementById('planSky'), H = document.getElementById('planSkyH'); return !!W && W.dataset.wx === 'live' && !!W.querySelector(':scope>.rwx-fred:not(.rwx-out) svg') && W.dataset.look === 'diwali' && !!H && H.getClientRects().length > 0 && { look: W.dataset.look, line: H.textContent }; }), 20000);
      await crunch(p); await sleep(600);
      const card = await until(() => p.evaluate(() => { const W = document.getElementById('rWeather'), H = W && W.querySelector('.rwx-hol'); return !!W && W.dataset.look === 'diwali' && !!H && getComputedStyle(H).display !== 'none' && H.getClientRects().length > 0 && { look: W.dataset.look, line: H.textContent }; }), 6000);
      await toSettings(p); const s = await swOf(p);
      ok(build >= 125 && !!box && box.line === LINES.diwali && !!card && card.line === LINES.diwali && s.holidaylooks === 'true on' && s.holidaycare === 'true on', 'main: item 101 merged (v' + build + '): on Diwali the box\'s look and "' + LINES.diwali + '", the card\'s after Crunch, both switches on', { build, box, card, s });
      await x.close(); continue; }
    await crunch(p); await sleep(600);
    const m = await p.evaluate(() => ({ rows: !!document.getElementById('prowBtn-holidaylooks'), look: document.querySelectorAll('[data-look]').length, line: document.querySelectorAll('.rwx-hol,#planSkyH').length }));
    ok(!m.rows && !m.look && !m.line, what + ': no holiday rows, no look, no line on Diwali (the item 101 screens skip there)', m); await x.close(); }
});

for (const [n, f] of sections) {
  if (ONLY.length && !ONLY.includes(n)) continue;
  console.log('-- ' + n);
  try { await f(); } catch (e) { ok(false, n + ': threw', String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
}
const errs = ERRS.flat().filter(e => !/net::ERR|Failed to load resource/.test(e));
ok(!errs.length, 'no page errors or console errors', errs.slice(0, 8));
await browser.close();
for (const f of MADE) fs.rmSync(f, { force: true });
C.done('item 101: Holidays and the birthday look');
