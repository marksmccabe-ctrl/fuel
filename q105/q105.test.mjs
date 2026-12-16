// node q105.test.mjs <null.html> [main null.html]   (cd into this folder first) -- item 105: Races, the share card.
// Every numbered point, QA line and decision (QUEUE.md item 105; DECISIONS.md "Item 105", Build):
//   cache    sw.js CACHE = APP_BUILD = fred-shell-v129 or later; the fred world bundle (both blocks) byte for byte main's (v9 unchanged)
//   button   105.1, where: one Share button (#rdShare, "Share image", a real button; counted by its id, data-rd=share or its words) on the
//            race detail of every race whose race site shows (rwWin: kitr3, kitr5, kitr7 a PR, kitr6 a place 1-3; a win the spreadsheet
//            importer brought in, source csv: sharing is the rider's own act), none for a race with neither (kitr1, kitr2, kitr4), a race
//            to come (kitr8) or a podium with no finish time; always with the site (#rdWin) and never without it; its place: right after the hero (the site the hero's
//            last part), before the Wins card, never over the arch, the banner or the figures; item 104's site keeps its place and
//            size (the hero and #rdWin laid out exactly as on main's page); a 44 px target, inside the screen and seen (nothing over
//            its middle, not hidden, and neither it nor any box round it see-through, filtered, clipped or masked; its colours are not
//            read) at 390 px (100% and 150%), 320 px / 200%, 430 px / 200%, the run's side and the computer layout's 760 px dialog, its
//            icon 1.25 x the button's font size (20 px at 100%, 40 at 200%: decision 1); titles only (the detail says what main's says plus the button's label); print hides it; forced colours keep it a
//            button with an edge
//   card     105.1, the card (Chromium): a tap shares one File, image/png, fred-race-2026-06-07.png (the race's date only), a 1080 x
//            1080 PNG; the share passes files only (no title, no text); what it draws (the canvas's own calls): the race's name, what
//            it won and its time as the banner says them (#rdWin), the date and "fred", each inside the card (its ink, unclamped,
//            inside the 40 px margins and top to bottom on the card; the date and "fred" wholly on the band; the PNG's outer 4 px only the
//            tint and the band's navy: nothing cut by the edge), in the app's --font exactly (nothing before the system stack), no other word; each word at 4.5:1 or more against the pixels under it just
//            before it is drawn, and no later paint over it; each on the card as drawn: no maxWidth, its pixels exactly the same word
//            drawn plain over the same pixels (none missing, squeezed or cut; review round 7); the paints are the decided look and nothing else (the tint, the arch:
//            fred-blue posts with navy edges, a navy beam with white 10 px squares in two rows; the navy banner and band; every paint and
//            word in the card's five colours, untransformed, opaque: no confetti, no stray mark); nothing by any other route (every
//            canvas call and state set, whatever it is, logged: only the card's own calls and states, no strokeText, putImageData,
//            clearRect, shadow or filter, and that log replayed on a fresh canvas is the PNG pixel for pixel); two images only, each a data: SVG with
//            xmlns and no var(), the rider exactly riderOutfit(rider, [], the medal, both arms up) and fred exactly bird({champ:true})
//            through FW.plain, each at the box the logged choice gives (the rider 92% of the art's height, 38% across; fred 66%, 61%; on
//            its foot: computed here, not taken from scMake); no friend, no Coach Ashley, no scene drawn for it; no red but coral (none
//            of the four reds near any pixel, no saturated red of any shade outside the figures); the beam's pixels a two-row chequer;
//            long names (91, 159, 284 letters) wrap and shrink inside the card, whole, above the arch and the banner, the longest banner
//            its parts over the time; a word wider than the line at 76 px (Schwarzwald-Halbmarathon) kept whole, the name shrunk to
//            hold it, never split mid-word (review round 5); a Japanese or Chinese name (15 to 30 characters, no spaces) 76 px in two or
//            three lines broken between characters as the detail's h1 breaks it, never shrunk onto one line, a longer name never larger
//            than a shorter one (review round 6); the user's rider (RIDER99) theirs at the rider's box, the default rider else; the same bytes with
//            Show the crew off, Reduce Motion off, Animate the world off, on the run's side, on the computer layout, at 320 px / 200%, on
//            Dec 24 and on the race's own date (no holiday look), at DPR 3 (an iPhone) and the computer layout at DPR 2 (1080 x 1080 at
//            any pixel ratio); a name with no spaces (2,000 letters, Chromium; 1,000, WebKit) laid out in a few measures a line (1,500
//            at most), five lines at 32 px ending in "…", shared inside the tap's activation
//   pixels   the QA's pixel test (Chromium and WebKit, the default rider and RIDER99): the PNG against the same figures' live SVG (fresh
//            rwFig strings in the page, the page's CSS, Reduce Motion, DPR 1) laid on the card drawn without its figures at the boxes
//            the logged choice gives (scMake's own within 1 px of them): inside the boxes at most 0.35% of pixels differ by more than 16, at most 150 by more than 48, none by more than
//            110 (measured 0.11-0.20%, 1-37 and 53-59); outside them none by more than 16
//   share    the share sheet and the download (decided): share called once per tap with the PNG where canShare takes it; a second tap
//            while the card is made or shared makes nothing more (one make, one share), a later tap shares the kept card at once; a
//            cancel (AbortError) shows nothing (no download, no toast, no error) and the button works again; NotAllowedError (or any
//            other refusal) downloads it; canShare false, or no navigator.share (Chromium's headless shell): a download named
//            fred-race-2026-06-07.png whose bytes are the PNG the share hands over, its blob: URL still the PNG 1 s after it is made
//            and revoked 10 s after the click, not before (WebKit's too), its <a download> gone
//            from the page at once (here, WebKit's, offline and in copy too); a card that cannot be made (FW.plain fails once): one
//            toast, no share or download, the next tap shares; after a share and a download the detail as before the tap, pixel for
//            pixel, and no preview of the card by any route (no element, background, content or source naming a data: PNG or blob:
//            URL); the detail closed while the card is made (the tap and the back button in one task; shared and downloaded): one
//            make, nothing shared, downloaded or shown, the button not left busy, opened again a tap shares once; closing the detail
//            lets the card go (decision 4: SC.f null, SC.k empty), opened again after another race a tap makes it again, the same
//            bytes; the saved race no longer winning under the open detail (a sync placed kitr6 9th): the tap never silent, one toast,
//            no make, share or download, the detail drawn again (no site, no button); a place 1-3 (kitr6),
//            an imported win (csv) and an old PR (kitr3) each tapped: one share of its own card (its date's name, its banner's words),
//            one make, no toast; the kept card is the race's, its words' and the rider's (decision 4): the rider changed with the
//            detail open, then the race's time, each next tap makes a fresh card for them; the tap's activation
//            still on when share() is called, and how long after the click (Chromium 1x and 6x, WebKit at DPR 1 and 3, its card the
//            same bytes at both; logged); WebKit: share and
//            download; canShare and share called on navigator (the stand-ins refuse any other receiver, as every engine does), and
//            WebKit's own canShare and share called through: true, called once and resolved, no download (review round 5)
//   offline  Chromium and WebKit: the app served by its own service worker (sw.js, registered at a local http origin; the app registers
//            it only on https), the context offline (Chromium reloaded from the worker; Playwright's WebKit cannot load a page offline,
//            so the open app): the card made and shared (the stub) and downloaded, no request leaving the page during either (WebKit's
//            shared File checked by name, type and size: Playwright's WebKit offline emulation fails every Blob read, though its
//            <a download> of a blob: URL saves; real offline WebKit is not known to); WebKit again with every request aborted and
//            navigator.onLine false: the card made, shared (its bytes read) and downloaded
//   motion   nothing of the card in the detail's first render or while its site plays (no make until the tap); the site plays once
//            with the button there (its figures move, the race's mark spent), a tap while it moves changes neither its motion nor its
//            mark; the tap mounts nothing (no fwMount call), adds no drawing, image or canvas to the page, shows the card by no route
//            (no background, content or source naming a data: PNG or blob: URL) and leaves nothing running; fred once on screen and
//            in the page before and after it
//   budgets  the button adds no FW nodes and no running animation (the race detail on main's page and this one, at rest and after a
//            play, 390 px and the computer layout, the ride's and the run's side); the card at 6x (Chromium): its time (median of 5,
//            logged), no long task over 50 ms in it (read again on a busy host), no FW insert on the page while it is made; the first
//            card after a reload tapped at 6x (a trusted click) on a Japanese, Korean, emoji, 50 and 98 character Chinese and 290
//            letter Latin name: no long task over 50 ms from the click to share() (review round 7)
//   copy     nothing new saved, synced or reported: every localStorage and sessionStorage key, every IndexedDB database and store (its key
//            count) and Cache Storage the same before and after a share and a download, the troubleshooting copy and a backup the same
//            (their times aside), the privacy note exactly main's
//   main     main before item 105, and the page before the merge (Q105_PREV, default ../../fred/null-26db949-v128.html: main 26db949's,
//            v128): no Share button on a win's detail (kitr7), no share card in its code. (the merge, Dec 16 2026: main 832de64, v129)
//            main with any one of these parts of item 105 (the .sc-btn rule, #rdShare, scMake) is held to these cases, read from main's
//            own page (no hook, navigator.share and canShare stood in for; Chromium, 390 x 844, Reduce Motion): the build v129 or later
//            (APP_BUILD = sw.js CACHE beside it); one Share button, counted and seen as in button, on kitr7's detail (a PR), none on
//            kitr1's (no win); a tap on it shares one File alone: image/png, fred-race-2026-06-07.png, 1080 x 1080, the race's name drawn
//            on it whole (the canvas's calls replayed are the PNG); canShare false, a tap downloads that PNG under that name and shares
//            nothing; localStorage, sessionStorage, IndexedDB (key counts) and Cache Storage the same before and after both. Not sampled on
//            main: every other race (a place 1-3, an imported win, a race to come), the button's place, size and looks, the rest of the
//            card (its other words, its arch, banner and figures), a cancel, a refusal, a second tap, a failed make, the backup and the
//            troubleshooting copy, offline, motion, the budgets, WebKit, the run's side, the computer layout and large text: the
//            sections above hold those (not the button's colours), on the page given to them. Once main has item 105, cache, button, budgets and copy match the
//            page before the merge (PREV), not main: main's own page would be the page matched against itself
// Q105_ONLY=section,section runs some sections.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { chromium, webkit } from 'playwright';
import { checker, open, reload } from '../lib/open.mjs';
import { settle, seedStorage, RIDER99 } from '../lib/screens.mjs';

