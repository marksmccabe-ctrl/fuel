// node q106.test.mjs <null.html> [main null.html]   (cd into this folder first) -- item 106: the new app icon.
// Every numbered point, QA line and decision (QUEUE.md item 106; DECISIONS.md "Item 106", Build). The page is null.html (sw.js beside it);
// the files come from the site, Q106_SITE (default the checkout, Q106_REPO): manifest.webmanifest, the icons, the fonts,
// scripts/icons/make-icons.mjs. "Before" is main before item 106 (Q106_PREV, 832de64, v129), read from the checkout's git.
//   cache    sw.js CACHE = APP_BUILD = fred-shell-v130 or later; the fred world bundle (both blocks) byte for byte before's (a later
//            bundle: a note, and section fred then holds the icons to it); nothing else in the page or in sw.js changed: item 106's lines of
//            index.html are the icon links and APP_BUILD, its lines of sw.js are CACHE, SHELL's icons and the note over them, and with them
//            put back each file is before's byte for byte (the page itself while it is v130; after that git's files at the merge)
//   files    106.1, 106.2: each PNG's name, size and kind (8-bit RGB: no alpha channel, no see-through colour, not interlaced), its
//            outermost pixels all #179BCC (opaque to the corners: no rounded corner); the page's links and the manifest's icons, whole; sw.js
//            SHELL has every one of them and the site has every file SHELL names; npm test still runs the deploy's guard: package.json's
//            "test" is one `node --test` naming every test in tests/engine and tests/reference, icons.test.mjs among them; and, not with
//            Q106_SITE: the icons, the manifest, index.html, sw.js, the script, package.json and icons.test.mjs on disk are the ones in git's
//            last commit (12), the page given and the sw.js beside it are made from that commit (so after a commit run tools/mknull.sh
//            again), and item 106 changes its own 13 files and no other: from 832de64 to the last commit, or once it is merged from its
//            merge's first parent to the merge (the queue's two notes may be with them, and data/ where only main's news jobs wrote it)
//   fred     106.1: in each of the four, against FW.bird() drawn live from the page given (its own bundle, by FW.plain into an <img>): the
//            width of his box (86%, maskable 74%) and its nudge (6% and 4% of the box's height), worked out from his ink's four sides in the
//            pixels, each side within a pixel; whole (the ink clear of every edge, every pixel the live drawing's); bare of any look:
//            FW.bird() is the same drawing on a plain day, on Christmas, Halloween and in Kitty's season; the brand guide's tile
//            (svg{width:86%;transform:translateY(6%)} centred) drawn by the browser is icon-192
//   mask     106.1, QA: the maskable icon in the circle of 80% diameter (DevTools' safe area): all of fred inside, and what lies outside
//            it is the left end of his ground shadow and nothing else, whole in the full circle; icon-192 and icon-512 in that circle, since
//            DevTools' tick box cuts every icon to it: his feet and the tip of his tail go, as the phone step says; the maskable one as Chrome on Android
//            shows it (Chromium's WebappsIconUtils.java: the tile at 82.5 of an adaptive icon's 108 dp, of which a launcher shows 72, so its
//            middle 87.3%): all of fred under a circle, a squircle and a rounded square, the circle trimming only the shadow's left tip;
//            under the three shapes as wide as the tile it loses nothing, nor does the 180 px icon under an iPhone's corners
//   word     106.1: favicon-32 and -16: white on #179BCC and the shades between, nothing else; the word wide enough to read (at least 13/16
//            of the tile), upright in its middle, its letters as before's icon draws them (each matched with that letter of
//            icon-512.png at 832de64, better than with any other letter of it), f, r, e and d apart at 32 px, the stems of f, r and d whole at 16
//   script   make-icons.mjs twice writes the site's own bytes; --check says so, says yes to the same pixels packed otherwise, and says no
//            (exit 1) for one colour value changed by 1, another drawing of the right size, a wrong size, a missing file, and a file that is
//            right on disk but not in git's last commit
//            (on this Mac: another machine's font and processor can differ; skipped with a note off a Mac)
//   serve    106.2, over http (Chromium and WebKit): each link and manifest icon loads with the right type and its size under the page's CSP,
//            which stops an image from another host (the check's own control); Chromium reads the manifest with no error; sw.js installs the
//            whole SHELL, and with the server gone every file of it answers with its own bytes, and the page opens again (Chromium); a phone on
//            v129 updates to v130 with the old cache gone and the new icons in hand; one SHELL file missing and nothing installs (why npm test
//            looks for them)
//   screens  nothing else changes: the Plan, the Journal and the Races list pixel for pixel before's
//   main     832de64 has none of it: one icon link (icon-192), no maskable entry, SHELL with the two old icons, those two RGBA word tiles with
//            nothing of fred, no make-icons.mjs; and main's own page, the second argument: none of the new links before the merge. (the
//            merge, Dec 18 2026: main 5ebba49, v130) main with a part of item 106 (a new link or v130 or later in its page; in main's
//            own null.html also a new icon in the SHELL of the sw.js beside it, which a kept null-<sha>-vNNN.html does not own) has the four
//            links whole and no other, and in that sw.js CACHE = APP_BUILD and a SHELL with the six icons and all 832de64's had, none
//            twice, each one a file of the checkout. Not read on main: the rest of sw.js, the manifest, the icon files, package.json,
//            icons.test.mjs and make-icons.mjs (the other sections read them from the checkout)
// Not here: a real iPhone, Android phone or DevTools window (the QA: DECISIONS.md; DevTools looked at by hand in review rounds 3 and 4), what a phone shows until it fetches the icon again.
// Q106_ONLY=section,section runs some sections.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { execFileSync, spawnSync } from 'node:child_process';
import { crc32, deflateSync, inflateSync } from 'node:zlib';
import { chromium, webkit } from 'playwright';
import { checker, open } from '../lib/open.mjs';
import { openScreen, screens } from '../lib/screens.mjs';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const PAGE = path.resolve(process.argv[2] || path.join(HERE, '../../fred106/null.html')), MAIN = process.argv[3] ? path.resolve(process.argv[3]) : path.resolve(HERE, '../../fred/null.html');
const ONLY = (process.env.Q106_ONLY || '').split(',').filter(Boolean);
const REPO = process.env.Q106_REPO || path.resolve(HERE, '../../wt-q106'), SITE = process.env.Q106_SITE ? path.resolve(process.env.Q106_SITE) : REPO, PREV = process.env.Q106_PREV || '832de64';
const C = checker('q106 '), ok = C.ok, ERRS = [];
const J = v => JSON.stringify(v), sleep = ms => new Promise(r => setTimeout(r, ms));
async function until(fn, ms = 15000, step = 100) { const t = Date.now(); let v; while (Date.now() - t < ms) { try { v = await fn(); } catch (e) { v = null; } if (v) return v; await sleep(step); } return v; }
const git = (...a) => execFileSync('git', ['-C', REPO, ...a], { maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'ignore'] });
const before = f => git('show', PREV + ':' + f);
const nofb = s => { const t = s.replace(/const FIREBASE_CONFIG = \{[\s\S]*?\n\};/, 'const FIREBASE_CONFIG = null;'); if (t === s) throw new Error('no FIREBASE_CONFIG block'); return t; }; /* as tools/mknull.sh */
const SRC = fs.readFileSync(PAGE, 'utf8'), SW = fs.readFileSync(path.join(path.dirname(PAGE), 'sw.js'), 'utf8'), WAS = nofb(before('index.html').toString('utf8'));
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'q106-')); const WASPAGE = path.join(TMP, 'null.html'); fs.writeFileSync(WASPAGE, WAS);
const build = s => (/const APP_BUILD='([^']+)'/.exec(s) || [])[1], cacheOf = s => (/const CACHE = '([^']+)'/.exec(s) || [])[1], vn = s => +((/v(\d+)$/.exec(s || '') || [])[1] || 0);
/* a link or a SHELL name inside a comment is not there */
const shellOf = s => [...((/const SHELL = \[([\s\S]*?)\];/.exec(s) || [])[1] || '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[\s,])\/\/.*$/gm, '$1').matchAll(/'([^']*)'/g)].map(m => m[1]);
const linksOf = s => [...s.split('</head>')[0].replace(/<!--[\s\S]*?-->/g, '').matchAll(/<link\b[^>]*>/g)].map(m => Object.fromEntries([...m[0].matchAll(/([a-z-]+)="([^"]*)"/g)].map(a => [a[1], a[2]])));
const FRED = [['icon-512.png', 512, .86, .06], ['icon-192.png', 192, .86, .06], ['apple-touch-icon.png', 180, .86, .06], ['icon-maskable-512.png', 512, .74, .04]], WORD = [['favicon-32.png', 32], ['favicon-16.png', 16]];
const LINKS = [{ rel: 'manifest', href: 'manifest.webmanifest' }, { rel: 'icon', type: 'image/png', sizes: '32x32', href: 'favicon-32.png' }, { rel: 'icon', type: 'image/png', sizes: '16x16', href: 'favicon-16.png' }, { rel: 'apple-touch-icon', sizes: '180x180', href: 'apple-touch-icon.png' }];
const ICONS = [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }, { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }];
/* every file item 106 changes (nothing else in the app does) */
const MINE = ['README.md', ...[...FRED, ...WORD].map(f => f[0]), 'index.html', 'manifest.webmanifest', 'package.json', 'scripts/icons/make-icons.mjs', 'sw.js', 'tests/engine/icons.test.mjs'];
const site = f => path.join(SITE, f), BLUE = [23, 155, 204];
const HAS = linksOf(SRC).some(l => l.rel === 'icon') && /icon-maskable-512/.test(SW);

const browser = await chromium.launch({ args: ['--force-color-profile=srgb'] }); let wk = null; const WK = async () => wk || (wk = await webkit.launch());
const lab = await (await browser.newContext({ viewport: { width: 512, height: 512 } })).newPage(); await lab.setContent('<!doctype html><body style="margin:0">');
/* a PNG's pixels: {w, h, d: RGBA} (read by the browser) */
const toPx = s => { const b = Buffer.from(s.d, 'base64'); return { w: s.w, h: s.h, d: b }; };
const pixels = async buf => toPx(await lab.evaluate(async s => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = new OffscreenCanvas(i.width, i.height).getContext('2d'); c.drawImage(i, 0, 0); const d = c.getImageData(0, 0, i.width, i.height).data; let o = ''; for (let k = 0; k < d.length; k += 8192) o += String.fromCharCode(...d.subarray(k, k + 8192)); return { w: i.width, h: i.height, d: btoa(o) }; }, buf.toString('base64')));
/* an SVG string drawn on blue, n px square, its box at x, y, w x w */
const drawSvg = async (svg, n, x, y, w) => toPx(await lab.evaluate(async ([s, n, x, y, w]) => { const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); await i.decode(); const c = new OffscreenCanvas(n, n).getContext('2d'); c.fillStyle = '#179BCC'; c.fillRect(0, 0, n, n); c.drawImage(i, x, y, w, w); const d = c.getImageData(0, 0, n, n).data; let o = ''; for (let k = 0; k < d.length; k += 8192) o += String.fromCharCode(...d.subarray(k, k + 8192)); return { w: n, h: n, d: btoa(o) }; }, [svg, n, x, y, w]));
const far = (p, i, c = BLUE) => Math.max(Math.abs(p.d[i * 4] - c[0]), Math.abs(p.d[i * 4 + 1] - c[1]), Math.abs(p.d[i * 4 + 2] - c[2]));
/* the box of the pixels more than t from blue: [left, top, right, bottom], right and bottom one past the last. His ground shadow is 13% ink
   on blue, at most 18 from it: t = 40 is fred alone, t = 6 fred and his shadow */
const FREDS = 40, ALL = 6;
const ink = (p, t) => { let a = [p.w, p.h, 0, 0]; for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) if (far(p, y * p.w + x) > t) a = [Math.min(a[0], x), Math.min(a[1], y), Math.max(a[2], x + 1), Math.max(a[3], y + 1)]; return a; };
const r1 = v => Math.round(v * 10) / 10, pct = v => (Math.round(v * 1000) / 10) + '%';
let bird = null; /* FW.bird() as the page given draws it, with plain colours: with and without his ground shadow */
async function live(page = PAGE, now = '2026-10-29T12:00:00-07:00') { const x = await open(page, { athlete: 'A', browser, motion: false, now, repo: REPO, settle: 200 }); ERRS.push(x.errors);
  const r = await x.p.evaluate(() => ({ day: new Date().toDateString(), raw: FW.bird({ idp: 'q' }), svg: FW.plain(FW.bird({ idp: 'q' })), bare: FW.plain(FW.bird({ idp: 'q', cast: false })), v: FW.version })); await x.close(); return r; }

const sections = []; const section = (n, f) => sections.push([n, f]);

section('cache', async () => {
  const c = cacheOf(SW), b = build(SRC); ok(!!c && c === b && vn(b) >= 130, 'cache: sw.js CACHE = APP_BUILD, v130 or later (' + b + ')', { c, b });
  const blk = s => [/<style id="fwCss">[\s\S]*?<\/style>/, /<script id="fwJs">[\s\S]*?<\/script>/].map(r => (r.exec(s) || [''])[0]), A = blk(SRC), B = blk(WAS), v = s => +((/fred world v(\d+) start/.exec(s) || [])[1] || 0);
  if (v(A[0]) > v(B[0])) console.log('  note: cache: a later bundle (v' + v(A[0]) + '): its art is section fred\'s to compare');
  else ok(A[0].length > 1000 && A[1].length > 1000 && A[0] === B[0] && A[1] === B[1], 'cache: the fred world bundle byte for byte before\'s (v' + v(A[0]) + ', both blocks)', { css: A[0] === B[0], js: A[1] === B[1] });
  let now = SRC, nsw = SW, what = 'the page'; if (vn(b) > 130) { const m = git('log', '--format=%h %s', 'HEAD').toString().split('\n').find(l => /^\w+ Merge item 106\b/.test(l)); if (m) { now = nofb(git('show', m.split(' ')[0] + ':index.html').toString('utf8')); nsw = git('show', m.split(' ')[0] + ':sw.js').toString('utf8'); what = 'index.html at ' + m.split(' ')[0]; } else what = null; }
  if (!what) { console.log('  note: cache: the page is a later item\'s and item 106\'s merge is not in this checkout: its lines, and sw.js\'s, not read'); return; }
  const a = WAS.split('\n'), z = now.split('\n'), as = new Set(a), zs = new Set(z), gone = a.filter(l => !zs.has(l)), came = z.filter(l => !as.has(l));
  ok(z.length === a.length + 2 && gone.length === 2 && gone[0] === '<link rel="apple-touch-icon" href="icon-192.png">' && /^const APP_BUILD='fred-shell-v129'; /.test(gone[1]) && came.length === 4 && came.slice(0, 3).every(l => /^<link rel="(icon|apple-touch-icon)" [^<>]*>$/.test(l)) && /^const APP_BUILD='fred-shell-v130'; \/\/ = sw\.js CACHE \(the kit checks\)$/.test(came[3]), 'cache: item 106\'s lines of ' + what + ': the three icon links and APP_BUILD, nothing else', { gone: gone.map(l => l.slice(0, 80)).slice(0, 4), came: came.map(l => l.slice(0, 80)).slice(0, 6), lines: [a.length, z.length] });
  /* with item 106's lines put back each file is before's: no line moved, and nothing else of sw.js touched (who is never answered, /strava/) */
  const first = (x, y) => { const X = x.split('\n'), Y = y.split('\n'), i = X.findIndex((l, k) => l !== Y[k]); return x === y ? null : { line: i + 1, now: (X[i] || '').slice(0, 160), before: (Y[i] || '').slice(0, 160) }; };
  const page0 = now.replace(/(<link rel="icon" [^<>]*>\n){2}<link rel="apple-touch-icon" [^<>]*>\n/, '<link rel="apple-touch-icon" href="icon-192.png">\n').replace("const APP_BUILD='fred-shell-v130';", "const APP_BUILD='fred-shell-v129';");
  ok(page0 === WAS, 'cache: with those lines put back ' + what + ' is before\'s, byte for byte', first(page0, WAS));
  const sw0 = nsw.replace("const CACHE = 'fred-shell-v130';", "const CACHE = 'fred-shell-v129';").replace(/\/\/ the icons \(item 106\)[^\n]*\n/, '').replace("  './icon-maskable-512.png', './apple-touch-icon.png', './favicon-32.png', './favicon-16.png',\n", ''), swWas = before('sw.js').toString('utf8');
  ok(sw0 === swWas && nsw !== swWas, 'cache: sw.js: item 106 changed CACHE, SHELL\'s four icons and the note over them, and nothing else of it', first(sw0, swWas));
});

section('files', async () => {
  for (const [f, n] of [...FRED, ...WORD]) {
    const b = fs.existsSync(site(f)) ? fs.readFileSync(site(f)) : null; if (!b) { ok(false, 'files: ' + f + ' is not there'); continue; }
    const t = []; for (let i = 8; i < b.length; i += b.readUInt32BE(i) + 12) t.push(b.toString('latin1', i + 4, i + 8));
    const p = await pixels(b); let off = 0; for (let i = 0; i < p.w; i++) for (const k of [i, (p.h - 1) * p.w + i, i * p.w, i * p.w + p.w - 1]) if (far(p, k) || p.d[k * 4 + 3] !== 255) off++;
    ok(b.slice(1, 4).toString() === 'PNG' && b.readUInt32BE(16) === n && b.readUInt32BE(20) === n && J([...b.slice(24, 29)]) === J([8, 2, 0, 0, 0]) && !t.includes('tRNS') && off === 0, `files: ${f}: ${n} x ${n}, 8-bit RGB with no alpha, its outermost pixels all #179BCC`, { wh: [p.w, p.h], kind: [...b.slice(24, 29)], chunks: t, off });
  }
  ok(J(linksOf(SRC)) === J(LINKS), 'files: the page links the manifest, favicon-32, favicon-16 (rel=icon, type, sizes) and the 180 px apple-touch-icon, nothing else', linksOf(SRC));
  const M = JSON.parse(fs.readFileSync(site('manifest.webmanifest'), 'utf8')), W = JSON.parse(before('manifest.webmanifest').toString('utf8')), rest = m => { const { icons, ...r } = m; return r; };
  ok(J(M.icons) === J(ICONS) && J(rest(M)) === J(rest(W)), 'files: the manifest: icon-192 and icon-512 "any", icon-maskable-512 "maskable", its own entry, in that order (DevTools lists them so, and does not name the maskable one: the last of the three, as DECISIONS.md\'s phone step 4 says); every other field as before', M);
  const S = shellOf(SW), need = [...FRED, ...WORD].map(f => './' + f[0]);
  ok(need.every(f => S.includes(f)) && shellOf(before('sw.js').toString('utf8')).every(f => S.includes(f)) && new Set(S).size === S.length && S.every(f => f === './' || fs.existsSync(site(f))), 'files: sw.js SHELL has all six icons and everything it had, each file there (' + S.length + ')', { missing: need.filter(f => !S.includes(f)), absent: S.filter(f => f !== './' && !fs.existsSync(site(f))) });
  /* the deploy's only guard is icons.test.mjs, and npm test runs what one line of package.json names: no test left out, and the line nothing but the run (no "|| true") */
  const line = JSON.parse(fs.readFileSync(site('package.json'), 'utf8')).scripts.test || '', tests = git('ls-files', 'tests/engine/*.test.mjs', 'tests/reference/*.test.mjs').toString().trim().split('\n'), left = tests.filter(f => !line.split(' ').includes(f));
  ok(/^node --test( --test-(concurrency|reporter)=\w+)*( tests\/[\w/-]+\.test\.mjs)+$/.test(line) && tests.includes('tests/engine/icons.test.mjs') && !left.length, `files: npm test runs the deploy's guard: package.json's "test" names icons.test.mjs and every other test of tests/engine and tests/reference (${tests.length})`, { left, line: line.slice(0, 120) });
  if (process.env.Q106_SITE) { console.log('  note: files: Q106_SITE is not the checkout: not compared with git\'s last commit'); return; }
  const mine = MINE.filter(f => f !== 'README.md'), off = mine.filter(f => { try { return !git('show', 'HEAD:' + f).equals(fs.readFileSync(site(f))); } catch (e) { return true; } }); ok(!off.length, `files: the files read here are the ones in git's last commit, which is what is deployed (${mine.length})`, { 'not as committed': off });
  /* the page given is a built copy: an edit committed after mknull.sh ran is not in it, and section cache would read the old one */
  const head = { 'null.html': SRC === nofb(git('show', 'HEAD:index.html').toString('utf8')), 'sw.js': SW === git('show', 'HEAD:sw.js').toString('utf8') }, oldp = Object.keys(head).filter(f => !head[f]);
  ok(!oldp.length, 'files: the page given and the sw.js beside it are made from that commit', { 'not the last commit\'s': oldp, so: 'run tools/mknull.sh on the checkout again' });
  /* nothing else in the app changes: the list of files. A merge on main is read against its first parent */
  const m = (git('log', '--format=%h %s', 'HEAD').toString().split('\n').find(l => /^\w+ Merge item 106\b/.test(l)) || '').split(' ')[0];
  if (!m && vn(build(SRC)) > 130) { console.log('  note: files: the page is a later item\'s and item 106\'s merge is not in this checkout: the files it changed not read'); return; }
  const [from, to] = m ? [m + '^1', m] : [PREV, 'HEAD'], news = f => /^data\//.test(f) && git('log', '--no-merges', '--format=%s', from + '..' + to, '--', f).toString().trim().split('\n').every(l => /^news: .*\[skip ci\]$/.test(l));
  const got = git('diff', '--name-only', '--no-renames', from, to).toString().split('\n').filter(Boolean), more = got.filter(f => !MINE.includes(f) && !['QUEUE.md', 'QUEUE_LOG.md'].includes(f) && !news(f)), less = MINE.filter(f => !got.includes(f));
  ok(!more.length && !less.length, `files: item 106 changes its own ${MINE.length} files and no other (${from}..${to})`, { 'not its own': more.slice(0, 8), 'not changed': less });
});

section('fred', async () => {
  bird = bird || await live();
  const U = 2000, big = await drawSvg(bird.svg, U, 0, 0, U), u = ink(big, FREDS).map(v => v * 200 / U), us = ink(big, ALL).map(v => v * 200 / U); /* his ink in the box's own 200 units */
  for (const [f, n, w, d] of FRED) {
    const p = await pixels(fs.readFileSync(site(f))), got = ink(p, FREDS), all = ink(p, ALL), at = (v, off) => v / 200 * w * n + off, x0 = (1 - w) / 2 * n, y0 = x0 + d * w * n, want = [at(u[0], x0), at(u[1], y0), at(u[2], x0), at(u[3], y0)], wantS = [at(us[0], x0), at(us[1], y0), at(us[2], x0), at(us[3], y0)];
    const W = (got[2] - got[0]) / (u[2] - u[0]) * 200 / n, H = (got[3] - got[1]) / (u[3] - u[1]) * 200 / n, mid = (got[1] + got[3]) / 2 - n / 2 - ((u[1] + u[3]) / 2 - 100) / 200 * W * n, nudge = mid / (W * n), cx = ((got[0] + got[2]) / 2 - n / 2 - ((u[0] + u[2]) / 2 - 100) / 200 * W * n) / n;
    ok(got.every((v, i) => Math.abs(v - want[i]) <= 1.01) && all.every((v, i) => Math.abs(v - wantS[i]) <= 1.6) && Math.abs(W - w) <= 1.5 / n * 200 / (u[2] - u[0]) + .001 && Math.abs(H - w) <= .015 + 1 / n, `fred: ${f}: his box ${pct(w)} of the width, nudged down ${pct(d)} of its height: his ink's four sides within a pixel of there (measured: box ${pct(W)}, nudge ${pct(nudge)}, his ink ${got[2] - got[0]} px, ${pct((got[2] - got[0]) / n)} of the width)`, { got, want: want.map(r1), shadow: { got: all, want: wantS.map(r1) }, W: pct(W), H: pct(H), nudge: pct(nudge), cx: pct(cx) });
    ok(all[0] >= 2 && all[1] >= 2 && all[2] <= n - 2 && all[3] <= n - 2, `fred: ${f}: whole: him and his shadow clear of every edge (${[all[0], all[1], n - all[2], n - all[3]].join(', ')} px: left, top, right, bottom)`, all);
    const ref = await drawSvg(bird.svg, n, x0, y0, w * n); let hard = 0, tot = 0; for (let i = 0; i < n * n; i++) { const q = far(p, i, [ref.d[i * 4], ref.d[i * 4 + 1], ref.d[i * 4 + 2]]); tot += q; if (q > 60) hard++; }
    ok(hard / (n * n) <= .0015 && tot / (n * n) < .6, `fred: ${f}: it is FW.bird() drawn live there, pixel for pixel but the soft edges (${hard} of ${n * n} pixels off by more than 60, ${Math.round(tot / n / n * 100) / 100} a pixel)`, { hard, mean: tot / n / n });
  }
  const days = []; for (const d of ['2026-12-25', '2026-10-31', '2027-01-20', '2027-07-04']) days.push(await live(PAGE, d + 'T12:00:00-08:00'));
  ok(days.every(v => v.raw === bird.raw) && new Set(days.map(v => v.day)).size === 4, 'fred: FW.bird() is the one drawing whatever the date (Christmas, Halloween, Kitty\'s season, the 4th of July): no look to catch', days.map(v => v.day));
  /* the brand guide's own tile, laid out by the browser with the page's bundle */
  const css = (/<style id="fwCss">([\s\S]*?)<\/style>/.exec(SRC) || [])[1], g = await lab.context().newPage();
  await g.setContent(`<!doctype html><style>${css}</style><body style="margin:0"><div style="width:192px;height:192px;background:#179BCC;display:grid;place-items:center;overflow:hidden">${bird.raw.replace('<svg ', '<svg style="width:86%;transform:translateY(6%)" ')}</div>`);
  const t = await pixels(await g.screenshot({ clip: { x: 0, y: 0, width: 192, height: 192 } })), i192 = await pixels(fs.readFileSync(site('icon-192.png'))), a = ink(t, FREDS), b = ink(i192, FREDS); await g.close();
  ok(a.every((v, i) => Math.abs(v - b[i]) <= 1), 'fred: icon-192 is the brand guide\'s app-icon tile (width 86%, translateY(6%), centred) to the pixel at each side', { guide: a, icon: b });
});

/* the pixels of a picture a mask leaves out: fred's and his shadow's */
const cut = (p, inside) => { let f = 0, s = 0, box = [p.w, p.h, 0, 0]; for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) { const q = far(p, y * p.w + x); if (q <= ALL || inside((x + .5) / p.w - .5, (y + .5) / p.h - .5)) continue; if (q > FREDS) f++; else s++; box = [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x + 1), Math.max(box[3], y + 1)]; } return { fred: f, shadow: s, box: f + s ? box : null }; };
const reach = (p, t) => { let m = 0; for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) if (far(p, y * p.w + x) > t) m = Math.max(m, Math.hypot((x + .5) / p.w - .5, (y + .5) / p.h - .5)); return m; };
const circle = r => (x, y) => Math.hypot(x, y) <= r, rounded = r => (x, y) => { const a = Math.max(0, Math.abs(x) - .5 + r), b = Math.max(0, Math.abs(y) - .5 + r); return Math.hypot(a, b) <= r; }, squircle = (x, y) => Math.pow(Math.abs(x) * 2, 4) + Math.pow(Math.abs(y) * 2, 4) <= 1;
section('mask', async () => {
  const m = await pixels(fs.readFileSync(site('icon-maskable-512.png'))), safe = cut(m, circle(.4)), rf = reach(m, FREDS), rs = reach(m, ALL);
  ok(safe.fred === 0 && rf <= .4 && rf > .3, `mask: all of fred inside the maskable icon's safe circle (80% across): his furthest point ${pct(rf * 2)} across`, { safe, rf });
  ok(safe.shadow > 0 && safe.shadow / (512 * 512) < .006 && safe.box[2] < 512 * .4 && safe.box[1] > 512 * .8, `mask: outside that circle only the left end of his ground shadow (${safe.shadow} px of 262144, x ${safe.box && safe.box[0]}-${safe.box && safe.box[2]}, y ${safe.box && safe.box[1]}-${safe.box && safe.box[3]}; its tip ${pct(rs * 2)} across; logged for Mark)`, safe);
  /* DevTools' tick box cuts every icon to that circle, whatever its purpose: what Mark's phone step 4 tells him to expect of the other two */
  for (const f of ['icon-192.png', 'icon-512.png']) {
    const p = await pixels(fs.readFileSync(site(f))), n = p.w, feet = new Set(), t = { out: 0, feet: 0, feetOut: 0, tail: 0, other: 0 };
    for (let i = Math.ceil(.8 * n) * n; i < n * n; i++) if (far(p, i, [246, 178, 62]) < 24) feet.add(i);
    for (let i = 0; i < n * n; i++) { if (far(p, i) <= FREDS || circle(.4)((i % n + .5) / n - .5, ((i / n | 0) + .5) / n - .5)) continue; t.out++; if (feet.has(i)) t.feetOut++; else if (i % n > .8 * n) t.tail++; else if (![-n - 1, -n, -n + 1, -1, 1, n - 1, n, n + 1].some(q => feet.has(i + q))) t.other++; } t.feet = feet.size;
    ok(t.feet > 0 && t.feetOut / t.feet > .75 && t.tail > 0 && t.other === 0, `mask: ${f}, which is not the maskable one, loses his feet and the tip of his tail in that circle, and nothing else of him (${t.feetOut} of his feet's ${t.feet} px, ${t.tail} px of his tail): DevTools' tick box cuts it too, as DECISIONS.md's phone step 4 says`, t);
  }
  for (const [k, f] of [['a circle', circle(.5)], ['a squircle', squircle], ['a rounded square', rounded(.2)]]) { const c = cut(m, f); ok(c.fred === 0 && c.shadow === 0, 'mask: under ' + k + ' the whole tile wide, the maskable icon loses nothing of fred or his shadow', c); }
  /* Chrome on Android pads the tile so its safe circle (80%) is the adaptive icon's (66 of 108 dp): 82.5 dp, of which a launcher shows 72 */
  const V = 72 / (108 * (66 / 108) / .8), seen = f => (x, y) => f(x / V, y / V) && Math.max(Math.abs(x), Math.abs(y)) <= V / 2, ro = cut(m, seen(circle(.5)));
  ok(ro.fred === 0 && ro.shadow > 0 && ro.shadow <= 120 && ro.box[2] <= 140 && ro.box[1] > 420, `mask: as Chrome on Android shows it (the tile's middle ${pct(V)}), a circle keeps all of fred and trims only the left tip of his ground shadow (${ro.shadow} px, x ${ro.box && ro.box[0]}-${ro.box && ro.box[2]}, y ${ro.box && ro.box[1]}-${ro.box && ro.box[3]}; logged for Mark)`, ro);
  for (const [k, f] of [['a squircle', squircle], ['a rounded square', rounded(.2)]]) { const c = cut(m, seen(f)); ok(c.fred === 0 && c.shadow === 0, 'mask: as Chrome on Android shows it, ' + k + ' cuts nothing of fred or his shadow', c); }
  const a = await pixels(fs.readFileSync(site('apple-touch-icon.png'))); for (const r of [.2237, .25]) { const c = cut(a, rounded(r)); ok(c.fred === 0 && c.shadow === 0, `mask: apple-touch-icon under rounded corners of ${pct(r)} (an iPhone's are about 22%) loses nothing`, c); }
});