const PAGE = path.resolve(process.argv[2] || '../../fred105/null.html'), MAIN = process.argv[3] ? path.resolve(process.argv[3]) : path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../fred/null.html');
const ONLY = (process.env.Q105_ONLY || '').split(',').filter(Boolean);
const HERE = path.dirname(new URL(import.meta.url).pathname);
const REPO = process.env.Q105_REPO || path.resolve(HERE, '../../wt-q105');
const C = checker('q105 '), ok = C.ok, ERRS = [], WARNS = [];
const SRC = fs.readFileSync(PAGE, 'utf8');
/* item 105 in a page: any one of its parts */
const has105 = s => s.includes('.sc-btn') || s.includes('id="rdShare"') || /\n(async )?function scMake\(/.test(s);
const HAS = has105(SRC) && /\nasync function scMake\(/.test(SRC);
/* main's page before the merge (26db949, v128): the main section, and the page the other sections match once main has item 105 (REF: main's
   own would be the page matched against itself) */
const PREV = process.env.Q105_PREV === undefined ? path.resolve(HERE, '../../fred/null-26db949-v128.html') : process.env.Q105_PREV;
const REF = fs.existsSync(MAIN) && has105(fs.readFileSync(MAIN, 'utf8')) ? PREV : MAIN;
const refGone = name => { if (REF && fs.existsSync(REF)) { if (REF !== MAIN) console.log('  note: ' + name + ': main has item 105, so the page matched here is the one before the merge (' + REF + ')'); return false; } ok(false, name + ': no page to match (main ' + MAIN + '; the page before item 105, Q105_PREV, ' + PREV + ')'); return true; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function until(fn, ms = 15000, step = 100) { const t = Date.now(); let v; while (Date.now() - t < ms) { try { v = await fn(); } catch (e) { v = null; } if (v) return v; await sleep(step); } return v; }
const J = v => JSON.stringify(v);
const browser = await chromium.launch(); let wk = null; const WK = async () => wk || (wk = await webkit.launch());

// the hooked copy: the app's own state handed out; scMake and fwMount counted (a make, an insert on the page)
const HOOK = "\nObject.defineProperty(window,'__q105',{configurable:true,get(){ return {SC, scMake, scText, scLay, scName, rwWin, rwLabels, riderNow, getRace, upsertRace, rfWins, openRaceDetail, rdClose, RW_KEY, dbgDump, backupData, rfDateLong, get races(){ return races; }, get settings(){ return settings; }, rwFig(c, r){ return rwFig(c, r); }, setFig(f){ const o=rwFig; rwFig=f; return o; }}; }});\n"
  + "{ const m0=scMake; scMake=function(){ window.__q105m=(window.__q105m||0)+1; return m0.apply(this, arguments); }; }\n"
  + "{ const f0=fwMount; fwMount=function(){ window.__q105fw=(window.__q105fw||0)+1; return f0.apply(this, arguments); }; }\n"
  + "{ const t0=toast; toast=function(m){ (window.__q105t=window.__q105t||[]).push(String(m)); return t0.apply(this, arguments); }; }\n";
function hooked(page, name) { const src = fs.readFileSync(page, 'utf8'), k = src.indexOf("\n'use strict';\n"); if (k < 0) throw new Error("no 'use strict' line in " + page);
  const d = path.join(path.dirname(page), 'q105h'); fs.mkdirSync(d, { recursive: true }); const f = path.join(d, name); fs.writeFileSync(f, src.slice(0, k + "\n'use strict';".length) + HOOK + src.slice(k + "\n'use strict';".length)); return f; }
const HOOKED = HAS ? hooked(PAGE, 'null.html') : PAGE;

// in every page: navigator.share / canShare stood in for (mode: ok, abort, notallowed, slow, cannot (canShare false), none (no share at
// all), native (left as the engine has it), thru (the engine's own, recorded and called through, WebKit)); canShare and share refuse a
// receiver other than a Navigator, as every engine's do; each call recorded (its keys, files, the File's bytes, the tap's activation, ms since the
// click); the toast's words; the card's canvas calls (fillText, drawImage on a 1080 x 1080 canvas); canvases made; nodes the page gains.
// With S.deep (the card section) every paint on a 1080 x 1080 canvas too (fillRect, strokeRect, fill, stroke: its colour, transform,
// alpha, the rect last pathed) and each word's box (measureText's): the share of its pixels under 4.5:1 against its colour just before
// it is drawn (lo), and at toBlob the share of them changed since it was drawn (cov: a word covered by a later paint); every pass, each
// word's ink unclamped (raw: [left, top, right, bottom], measureText's actualBoundingBox; review round 4: the clamped box and the anchor
// passed a date and "fred" cut in half by the card's bottom edge)
const STUB = mode => {
  const S = window.__sh = { mode, calls: [], t0: 0, toast: [], ft: [], di: [], cv: 0, added: [], deep: false, ops: [], snap: [], rr: null, log: [], inner: 0, rp: false, mt: 0, bad: [] };
  const X = CanvasRenderingContext2D.prototype, T1 = c => !!c && c.width === 1080 && c.height === 1080, LU = []; for (let i = 0; i < 256; i++) { const v = i / 255; LU.push(v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)); }
  const lum = (r, g, b) => 0.2126 * LU[r] + 0.7152 * LU[g] + 0.0722 * LU[b], rgb = c => { const m = /^#([0-9a-f]{6})$/i.exec(String(c)); if (!m) return null; const n = parseInt(m[1], 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const st = (g, k) => ({ style: String(k === 'stroke' ? g.strokeStyle : g.fillStyle).toLowerCase(), id: g.getTransform().isIdentity, alpha: g.globalAlpha, comp: g.globalCompositeOperation });
  const box = (g, m, x, y) => { const L = Math.max(0, Math.floor(x - m.actualBoundingBoxLeft)), T = Math.max(0, Math.floor(y - m.actualBoundingBoxAscent)), R = Math.min(1080, Math.ceil(x + m.actualBoundingBoxRight)), B = Math.min(1080, Math.ceil(y + m.actualBoundingBoxDescent)); return [L, T, Math.max(1, R - L), Math.max(1, B - T)]; };
  ['roundRect', 'rect'].forEach(k => { const f = X[k]; if (f) X[k] = function (x, y, w, h) { S.rr = [x, y, w, h]; return f.apply(this, arguments); }; });
  ['fillRect', 'strokeRect'].forEach(k => { const f = X[k]; X[k] = function (x, y, w, h) { if (S.deep && T1(this.canvas)) S.ops.push(Object.assign({ op: k, a: [x, y, w, h] }, st(this, k === 'fillRect' ? 'fill' : 'stroke'))); return f.apply(this, arguments); }; });
  ['fill', 'stroke'].forEach(k => { const f = X[k]; X[k] = function () { if (S.deep && T1(this.canvas)) S.ops.push(Object.assign({ op: k, a: S.rr }, st(this, k))); return f.apply(this, arguments); }; });
  const tb = HTMLCanvasElement.prototype.toBlob; HTMLCanvasElement.prototype.toBlob = function () { if (S.deep && T1(this)) { const g = this.getContext('2d'); S.inner++;
    S.ft.forEach((f, i) => { const sn = S.snap[i]; if (!f.box || !sn) return; const [L, T, W, H] = f.box, d = g.getImageData(L, T, W, H).data; let n = 0; for (let k = 0; k < d.length; k += 4) if (Math.max(Math.abs(d[k] - sn[k]), Math.abs(d[k + 1] - sn[k + 1]), Math.abs(d[k + 2] - sn[k + 2])) > 8) n++; f.cov = +(n / (W * H)).toFixed(4); S.snap[i] = null; }); S.inner--; }
    return tb.apply(this, arguments); };
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#rdShare')) S.t0 = performance.now(); }, true);
  const ce = Document.prototype.createElement; Document.prototype.createElement = function (t) { if (String(t).toLowerCase() === 'canvas') S.cv++; return ce.apply(this, arguments); };
  const ft = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function (t, x, y) { if (!T1(this.canvas) || S.rp) return ft.apply(this, arguments);
    /* raw: the word's ink as measureText gives it, not clamped to the canvas (box, below, is clamped for the pixel reads: a word cut by
       the card's edge would pass any test on it) */
    /* na: the arguments it was given (the card's words take three: a fourth, maxWidth, squeezes the word or, NaN, draws nothing; review round 7) */
    const m = this.measureText(t), rec = { t: String(t), x, y, w: m.width, na: arguments.length, align: this.textAlign, font: this.font, raw: [x - m.actualBoundingBoxLeft, y - m.actualBoundingBoxAscent, x + m.actualBoundingBoxRight, y + m.actualBoundingBoxDescent].map(v => Math.round(v * 10) / 10) }; S.ft.push(rec); S.snap.push(null); if (!S.deep) return ft.apply(this, arguments);
    Object.assign(rec, st(this, 'fill')); const c = rgb(rec.style), b = rec.box = box(this, m, x, y), d = this.getImageData(b[0], b[1], b[2], b[3]).data; let lo = 0, mn = 99;
    if (c) { const lf = lum(c[0], c[1], c[2]); for (let k = 0; k < d.length; k += 4) { const l = lum(d[k], d[k + 1], d[k + 2]), q = (Math.max(l, lf) + .05) / (Math.min(l, lf) + .05); if (q < 4.5) lo++; if (q < mn) mn = q; } }
    rec.lo = c ? +(lo / (b[2] * b[3])).toFixed(4) : 1; rec.min = +mn.toFixed(2);
    /* ink (review round 7): the word as the call left it in its box (2 px round its ink) against the same word, with the same font, colour
       and alignment and no maxWidth, drawn on a scratch canvas holding the same pixels from before: [pixels the call changed, pixels
       differing from the scratch's], each by more than 8. A word drawn whole is [many, 0]; one that drew nothing (a NaN maxWidth, a clip
       left on, a zero alpha) or was squeezed or cut differs. measureText's box, lo, cov and the replay all pass a word that is not there */
    const iL = Math.max(0, Math.floor(x - m.actualBoundingBoxLeft) - 2), iT = Math.max(0, Math.floor(y - m.actualBoundingBoxAscent) - 2), iW = Math.max(1, Math.min(1080, Math.ceil(x + m.actualBoundingBoxRight) + 2) - iL), iH = Math.max(1, Math.min(1080, Math.ceil(y + m.actualBoundingBoxDescent) + 2) - iT), e0 = this.getImageData(iL, iT, iW, iH);
    const r = ft.apply(this, arguments); S.snap[S.snap.length - 1] = this.getImageData(b[0], b[1], b[2], b[3]).data;
    const e1 = this.getImageData(iL, iT, iW, iH).data, sc = ce.call(document, 'canvas'); sc.width = iW; sc.height = iH; const q = sc.getContext('2d', { willReadFrequently: true }); q.putImageData(e0, 0, 0);
    q.font = this.font; q.fillStyle = this.fillStyle; q.textAlign = this.textAlign; q.textBaseline = this.textBaseline; ft.call(q, t, x - iL, y - iT); const e2 = q.getImageData(0, 0, iW, iH).data;
    const df = (a, z) => { let n = 0; for (let k = 0; k < a.length; k += 4) if (Math.max(Math.abs(a[k] - z[k]), Math.abs(a[k + 1] - z[k + 1]), Math.abs(a[k + 2] - z[k + 2])) > 8) n++; return n; }; rec.ink = [df(e0.data, e1), df(e1, e2)]; return r; };
  const di = CanvasRenderingContext2D.prototype.drawImage; CanvasRenderingContext2D.prototype.drawImage = function (img) { if (this.canvas.width === 1080 && this.canvas.height === 1080 && !S.rp) S.di.push({ src: img && img.src || '', a: [].slice.call(arguments, 1) }); return di.apply(this, arguments); };
  /* every call and every state set on a 1080 x 1080 context, whatever it is (S.log: the card's whole drawing, in order, with its own
     arguments: what draws it can be replayed, and a call or state the card never uses is seen); the stub's own calls inside its hooks
     (S.inner) and the replay (S.rp) not logged; measureText counted (S.mt: the work of laying the name out) */
  for (const k of Object.getOwnPropertyNames(X)) { const d = Object.getOwnPropertyDescriptor(X, k); if (k === 'constructor' || !d.configurable) continue;
    if (typeof d.value === 'function') { const f = d.value; X[k] = function () { if (!S.inner && !S.rp && T1(this.canvas)) { if (k === 'measureText') S.mt++; if (S.deep) S.log.push({ m: k, a: [...arguments] }); } S.inner++; try { return f.apply(this, arguments); } finally { S.inner--; } }; }
    else if (d.set) { const set = d.set; Object.defineProperty(X, k, { configurable: true, enumerable: d.enumerable, get: d.get, set(v) { if (S.deep && !S.inner && !S.rp && T1(this.canvas)) S.log.push({ p: k, v }); return set.call(this, v); } }); } }
  document.addEventListener('DOMContentLoaded', () => { const t = document.getElementById('toast'); if (t) new MutationObserver(() => { if (t.classList.contains('show')) S.toast.push(t.textContent); }).observe(t, { attributes: true, childList: true, characterData: true, subtree: true });
    new MutationObserver(rs => rs.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1 && (n.matches('canvas, img, svg, a[download]') || n.querySelector('canvas, img, a[download]'))) S.added.push(n.tagName + (n.closest && n.closest('.rd-modal') ? '@detail' : '') + (n.matches('a[download]') ? ':' + n.getAttribute('download') : '')); }))).observe(document.documentElement, { childList: true, subtree: true }); });
  if (mode === 'native') return;
  const P = Navigator.prototype, def = (k, v) => Object.defineProperty(P, k, { configurable: true, writable: true, value: v });
  if (mode === 'none') { def('share', undefined); def('canShare', undefined); return; }
  /* thru (WebKit): the engine's own canShare and share, each call recorded and passed on with the receiver it was given (no sheet opens
     headless: share resolves) */
  if (mode === 'thru') { const C = P.canShare, Sh = P.share; if (typeof C !== 'function' || typeof Sh !== 'function') return;
    def('canShare', function (d) { try { const v = C.call(this, d); S.can = v; return v; } catch (e) { S.bad.push('canShare: ' + e.message); throw e; } });
    def('share', async function (d) { const f = (d && d.files) || [], rec = { dt: S.t0 ? Math.round(performance.now() - S.t0) : null, act: navigator.userActivation ? navigator.userActivation.isActive : null, keys: Object.keys(d || {}).sort(), n: f.length, name: f[0] && f[0].name, type: f[0] && f[0].type, size: f[0] && f[0].size, file: f[0] instanceof File, url: null, can: S.can, res: null };
      S.calls.push(rec); let pr; try { pr = Sh.call(this, d); } catch (e) { pr = Promise.reject(e); } if (f[0]) rec.url = await new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(f[0]); });
      try { const v = await pr; rec.res = 'resolved'; return v; } catch (e) { rec.res = e.name + ': ' + e.message; if (e instanceof TypeError) S.bad.push('share: ' + e.message); throw e; } });
    return; }
  /* each refuses a receiver other than a Navigator, as every engine's does (WebIDL: Chrome's "Illegal invocation", WebKit's "Can only call
     Navigator.canShare on instances of Navigator"; review round 5: stand-ins taking any receiver passed a share and canShare taken off
     navigator, which on every phone downloads the card and never opens the sheet); each refusal recorded (S.bad) */
  def('canShare', function (d) { if (!(this instanceof Navigator)) { S.bad.push('canShare'); throw new TypeError('Illegal invocation'); } return S.mode !== 'cannot' && !!(d && d.files && d.files.length && [...d.files].every(f => f instanceof File && f.type === 'image/png')); });
  def('share', async function (d) { if (!(this instanceof Navigator)) { S.bad.push('share'); throw new TypeError('Illegal invocation'); } const t = performance.now(), f = (d && d.files) || [], rec = { dt: S.t0 ? Math.round(t - S.t0) : null, act: navigator.userActivation ? navigator.userActivation.isActive : null, keys: Object.keys(d || {}).sort(), n: f.length, name: f[0] && f[0].name, type: f[0] && f[0].type, size: f[0] && f[0].size, file: f[0] instanceof File, url: null };
    S.calls.push(rec); if (f[0]) rec.url = await new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(f[0]); });
    if (S.mode === 'slow') await new Promise(r => setTimeout(r, 800));
    if (S.mode === 'abort') throw new DOMException('Share canceled', 'AbortError'); if (S.mode === 'notallowed') throw new DOMException('Not allowed', 'NotAllowedError'); });
};

const NOW = '2026-10-29T15:00:00-07:00';
const SEED = await seedStorage({ seed: 'races' }, PAGE), RSET = SEED.__settings; delete SEED.__settings; /* the kit's races: kitr1-7 done, kitr8 to come */
const FRESH = { 'bluebird.raceSite.v1': { since: '2026-01-01T00:00:00.000Z', done: {} } }; /* this device's mark began before kitr6 and kitr7 were saved */
const quiet = e => !/Not allowed to load local resource|Failed to load resource|net::ERR/.test(e); /* (WebKit on file:// refuses the page's own fonts and icons: main's too) */
/* the page opened with the stub in place (it is added, then the page loaded again: open() seeds before the first load) */
async function openR(o = {}) {
  const x = await open(o.file || HOOKED, Object.assign({ athlete: 'A', browser: o.wk ? await WK() : browser, motion: false, repo: REPO, now: NOW, settle: 300 }, o, {
    settings: Object.assign({}, RSET, o.settings || {}), storage: Object.assign({}, SEED, FRESH, o.storage || {}), route: o.route || (() => null) }));
  await x.ctx.addInitScript(STUB, o.mode || 'ok'); await reload(x.p); await sleep(400);
  if (!o.noErrs) ERRS.push(x.errors); x.p.on('console', m => { if (m.type() === 'warning') WARNS.push((o.wk ? 'webkit: ' : '') + m.text()); }); x.p.on('dialog', d => d.accept()); return x;
}
const tab = async (p, v) => { await p.click('nav.tabs button[data-view=' + v + ']'); await until(() => p.evaluate(v => document.getElementById('view-' + v).classList.contains('active'), v)); await settle(p, 150); };
const sport = async (p, s) => { await p.click('#sportBtn'); await p.click('#sportMenu [data-sport=' + s + ']'); await until(() => p.evaluate(s => document.documentElement.classList.contains('run-theme') === (s === 'run'), s)); await settle(p, 150); };
/* a race's detail opened from the Races list, its site drawn (n figures) where it has one */
async function race(p, id, n) {
  if (!(await p.evaluate(() => document.getElementById('view-races').classList.contains('active')))) await tab(p, 'races');
  await p.evaluate(id => document.querySelector('#raceList [data-race-open="' + id + '"]').click(), id);
  await until(() => p.evaluate(id => { const m = document.querySelector('.rd-modal'); return m && !m.hidden && !!document.querySelector('.rd-modal .rd-hero'); }, id), 8000);
  if (n) await until(() => p.evaluate(n => { const b = document.getElementById('rdWin'); return !!b && b.querySelectorAll('.rw-s svg').length === n; }, n), 15000);
  await sleep(200);
}
const back = async p => { await p.click('.rd-modal .rd-back'); await until(() => p.evaluate(() => document.querySelector('.rd-modal').hidden)); await sleep(150); };
const SH = p => p.evaluate(() => { const S = window.__sh; return { calls: S.calls.map(c => Object.assign({}, c, { url: undefined, len: c.url ? c.url.length : 0 })), toast: S.toast.slice(), cv: S.cv, added: S.added.slice(), makes: window.__q105m || 0, fw: window.__q105fw || 0 }; });
const lastUrl = p => p.evaluate(() => { const c = window.__sh.calls; return c.length ? c[c.length - 1].url : null; });
const tap = async (p, n = 1) => { const c0 = (await SH(p)).calls.length; await p.click('#rdShare'); return until(async () => { const s = await SH(p); return s.calls.length >= c0 + n && s.calls.slice(c0).every(c => c.len) ? s : null; }, 10000, 50); };
const b64 = u => Buffer.from(String(u).split(',')[1] || '', 'base64');
/* a PNG's size from its header */
const pngWH = b => b.length > 24 && b.slice(1, 4).toString() === 'PNG' ? [b.readUInt32BE(16), b.readUInt32BE(20)] : null;
/* the Share buttons on the open race's detail, by any of the three: the id, what a tap does (data-rd=share) or the words */
const shares = p => p.evaluate(() => [...document.querySelectorAll('.rd-modal #rdShare, .rd-modal [data-rd="share"], .rd-modal button')].filter(e => e.id === 'rdShare' || e.dataset.rd === 'share' || /share image/i.test(e.textContent)).length);
/* the race's detail's button and site, laid out. seen: the hit test at the button's middle lands on it and, as that lands on a see-through
   button too, it is not hidden and neither it nor any box round it is see-through, filtered, clipped or masked (q104's seen; its colours
   are not read) */
const geo = p => p.evaluate(() => { const b = document.getElementById('rdShare'), w = document.getElementById('rdWin'), h = document.querySelector('.rd-modal:not([hidden]) .rd-hero'), R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(v => Math.round(v * 10) / 10); };
  if (b) b.scrollIntoView({ block: 'nearest' }); const r = b ? b.getBoundingClientRect() : null, top = r ? document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) : null, sh = document.querySelector('.rd-modal .rd-shell');
  const ic = b && b.querySelector('svg'), ir = ic ? ic.getBoundingClientRect() : null;
  let op = 1, plain = !!b && getComputedStyle(b).visibility === 'visible'; for (let e = b; e; e = e.parentElement) { const c = getComputedStyle(e); op *= +c.opacity; if (c.filter !== 'none' || c.clipPath !== 'none' || (c.maskImage || 'none') !== 'none') plain = false; }
  return { btn: R(b), site: R(w), hero: R(h), icon: ir ? [Math.round(ir.width * 10) / 10, Math.round(ir.height * 10) / 10] : null, fs: b ? parseFloat(getComputedStyle(b).fontSize) : null, seen: !!(top && b && (top === b || b.contains(top))) && plain && op > .99, op, plain, vw: innerWidth, vh: innerHeight, text: b ? b.textContent.trim() : null, type: b ? b.type : null, tag: b ? b.tagName : null,
    after: !!(b && h && h.nextElementSibling === b.parentElement), beforeWins: !!(b && b.parentElement.nextElementSibling && /Wins/.test(b.parentElement.nextElementSibling.textContent || '')), siteInHero: !!(w && h && h.lastElementChild === w), shellRight: sh ? sh.getBoundingClientRect().right : innerWidth }; });