section('word', async () => {
  const cov = (p, k) => Math.max(0, Math.min(1, (p.d[k * 4] - BLUE[0]) / 232)), old = await pixels(before('icon-512.png'));
  /* before's icon's letters f r e d (it has them touching: cut where its columns are emptiest). A letter is looked for in the favicon at the
     word's own height: before's letter averaged down onto the favicon's pixels, slid along it a quarter pixel at a time; how well it fits is
     the correlation of the two over the letter's box */
  const o = (() => { let a = [512, 512, 0, 0]; for (let i = 0; i < 512 * 512; i++) if (cov(old, i) > .5) a = [Math.min(a[0], i % 512), Math.min(a[1], i / 512 | 0), Math.max(a[2], i % 512 + 1), Math.max(a[3], (i / 512 | 0) + 1)]; return a; })();
  const cuts = [o[0], 154, 221, 328, o[2]];
  const corr = (a, b) => { const m = v => v.reduce((x, y) => x + y, 0) / v.length, A = m(a), B = m(b); let s = 0, q = 0, r = 0; a.forEach((v, i) => { s += (v - A) * (b[i] - B); q += (v - A) ** 2; r += (b[i] - B) ** 2; }); return s / Math.sqrt(q * r || 1); };
  const fit = (p, i, mid, top, k) => { const w = (cuts[i + 1] - cuts[i]) * k, x = mid - w / 2, a = [], b = [], h = (o[3] - o[1]) * k; for (let y = Math.floor(top); y < Math.ceil(top + h); y++) for (let q = Math.floor(x); q < Math.ceil(x + w); q++) { if (q < 0 || q >= p.w) return -1; let s = 0; for (let v = 0; v < 8; v++) for (let u = 0; u < 8; u++) { const X = cuts[i] + (q + (u + .5) / 8 - x) / k, Y = o[1] + (y + (v + .5) / 8 - top) / k; if (X >= cuts[i] && X < cuts[i + 1] && Y >= o[1] && Y < o[3]) s += cov(old, Math.floor(Y) * 512 + Math.floor(X)); } a.push(s / 64); b.push(cov(p, y * p.w + q)); } return corr(a, b); };
  for (const [f, n] of WORD) {
    const p = await pixels(fs.readFileSync(site(f))), odd = []; for (let i = 0; i < n * n; i++) { const t = (p.d[i * 4] - 23) / 232; if (t < 0 || Math.abs(155 + 100 * t - p.d[i * 4 + 1]) > 1 || Math.abs(204 + 51 * t - p.d[i * 4 + 2]) > 1) odd.push([...p.d.slice(i * 4, i * 4 + 3)]); }
    const col = [], row = []; for (let a = 0; a < n; a++) { let c = 0, r = 0; for (let b = 0; b < n; b++) { c += cov(p, b * n + a); r += cov(p, a * n + b); } col.push(c); row.push(r); }
    const xs = col.map((v, i) => [v, i]).filter(v => v[0] > .5).map(v => v[1]), ys = row.map((v, i) => [v, i]).filter(v => v[0] > .5).map(v => v[1]), L = xs[0], R = xs[xs.length - 1] + 1, T = ys[0], B = ys[ys.length - 1] + 1;
    let peak = 0; for (let i = 0; i < n * n; i++) peak = Math.max(peak, cov(p, i));
    ok(!odd.length && peak > .98, `word: ${f}: white on #179BCC and the shades between, nothing else`, { odd: odd.slice(0, 3), peak });
    ok((R - L) / n >= 13 / 16 && L >= 1 && R <= n - 1 && Math.abs((L + R) / 2 - n / 2) <= .5 && Math.abs((T + B) / 2 - n / 2) <= n / 16 + .5, `word: ${f}: ${R - L} of ${n} px wide, in the middle`, { L, R, T, B });
    /* each letter's best place, left to right, and no other letter fitting better there */
    const base = n === 32 ? 22 : 11, k = (R - L) / (o[2] - o[0]) * .95, top = base - (o[3] - o[1] - 1) * k, at = [], M = []; let from = L;
    for (let i = 0; i < 4; i++) { let best = [-1, 0]; for (let m = from; m <= R; m += .25) { const v = fit(p, i, m, top, k); if (v > best[0]) best = [v, m]; } at.push(best[1]); from = best[1] + 1; M.push([0, 1, 2, 3].map(j => Math.round(100 * Math.max(...[-.5, -.25, 0, .25, .5].map(d => fit(p, j, best[1] + d, top, k)))) / 100)); }
    ok(M.every((r, i) => r.indexOf(Math.max(...r)) === i && r[i] >= (n === 32 ? .8 : .6)), `word: ${f}: f, r, e, d in that order, each fitting before's icon's letter better than any other of its letters (${M.map((r, i) => r[i]).join(', ')})`, { at, M });
    if (n === 32) { const gap = [0, 1, 2].map(i => Math.min(...col.slice(Math.round(at[i]), Math.round(at[i + 1]) + 1))); ok(gap.every(v => v < 2.3), `word: ${f}: the letters stand apart (the emptiest column between each two: ${gap.map(r1).join(', ')} px of white)`, col.map(r1)); }
    if (n === 16) { const run = x => { let m = 0, c = 0; for (let y = 0; y < n; y++) { c = cov(p, y * n + x) > .7 ? c + 1 : 0; m = Math.max(m, c); } return m; }, st = col.map((_, x) => run(x)), near = i => Math.max(...st.slice(Math.max(0, Math.floor(at[i]) - 2), Math.ceil(at[i]) + 3)); ok([0, 1, 3].every(i => near(i) >= 4), `word: ${f}: the stems of f, r and d whole and near white (not a blur)`, { at, st }); }
  }
});