/* images the page shows by a data: PNG, JPEG or WebP or a blob: URL, by any route: an element's or its ::before / ::after's background,
   border image, mask, list marker or content, or an img, image, source, video, object or embed's src, href, srcset or poster (a preview
   of the card is one, whatever carries it); each as tag#id:property */
const shown = p => p.evaluate(() => { const re = /(data:image\/(png|jpeg|webp)|blob:)/i, out = [], nm = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).join('.') : '');
  for (const e of document.querySelectorAll('*')) { for (const ps of [null, '::before', '::after']) { const c = getComputedStyle(e, ps); for (const k of ['backgroundImage', 'borderImageSource', 'maskImage', 'webkitMaskImage', 'listStyleImage', 'content']) if (re.test(c[k] || '')) out.push(nm(e) + (ps || '') + ':' + k); }
    for (const k of ['src', 'href', 'xlink:href', 'srcset', 'poster', 'data']) if (re.test(e.getAttribute(k) || '')) out.push(nm(e) + ':' + k); }
  return out; });
const newShown = (a, b) => b.filter(v => !a.includes(v));
/* the page's <a download> links (the download's is gone at once) */
const links = p => p.evaluate(() => document.querySelectorAll('a[download]').length);
/* what the page keeps on the device: localStorage, sessionStorage, IndexedDB (every database, each store's key count) and Cache Storage (the
   app keeps a journal and Strava there; a card kept would show) */
const stored = p => p.evaluate(async () => { const ls = {};
  for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); ls[k] = localStorage.getItem(k); } for (let i = 0; i < sessionStorage.length; i++) { const k = sessionStorage.key(i); ls['session:' + k] = sessionStorage.getItem(k); }
  const idb = {}; for (const db of indexedDB.databases ? await indexedDB.databases() : []) idb[db.name] = await new Promise(ok => { const q = indexedDB.open(db.name); q.onerror = () => ok('?'); q.onsuccess = async () => { const D = q.result, o = {};
    for (const n of D.objectStoreNames) o[n] = await new Promise(k => { const r = D.transaction(n).objectStore(n).count(); r.onsuccess = () => k(r.result); r.onerror = () => k(-1); }); D.close(); ok(o); }; });
  let cs = null; try { cs = typeof caches === 'undefined' ? null : (await caches.keys()).sort(); } catch (e) { cs = 'n/a'; }
  return { ls, idb, cs }; });
const overlaps = (a, b) => !!(a && b) && a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];

const sections = [];
const section = (name, fn) => sections.push([name, fn]);

/* ---------------------------------------------------------------- cache, bundle */
section('cache', async () => {
  const sw = fs.readFileSync(path.join(path.dirname(PAGE), 'sw.js'), 'utf8'), cache = (/const CACHE = '([^']+)'/.exec(sw) || [])[1], build = (/const APP_BUILD='([^']+)'/.exec(SRC) || [])[1], v = s => +((/v(\d+)$/.exec(s || '') || [])[1] || 0);
  ok(cache && cache === build && v(build) >= 129, 'cache: sw.js CACHE = APP_BUILD, v129 or later (' + build + ')', { cache, build });
  if (refGone('cache')) return;
  const blk = s => [(/<style id="fwCss">[\s\S]*?<\/style>/.exec(s) || [''])[0], (/<script id="fwJs">[\s\S]*?<\/script>/.exec(s) || [''])[0]], m = fs.readFileSync(REF, 'utf8'), a = blk(SRC), b = blk(m);
  ok(a[0].length > 1000 && a[1].length > 1000 && a[0] === b[0] && a[1] === b[1] && /fred world v9 start/.test(a[1]), 'cache: the fred world bundle, both blocks, byte for byte main’s (v9 unchanged)', { css: a[0] === b[0], js: a[1] === b[1] });
});

/* ---------------------------------------------------------------- the button: which races, where */
section('button', async () => {
  if (refGone('button')) return;
  { const x = await openR(), p = x.p;
    /* more races, saved now: a win the spreadsheet importer brought in (source csv), a podium with no finish time */
    await p.evaluate(() => { const Q = window.__q105, k7 = Q.getRace('kitr7'); Q.upsertRace(Object.assign(JSON.parse(JSON.stringify(k7)), { id: 'csv1', date: '2026-09-20', name: 'Harvest 70.3', source: 'csv', wins: null, overall: Object.assign({}, k7.overall, { agPlace: 2, agFinishers: 90 }) }));
      Q.upsertRace({ id: 'nt1', date: '2026-09-27', name: 'No clock sprint', type: 'sprint', status: 'done', overall: { agPlace: 1, agFinishers: 30 } }); });
    const R = {}; for (const id of ['kitr1', 'kitr2', 'kitr3', 'kitr4', 'kitr5', 'kitr6', 'kitr7', 'kitr8', 'csv1', 'nt1']) { await race(p, id); R[id] = Object.assign({ btn: await shares(p) }, await p.evaluate(() => ({ id: !!document.getElementById('rdShare'), site: !!document.getElementById('rdWin'), rows: document.querySelectorAll('.rd-modal .sc-row').length }))); await back(p); }
    const want = { kitr1: 0, kitr2: 0, kitr3: 1, kitr4: 0, kitr5: 1, kitr6: 1, kitr7: 1, kitr8: 0, csv1: 1, nt1: 0 };
    ok(Object.keys(want).every(k => R[k].btn === want[k] && R[k].id === !!want[k] && R[k].site === !!want[k] && R[k].rows === want[k]), 'button: on every race whose site shows (kitr3, kitr5, kitr7: a PR; kitr6: a place 1-3; an imported win, source csv) and on no other (a first race at a distance with no podium, a race to come, a podium with no finish time): one, always with the site, never without it', R);
    await x.close(); }
  /* its place, size and look at each width and text size, the ride's and the run's side; the site laid out as on main's page */
  const LOOKS = [['390', 390, 844, 1], ['390-150', 390, 844, 1.5], ['320-200', 320, 568, 2], ['430-200', 430, 932, 2], ['run', 390, 844, 1, 'run'], ['1280', 1280, 800, 1]];
  for (const [name, w, h, scale, sp] of LOOKS) {
    const G = []; for (const f of [HOOKED, REF]) { const x = await openR({ file: f, width: w, height: h, scale }), p = x.p; if (sp) await sport(p, sp); await race(p, 'kitr7', w >= 1100 ? 6 : 4); await settle(p, 200);
      const g = await geo(p), top = await p.evaluate(() => { const s = document.querySelector('.rd-modal .rd-shell'); s.scrollTop = 0; return 0; }); await sleep(100);
      g.atTop = await p.evaluate(() => { const w = document.getElementById('rdWin'), h = document.querySelector('.rd-modal .rd-hero'), R = e => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(v => Math.round(v * 10) / 10); }; return { site: R(w), hero: R(h) }; });
      g.text0 = await p.evaluate(() => { const b = document.querySelector('.rd-modal .rd-body').cloneNode(true); b.querySelectorAll('#rdShare').forEach(e => e.remove()); /* (the button only: anything else in its row is words the detail gained) */ return b.innerText.replace(/\s+/g, ' ').trim(); });
      G.push(g); await x.close(); }
    const [g, m] = G;
    ok(!!g.btn && g.tag === 'BUTTON' && g.type === 'button' && g.text === 'Share image' && g.btn[2] >= 44 && g.btn[3] >= 44 && g.seen && g.btn[0] >= 0 && g.btn[0] + g.btn[2] <= Math.min(g.vw, g.shellRight) + .5 && g.btn[1] >= 0 && g.btn[1] + g.btn[3] <= g.vh,
      `button: ${name}: “Share image”, a button, 44 px or more each way, inside the screen and seen (nothing over its middle, not see-through)`, g);
    ok(!!g.icon && g.icon.every(v => Math.abs(v - 1.25 * g.fs) <= 1) && Math.abs(g.icon[0] - 20 * scale) <= 1.5, `button: ${name}: its icon grows with the text: 1.25 x the button’s font size each way (${1.25 * g.fs} px; 20 px at 100%, 40 at 200%)`, { icon: g.icon, fs: g.fs, scale });
    ok(g.after && g.beforeWins && g.siteInHero && !overlaps(g.btn, g.site) && !overlaps(g.btn, g.hero), `button: ${name}: right after the hero (the site its last part), before the Wins card: never over the arch, the banner or the figures`, { after: g.after, beforeWins: g.beforeWins, siteInHero: g.siteInHero, btn: g.btn, site: g.site, hero: g.hero });
    ok(!m.btn && J(g.atTop) === J(m.atTop), `button: ${name}: item 104’s site keeps its place and size (the hero and #rdWin laid out exactly as on main’s page)`, { mine: g.atTop, main: m.atTop });
    ok(g.text0 === m.text0, `button: ${name}: titles only: the detail says exactly what main’s says, the button’s label aside`, { mine: g.text0.slice(0, 200), main: m.text0.slice(0, 200) });
  }
  /* print and forced colours */
  { const x = await openR(), p = x.p; await race(p, 'kitr7', 4);
    await p.emulateMedia({ media: 'print' }); const pr = await p.evaluate(() => { const r = document.querySelector('.sc-row'), b = document.getElementById('rdShare'); return { row: getComputedStyle(r).display, rects: b.getClientRects().length }; }); await p.emulateMedia({ media: 'screen' });
    ok(pr.row === 'none' && pr.rects === 0, 'button: print hides it', pr);
    await p.emulateMedia({ forcedColors: 'active' }); await sleep(200); const fc = await p.evaluate(() => { const b = document.getElementById('rdShare'), c = getComputedStyle(b), r = b.getBoundingClientRect(); return { fc: matchMedia('(forced-colors: active)').matches, disp: c.display, vis: c.visibility, bw: parseFloat(c.borderTopWidth), bs: c.borderTopStyle, bl: parseFloat(c.borderLeftWidth), w: r.width, h: r.height, text: b.textContent.trim() }; });
    ok(fc.fc && fc.disp !== 'none' && fc.vis === 'visible' && fc.bw >= 1 && fc.bl >= 1 && fc.bs === 'solid' && fc.w >= 44 && fc.h >= 44 && fc.text === 'Share image', 'button: forced colours keep it a button with an edge', fc);
    await x.close(); }
});

/* ---------------------------------------------------------------- the card */
const figSvg = (p, rider) => p.evaluate(rider => { const F = window.FW, Q = window.__q105, n = s => s.replace(/fw-([pb])\d+/g, 'fw-$1#'), rd = rider || Q.riderNow();
  return { r: n(F.plain(F.riderOutfit(rd, [], { medal: true, armL: 'up', armR: 'up' }))), f: n(F.plain(F.bird({ champ: true }))) }; }, rider || null);
const drawn = p => p.evaluate(() => { const S = window.__sh, n = s => s.replace(/fw-([pb])\d+/g, 'fw-$1#'); return { ops: S.ops.slice(), ft: S.ft.slice(), di: S.di.map(d => { const svg = d.src.startsWith('data:image/svg+xml') ? decodeURIComponent(d.src.slice(d.src.indexOf(',') + 1)) : null; return { data: d.src.startsWith('data:image/svg+xml'), svg: svg && n(svg), a: d.a }; }) }; });
const deep = (p, on) => p.evaluate(on => { const S = window.__sh; if (on) { S.ft.length = 0; S.snap.length = 0; S.di.length = 0; S.ops.length = 0; S.log.length = 0; } S.deep = on; }, on);
/* the card's five colours (the tint, the name's ink, fred blue, navy, white): every paint and word in one of them */
const PAL = ['#e6f1f6', '#0d0d0d', '#179bcc', '#1c2440', '#ffffff'];
/* what the card paints (S.ops) against the decided look: the tint; two fred-blue posts 4% in (18 px, navy edges) from the beam to the band;
   the chequered beam (a navy 26 px bar, white 10 px squares in two rows: the site's at twice its size) and its navy outline; the navy
   banner (the one fill); the navy band at the foot; every paint and word in the five colours, untransformed, opaque; nothing else (no
   confetti, no stray mark) */
function shapes(ops, ft) {
  const fr = ops.filter(o => o.op === 'fillRect'), sr = ops.filter(o => o.op === 'strokeRect'), fl = ops.filter(o => o.op === 'fill'), sk = ops.filter(o => o.op === 'stroke');
  const plain = [...ops, ...ft].every(o => PAL.includes(o.style) && o.id === true && o.alpha === 1 && o.comp === 'source-over');
  const tint = !!fr[0] && J(fr[0].a) === J([0, 0, 1080, 1080]) && fr[0].style === '#e6f1f6';
  const band = fr.filter(o => o.a[0] === 0 && o.a[2] === 1080 && o.a[1] + o.a[3] === 1080 && o.a[1] > 900 && o.style === '#1c2440'), G = band.length === 1 ? band[0].a[1] : null;
  const beam = fr.filter(o => o.style === '#1c2440' && o.a[3] === 26 && o.a[2] > 1000), by = beam.length === 1 ? beam[0].a[1] : null, bx = beam.length === 1 ? beam[0].a[0] : null;
  const posts = fr.filter(o => o.style === '#179bcc'), pe = sr.filter(o => o.style === '#1c2440');
  const postsOk = posts.length === 2 && J(posts.map(o => o.a[0])) === J([43, 1019]) && posts.every(o => o.a[2] === 18 && o.a[1] === by && o.a[1] + o.a[3] === G) && pe.length === 2 && sr.length === 2;
  const sq = fr.filter(o => o.style === '#ffffff'), sqOk = sq.length > 80 && sq.every(o => o.a[2] === 10 && o.a[3] === 10 && o.a[0] >= bx && o.a[1] >= by && o.a[1] + o.a[3] <= by + 26) && new Set(sq.map(o => o.a[1])).size === 2;
  const ban = fl.length === 1 && fl[0].style === '#1c2440' && fl[0].a ? fl[0].a : null, outline = sk.length === 1 && sk[0].style === '#1c2440' && !!sk[0].a && sk[0].a[1] === by + 1.5;
  const known = fr.length === 1 + band.length + beam.length + posts.length + sq.length && ops.length === fr.length + sr.length + fl.length + sk.length;
  return { ok: !!(plain && tint && G && by != null && postsOk && sqOk && ban && outline && known), plain, tint, G, beam: by, bx, bW: beam.length === 1 ? beam[0].a[2] : null, posts: postsOk, squares: [sq.length, sqOk], ban, outline, known, n: ops.length,
    odd: [...ops, ...ft].filter(o => !(PAL.includes(o.style) && o.id === true && o.alpha === 1 && o.comp === 'source-over')).slice(0, 4).map(o => ({ op: o.op || o.t, style: o.style, id: o.id, alpha: o.alpha })) };
}
/* where the figures must stand, from the logged choice alone (never scMake's own boxes): the art from 12 px under the banner to the band;
   the rider 92% of its height, its middle 38% across; fred 66%, 61%; each on the art's foot, its aspect FW.box's of a fresh rwFig */
const expBoxes = (p, art, G, rider) => p.evaluate(([art, G, rider]) => { const Q = window.__q105, rd = rider || Q.riderNow(), o = {};
  for (const [t, h, x] of [['r', .92, .38], ['f', .66, .61]]) { const b = FW.box(Q.rwFig({ t }, rd)), fh = Math.round((G - art) * h), fw = Math.round(fh * b.w / b.h); o[t] = [Math.round(12 + 1056 * x - fw / 2), G - fh, fw, fh]; } return o; }, [art, G, rider || null]);
const near = (a, b, k = 1) => !!a && !!b && a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) <= k);
/* the PNG's pixels: reds near the four the round swapped out (n) and coral (the medal's); outside the figures' boxes any saturated red at
   all (a hue within 15 degrees of red, saturation over .5: nothing outside the figures is red); the beam's two rows of squares (each
   10 px sample across the beam either side of the banner: the top row's and the bottom row's opposite, alternating along it) */
const pix = (p, u, boxes, sh) => p.evaluate(async ([u, boxes, sh]) => { const i = new Image(); i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = 1080; c.height = 1080; const g = c.getContext('2d'); g.drawImage(i, 0, 0);
  const D = g.getImageData(0, 0, 1080, 1080).data, R = [[0xE2, 0x46, 0x3F], [0xFF, 0x4D, 0x5E], [0xEA, 0x23, 0x3A], [0xFF, 0, 0]], inB = (x, y) => Object.values(boxes).some(([X, Y, W, H]) => x >= X && x < X + W && y >= Y && y < Y + H);
  let n = 0, coral = 0, hue = 0; for (let y = 0; y < 1080; y++) for (let x = 0; x < 1080; x++) { const k = (y * 1080 + x) * 4, r = D[k], gg = D[k + 1], b = D[k + 2];
    if (R.some(q => Math.max(Math.abs(r - q[0]), Math.abs(gg - q[1]), Math.abs(b - q[2])) <= 12)) n++; if (Math.max(Math.abs(r - 0xF2), Math.abs(gg - 0x6B), Math.abs(b - 0x5B)) <= 10) coral++;
    if (!inB(x, y)) { const mx = Math.max(r, gg, b), mn = Math.min(r, gg, b); if (mx > 60 && (mx - mn) / mx > .5 && mx === r) { const h = 60 * (gg - b) / (mx - mn); if (h <= 15 && h >= -15) hue++; } } }
  const P = (x, y) => { const k = (y * 1080 + x) * 4; return [D[k], D[k + 1], D[k + 2]]; }, cls = q => Math.max(Math.abs(q[0] - 0x1C), Math.abs(q[1] - 0x24), Math.abs(q[2] - 0x40)) <= 48 ? 'n' : Math.min(...q) >= 200 ? 'w' : '?';
  const beam = []; if (sh.beam != null && sh.bx != null && sh.ban) for (let k = 0, x = sh.bx + 8; x < sh.bx + sh.bW - 8; k++, x += 10) { if (x >= sh.ban[0] - 6 && x <= sh.ban[0] + sh.ban[2] + 6) continue; beam.push([k, cls(P(x, sh.beam + 8)), cls(P(x, sh.beam + 18))]); }
  /* the card's edge, its outer 4 px all round: only the tint above the band and the band's navy (within 2), so nothing is cut by the edge */
  let edge = 0; const eg = []; if (sh.G != null) for (let y = 0; y < 1080; y++) for (let x = 0; x < 1080; x++) { if (x >= 4 && x < 1076 && y >= 4 && y < 1076) continue; const q = P(x, y), w = y < sh.G ? [0xE6, 0xF1, 0xF6] : [0x1C, 0x24, 0x40];
    if (Math.max(Math.abs(q[0] - w[0]), Math.abs(q[1] - w[1]), Math.abs(q[2] - w[2])) > 2) { edge++; if (eg.length < 4) eg.push([x, y, q]); } }
  const f = beam.length ? beam[0] : null, two = beam.length >= 40 && beam.every(([k, a, b]) => a !== '?' && b !== '?' && a !== b && (a === f[1]) === ((k - f[0]) % 2 === 0));
  return { n, coral, hue, edge: sh.G != null ? edge : -1, eg, beam: { n: beam.length, two, odd: beam.filter(([k, a, b]) => a === '?' || b === '?' || a === b).slice(0, 4) } }; }, [u, boxes, sh]);
/* the card's whole drawing (S.log) against what the card is: every call one the card makes (the paints above, its words by fillText,
   save, restore, a rect or rounded rect pathed and clipped, measureText, the two images, the readback per figure) and every state set one
   it sets (its colours, fonts, alignments, a 3 px line): no strokeText, putImageData, clearRect, shadow, filter, alpha or composite, no
   path but the rects; and that drawing replayed on a fresh canvas in this engine is the shared PNG, pixel for pixel (any mark made by a
   route the log does not see differs) */
const CALLS = ['fillRect', 'strokeRect', 'fillText', 'measureText', 'save', 'restore', 'beginPath', 'roundRect', 'rect', 'clip', 'fill', 'stroke', 'drawImage', 'getImageData'], SETS = ['fillStyle', 'strokeStyle', 'lineWidth', 'font', 'textAlign', 'textBaseline'];
const replay = (p, u) => p.evaluate(async ([u, CALLS, SETS]) => { const S = window.__sh, L = S.log.slice(), i = new Image(); i.src = u; await i.decode();
  const a = document.createElement('canvas'); a.width = a.height = 1080; const ga = a.getContext('2d', { willReadFrequently: true }); ga.drawImage(i, 0, 0); const A = ga.getImageData(0, 0, 1080, 1080).data;
  S.rp = true; let B; try { const c = document.createElement('canvas'); c.width = c.height = 1080; const g = c.getContext('2d', { willReadFrequently: true }); for (const e of L) { if (e.m) g[e.m](...e.a); else g[e.p] = e.v; } B = g.getImageData(0, 0, 1080, 1080).data; } finally { S.rp = false; }
  let d = 0, mx = 0; for (let k = 0; k < A.length; k += 4) { const v = Math.max(Math.abs(A[k] - B[k]), Math.abs(A[k + 1] - B[k + 1]), Math.abs(A[k + 2] - B[k + 2]), Math.abs(A[k + 3] - B[k + 3])); if (v > 2) d++; if (v > mx) mx = v; }
  const calls = [...new Set(L.filter(e => e.m).map(e => e.m))], sets = [...new Set(L.filter(e => e.p).map(e => e.p))], lw = [...new Set(L.filter(e => e.p === 'lineWidth').map(e => e.v))];
  return { n: L.length, odd: calls.filter(k => !CALLS.includes(k)).concat(sets.filter(k => !SETS.includes(k))), lw, words: L.filter(e => e.m && /Text$/.test(e.m) && e.m !== 'measureText').map(e => e.m + ':' + String(e.a[0]).slice(0, 30)), d, max: mx }; }, [u, CALLS, SETS]);
const replayOk = r => !!r && r.n > 100 && !r.odd.length && J(r.lw) === J([3]) && r.words.every(w => w.startsWith('fillText:')) && r.d === 0;
/* a word's left edge as drawn */
const left = f => f.align === 'center' ? f.x - f.w / 2 : f.align === 'right' ? f.x - f.w : f.x;
/* a word whole on the card: its advance inside the 40 px margins and its ink (raw, unclamped) inside them too, top to bottom on the card
   (1 px for the ink's rounding); not the anchor or a box clamped to the canvas, which a word cut by the card's edge passes */