section('script', async () => {
  const s = site('scripts/icons/make-icons.mjs'); if (!fs.existsSync(s)) { ok(false, 'script: scripts/icons/make-icons.mjs is not there'); return; }
  if (process.platform !== 'darwin') { console.log('  note: script: not a Mac: its bytes not compared'); return; }
  const run = (...a) => { const r = spawnSync(process.execPath, [s, ...a], { encoding: 'utf8', cwd: TMP, timeout: 120000 }); return { e: r.status, o: (r.stdout + r.stderr).trim().split('\n') }; }, d1 = path.join(TMP, 'a'), d2 = path.join(TMP, 'b'), names = [...FRED, ...WORD].map(f => f[0]);
  const a = run('--out', d1), b = run('--out', d2), same = (x, y) => names.filter(f => !fs.existsSync(path.join(x, f)) || !fs.existsSync(path.join(y, f)) || !fs.readFileSync(path.join(x, f)).equals(fs.readFileSync(path.join(y, f))));
  ok(a.e === 0 && b.e === 0 && !same(d1, d2).length && J(fs.readdirSync(d1).sort()) === J(names.slice().sort()), 'script: make-icons.mjs writes the six files, the same bytes twice', { a: a.o.slice(-2), differ: same(d1, d2) });
  ok(!same(d1, SITE).length, 'script: those are the site\'s own files, byte for byte', same(d1, SITE));
  const own = !process.env.Q106_SITE, c = run('--check'); ok(c.e === 0 && (own ? /all as committed$/ : /all as drawn \(git not asked\)$/).test(c.o[c.o.length - 1]), 'script: --check says they are as ' + (own ? 'committed' : 'drawn') + ', and exits 0', c);
  /* the PNG packed again (its rows as they were, less tightly); by: added to its very last colour value, which no other value is worked out from */
  const again = (b, by) => { const idat = []; for (let k = 8; k < b.length; k += b.readUInt32BE(k) + 12) if (b.toString('latin1', k + 4, k + 8) === 'IDAT') idat.push(b.subarray(k + 8, k + 8 + b.readUInt32BE(k))); const raw = inflateSync(Buffer.concat(idat)); raw[raw.length - 1] = (raw[raw.length - 1] + by) & 255;
    const chunk = (t, d) => { const o = Buffer.alloc(d.length + 12); o.writeUInt32BE(d.length, 0); o.write(t, 4, 'latin1'); d.copy(o, 8); o.writeUInt32BE(crc32(o.subarray(4, d.length + 8)), d.length + 8); return o; }; return Buffer.concat([b.subarray(0, 33), chunk('IDAT', deflateSync(raw, { level: 1 })), chunk('IEND', Buffer.alloc(0))]); };
  const put = (f, b) => fs.writeFileSync(path.join(d2, f), b), drawn = f => fs.readFileSync(path.join(d1, f)), says = (r, f, re) => r.o.some(l => l.includes(' ' + f + ' ') && re.test(l)), others = (r, ...fs_) => names.filter(f => !fs_.includes(f)).every(f => says(r, f, / matches, byte for byte$/));
  put('icon-192.png', again(drawn('icon-192.png'), 0)); const pk = run('--check', '--out', d2); ok(!fs.readFileSync(path.join(d2, 'icon-192.png')).equals(drawn('icon-192.png')) && pk.e === 0 && says(pk, 'icon-192.png', / matches, pixel for pixel \(packed otherwise\)$/) && others(pk, 'icon-192.png'), 'script: --check takes the same pixels packed otherwise, and exits 0', pk);
  put('icon-192.png', again(drawn('icon-192.png'), 1)); const px1 = run('--check', '--out', d2); ok(px1.e === 1 && says(px1, 'icon-192.png', / DIFFERS: 1 of 110592 colour values differ, by 1 at most$/) && others(px1, 'icon-192.png'), 'script: --check exits 1 for one colour value changed by 1', px1);
  put('icon-192.png', drawn('icon-192.png')); put('icon-512.png', drawn('icon-maskable-512.png')); put('apple-touch-icon.png', drawn('icon-192.png')); fs.rmSync(path.join(d2, 'favicon-16.png'));
  const n = run('--check', '--out', d2); ok(n.e === 1 && says(n, 'icon-512.png', / DIFFERS: \d+ of 786432 colour values differ/) && says(n, 'apple-touch-icon.png', / DIFFERS: another size$/) && says(n, 'favicon-16.png', / DIFFERS: missing$/) && others(n, 'icon-512.png', 'apple-touch-icon.png', 'favicon-16.png') && !fs.existsSync(path.join(d2, 'favicon-16.png')), 'script: --check exits 1 for another drawing of the right size, a wrong size and a missing file, and writes nothing', n);
  /* a redrawn icon left out of a commit: right on disk, the wrong one in git (a throwaway clone, the site's own script in it) */
  const cl = path.join(TMP, 'clone'), cg = (...a) => execFileSync('git', ['-C', cl, '-c', 'user.name=q106', '-c', 'user.email=q106@example.invalid', '-c', 'commit.gpgsign=false', ...a], { stdio: ['ignore', 'pipe', 'pipe'] }); execFileSync('git', ['clone', '-q', '--shared', REPO, cl], { stdio: 'ignore' });
  fs.symlinkSync(fs.realpathSync(path.join(REPO, 'node_modules')), path.join(cl, 'node_modules')); for (const f of ['scripts/icons/make-icons.mjs', 'index.html', ...names]) fs.copyFileSync(site(f), path.join(cl, f));
  const chk = () => { const r = spawnSync(process.execPath, [path.join(cl, 'scripts/icons/make-icons.mjs'), '--check'], { encoding: 'utf8', cwd: TMP, timeout: 120000 }); return { e: r.status, o: (r.stdout + r.stderr).trim().split('\n') }; };
  cg('commit', '-qam', 'the site', '--allow-empty'); const good = chk(); fs.copyFileSync(path.join(d1, 'icon-512.png'), path.join(cl, 'icon-maskable-512.png')); cg('commit', '-qam', 'another maskable icon'); fs.copyFileSync(path.join(d1, 'icon-maskable-512.png'), path.join(cl, 'icon-maskable-512.png')); const miss = chk();
  ok(good.e === 0 && /all as committed$/.test(good.o[good.o.length - 1]) && miss.e === 1 && says(miss, 'icon-maskable-512.png', / DIFFERS: it matches here, but is not the one in git's last commit/) && others(miss, 'icon-maskable-512.png') && /, 1 not as committed$/.test(miss.o[miss.o.length - 1]), 'script: --check exits 1 for an icon that is right on disk and another one in git\'s last commit', { good: good.o.slice(-1), miss });
  const src = fs.readFileSync(s, 'utf8'); ok(!/M100 46C148|#88D2D9|<path|<svg/.test(src) && /fwJs/.test(src) && /FW\.bird\(/.test(src), 'script: it holds no copy of the art: fred is the page\'s FW.bird()');
});

/* a site over http: a map of path -> bytes, as GitHub Pages serves them */
const TYPES = { html: 'text/html; charset=utf-8', js: 'application/javascript; charset=utf-8', webmanifest: 'application/manifest+json; charset=utf-8', png: 'image/png', woff2: 'font/woff2' };
const serveMap = (index, sw, get) => { const M = new Map([['/', index], ['/index.html', index], ['/sw.js', sw]]); for (const f of new Set([...shellOf(sw), './manifest.webmanifest', ...linksOf(index.toString('utf8')).map(l => './' + l.href)])) { const k = f.replace(/^\./, ''); if (M.has(k)) continue; try { M.set(k, get(k.slice(1))); } catch (e) {} } return M; };
const server = async (map, cc = 'max-age=600') => { const S = { map, hits: [] }; const srv = http.createServer((q, s) => { const k = q.url.split('?')[0], b = S.map.get(k); S.hits.push(k); if (b === undefined) { s.writeHead(404, { 'content-type': 'text/html' }); s.end('404'); return; } s.writeHead(200, { 'content-type': TYPES[k === '/' ? 'html' : k.split('.').pop()] || 'application/octet-stream', 'cache-control': cc }); s.end(b); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); S.o = 'http://127.0.0.1:' + srv.address().port; S.close = () => new Promise(r => { srv.close(() => r()); srv.closeAllConnections(); }); return S; };
const onSite = async (b, S, errs) => { const ctx = await b.newContext({ serviceWorkers: 'allow', viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', timezoneId: 'America/Los_Angeles', locale: 'en-US' });
  await ctx.addInitScript(() => { if (!localStorage.getItem('bluebird.settings.v2')) localStorage.setItem('bluebird.settings.v2', JSON.stringify({ disclaimerSeen: true, profileSeen: true, setupDone: true })); });
  await ctx.route('**/*', r => r.request().url().startsWith(S.o) || /^(data|blob):/.test(r.request().url()) ? r.continue() : r.abort()); /* (no forecast, nothing off the site) */
  const p = await ctx.newPage(); p.on('pageerror', e => errs.push('pageerror: ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR|access control checks|Could not connect|due to access control|Content Security Policy|content security policy|Origin http:\/\/127/.test(m.text())) errs.push('console: ' + m.text()); }); await p.goto(S.o + '/'); await p.waitForLoadState('load'); return { ctx, p }; };
const caches0 = p => p.evaluate(async () => { const o = {}; for (const k of await caches.keys()) o[k] = (await (await caches.open(k)).keys()).map(r => new URL(r.url).pathname).sort(); return o; });
const sha = p => p.evaluate(async fs => { const o = {}; for (const f of fs) { try { const r = await fetch(f, { cache: 'no-store' }); const b = new Uint8Array(await r.arrayBuffer()); let h = 5381; for (const x of b) h = ((h * 33) ^ x) >>> 0; o[f] = [r.status, b.length, h]; } catch (e) { o[f] = String(e).slice(0, 60); } } return o; }, [...shellOf(SW)]);
const want = map => Object.fromEntries(shellOf(SW).map(f => { const b = map.get(f === './' ? '/' : f.slice(1)) || Buffer.alloc(0); let h = 5381; for (const x of b) h = ((h * 33) ^ x) >>> 0; return [f, [200, b.length, h]]; }));
const register = p => p.evaluate(async () => { await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }); return Promise.race([navigator.serviceWorker.ready.then(() => true), new Promise(k => setTimeout(() => k('no worker ready in 10 s'), 10000))]); }).catch(e => String(e));
section('serve', async () => {
  const now = serveMap(Buffer.from(SRC), SW, f => fs.readFileSync(site(f))), old = serveMap(Buffer.from(WAS), before('sw.js').toString('utf8'), before), V = cacheOf(SW);
  for (const eng of ['Chromium', 'WebKit']) { const b = eng === 'WebKit' ? await WK() : browser, errs = [];
    /* the links and the CSP; a first visit; the server gone */
    let S = await server(now), { ctx, p } = await onSite(b, S, errs);
    const R = await p.evaluate(async () => { const hrefs = [...document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]')].map(l => [l.getAttribute('href'), l.sizes.value]), man = await (await fetch(document.querySelector('link[rel=manifest]').href)).json(), all = [...hrefs, ...man.icons.map(i => [i.src, i.sizes])];
      const csp = []; document.addEventListener('securitypolicyviolation', e => csp.push(e.effectiveDirective)); const img = u => new Promise(k => { const i = new Image(); i.onload = () => k(i.naturalWidth + 'x' + i.naturalHeight); i.onerror = () => k('no'); i.src = u; });
      const out = []; for (const [u, s] of all) { const r = await fetch(u); out.push([u, s, r.status, r.headers.get('content-type'), await img(u)]); } const own = csp.length, other = await img('http://localhost:9/x.png'); await new Promise(r => setTimeout(r, 100)); return { out, own, other, csp }; });
    ok(R.out.length === 6 && R.out.every(r => r[2] === 200 && r[3] === 'image/png' && r[4] === r[1]) && R.own === 0 && R.other === 'no' && R.csp.length === 1 && R.csp[0] === 'img-src', `serve: ${eng}: the three links and the manifest's three icons load, image/png, at the size they say; the page's CSP lets each in (and stops another host's image)`, R);
    if (eng === 'Chromium') { const c = await ctx.newCDPSession(p), m = await c.send('Page.getAppManifest'), i = await c.send('Page.getInstallabilityErrors').catch(() => null), parsed = JSON.parse(m.data || '{}');
      ok(/manifest\.webmanifest$/.test(m.url) && !m.errors.length && (parsed.icons || []).length === 3 && (!i || !i.installabilityErrors.some(e => /icon/i.test(e.errorId))), 'serve: Chromium: the manifest read with no error, and no installability error about an icon', { url: m.url, errors: m.errors, inst: i && i.installabilityErrors }); }
    const reg = await register(p), keys = await until(async () => { const k = await caches0(p); return k[V] && k[V].length >= shellOf(SW).length ? k : null; }, 10000), exp = [...new Set(shellOf(SW).map(f => f.slice(1) || '/'))];
    ok(reg === true && !!keys && J(Object.keys(keys)) === J([V]) && exp.every(f => keys[V].includes(f)), `serve: ${eng}: sw.js installs its whole SHELL (${exp.length} files) in ${V}`, { reg, keys });
    await until(() => p.evaluate(() => !!navigator.serviceWorker.controller), 8000); await S.close(); const h0 = S.hits.length, got = await sha(p);
    ok(J(got) === J(want(now)) && S.hits.length === h0, `serve: ${eng}: the server gone, every SHELL file answers with its own bytes`, { wrong: Object.entries(got).filter(([k, v]) => J(v) !== J(want(now)[k])).slice(0, 4) });
    if (eng === 'Chromium') { const e0 = errs.length; await p.reload(); await p.waitForLoadState('load'); const s = await until(() => p.evaluate(() => document.querySelector('nav.tabs') && { title: document.title, icon: document.querySelector('link[rel="apple-touch-icon"]').getAttribute('href') })); ok(!!s && s.title === 'fred' && s.icon === 'apple-touch-icon.png' && errs.length === e0, 'serve: Chromium: the app opens again with the server gone', { s, errs: errs.slice(e0) }); }
    await ctx.close();
    /* a phone that has v129: the update. The site says max-age=600 (GitHub Pages), and sw.js's addAll takes a file the browser fetched in the
       last ten minutes from the browser's own cache: a phone that updates within ten minutes of fetching v129's files keeps those until it
       asks for them again (main's way too: DECISIONS.md Item 106, Left). Here the ten minutes are over (max-age=0) */
    S = await server(old, 'max-age=0'); ({ ctx, p } = await onSite(b, S, errs)); const r0 = await register(p); await until(() => p.evaluate(() => !!navigator.serviceWorker.controller), 8000); const k0 = await caches0(p);
    S.map = now; const k1 = await (async () => { await p.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); await r.update(); }); return until(async () => { const k = await caches0(p); return J(Object.keys(k)) === J([V]) ? k : null; }, 15000); })();
    await p.goto(S.o + '/'); await p.waitForLoadState('load'); const links = await p.evaluate(() => [...document.querySelectorAll('link[rel*=icon]')].map(l => l.getAttribute('href'))); await S.close(); const g2 = await sha(p), wo = old.get('/icon-512.png'), wn = now.get('/icon-512.png');
    ok(r0 === true && J(Object.keys(k0)) === J([build(WAS)]) && !k0[build(WAS)].includes('/apple-touch-icon.png') && !!k1 && J(links) === J(LINKS.slice(1).map(l => l.href)) && J(g2) === J(want(now)) && !wo.equals(wn), `serve: ${eng}: a phone on ${build(WAS)} updates to ${V}, the old cache gone, the new links on the page and every new file there with the server gone`, { wrong: Object.entries(g2).filter(([k, v]) => J(v) !== J(want(now)[k])).slice(0, 4), r0, k0, k1: k1 && Object.keys(k1), links });
    await ctx.close(); ERRS.push(errs.map(e => eng + ': ' + e));
    /* why npm test looks for them: one file of SHELL missing */
    if (eng === 'Chromium') { const less = new Map(now); less.delete('/favicon-16.png'); S = await server(less); ({ ctx, p } = await onSite(b, S, [])); const st = await p.evaluate(async () => { const r = await navigator.serviceWorker.register('sw.js'); const w = r.installing || r.waiting || r.active; for (let i = 0; i < 80 && w.state !== 'redundant' && w.state !== 'activated'; i++) await new Promise(k => setTimeout(k, 100)); return w.state; }).catch(e => String(e)); ok(st === 'redundant', 'serve: Chromium: with favicon-16.png missing from the site the worker does not install at all (the guard in npm test is for this)', st); await ctx.close(); await S.close(); }
  }
});

section('screens', async () => {
  for (const n of ['plan-before', 'journal', 'races']) { const s = screens.find(s => s.name === n) || screens.find(s => s.name.startsWith(n) && !s.needs); if (!s) { ok(false, 'screens: no kit screen ' + n); continue; }
    const shot = async pg => { const x = await openScreen(pg, s, { browser, repo: REPO, motion: false }); const r = { fail: x.fail || x.skip, b: x.fail || x.skip ? null : await x.p.screenshot({ animations: 'disabled' }) }; if (!r.fail) ERRS.push(x.errors); await x.close(); return r; };
    const a = await shot(PAGE), b = await shot(WASPAGE); let d = -1; if (a.b && b.b) { const A = await pixels(a.b), B = await pixels(b.b); d = A.d.length === B.d.length ? 0 : -2; if (!d) for (let i = 0; i < A.w * A.h; i++) if (far(A, i, [B.d[i * 4], B.d[i * 4 + 1], B.d[i * 4 + 2]])) d++; }
    ok(d === 0, `screens: ${s.name}: pixel for pixel before's`, { d, a: a.fail, b: b.fail }); }
});

const oldLinks = [{ rel: 'manifest', href: 'manifest.webmanifest' }, { rel: 'apple-touch-icon', href: 'icon-192.png' }];
section('main', async () => {
  const W = before('index.html').toString('utf8'), sw = before('sw.js').toString('utf8'), m = JSON.parse(before('manifest.webmanifest').toString('utf8')), tree = git('ls-tree', '-r', '--name-only', PREV).toString().split('\n'), neu = tree.filter(f => /(^|\/)(apple-touch-icon|favicon|icon-maskable)[^/]*$|^scripts\/icons\//.test(f));
  ok(J(linksOf(W)) === J(oldLinks) && m.icons.length === 2 && !/maskable/.test(J(m)) && J(shellOf(sw).filter(f => /\.png$/.test(f))) === J(['./icon-192.png', './icon-512.png']) && !neu.length && vn(build(W)) === 129, `main: ${PREV} (${build(W)}) has none of it: one icon link, to icon-192; no maskable entry; SHELL's two old icons; no new file, no make-icons.mjs`, { links: linksOf(W), icons: m.icons, neu });
  for (const f of ['icon-192.png', 'icon-512.png']) { const b = before(f), p = await pixels(b); let navy = 0; for (let i = 0; i < p.w * p.h; i++) if (far(p, i, [28, 36, 64]) < 12) navy++; ok(b[25] === 6 && navy === 0, `main: ${PREV}'s ${f} is the word tile: RGBA, nothing of fred's ink in it`, { kind: b[25], navy }); }
  if (!fs.existsSync(MAIN)) { ok(false, 'main: its page is not there (' + MAIN + ')'); return; }
  const M = fs.readFileSync(MAIN, 'utf8'), msf = path.join(path.dirname(MAIN), 'sw.js'), msw = fs.existsSync(msf) ? fs.readFileSync(msf, 'utf8') : '';
  const NEW = /favicon|apple-touch-icon\.png|icon-maskable/, own = path.basename(MAIN) === 'null.html', MS = shellOf(msw); /* own: main's page, whose sw.js stands beside it; a kept older page stands beside main's */
  const has = NEW.test(J(linksOf(M))) || vn(build(M)) >= 130 || (own && NEW.test(J(MS)));
  if (!has) { ok(J(linksOf(M)) === J(oldLinks), `main: main's page (${build(M)}) has none of the new links`, linksOf(M)); if (own) ok(cacheOf(msw) === build(M), `main: the sw.js beside it is ${build(M)}'s (CACHE), none of the new icons in its SHELL`, cacheOf(msw)); else console.log('  note: main: ' + path.basename(MAIN) + ' is a kept page: the sw.js beside it is main\'s, not read'); }
  else {
    ok(J(linksOf(M)) === J(LINKS) && vn(build(M)) >= 130, `main: item 106 merged: main's page (${build(M)}) has the four links`, linksOf(M));
    const want = [...['icon-192', 'icon-512', 'icon-maskable-512', 'apple-touch-icon', 'favicon-32', 'favicon-16'].map(f => './' + f + '.png'), ...shellOf(sw)];
    const gone = MS.filter(f => f !== './' && !fs.existsSync(site(f)));
    ok(cacheOf(msw) === build(M) && want.every(f => MS.includes(f)) && new Set(MS).size === MS.length && !gone.length, `main: item 106 merged: in the sw.js beside main's page CACHE is its build (${cacheOf(msw)}), and SHELL has the six icons and all ${PREV} had, none twice, each a file of the checkout (${MS.length})`, { cache: cacheOf(msw), build: build(M), missing: want.filter(f => !MS.includes(f)), twice: MS.filter((f, i) => MS.indexOf(f) !== i), gone });
  }
});

for (const [name, fn] of sections) {
  if (ONLY.length && !ONLY.includes(name)) continue;
  if (!HAS && name !== 'main') { ok(false, name + ': this page has no new icons (no rel=icon link, or no maskable icon in SHELL)'); continue; }
  try { await fn(); } catch (e) { ok(false, name + ': threw ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
}
const errs = ERRS.flat().filter(e => !/Not allowed to load local resource|Failed to load resource|net::ERR/.test(e));
ok(!errs.length, 'no page errors or console errors', errs.slice(0, 5));
await browser.close(); if (wk) await wk.close(); fs.rmSync(TMP, { recursive: true, force: true });
C.done('item 106: The new app icon');