/* a word drawn as it is (review round 7): three arguments (no maxWidth) and its box as the same word drawn plain leaves it (ink: [changed, differing]) */
const inked = f => f.na === 3 && !!f.ink && f.ink[0] > 0 && f.ink[1] === 0;
const whole = f => left(f) >= 40 && left(f) + f.w <= 1040 && !!f.raw && f.raw[0] >= 39 && f.raw[2] <= 1041 && f.raw[1] >= 0 && f.raw[3] <= 1080;
section('card', async () => {
  const x = await openR({ settings: { holidayLooks: true } }), p = x.p; await race(p, 'kitr7', 4);
  await p.evaluate(() => { window.__q105fr = 0; window.__q105wr = ['friend', 'ashley', 'scene'].map(k => { const f = FW[k]; FW[k] = function () { window.__q105fr++; return f.apply(this, arguments); }; return FW[k] !== f; }); });
  await deep(p, true); const s = await tap(p); await deep(p, false); const c = s && s.calls[0], bytes = b64(await lastUrl(p)), wh = pngWH(bytes), d = await drawn(p), want = await figSvg(p), rp = await replay(p, await lastUrl(p));
  const fr = await p.evaluate(() => window.__q105wr.every(Boolean) ? window.__q105fr : -1); /* (-1: FW could not be watched) */
  ok(!!c && s.calls.length === 1 && c.n === 1 && c.file && c.type === 'image/png' && c.name === 'fred-race-2026-06-07.png' && J(c.keys) === J(['files']) && J(wh) === J([1080, 1080]) && bytes.length === c.size,
    'card: a tap shares one File: image/png, fred-race-2026-06-07.png (the race’s date only), a 1080 x 1080 PNG; files only (no title, no text)', { c, wh, len: bytes.length });
  /* what it draws: the words, each inside the card in the app's font; the two figures */
  /* (the app's --font as a canvas spells it back: Chromium's canvas names BlinkMacSystemFont system-ui) */
  const ui = await p.evaluate(() => { const f = getComputedStyle(document.documentElement).getPropertyValue('--font').trim(), g = document.createElement('canvas').getContext('2d'); g.font = '700 40px ' + f;
    return { name: document.querySelector('.rd-modal .rd-name').textContent.trim(), label: document.querySelector('#rdWin .rw-l').textContent, time: document.querySelector('#rdWin .rw-t').textContent, date: window.__q105.rfDateLong('2026-06-07'), font: f, canvas: g.font.replace(/^.*?\d+px\s*/, '') }; });
  const words = d.ft.map(f => f.t), inside = d.ft.every(whole);
  const fam = s => s.replace(/["']/g, '').replace(/\s*,\s*/g, ','), fams = [...new Set(d.ft.map(f => fam(f.font.replace(/^.*?\d+px\s*/, ''))))];
  ok(J(words) === J([ui.name, ui.label, ui.time, ui.date, 'fred']) && inside && fams.length === 1 && fams[0] === fam(ui.canvas) && fam(ui.font).split(',').length === fams[0].split(',').length,
    'card: its words are the race’s name, what it won and its time as the banner says them, the date and “fred”, each inside the card in the app’s --font exactly (the system stack: no web font, none put before it); no other word', { words, ui, inside, raw: d.ft.map(f => f.raw), fams });
  /* each word at AA contrast with what lies under it, and nothing painted over it after: 4.5:1 for every word, the large ones too (the
     card is seen scaled down: on a 375 px screen its 34 px date is about 12 px) */
  ok(d.ft.length === 5 && d.ft.every(f => !!f.box && f.lo <= .02 && f.cov <= .01), 'card: every word at AA contrast (4.5:1 or more against what lies under it, for all but 2% of its box) and no later paint over it (1% of its box changed at most)',
    d.ft.map(f => ({ t: f.t.slice(0, 24), style: f.style, lo: f.lo, min: f.min, cov: f.cov })));
  /* (review round 7) each word on the card as drawn: given no maxWidth, and its box after the call exactly the same word drawn plain on the
     same pixels (a NaN maxWidth drew no race name, and no time, yet passed every check above: they read measureText's box) */
  ok(d.ft.length === 5 && d.ft.every(inked), 'card: every word is on the card, whole and unsqueezed: drawn with no maxWidth, its pixels exactly the same word drawn plain over the same pixels (none missing, squeezed or cut)', d.ft.map(f => ({ t: f.t.slice(0, 24), na: f.na, ink: f.ink })));
  const sh = shapes(d.ops, d.ft), art = sh.ban ? sh.ban[1] + sh.ban[3] + 12 : null, exp = sh.G && art ? await expBoxes(p, art, sh.G) : null;
  ok(replayOk(rp), 'card: nothing drawn by any other route: every canvas call one the card makes and every state it sets one of its own (no strokeText, putImageData, clearRect, shadow, filter, alpha or composite; its lines 3 px), and its drawing replayed on a fresh canvas is the shared PNG pixel for pixel', rp);
  /* the band's two words (the date, "fred": the last two) each wholly on the navy band, its top (G) to the card's foot */
  const bw = d.ft.slice(-2);
  console.log('  note: card: the words’ ink (left, top, right, bottom): ' + d.ft.map(f => f.t.slice(0, 12) + ' ' + (f.raw || []).join(',')).join('; ') + ' (the band from ' + sh.G + ')');
  ok(sh.G != null && J(bw.map(f => f.t)) === J([ui.date, 'fred']) && bw.every(f => !!f.raw && f.raw[1] >= sh.G && f.raw[3] <= 1080), 'card: the date and “fred” each wholly on the band (their ink from the band’s top to the card’s foot: none cut by the card’s edge or off the band)', { G: sh.G, band: bw.map(f => ({ t: f.t, raw: f.raw })) });
  ok(sh.ok, 'card: it paints the decided look and nothing else: the tint, the arch (two fred-blue posts with navy edges from the beam to the band; the beam navy with white 10 px squares in two rows, its outline), the navy banner and band; every paint and word in the card’s five colours, untransformed and opaque (no confetti, no stray mark)', sh);
  const [dr, df] = d.di, okFig = (g, w) => !!g && g.data && !!g.svg && /^<svg width="\d+" height="\d+" xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(g.svg) && !g.svg.includes('var(--') && g.svg.replace(/^<svg width="\d+" height="\d+" /, '<svg ') === w && g.a.length === 4 && +g.svg.match(/width="(\d+)"/)[1] === g.a[2] && +g.svg.match(/height="(\d+)"/)[1] === g.a[3];
  ok(d.di.length === 2 && okFig(dr, want.r) && okFig(df, want.f) && !!exp && near(dr.a, exp.r) && near(df.a, exp.f) && fr === 0,
    'card: two images only, each a data: SVG with xmlns and no var(): the rider exactly riderOutfit(rider, [], the medal, both arms up) and fred exactly bird({champ:true}) through FW.plain, each where the logged choice stands it (the rider 92% of the art’s height, 38% across; fred 66%, 61%; on the art’s foot; within 1 px); no friend, Coach Ashley or scene drawn for it', { n: d.di.length, r: dr && { a: dr.a, same: dr.svg && dr.svg.replace(/^<svg width="\d+" height="\d+" /, '<svg ') === want.r }, f: df && { a: df.a, same: df.svg && df.svg.replace(/^<svg width="\d+" height="\d+" /, '<svg ') === want.f }, exp, art, G: sh.G, fr });
  /* no red but coral; the beam's two rows */
  const px = await pix(p, 'data:image/png;base64,' + bytes.toString('base64'), exp || {}, sh), reds = [dr, df].map(g => g && (g.svg.match(/#(E2463F|FF4D5E|EA233A|F00|FF0000)\b|\bred\b/gi) || []).length);
  ok(px.n <= 20 && px.coral > 500 && px.hue <= 20 && reds.every(n => n === 0), 'card: no red but coral (the medal’s ribbon): no red in either drawing, no pixel within 12 of a red but a few edge blends (20 allowed), and outside the figures no saturated red of any shade (20 allowed)', { n: px.n, coral: px.coral, hue: px.hue, reds });
  ok(px.edge === 0, 'card: its edge (the outer 4 px all round) only the tint and the band’s navy: no word or mark cut by the card’s edge', { edge: px.edge, first: px.eg });
  ok(px.beam.two, 'card: the beam a two-row chequer, as the site’s (either side of the banner, each square’s top and bottom rows opposite and alternating along it)', px.beam);
  await x.close();
  /* the same bytes whatever the switches, the side, the layout, the text size or the day (no holiday look) */
  const V = [['crew off', { settings: { crewShow: false } }], ['motion on', { motion: true }], ['Animate the world off', { motion: true, settings: { worldMotion: false } }], ['run side', { sp: 'run' }], ['computer layout', { width: 1280, height: 800, n: 6 }],
    ['320 px / 200%', { width: 320, height: 568, scale: 2 }], ['DPR 3 (an iPhone)', { dpr: 3 }], ['the computer layout at DPR 2', { width: 1280, height: 800, n: 6, dpr: 2 }], ['Dec 24', { now: '2026-12-24T10:00:00-08:00', settings: { holidayLooks: true } }], ['the race’s own date', { now: '2026-06-07T10:00:00-07:00', settings: { holidayLooks: true } }]];
  const same = {}; for (const [k, o] of V) { const y = await openR(o), q = y.p; if (o.sp) await sport(q, o.sp); await race(q, 'kitr7', o.n || 4); const t = await tap(q); same[k] = t ? b64(await lastUrl(q)).equals(bytes) : 'no share'; await y.close(); }
  ok(Object.values(same).every(v => v === true), 'card: the same PNG, byte for byte (1080 x 1080 whatever the screen’s pixel ratio), with Show the crew off, motion on, Animate the world off, on the run’s side, on the computer layout, at 320 px / 200%, at DPR 3 (an iPhone) and on the computer layout at DPR 2, on Dec 24 and on the race’s own date (no holiday look)', same);
  /* the user's own rider */
  { const y = await openR({ settings: { rider: RIDER99 } }), q = y.p; await race(q, 'kitr7', 4); await deep(q, true); const t = await tap(q); await deep(q, false); const w = await figSvg(q, RIDER99), dd = await drawn(q), b = b64(await lastUrl(q)), rq = await replay(q, await lastUrl(q));
    const s2 = shapes(dd.ops, dd.ft), e2 = s2.ban && s2.G ? await expBoxes(q, s2.ban[1] + s2.ban[3] + 12, s2.G, RIDER99) : null;
    ok(!!t && !b.equals(bytes) && !!dd.di[0] && dd.di[0].svg.replace(/^<svg width="\d+" height="\d+" /, '<svg ') === w.r && w.r.includes('#D94F92') && !!e2 && near(dd.di[0].a, e2.r) && near(dd.di[1].a, e2.f) && replayOk(rq) && dd.ft.length === 5 && dd.ft.every(inked), 'card: Your rider (RIDER99) drawn as built, where the rider stands (its drawing replayed the shared PNG, nothing else drawn; its words all there); the default rider otherwise', { t: !!t, differs: !b.equals(bytes), a: dd.di.map(g => g.a), e2, rq, ink: dd.ft.map(f => [f.na, f.ink]) });
    await y.close(); }
  /* long names: each wraps (then shrinks) inside the card, whole, above the arch and the banner, nothing painted over it; the longest banner's
     parts over its time. 91 letters (three lines), 159 (36 px) and 284 (32 px, five lines): no real race name is that long */
  /* (review round 5) one word wider than the line at 76 px (hyphenated German and French event names): the name shrinks to keep it whole,
     never split mid-word at 76 px ("Schwarzwald-Halbmaratho" over a lone "n"); tapped, 68 px one line, 60 px one line, 68 px two lines */
  const HYPH = [['hyph1', '2026-09-26', 'Schwarzwald-Halbmarathon'], ['hyph2', '2026-09-27', 'Sparkassen-Jedermann-Triathlon'], ['hyph3', '2026-09-28', 'Triathlon-Landesmeisterschaft Bayern']];
  const LONG = 'IRONMAN 70.3 Oceanside presented by Kit Lake Health and the Southern California Triathletes', MORE = ' Club with the City of Oceanside Parks and Recreation Department and the Harbor Lifeguards Association of North San Diego County and Friends of the Pier and the Rotary Club of Carlsbad with the Oceanside Chamber of Commerce and Visit Oceanside Tourism Board';
  /* (review round 6) Japanese and Chinese names, written with no spaces, break between any two characters: round 5's whole word made each
     one "word" and shrank it onto one line (46 px, 40, then 32 px for 30 characters, under the band's 34 px date; 32 characters back to 76) */
  const CJK = [['cjk1', '2026-09-29', '第40回全日本トライアスロン皆生大会'], ['cjk2', '2026-09-30', '2026年第十八届全国铁人三项锦标赛暨亚洲杯赛']], isCJK = t => /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(t);
  const cut = n => { let t = LONG; for (const w of MORE.trim().split(' ')) { if ((t + ' ' + w).length > n) break; t += ' ' + w; } return t; }, NAMES = [['long1', '2026-09-22', LONG], ['long2', '2026-09-23', cut(160)], ['long3', '2026-09-24', cut(290)], ...HYPH, ...CJK];
  { const y = await openR(), q = y.p, R = {};
    await q.evaluate(N => { const Q = window.__q105, k7 = Q.getRace('kitr7'); N.forEach(([id, date, name], i) => Q.upsertRace(Object.assign(JSON.parse(JSON.stringify(k7)), { id, date, name, run: Object.assign({}, k7.run, { sec: k7.run.sec - 110 - i }), overall: { sec: 18100 - i, place: 3, finishers: 2200, genderPlace: 2, genderFinishers: 600, agPlace: 1, agFinishers: 170 } }))); }, NAMES);
    for (const [id, date, name] of NAMES) { await race(q, id, 4); await deep(q, true); const t = await tap(q); await deep(q, false); const dd = await drawn(q), ban = await q.evaluate(() => document.querySelector('#rdWin .rw-ban').textContent.replace(/\s+/g, ' ').trim());
      const nl = dd.ft.filter(f => f.style === '#0d0d0d'), sizes = [...new Set(nl.map(f => f.font.replace(/^\D*(\d+)px.*$/, '$1')))], s2 = shapes(dd.ops, dd.ft);
      R[id] = { len: name.length, file: t && t.calls[t.calls.length - 1].name === 'fred-race-' + date + '.png', lines: nl.length, size: sizes, whole: nl.map(f => f.t).join(isCJK(name) ? '' : ' ') === name && !nl.some(f => /…/.test(f.t)), inside: dd.ft.every(whole) && !!s2.G && dd.ft.slice(-2).every(f => f.raw[1] >= s2.G),
        clear: dd.ft.every(f => !!f.box && f.cov <= .01 && f.lo <= .02 && inked(f)) && nl.every(f => s2.beam != null && f.box[1] + f.box[3] <= s2.beam && !!s2.ban && f.box[1] + f.box[3] <= s2.ban[1]), look: s2.ok, words: dd.ft.slice(nl.length).map(f => f.t), ban, cov: dd.ft.map(f => f.cov), L: nl.map(f => f.t) };
      await back(q); }
    const r1 = R.long1;
    ok(Object.values(R).every(r => r.file && r.whole && r.inside && r.clear && r.look) && r1.lines === 3 && R.long2.lines >= 3 && R.long3.lines === 5 && R.long3.len >= 280 && r1.words.length === 5 && r1.words.slice(0, 2).join(' · ') === 'PR · #1 of 170 AG · #2 of 600 gender · #3 of 2200 overall' && r1.words[2] === '5:01:40' && r1.ban === 'PR · #1 of 170 AG · #2 of 600 gender · #3 of 2200 overall 5:01:40',
      'card: long names wrap and shrink inside the card, whole (91, 159 and 284 letters: three lines at 60 px, then 36 px, then five lines at 32 px), each line above the arch and the banner with nothing painted over it; the longest banner’s parts over its time', R);
    /* every line of a name whole words wherever some size holds each word whole: the page's own scLay with the card's canvas and --font
       (ordinary names at 76 px as before; the hyphenated ones shrunk, never split) */
    const WW = await q.evaluate(N => { const Q = window.__q105, g = document.createElement('canvas').getContext('2d'), ff = getComputedStyle(document.documentElement).getPropertyValue('--font').trim(), m = (t, w, s) => { g.font = w + ' ' + s + 'px ' + ff; return g.measureText(t).width; };
      return N.map(t => { const l = Q.scLay({ name: t, label: 'PR', time: '5:03:30', date: 'Sun, Jun 7, 2026' }, m).name; return { t, s: l.s, L: l.L, ok: !l.cut && JSON.stringify(l.L.join(' ').split(' ')) === JSON.stringify(t.split(' ')) }; }); },
      ['Schwarzwald-Halbmarathon', 'Volksbank-Münster-Marathon', 'Allgäu-Panorama-Marathon', 'Sparkassen-Jedermann-Triathlon', 'Hamburg-Wasser-World-Triathlon', 'Internationaler-Bodensee-Marathon', 'IRONMAN 70.3 SAINT-POURÇAIN-SUR-SIOULE', 'Rennsteiglauf-Supermarathon', 'Vierdaagse-Nijmegen-Wandelmars', 'Challenge Walchsee-Kaiserwinkl', 'Mitteldeutscher Marathon Spergau-Halle', 'IRONMAN 70.3 Kit Lake']);
    const H = HYPH.map(([id]) => R[id]);
    ok(H.every(r => r.file && r.whole && r.inside && r.clear && r.look) && H[0].lines === 1 && J(H[0].size) === J(['68']) && H[1].lines === 1 && J(H[1].size) === J(['60']) && J(H[2].L) === J(['Triathlon-Landesmeisterschaft', 'Bayern']) && J(H[2].size) === J(['68'])
      && WW.every(w => w.ok) && WW.slice(-3).every(w => w.s === 76),
      'card: a word wider than the line at 76 px keeps whole, the name shrunk to hold it (tapped: Schwarzwald-Halbmarathon one line at 68 px, Sparkassen-Jedermann-Triathlon one at 60, Triathlon-Landesmeisterschaft / Bayern at 68), never split mid-word; every line of twelve names whole words (ordinary ones at 76 px as before)', { H: Object.fromEntries(HYPH.map(([id]) => [id, { size: R[id].size, L: R[id].L, whole: R[id].whole }])), WW: WW.filter(w => !w.ok || w.s !== 76).map(w => [w.t, w.s, w.L]) });
    /* Japanese and Chinese (no spaces): the page's own scLay, the card's canvas and --font; six real-length names at 76 px in two or three
       lines, every character there in order; the prefixes of a 45-character name (10 to 45) never larger as they grow, 76 px to 30 */
    const ZZ = await q.evaluate(N => { const Q = window.__q105, g = document.createElement('canvas').getContext('2d'), ff = getComputedStyle(document.documentElement).getPropertyValue('--font').trim(), m = (t, w, s) => { g.font = w + ' ' + s + 'px ' + ff; return g.measureText(t).width; }, lay = t => Q.scLay({ name: t, label: 'PR', time: '5:03:30', date: 'Sun, Jun 7, 2026' }, m).name;
      const P = Array.from(N[N.length - 1]), pre = []; for (let k = 10; k <= P.length; k++) { const l = lay(P.slice(0, k).join('')); pre.push([k, l.s, l.L.length]); }
      return { names: N.slice(0, -1).map(t => { const l = lay(t); return { t, n: Array.from(t).length, s: l.s, L: l.L, ok: !l.cut && l.L.join('') === t }; }), pre }; },
      ['全日本トライアスロン宮古島大会', '第40回全日本トライアスロン皆生大会', 'アイアンマン70.3セントレア知多半島ジャパン', '2026年第十八届全国铁人三项锦标赛暨亚洲杯赛', '東京湾アクアスロン大会二〇二六年夏季記念スプリント', '東京湾アクアスロン大会二〇二六年夏季記念スプリント女子組優勝', '東京湾アクアスロン大会二〇二六年夏季記念スプリント女子組優勝杯争奪戦実行委員会主催大会第十八回']);
    const C = CJK.map(([id]) => R[id]);
    ok(C.every(r => r.file && r.whole && r.inside && r.clear && r.look && r.lines === 2 && J(r.size) === J(['76'])) && ZZ.names.every(z => z.ok && z.s === 76 && z.L.length >= 2 && z.L.length <= 3) && ZZ.pre.length >= 30
      && ZZ.pre.every(([k, sz], i) => (k > 30 || sz === 76) && (!i || sz <= ZZ.pre[i - 1][1])),
      'card: a Japanese or Chinese name breaks between characters as Japanese and Chinese do (tapped: 第40回全日本トライアスロン皆生大会 and a Chinese name of 23 characters, each 76 px in two lines, inside the card and clear), never one shrunk line; six names of 15 to 30 characters 76 px in two or three lines, every character in order; a longer name never drawn larger than a shorter one (76 px to 30 characters)', { C: Object.fromEntries(CJK.map(([id]) => [id, { size: R[id].size, L: R[id].L, whole: R[id].whole, lines: R[id].lines }])), names: ZZ.names.filter(z => !z.ok || z.s !== 76 || z.L.length < 2 || z.L.length > 3), pre: ZZ.pre });
    await y.close(); }
  /* a name with no spaces (a pasted URL, a run of letters): broken by characters, the most that fits found by halving, so laying it out is a
     few measures a line, never one per letter (8aa6a8b: 605,902 measures and 2.3 s for 2,000 letters in Chromium, 5.9 s for 1,000 in
     WebKit, past the tap's activation): Chromium 2,000 letters and WebKit 1,000, each tapped: five lines at 32 px, the last ending in
     “…”, inside the card; at most 1,500 measures in the tap (518 measured), share() inside the tap's activation, under 2 s after the click */
  { const U = {}; for (const [eng, n] of [['chromium', 2000], ['webkit', 1000]]) { const y = await openR({ wk: eng === 'webkit' }), q = y.p;
      await q.evaluate(n => { const Q = window.__q105, k7 = Q.getRace('kitr7'); Q.upsertRace(Object.assign(JSON.parse(JSON.stringify(k7)), { id: 'unb1', date: '2026-09-25', name: 'K'.repeat(n), run: Object.assign({}, k7.run, { sec: k7.run.sec - 120 }), overall: { sec: 18090, place: 3, finishers: 2200, genderPlace: 2, genderFinishers: 600, agPlace: 1, agFinishers: 170 } })); }, n);
      await race(q, 'unb1', 4); await q.evaluate(() => { window.__sh.mt = 0; window.__sh.ft.length = 0; }); const t = await tap(q), c = t && t.calls[0], st = await q.evaluate(() => ({ mt: window.__sh.mt, ft: window.__sh.ft.map(f => ({ t: f.t, x: f.x, w: f.w, na: f.na, align: f.align, font: f.font, raw: f.raw })) }));
      const nl = st.ft.filter(f => /^K+…?$/.test(f.t)); U[eng] = { len: n, calls: t ? t.calls.length : 0, dt: c && c.dt, act: c && c.act, mt: st.mt, lines: nl.length, size: [...new Set(nl.map(f => f.font.replace(/^\D*(\d+)px.*$/, '$1')))], cut: nl.length ? nl[nl.length - 1].t.endsWith('…') : false, inside: st.ft.every(whole) && st.ft.every(f => f.na === 3), png: c && J(pngWH(b64(await lastUrl(q)))) };
      await y.close(); }
    console.log('  note: card: a name with no spaces: ' + Object.entries(U).map(([k, u]) => k + ' ' + u.len + ' letters ' + u.mt + ' measures, share() ' + u.dt + ' ms after the click').join('; '));
    ok(Object.values(U).every(u => u.calls === 1 && u.act === true && u.dt != null && u.dt < 2000 && u.mt > 0 && u.mt <= 1500 && u.lines === 5 && J(u.size) === J(['32']) && u.cut && u.inside && u.png === '[1080,1080]'),
      'card: a name with no spaces (2,000 letters in Chromium, 1,000 in WebKit) is laid out in a few measures a line (1,500 at most in the tap), five lines at 32 px ending in “…” inside the card, shared inside the tap’s activation under 2 s after the click', U); }
});

/* ---------------------------------------------------------------- the QA's pixel test */
section('pixels', async () => {
  for (const eng of ['chromium', 'webkit']) for (const rider of [null, RIDER99]) {
    const x = await openR({ wk: eng === 'webkit', width: 1080, height: 1080, settings: rider ? { rider } : {} }), p = x.p;
    const a = await p.evaluate(async () => { const Q = window.__q105, r = Q.getRace('kitr7'), url = b => new Promise(ok => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(b); }), rider = Q.riderNow();
      const full = await Q.scMake(r), orig = Q.setFig((c, rd) => { const s = orig(c, rd); return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + /viewBox="([^"]+)"/.exec(s)[1] + '"></svg>'; }); /* the card without its figures (the same boxes) */
      let bg; try { bg = await Q.scMake(r); } finally { Q.setFig(orig); }
      const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:0;top:0;width:1080px;height:1080px;z-index:2147483647;background:url(' + await url(bg.blob) + ') 0 0/1080px 1080px no-repeat';
      /* the boxes from the logged choice (the rider 92% of the art's height, 38% across; fred 66%, 61%; on its foot), not scMake's own */
      const E = {}; for (const [t, h, x] of [['r', .92, .38], ['f', .66, .61]]) { const b = FW.box(Q.rwFig({ t }, rider)), fh = Math.round((full.L.G - full.L.art) * h), fw = Math.round(fh * b.w / b.h); E[t] = [Math.round(12 + 1056 * x - fw / 2), full.L.G - fh, fw, fh]; }
      for (const t of ['r', 'f']) { const [X, Y, W, H] = E[t], s = document.createElement('div'); s.style.cssText = `position:absolute;left:${X}px;top:${Y}px;width:${W}px;height:${H}px`; s.innerHTML = Q.rwFig({ t }, rider); s.firstElementChild.style.cssText = 'display:block;width:100%;height:100%'; d.append(s); }
      document.body.append(d); window.scrollTo(0, 0); return { png: await url(full.blob), box: E, made: full.box, same: J0(full.box) === J0(bg.box), at: ['r', 'f'].every(t => full.box[t].every((v, i) => Math.abs(v - E[t][i]) <= 1)) }; function J0(v) { return JSON.stringify(v); } });
    await sleep(300); const shot = (await p.screenshot({ clip: { x: 0, y: 0, width: 1080, height: 1080 } })).toString('base64');
    const c = await p.evaluate(async ([png, shot, box]) => { const px = async u => { const i = new Image(); i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = 1080; c.height = 1080; const g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, 1080, 1080).data; };
      const A = await px(png), B = await px('data:image/png;base64,' + shot); let n = 0, n16 = 0, n48 = 0, mx = 0, out = 0; const inBox = (x, y) => Object.values(box).some(([X, Y, W, H]) => x >= X && x < X + W && y >= Y && y < Y + H);
      for (let y = 0; y < 1080; y++) for (let x = 0; x < 1080; x++) { const i = (y * 1080 + x) * 4, d = Math.max(Math.abs(A[i] - B[i]), Math.abs(A[i + 1] - B[i + 1]), Math.abs(A[i + 2] - B[i + 2])); if (!inBox(x, y)) { if (d > 16) out++; continue; } n++; if (d > 16) n16++; if (d > 48) n48++; if (d > mx) mx = d; }
      return { n, pct16: +(100 * n16 / n).toFixed(3), n48, max: mx, out }; }, [a.png, shot, a.box]);
    ok(a.same && a.at && c.n > 300000 && c.pct16 <= 0.35 && c.n48 <= 150 && c.max <= 110 && c.out === 0, `pixels: ${eng}, ${rider ? 'RIDER99' : 'the default rider'}: the PNG’s rider and fred against the same figures’ live SVG at the boxes the logged choice gives (DPR 1): ${c.pct16}% over 16, ${c.n48} over 48, max ${c.max} (0.35%, 150, 110 allowed); nothing else differs`, Object.assign({ made: a.made, box: a.box }, c));
    await x.close(); }
});

/* ---------------------------------------------------------------- share, download, cancel */
section('share', async () => {
  /* one tap, one share; two taps at once, or one while the sheet is open: one make, one share; a later tap shares the kept card */
  { const x = await openR({ mode: 'slow' }), p = x.p; await race(p, 'kitr7', 4);
    await p.evaluate(() => { const b = document.getElementById('rdShare'); b.click(); b.click(); }); await sleep(200); await p.click('#rdShare'); await sleep(1500); const s1 = await SH(p);
    await p.evaluate(() => { window.__sh.mode = 'ok'; }); await p.click('#rdShare'); await sleep(600); const s2 = await SH(p); await p.click('#rdShare'); await sleep(600); const s3 = await SH(p);
    const u = await p.evaluate(() => window.__sh.calls.map(c => c.url));
    ok(s1.calls.length === 1 && s1.makes === 1 && s2.calls.length === 2 && s3.calls.length === 3 && s3.makes === 1 && u.every(v => v === u[0]) && s3.calls.slice(1).every(c => c.act === true), /* (the first two clicks are the page's own, no gesture) */
      'share: a tap shares once; a second tap while the card is made, and a third while the sheet is open, make nothing more (one make, one share); later taps share the kept card at once (the same bytes), each within the tap’s activation', { s1: [s1.calls.length, s1.makes], s2: s2.calls.length, s3: [s3.calls.length, s3.makes], dt: s3.calls.map(c => c.dt) });
    await x.close(); }
  /* the detail looks the same after a share and after a download: no preview of the card by any route (an element, a background, a
     thumbnail on the button), the page and its pixels as before the tap (focus and pointer put aside both times), no <a download> left */
  for (const mode of ['ok', 'none']) { const x = await openR({ mode }), p = x.p; await race(p, 'kitr7', 4); let dl = 0; p.on('download', () => dl++);
    const rest = async () => { await p.evaluate(() => { document.getElementById('rdShare').scrollIntoView({ block: 'center' }); if (document.activeElement) document.activeElement.blur(); }); await p.mouse.move(1, 1); await sleep(700); };
    await rest(); const v0 = await shown(p), i0 = await p.screenshot();
    if (mode === 'ok') await tap(p); else await Promise.all([p.waitForEvent('download', { timeout: 10000 }).catch(() => null), p.click('#rdShare')]);
    await sleep(500); await rest(); const v1 = await shown(p), i1 = await p.screenshot(), s = await SH(p), a = await links(p);
    ok((mode === 'ok' ? s.calls.length === 1 && dl === 0 : !s.calls.length && dl === 1) && s.makes === 1 && !newShown(v0, v1).length && i1.equals(i0) && a === 0 && !s.toast.length,
      `share: ${mode === 'ok' ? 'shared' : 'downloaded (no navigator.share)'}: the detail looks as it did before the tap, pixel for pixel: no preview of the card by any route (no element, background or thumbnail naming a data: PNG or blob: URL), no <a download> left in the page`, { calls: s.calls.length, dl, makes: s.makes, shown: newShown(v0, v1).slice(0, 4), same: i1.equals(i0), links: a, toast: s.toast });
    await x.close(); }
  /* the detail closed while the card is made (the tap and the back button in one task): nothing shared, downloaded or shown; one make; the
     button not left busy; the race opened again, a tap makes and shares (or downloads) it once */
  for (const mode of ['ok', 'none']) { const x = await openR({ mode }), p = x.p; await race(p, 'kitr7', 4); let dl = 0; p.on('download', () => dl++);
    await p.evaluate(() => { document.getElementById('rdShare').click(); document.querySelector('.rd-modal .rd-back').click(); });
    await until(() => p.evaluate(() => (window.__q105m || 0) >= 1), 5000); await sleep(1500);
    const s = await SH(p), st = await p.evaluate(() => ({ busy: window.__q105.SC.busy, hidden: document.querySelector('.rd-modal').hidden, races: document.getElementById('view-races').classList.contains('active'), links: document.querySelectorAll('a[download]').length, toast: document.getElementById('toast').classList.contains('show') }));
    await race(p, 'kitr7', 4); let f2 = null; if (mode === 'ok') { await tap(p); f2 = b64(await lastUrl(p)); } else { const [d2] = await Promise.all([p.waitForEvent('download', { timeout: 10000 }).catch(() => null), p.click('#rdShare')]); f2 = d2 ? fs.readFileSync(await d2.path()) : null; } await sleep(300); const s2 = await SH(p), dl2 = dl;
    /* closed after a share (decision 4: closing the detail lets the card go): the card let go; another race's detail opened and closed;
       kitr7 opened again, a tap makes it again (one more make) and shares (or downloads) the same bytes once more */
    await back(p); const g = await p.evaluate(() => { const S = window.__q105.SC; return { f: S.f, k: S.k, busy: S.busy }; }); await race(p, 'kitr6'); await back(p); await race(p, 'kitr7', 4);
    let f3 = null; if (mode === 'ok') { await tap(p); f3 = b64(await lastUrl(p)); } else { const [d3] = await Promise.all([p.waitForEvent('download', { timeout: 10000 }).catch(() => null), p.click('#rdShare')]); f3 = d3 ? fs.readFileSync(await d3.path()) : null; } await sleep(300); const s3 = await SH(p);
    ok(s.makes === 1 && !s.calls.length && dl2 === (mode === 'ok' ? 0 : 1) && !s.toast.length && !st.toast && st.busy === false && st.hidden && st.races && st.links === 0 && !s.added.some(a => /^A/.test(a)) && s2.makes === 2 && s2.calls.length === (mode === 'ok' ? 1 : 0) && !s2.toast.length,
      `share: ${mode === 'ok' ? 'shared' : 'downloaded'}: the detail closed while the card is made: one make, nothing shared or downloaded, no toast, the button not left busy; opened again, a tap ${mode === 'ok' ? 'shares' : 'downloads'} it once`, { makes: [s.makes, s2.makes], calls: [s.calls.length, s2.calls.length], dl: dl2, toast: s.toast, st, added: s.added });
    ok(g.f === null && g.k === '' && g.busy === false && s3.makes === s2.makes + 1 && s3.calls.length === s2.calls.length + (mode === 'ok' ? 1 : 0) && dl === (mode === 'ok' ? 0 : 2) && !!f2 && !!f3 && f3.equals(f2) && !s3.toast.length,
      `share: ${mode === 'ok' ? 'shared' : 'downloaded'}: closing the detail lets the card go (decision 4: SC.f null, SC.k empty, not busy); opened again after another race’s detail, a tap makes it again (one more make) and ${mode === 'ok' ? 'shares' : 'downloads'} the same bytes`, { g: { f: g.f === null ? null : typeof g.f, k: g.k.slice(0, 40), busy: g.busy }, makes: [s2.makes, s3.makes], calls: [s2.calls.length, s3.calls.length], dl, same: !!f2 && !!f3 && f3.equals(f2) });
    await x.close(); }
  /* every kind of win shares its own card: a place 1-3 (kitr6), an imported win (source csv), an old PR (kitr3, its site still): one share
     each, a 1080 px PNG named for its own date, one make, no toast; the card's words the banner's (#rdWin: what it won, its time) */
  { const x = await openR(), p = x.p, R = {};
    await p.evaluate(() => { const Q = window.__q105, k7 = Q.getRace('kitr7'); Q.upsertRace(Object.assign(JSON.parse(JSON.stringify(k7)), { id: 'csv1', date: '2026-09-20', name: 'Harvest 70.3', source: 'csv', wins: null, overall: Object.assign({}, k7.overall, { agPlace: 2, agFinishers: 90 }) })); });
    for (const id of ['kitr6', 'csv1', 'kitr3']) { await race(p, id); await until(() => p.evaluate(() => !!document.getElementById('rdShare')), 5000);
      const w = await p.evaluate(id => { window.__sh.ft.length = 0; window.__sh.snap.length = 0; const r = window.__q105.getRace(id); return { date: r.date, label: document.querySelector('#rdWin .rw-l').textContent, time: document.querySelector('#rdWin .rw-t').textContent, name: document.querySelector('.rd-modal .rd-name').textContent.trim(), dl: window.__q105.rfDateLong(r.date) }; }, id);
      const m0 = (await SH(p)).makes, t = await tap(p), c = t && t.calls[t.calls.length - 1], b = c ? b64(await lastUrl(p)) : null, ws = await p.evaluate(() => window.__sh.ft.map(f => f.t));
      R[id] = { calls: t ? t.calls.length : 0, name: c && c.name, type: c && c.type, wh: b && pngWH(b), size: b && b.length, makes: t ? t.makes - m0 : 0, toast: t ? t.toast.length : -1, words: ws, want: w,
        ok: !!c && c.name === 'fred-race-' + w.date + '.png' && c.type === 'image/png' && J(pngWH(b)) === J([1080, 1080]) && ws.includes(w.label) && ws.includes(w.time) && ws.includes(w.dl) && ws[ws.length - 1] === 'fred' && ws.slice(0, ws.indexOf(w.label)).join(' ') === w.name };
      await back(p); }
    ok(R.kitr6.calls === 1 && R.csv1.calls === 2 && R.kitr3.calls === 3 && Object.values(R).every(r => r.ok && r.makes === 1 && r.toast === 0) && R.kitr6.want.label === '#3 of 30 AG',
      'share: a place 1-3 (kitr6: “#3 of 30 AG”), an imported win (source csv) and an old PR (kitr3, its site still) each share their own card: one share, a 1080 px PNG named for its own date, one make, no toast; its words the race’s name, the banner’s (what it won, its time), the date and “fred”', R);
    await x.close(); }
  /* the kept card is the race's, its words' and the rider's (decision 4): the rider changed with the detail open (as a synced one would),
     then the race's time, each tap makes it again, its bytes a fresh card's for the new rider or words, never the old card */
  { const x = await openR(), p = x.p; await race(p, 'kitr7', 4);
    const fresh = () => p.evaluate(async () => { const Q = window.__q105, c = await Q.scMake(Q.getRace('kitr7')); return new Promise(ok => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(c.blob); }); });
    const t1 = await tap(p), b1 = b64(await lastUrl(p)); await p.evaluate(R => { window.__q105.settings.rider = R; }, RIDER99);
    const t2 = await tap(p), b2 = b64(await lastUrl(p)), f2 = b64(await fresh());
    await p.evaluate(() => { const Q = window.__q105, r = JSON.parse(JSON.stringify(Q.getRace('kitr7'))); r.run = Object.assign({}, r.run, { sec: r.run.sec - 60 }); if (r.overall && r.overall.sec) r.overall.sec -= 60; Q.upsertRace(r); });
    const t3 = await tap(p), b3 = b64(await lastUrl(p)), f3 = b64(await fresh()), tm = await p.evaluate(() => window.__sh.ft.slice(-5).map(f => f.t));
    ok(!!t1 && !!t2 && !!t3 && t1.makes === 1 && t2.makes === 2 && t3.makes >= 4 && !b2.equals(b1) && b2.equals(f2) && !b3.equals(b2) && !b3.equals(b1) && b3.equals(f3),
      'share: the kept card is the race’s, its words’ and the rider’s: the rider changed with the detail open, then the race’s time, each next tap makes it again, its bytes a fresh card’s for the new rider or words (never the old card)', { makes: [t1 && t1.makes, t2 && t2.makes, t3 && t3.makes], d21: !b2.equals(b1), f2: b2.equals(f2), d32: !b3.equals(b2), f3: b3.equals(f3), words: tm });
    await x.close(); }
  /* the saved race no longer wins under the open detail (another device's correction pulled in by a sync: kitr6 placed 9th, stored as a
     pull stores it, the detail not drawn again): a tap is never silent: one toast (“The card could not be made”), no make, no share, no
     download, the detail drawn again from the saved race (no site, no button), nothing left busy; shared and downloaded */
  for (const mode of ['ok', 'none']) { const x = await openR({ mode }), p = x.p; await race(p, 'kitr6'); await until(() => p.evaluate(() => !!document.getElementById('rdShare')), 5000); let dl = 0; p.on('download', () => dl++);
    const b0 = await p.evaluate(() => { const Q = window.__q105, r = JSON.parse(JSON.stringify(Q.getRace('kitr6'))); r.overall = Object.assign({}, r.overall, { agPlace: 9 }); r.wins = null; Q.upsertRace(r); window.__q105t = []; return { ban: (document.querySelector('#rdWin .rw-ban') || {}).textContent, btn: !!document.getElementById('rdShare'), win: !!Q.rwWin(Q.getRace('kitr6')) }; });
    await p.click('#rdShare'); await until(() => p.evaluate(() => window.__q105t.length > 0), 5000); await sleep(800);
    const s = await SH(p), st = await p.evaluate(() => ({ toasts: window.__q105t.slice(), busy: window.__q105.SC.busy, open: !document.querySelector('.rd-modal').hidden, btn: !!document.getElementById('rdShare'), site: !!document.getElementById('rdWin'), links: document.querySelectorAll('a[download]').length }));
    ok(!!b0.ban && b0.btn && !b0.win && J(st.toasts) === J(['The card could not be made']) && s.makes === 0 && !s.calls.length && dl === 0 && st.busy === false && st.open && !st.btn && !st.site && st.links === 0,
      `share: ${mode === 'ok' ? 'shared' : 'downloaded'}: the saved race no longer wins under the open detail (a sync placed kitr6 9th): the tap says so (one toast, “The card could not be made”), makes, shares and downloads nothing, and draws the detail again from the saved race (no site, no button), nothing left busy`, { b0, st, makes: s.makes, calls: s.calls.length, dl });
    await x.close(); }
  /* a cancel shows nothing */
  { const x = await openR({ mode: 'abort' }), p = x.p; await race(p, 'kitr7', 4); let dl = 0; p.on('download', () => dl++);
    const t = await tap(p); await sleep(1500); const s = await SH(p), vis = await p.evaluate(() => { const t = document.getElementById('toast'); return t.classList.contains('show'); });
    await p.evaluate(() => { window.__sh.mode = 'ok'; }); const t2 = await tap(p);
    ok(!!t && s.calls.length === 1 && dl === 0 && !s.toast.length && !vis && !s.added.some(a => /^A/.test(a)) && !!t2 && t2.calls.length === 2, 'share: the rider cancelling the sheet (AbortError) shows nothing: no download, no toast, no error; the button shares again after', { calls: s.calls.length, dl, toast: s.toast, added: s.added });
    await x.close(); }
  /* the card cannot be made (FW.plain fails once): one toast, no share, no download, the button not left busy; the next tap makes and shares */
  { const x = await openR(), p = x.p; await race(p, 'kitr7', 4); let dl = 0; p.on('download', () => dl++);
    await p.evaluate(() => { const f = FW.plain; let n = 0; FW.plain = function () { if (!n++) throw new Error('q105: the art failed'); return f.apply(this, arguments); }; window.__q105t = []; });
    await p.click('#rdShare'); await until(() => p.evaluate(() => window.__q105t.length > 0), 5000); await sleep(800); const s = await SH(p), t = await p.evaluate(() => ({ toasts: window.__q105t.slice(), busy: window.__q105.SC.busy }));
    const t2 = await tap(p), t3 = await p.evaluate(() => window.__q105t.slice());
    ok(J(t.toasts) === J(['The card could not be made']) && !s.calls.length && dl === 0 && !s.added.some(a => /^A/.test(a)) && t.busy === false && !!t2 && t2.calls.length === 1 && t2.makes === 2 && t3.length === 1,
      'share: a card that cannot be made shows one toast (“The card could not be made”), shares and downloads nothing, and leaves the button working: the next tap makes and shares it', { t, calls: s.calls.length, dl, added: s.added, t2: t2 && [t2.calls.length, t2.makes], t3 });
    await x.close(); }
  /* any other refusal, canShare false, no share at all: the download, its bytes the PNG */
  const ref = await (async () => { const x = await openR(), p = x.p; await race(p, 'kitr7', 4); await tap(p); const b = b64(await lastUrl(p)); await x.close(); return b; })();
  for (const mode of ['notallowed', 'cannot', 'none', 'native']) {
    const x = await openR({ mode }), p = x.p; await race(p, 'kitr7', 4);
    await p.evaluate(() => { const c = URL.createObjectURL, r = URL.revokeObjectURL; window.__urls = { made: [], gone: [], at: [], live: [] }; URL.createObjectURL = function (b) { const u = c.apply(this, arguments); window.__urls.made.push(u); setTimeout(() => fetch(u).then(x => x.arrayBuffer()).then(a => window.__urls.live.push(a.byteLength), () => window.__urls.live.push(-1)), 1000); return u; }; URL.revokeObjectURL = function (u) { window.__urls.gone.push(u); window.__urls.at.push(Math.round(performance.now() - window.__sh.t0)); return r.apply(this, arguments); }; });
    const has = await p.evaluate(() => ({ share: typeof navigator.share, canShare: typeof navigator.canShare }));
    if (mode === 'native' && has.share === 'function') { ok(true, 'share: native: this Chromium has navigator.share (the stubs cover it)', has); await x.close(); continue; }
    const [d] = await Promise.all([p.waitForEvent('download', { timeout: 10000 }).catch(() => null), p.click('#rdShare')]);
    const f = d ? fs.readFileSync(await d.path()) : null, s = await SH(p), a = await links(p); await sleep(11500); const u = await p.evaluate(() => window.__urls);
    ok(!!d && d.suggestedFilename() === 'fred-race-2026-06-07.png' && !!f && f.equals(ref) && J(pngWH(f)) === J([1080, 1080]) && s.calls.length === (mode === 'notallowed' ? 1 : 0) && !s.toast.length && u.made.length === 1 && J(u.gone) === J(u.made) && u.at.every(t => t >= 9900) && J(u.live) === J([ref.length]) && s.added.filter(a => /^A:/.test(a)).length === 1 && a === 0,
      `share: ${mode === 'notallowed' ? 'share refused (NotAllowedError)' : mode === 'cannot' ? 'canShare false' : mode === 'none' ? 'no navigator.share' : 'Chromium’s headless shell, as it is (no navigator.share)'}: a download named fred-race-2026-06-07.png whose bytes are the PNG the share hands over, its blob: URL still the PNG 1 s after it is made and revoked 10 s after the click (not before), its <a download> gone from the page at once`, { file: d && d.suggestedFilename(), same: !!f && f.equals(ref), calls: s.calls.length, toast: s.toast, urls: u, has, added: s.added, links: a });
    await x.close(); }
  /* the tap's activation when share() is called, and how long after the click: Chromium 1x and 6x, WebKit (share and download) */
  const act = {};
  for (const [k, o, rate] of [['chromium 1x', {}, 1], ['chromium 6x', {}, 6], ['webkit', { wk: true }, 1], ['webkit DPR 3', { wk: true, dpr: 3 }, 1]]) {
    const x = await openR(o), p = x.p; if (rate > 1) { const s = await x.ctx.newCDPSession(p); await s.send('Emulation.setCPUThrottlingRate', { rate }); } await race(p, 'kitr7', 4);
    const t = await tap(p), c = t && t.calls[0], bb = c ? b64(await lastUrl(p)) : null; act[k] = c ? { dt: c.dt, act: c.act, name: c.name, type: c.type, png: J(pngWH(bb)), sha: crypto.createHash('sha1').update(bb).digest('hex').slice(0, 10) } : null; await x.close(); }
  console.log('  note: share: the click to share() ' + Object.entries(act).map(([k, v]) => k + ' ' + (v && v.dt) + ' ms').join(', ') + ' (the tap’s activation lasts about 5 s in both engines)');
  ok(Object.values(act).every(v => v && v.act === true && v.dt != null && v.dt < 2000 && v.name === 'fred-race-2026-06-07.png' && v.type === 'image/png' && v.png === '[1080,1080]') && act['webkit DPR 3'].sha === act.webkit.sha && act['chromium 6x'].sha === act['chromium 1x'].sha, 'share: made on the tap and shared inside its activation (navigator.userActivation still on; under 2 s after the click, Chromium at 1x and 6x, WebKit at DPR 1 and 3); WebKit’s card at DPR 3 byte for byte its card at DPR 1 (1080 x 1080)', act);
  { const x = await openR({ wk: true, mode: 'cannot' }), p = x.p; await race(p, 'kitr7', 4);
    await p.evaluate(() => { const r = URL.revokeObjectURL; window.__urls = { at: [] }; URL.revokeObjectURL = function (u) { window.__urls.at.push(Math.round(performance.now() - window.__sh.t0)); return r.apply(this, arguments); }; });
    const [d] = await Promise.all([p.waitForEvent('download', { timeout: 10000 }).catch(() => null), p.click('#rdShare')]); const f = d ? fs.readFileSync(await d.path()) : null, a = await links(p); await sleep(11500); const u = await p.evaluate(() => window.__urls.at);
    ok(!!d && d.suggestedFilename() === 'fred-race-2026-06-07.png' && J(pngWH(f)) === J([1080, 1080]) && a === 0 && u.length === 1 && u[0] >= 9900, 'share: WebKit, canShare false: the download, a 1080 px PNG, its <a download> gone at once, its blob: URL revoked 10 s after the click (not before)', { file: d && d.suggestedFilename(), wh: f && pngWH(f), links: a, revoked: u });
    await x.close(); }
  /* (review round 5) canShare and share called on navigator: the stand-ins refuse any other receiver, as every engine does, and WebKit's own
     share and canShare (Playwright's WebKit has both; headless, share resolves with no sheet) called through: canShare true, share called
     once and resolved; no refusal, no download, no toast (a share or canShare taken off navigator is refused on every phone: the card
     downloads and the sheet never opens) */
  { const R = {}; for (const [k, o] of [['chromium', {}], ['webkit', { wk: true }], ['webkit, its own share and canShare', { wk: true, mode: 'thru' }]]) {
      const x = await openR(o), p = x.p; await race(p, 'kitr7', 4); let dl = 0; p.on('download', () => dl++); const has = await p.evaluate(() => ({ share: typeof navigator.share, canShare: typeof navigator.canShare }));
      await p.click('#rdShare'); await until(async () => dl || (await SH(p)).calls.some(c => c.len && (o.mode !== 'thru' || c.res)) || (await p.evaluate(() => window.__sh.bad.length)), 8000, 50); await sleep(400);
      const s = await SH(p), c = s.calls[0]; R[k] = { has, calls: s.calls.length, bad: await p.evaluate(() => window.__sh.bad.slice()), dl, toast: s.toast, name: c && c.name, can: c && c.can, res: c && c.res, act: c && c.act, links: await links(p) }; await x.close(); }
    const T = R['webkit, its own share and canShare'];
    ok(Object.values(R).every(r => r.calls === 1 && !r.bad.length && r.dl === 0 && !r.toast.length && r.name === 'fred-race-2026-06-07.png' && r.act === true && r.links === 0) && T.has.share === 'function' && T.can === true && T.res === 'resolved',
      'share: canShare and share called on navigator (the stand-ins refuse any other receiver, as every engine does; Chromium and WebKit) and WebKit’s own canShare and share called through: canShare true, share called once inside the tap’s activation and resolved; no refusal, no download, no toast', R); }
});

/* ---------------------------------------------------------------- offline */
section('offline', async () => {
  /* Chromium: the app's own service worker serving it from a local http origin (registered by the test: the app registers it only on https),
     the context offline, the app loaded again from the worker */
  const FILES = { '/': PAGE, '/index.html': PAGE, '/sw.js': path.join(path.dirname(PAGE), 'sw.js'), '/manifest.webmanifest': path.join(REPO, 'manifest.webmanifest'), '/icon-192.png': path.join(REPO, 'icon-192.png'), '/icon-512.png': path.join(REPO, 'icon-512.png'),
    '/assets/fonts/permanent-marker-latin-400-normal.woff2': path.join(REPO, 'assets/fonts/permanent-marker-latin-400-normal.woff2'), '/assets/fonts/caveat-brush-latin-400-normal.woff2': path.join(REPO, 'assets/fonts/caveat-brush-latin-400-normal.woff2') };
  /* a later item's SHELL files too (item 106's icons): one missing and the worker installs nothing */
  for (const f of ((/const SHELL = \[([\s\S]*?)\];/.exec(fs.readFileSync(FILES['/sw.js'], 'utf8')) || [])[1] || '').match(/'\.\/[^']+'/g) || []) FILES[f.slice(2, -1)] = FILES[f.slice(2, -1)] || path.join(REPO, f.slice(3, -1));
  const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript', webmanifest: 'application/manifest+json', png: 'image/png', woff2: 'font/woff2' };
  const srv = http.createServer((q, s) => { const f = FILES[q.url.split('?')[0]]; if (!f || !fs.existsSync(f)) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': TYPES[f.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-cache' }); s.end(fs.readFileSync(f)); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const O = 'http://127.0.0.1:' + srv.address().port;
  try { for (const eng of ['chromium', 'webkit']) for (const mode of ['ok', 'cannot']) {
    const ctx = await (eng === 'webkit' ? await WK() : browser).newContext({ serviceWorkers: 'allow', viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', timezoneId: 'America/Los_Angeles', locale: 'en-US', acceptDownloads: true });
    const st = Object.assign({}, SEED, FRESH, { 'bluebird.settings.v2': Object.assign({}, RSET, { disclaimerSeen: true, profileSeen: true, setupDone: true }) });
    await ctx.addInitScript(st => { if (!localStorage.getItem('__q105k')) { for (const [k, v] of Object.entries(st)) localStorage.setItem(k, JSON.stringify(v)); localStorage.setItem('__q105k', '1'); } }, st); await ctx.addInitScript(STUB, mode);
    await ctx.route('**/*', r => r.request().url().startsWith(O) || /^(data|blob):/.test(r.request().url()) ? r.continue() : r.abort()); /* (no forecast or anything else off the page's origin) */
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(O + '/'); const reg = await p.evaluate(async () => { await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready; return true; }).catch(e => String(e));
    await sleep(600); await p.reload(); await sleep(600); const ctl = await p.evaluate(() => !!navigator.serviceWorker.controller);
    await ctx.setOffline(true); if (eng === 'chromium') await p.reload(); await sleep(900); /* (Playwright's WebKit cannot load a page offline: the open app goes on) */ const st0 = await p.evaluate(() => ({ online: navigator.onLine, ctl: !!navigator.serviceWorker.controller, app: !!document.querySelector('nav.tabs') }));
    await tab(p, 'races'); await race(p, 'kitr7', 4); const req = []; const onReq = r => { if (!/^(data|blob):/.test(r.url())) req.push(r.url()); }; p.on('request', onReq);
    let ok1 = false, info = {};
    if (mode === 'ok' && eng === 'webkit') { /* (Playwright's WebKit offline emulation fails every Blob read, the stub's FileReader too: the File is checked by its name, type and size) */
      await p.click('#rdShare'); const t = await until(async () => { const s = await SH(p); return s.calls.length ? s : null; }, 10000, 50), c = t && t.calls[0]; ok1 = !!c && t.calls.length === 1 && c.file && c.name === 'fred-race-2026-06-07.png' && c.type === 'image/png' && c.size > 50000 && !t.toast.length; info = { c }; }
    else if (mode === 'ok') { const t = await tap(p); const b = t ? b64(await lastUrl(p)) : null; ok1 = !!t && J(pngWH(b)) === J([1080, 1080]) && t.calls[0].name === 'fred-race-2026-06-07.png'; info = { calls: t && t.calls.length }; }
    else { const [d] = await Promise.all([p.waitForEvent('download', { timeout: 10000 }).catch(() => null), p.click('#rdShare')]); const f = d ? fs.readFileSync(await d.path()) : null, a = await links(p); ok1 = !!d && d.suggestedFilename() === 'fred-race-2026-06-07.png' && J(pngWH(f)) === J([1080, 1080]) && a === 0; info = { file: d && d.suggestedFilename(), links: a }; }
    await sleep(300); p.off('request', onReq); const online = await p.evaluate(() => navigator.onLine);
    ok(reg === true && ctl && !st0.online && st0.ctl && st0.app && ok1 && !req.length && !online && !errs.length, `offline: ${eng === 'webkit' ? 'WebKit' : 'Chromium'}, the app served by its service worker, the context offline${eng === 'webkit' ? ' (the open app: no reload)' : ''}: the card made and ${mode === 'ok' ? 'shared' : 'downloaded'}, no request leaving the page`, { reg, ctl, st0, info, req, online, errs });
    await ctx.close(); } }
  finally { srv.close(); }
  /* WebKit: every request aborted (the kit's open()) and navigator.onLine false */
  for (const mode of ['ok', 'cannot']) {
    const x = await openR({ wk: true, mode }), p = x.p; await x.ctx.addInitScript(() => { Object.defineProperty(Navigator.prototype, 'onLine', { configurable: true, get: () => false }); }); await reload(p); await sleep(400);
    await race(p, 'kitr7', 4); let r;
    if (mode === 'ok') { const t = await tap(p); r = !!t && J(pngWH(b64(await lastUrl(p)))) === J([1080, 1080]); }
    else { const [d] = await Promise.all([p.waitForEvent('download', { timeout: 10000 }).catch(() => null), p.click('#rdShare')]); r = !!d && J(pngWH(fs.readFileSync(await d.path()))) === J([1080, 1080]) && (await links(p)) === 0; }
    const on = await p.evaluate(() => navigator.onLine);
    ok(r && on === false, `offline: WebKit, no network (every request aborted, navigator.onLine false): the card made and ${mode === 'ok' ? 'shared' : 'downloaded'}`, { r, on }); await x.close(); }
});

/* ---------------------------------------------------------------- motion, mounting */
const freds = p => p.evaluate(() => { const all = [...document.querySelectorAll('svg.fw-bird-svg')], vis = all.filter(s => { const r = s.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; }); return { page: all.length, screen: vis.length }; });
section('motion', async () => {
  const x = await openR({ motion: true }), p = x.p; await race(p, 'kitr7', 4);
  const S0 = () => p.evaluate(() => { const sp = [...document.querySelectorAll('#rdWin .rw-s')], A = document.getAnimations().filter(a => String(a.animationName || '').startsWith('fw-') && a.playState === 'running'); let mark = {}; try { mark = JSON.parse(localStorage.getItem('bluebird.raceSite.v1')).done || {}; } catch (e) {}
    return { go: sp.filter(s => s.classList.contains('fwm-go')).length, run: A.length, nodes: document.querySelectorAll('.fwm *').length, mark: mark.kitr7 || null, imgs: document.querySelectorAll('.rd-modal img, .rd-modal canvas').length }; });
  const first = await SH(p), mv = await until(async () => (await S0(p)).go > 0 ? S0(p) : null, 4000, 50);
  await sleep(600); const s0 = await S0(p), f0 = await freds(p), h0 = await SH(p), v0 = await shown(p); await p.click('#rdShare'); await until(async () => (await SH(p)).calls.length > 0, 8000); const s1 = await S0(p), h1 = await SH(p), f1 = await freds(p), v1 = await shown(p);
  ok(first.makes === 0 && first.cv === 0 && h0.makes === 0, 'motion: nothing of the card in the detail’s first render or while its site plays (no make, no canvas, until the tap)', { first, h0: [h0.makes, h0.cv] });
  ok(!!mv && typeof s0.mark === 'string' && s0.mark !== 'old' && s1.go > 0 && s1.run > 0 && s1.mark === s0.mark, 'motion: the site plays once with the button there (its figures move, the mark spent); a tap while it moves changes neither its motion nor its mark', { mv, s0, s1 });
  ok(h1.fw === h0.fw && s1.nodes === s0.nodes && s1.imgs === 0 && !h1.added.slice(h0.added.length).filter(a => !/^A:/.test(a)).length && f0.screen === 1 && f0.page === 1 && f1.screen === 1 && f1.page === 1 && !newShown(v0, v1).length, 'motion: the tap mounts nothing (no fwMount call), adds no drawing, image or canvas to the page, shows the card by no route (no background, content or source naming a data: PNG or blob: URL), fred once on screen and in the page before and after it', { shown: newShown(v0, v1).slice(0, 4), fw: [h0.fw, h1.fw], nodes: [s0.nodes, s1.nodes], imgs: s1.imgs, added: h1.added.slice(h0.added.length), f0, f1 });
  const end = await until(async () => { const s = await S0(p); return s.go === 0 && s.run === 0 ? s : null; }, 12000, 200); await sleep(400); const h2 = await SH(p); await p.click('#rdShare'); await sleep(800); const s2 = await S0(p), h3 = await SH(p);
  ok(!!end && s2.run === 0 && s2.go === 0 && s2.mark === s0.mark && h3.calls.length === h2.calls.length + 1 && h3.fw === h2.fw && s2.nodes === end.nodes, 'motion: settled, a tap (the kept card shared) leaves nothing running and mounts nothing, the mark as it was', { end, s2, fw: [h2.fw, h3.fw], calls: [h2.calls.length, h3.calls.length] });
  await x.close();
});

/* ---------------------------------------------------------------- budgets */
section('budgets', async () => {
  if (refGone('budgets')) return;
  const look = async (f, o) => { const x = await openR(Object.assign({ file: f }, o)), p = x.p; if (o.sp) await sport(p, o.sp); await race(p, 'kitr7', o.width >= 1100 ? 6 : 4); if (o.motion) await sleep(11500); else await sleep(400);
    const r = await p.evaluate(() => ({ nodes: document.querySelectorAll('.fwm *').length, run: document.getAnimations().filter(a => String(a.animationName || '').startsWith('fw-') && a.playState === 'running').length })); await x.close(); return r; };
  const B = {}; for (const [k, o] of [['390', {}], ['390 run', { sp: 'run' }], ['1280', { width: 1280, height: 800 }], ['390 played', { motion: true }], ['1280 played', { motion: true, width: 1280, height: 800 }]]) B[k] = { mine: await look(HOOKED, o), main: await look(REF, o) };
  ok(Object.values(B).every(v => v.mine.nodes === v.main.nodes && v.mine.nodes > 0 && v.mine.run === v.main.run && v.mine.run === 0), 'budgets: the button adds no FW nodes and no running animation (the race detail as on main’s page: 390 px, the run’s side, the computer layout, at rest and after a play)', B);
  /* the card at 6x: its time, its longest task, no FW insert while it is made */
  let R = null; for (let i = 0; i < 3 && !(R && R.long <= 50); i++) {
    const x = await openR(), p = x.p; await race(p, 'kitr7', 4); const cdp = await x.ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 });
    R = await p.evaluate(async () => { const Q = window.__q105, lt = []; const o = new PerformanceObserver(l => l.getEntries().forEach(e => lt.push(Math.round(e.duration)))); o.observe({ type: 'longtask' }); const fw0 = window.__q105fw || 0, n0 = document.querySelectorAll('.fwm *').length, ms = [];
      for (let i = 0; i < 5; i++) { const t0 = performance.now(); await Q.scMake(Q.getRace(i % 2 ? 'kitr6' : 'kitr7')); ms.push(Math.round(performance.now() - t0)); await new Promise(r => setTimeout(r, 120)); }
      o.disconnect(); ms.sort((a, b) => a - b); return { ms, median: ms[2], long: Math.max(0, ...lt), lt, fw: (window.__q105fw || 0) - fw0, nodes: document.querySelectorAll('.fwm *').length - n0 }; });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }); await x.close(); if (R.long > 50) console.log('  note: budgets: a long task of ' + R.long + ' ms in the card at 6x (read ' + (i + 1) + '): read again'); }
  console.log('  note: budgets: the card at 6x: ' + R.median + ' ms (median of 5: ' + R.ms.join(', ') + '), its longest task ' + R.long + ' ms');
  ok(R.long <= 50 && R.fw === 0 && R.nodes === 0 && R.median < 1000, 'budgets: the card at 6x: no long task over 50 ms, no FW insert on the page while it is made, the page’s drawings unchanged (its time logged)', R);
  /* (review round 7) the first card after a reload, tapped (a trusted click) at 6x, on names in scripts the system font lacks (Japanese,
     Korean, emoji, Chinese of 50 and 98 characters) and a Latin one of 290 letters: no long task over 50 ms from the click to share() (each
     read again, up to three times, on a busy host). The name's first measure at each size has Chromium look up its fallback font, 20 ms or
     more at 6x: all in the tap's own task (3b6c1d7) it was 52-103 ms; kitr7's Latin name, made from evaluate above, never saw it */
  const ZH = '2026年第十二届中国厦门国际马拉松暨铁人三项世界杯亚洲锦标赛与全国业余铁人三项联赛总决赛海沧湾站', LAT = 'The Kit Lake Annual International Charity Triathlon and Duathlon Festival presented by the Wisconsin Endurance Sports Federation and Friends of Kit Lake Park';
  const COLD = [['ja', '第40回全日本トライアスロン皆生大会'], ['ko', '2026 제주 국제 철인3종 경기 대회'], ['emoji', 'Kit Lake 70.3 🏊🚴🏃'], ['zh50', ZH], ['zh98', ZH + ZH], ['lat290', LAT + ' ' + LAT]], CT = {};
  for (const [k, nm] of COLD) { let v = null; for (let i = 0; i < 3 && !(v && v.ok); i++) {
      const x = await openR({ storage: { 'bluebird.races.v1': SEED['bluebird.races.v1'].map(q => q.id === 'kitr7' ? Object.assign(JSON.parse(JSON.stringify(q)), { name: nm }) : q) } }), p = x.p; await race(p, 'kitr7', 4);
      await p.evaluate(() => { document.getElementById('rdShare').scrollIntoView({ block: 'center' }); window.__lt = []; new PerformanceObserver(l => l.getEntries().forEach(e => window.__lt.push([e.startTime, Math.round(e.duration)]))).observe({ type: 'longtask' }); });
      const cdp = await x.ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 }); await sleep(100); const t0 = await p.evaluate(() => performance.now());
      await p.click('#rdShare'); const sh = await until(() => p.evaluate(() => { const S = window.__sh, c = S.calls[0]; return c && c.url ? { dt: c.dt, act: c.act, name: c.name, at: S.t0 + c.dt, n: S.calls.length } : null; }), 20000, 50); await sleep(300);
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }); const lt = await p.evaluate(([t0, at]) => window.__lt.filter(([s]) => s >= t0 && s <= at).map(e => e[1]), [t0, sh ? sh.at : 1e12]);
      v = { long: Math.max(0, ...lt), lt, dt: sh && sh.dt, act: sh && sh.act, n: sh && sh.n, file: sh && sh.name, reads: i + 1 }; v.ok = !!sh && v.long <= 50; await x.close();
      if (!v.ok) console.log('  note: budgets: ' + k + ': a long task of ' + v.long + ' ms in the first tap at 6x (read ' + (i + 1) + '): read again'); }
    CT[k] = v; }
  console.log('  note: budgets: the first tap at 6x, its longest task (ms; 0: none over 50) and share() after the click: ' + Object.entries(CT).map(([k, v]) => k + ' ' + v.long + ' / ' + v.dt).join(', '));
  ok(Object.values(CT).every(v => v.ok && v.act === true && v.n === 1 && v.file === 'fred-race-2026-06-07.png'), 'budgets: the first card after a reload, tapped at 6x, no long task over 50 ms from the click to share() for a Japanese, Korean, emoji, 50 and 98 character Chinese and 290 letter Latin name (its first measures, the layout and the drawing each in a task of their own), shared inside the tap’s activation', CT);
});

/* ---------------------------------------------------------------- nothing saved, synced or reported */
section('copy', async () => {
  if (refGone('copy')) return;
  const x = await openR(), p = x.p; await race(p, 'kitr7', 4); await sleep(300); await back(p); await race(p, 'kitr7', 4); await sleep(300);
  const snap = async () => Object.assign(await stored(p), await p.evaluate(() => { const Q = window.__q105, T = v => String(v).replace(/\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?(Z|[+-]\d\d:\d\d)?/g, '<t>').replace(/\b1\d{12}\b/g, '<t>').replace(/[A-Z][a-z]{2} [A-Z][a-z]{2} \d\d \d{4} \d\d:\d\d:\d\d GMT[+-]\d{4}( \([^)]*\))?/g, '<t>'), d = Q.dbgDump();
    return { dbg: T(typeof d === 'string' ? d : JSON.stringify(d)), bk: T(JSON.stringify(Q.backupData())) }; }));
  const a = await snap(); await tap(p); await sleep(300); const b = await snap(); await p.evaluate(() => { window.__sh.mode = 'cannot'; }); await Promise.all([p.waitForEvent('download', { timeout: 10000 }).catch(() => null), p.click('#rdShare')]); await sleep(500); const c = await snap(), lk = await links(p);
  const keys = [a, b, c].map(s => Object.keys(s.ls).sort().join(','));
  ok(J(a.ls) === J(b.ls) && J(b.ls) === J(c.ls) && J(a.idb) === J(b.idb) && J(b.idb) === J(c.idb) && J(a.cs) === J(b.cs) && J(b.cs) === J(c.cs) && Object.keys(a.idb).length > 0 && a.dbg === b.dbg && b.dbg === c.dbg && a.bk === b.bk && b.bk === c.bk && lk === 0, 'copy: nothing new saved, synced or reported: every localStorage and sessionStorage key the same before and after a share and a download, every IndexedDB database and store (its key count) and Cache Storage the same, the troubleshooting copy and a backup the same (their times aside); the download’s <a download> not left in the page', { lk, keys, idb: [a.idb, b.idb, c.idb], cs: [a.cs, c.cs], ls: J(a.ls) === J(c.ls), dbg: a.dbg === c.dbg, bk: a.bk === c.bk });
  await x.close();
  const priv = async f => { const y = await open(f, { athlete: 'A', browser, motion: false, now: NOW, settings: RSET, storage: SEED, route: () => null }); const h = await y.p.evaluate(() => document.getElementById('privacyBody').innerHTML); await y.close(); return h; };
  const pm = await priv(PAGE), pr = await priv(REF); ok(pm === pr && pm.length > 500, 'copy: the privacy note exactly main’s (the card leaves the device only by the rider’s own share or download)', { same: pm === pr });
});

/* ---------------------------------------------------------------- main */
section('main', async () => {
  for (const [what, pg] of [['main', MAIN], ['main before item 105 (26db949, PREV)', PREV]]) {
    if (!pg || !fs.existsSync(pg)) { ok(false, 'main: ' + what + ': its page is not there (' + pg + ')'); continue; }
    const m = fs.readFileSync(pg, 'utf8'), build = (/const APP_BUILD='([^']+)'/.exec(m) || [])[1];
    const x = await open(pg, { athlete: 'A', browser, motion: false, now: NOW, settings: RSET, storage: Object.assign({}, SEED, FRESH), route: () => null }), p = x.p; await x.ctx.addInitScript(STUB, 'ok'); await reload(p); await sleep(400); ERRS.push(x.errors); p.on('console', m => { if (m.type() === 'warning') WARNS.push('main: ' + m.text()); });
    const has = async () => Object.assign({ btn: await shares(p) }, await p.evaluate(() => ({ id: document.querySelectorAll('.rd-modal #rdShare').length, row: document.querySelectorAll('.rd-modal .sc-row').length, site: !!document.getElementById('rdWin') })));
    await race(p, 'kitr7', 4); const r7 = await has();
    if (what !== 'main' || !has105(m)) {
      ok(r7.site && !r7.btn && !r7.row && !has105(m), 'main: ' + what + ' (' + build + '): no Share button on kitr7’s detail (a PR, its race site there), no share card in its code', r7);
      await x.close(); continue; }
    /* main with a part of item 105: the cases the header names, on main's own page */
    const sw = path.join(path.dirname(pg), 'sw.js'), cache = fs.existsSync(sw) ? (/const CACHE = '([^']+)'/.exec(fs.readFileSync(sw, 'utf8')) || [])[1] : null;
    ok(cache === build && +((/v(\d+)$/.exec(build || '') || [])[1] || 0) >= 129, 'main: item 105 merged: the build v129 or later, sw.js CACHE = APP_BUILD (' + build + ')', { build, cache });
    const g = await geo(p); await back(p); await race(p, 'kitr1'); const r1 = await has(); await back(p);
    ok(r7.site && r7.btn === 1 && r7.id === 1 && g.tag === 'BUTTON' && g.text === 'Share image' && g.seen && !r1.site && !r1.btn && !r1.row, 'main: one Share button (“Share image”), seen, on a winning race’s detail (kitr7, a PR); none on a race with no win (kitr1)', { r7, g: { tag: g.tag, text: g.text, seen: g.seen, op: g.op, plain: g.plain, btn: g.btn }, r1 });
    if (!r7.id) { ok(false, 'main: no button on kitr7’s detail, so no tap to read'); await x.close(); continue; }
    /* a tap shares the file alone; then, canShare false, a tap downloads it; nothing saved by either */
    await race(p, 'kitr7', 4); let dls = 0; p.on('download', () => dls++); const s0 = await stored(p);
    await deep(p, true); const t = await tap(p); await deep(p, false); const c = t && t.calls[0], u = await lastUrl(p), png = b64(u), rp = u ? await replay(p, u) : null, ft = (await drawn(p)).ft, nm = ft.filter(f => f.t === 'IRONMAN 70.3 Kit Lake');
    ok(!!c && t.calls.length === 1 && dls === 0 && J(c.keys) === J(['files']) && c.n === 1 && c.file && c.type === 'image/png' && c.name === 'fred-race-2026-06-07.png' && J(pngWH(png)) === J([1080, 1080]), 'main: a tap shares one File alone (no title, no text): fred-race-2026-06-07.png, image/png, 1080 x 1080', { calls: t && t.calls, dls, wh: pngWH(png) });
    ok(nm.length === 1 && whole(nm[0]) && inked(nm[0]) && nm[0].cov <= .01 && replayOk(rp), 'main: the race’s name (IRONMAN 70.3 Kit Lake) drawn on that PNG, whole (the canvas’s calls replayed are the PNG)', { words: ft.map(f => f.t), name: nm.map(f => ({ raw: f.raw, na: f.na, ink: f.ink, cov: f.cov })), rp });
    await p.evaluate(() => { window.__sh.mode = 'cannot'; }); const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 10000 }).catch(() => null), p.click('#rdShare')]); await sleep(500); const n = (await SH(p)).calls.length, fb = dl ? fs.readFileSync(await dl.path()) : null;
    ok(!!dl && dls === 1 && n === 1 && dl.suggestedFilename() === 'fred-race-2026-06-07.png' && png.length > 0 && fb.equals(png), 'main: canShare false: a tap downloads that PNG as fred-race-2026-06-07.png (the shared bytes) and shares nothing', { dls, shares: n, name: dl && dl.suggestedFilename(), len: [fb && fb.length, png.length] });
    const s1 = await stored(p);
    ok(Object.keys(s0.ls).length > 0 && Object.keys(s0.idb).length > 0 && J(s0) === J(s1), 'main: nothing saved by the share or the download: localStorage, sessionStorage, IndexedDB (each store’s key count) and Cache Storage as before them', { keys: [Object.keys(s0.ls).sort().join(','), Object.keys(s1.ls).sort().join(',')], idb: [s0.idb, s1.idb], cs: [s0.cs, s1.cs] });
    await x.close(); }
});

for (const [name, fn] of sections) {
  if (ONLY.length && !ONLY.includes(name)) continue;
  if (!HAS && name !== 'main') { ok(false, name + ': this page has no share card (no scMake, no .sc-btn rule)'); continue; }
  try { await fn(); } catch (e) { ok(false, name + ': threw ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
}
const errs = ERRS.flat().filter(quiet);
ok(!errs.length, 'no page errors or console errors', errs.slice(0, 5));
ok(!WARNS.length, 'no console warnings (a canvas read back without willReadFrequently warns in Chromium)', [...new Set(WARNS)].slice(0, 5));
await browser.close(); if (wk) await wk.close();
try { if (HOOKED !== PAGE) fs.unlinkSync(HOOKED); } catch (e) {}
C.done('item 105: Races, the share card');
