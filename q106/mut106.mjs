// item 106's mutants: each a copy of the item's site with one change, in <BASE>/mut106-<name>/ (site/: index.html, sw.js, the manifest, the
// icons, the fonts, scripts/icons; null.html and sw.js beside it); q106 runs the sections that guard it (Q106_ONLY, Q106_SITE) and must end
// FAIL. An icon mutant edits make-icons.mjs and draws its files with it; a 'clone' one is a git clone of the checkout, read as a checkout
// (Q106_REPO, no Q106_SITE), for what only git can say; with 'oldpage' the page given is the checkout's own, built before the change. node mut106.mjs [name,name]  -> <BASE>/w/mut106.log (one line per
// mutant; the last line counts them). MUT_REPO (default wt-q106) and MUT_BASE (default probe106) override the paths. DRY=1 only builds them.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const REPO = process.env.MUT_REPO || '/Users/markmccabe/code/fuel-work/wt-q106', BASE = process.env.MUT_BASE || '/Users/markmccabe/code/fuel-work/probe106';
const KIT = path.dirname(new URL(import.meta.url).pathname), MAIN = process.env.MUT_MAIN || '/Users/markmccabe/code/fuel-work/fred/null.html';
const FILES = ['package.json', 'index.html', 'sw.js', 'manifest.webmanifest', 'icon-512.png', 'icon-192.png', 'apple-touch-icon.png', 'icon-maskable-512.png', 'favicon-32.png', 'favicon-16.png', 'scripts/icons/make-icons.mjs', 'assets/fonts/permanent-marker-latin-400-normal.woff2', 'assets/fonts/caveat-brush-latin-400-normal.woff2'];
const rep = (f, a, b) => d => { const p = path.join(d, f), s = fs.readFileSync(p, 'utf8'), n = s.split(a).length - 1; if (n !== 1) throw new Error('mutant: ' + JSON.stringify(a.slice(0, 80)) + ' found ' + n + ' times in ' + f); fs.writeFileSync(p, s.replace(a, () => b)); };
const all = (...fs_) => d => fs_.forEach(f => f(d));
const gitc = (d, ...a) => execFileSync('git', ['-C', d, '-c', 'user.name=mut106', '-c', 'user.email=mut106@example.invalid', '-c', 'commit.gpgsign=false', ...a], { stdio: 'pipe' });
const draw = d => execFileSync(process.execPath, [path.join(d, 'scripts/icons/make-icons.mjs')], { stdio: 'pipe' });
const MK = 'scripts/icons/make-icons.mjs', mk = (a, b) => all(rep(MK, a, b), draw);
const H = (a, b) => rep('index.html', a, b), SW = (a, b) => rep('sw.js', a, b), MF = (a, b) => rep('manifest.webmanifest', a, b);
const BIRD = "FW.bird({ idp: 'icon' })", P512 = "{ file: 'icon-512.png', size: 512, width: .86, down: .06 }", PM = "{ file: 'icon-maskable-512.png', size: 512, width: .74, down: .04 }", F16 = "{ file: 'favicon-16.png', size: 16, left: 1, right: 15, base: 11 }", F32 = "{ file: 'favicon-32.png', size: 32, left: 2, right: 30, base: 22 }";
const crcT = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; }), crc = b => { let c = 0xFFFFFFFF; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
const chunk = (t, data) => { const b = Buffer.alloc(data.length + 12); b.writeUInt32BE(data.length, 0); b.write(t, 4, 'latin1'); data.copy(b, 8); b.writeUInt32BE(crc(b.subarray(4, data.length + 8)), data.length + 8); return b; };
/* (an extra chunk before IDAT) */
const withChunk = (f, t, data) => d => { const p = path.join(d, f), b = fs.readFileSync(p); fs.writeFileSync(p, Buffer.concat([b.subarray(0, 33), chunk(t, data), b.subarray(33)])); };
const M = [
  // the cache and the page
  ['cache', 'cache', H("const APP_BUILD='fred-shell-v130';", "const APP_BUILD='fred-shell-v129';")],
  ['nobump', 'cache', all(H("const APP_BUILD='fred-shell-v130';", "const APP_BUILD='fred-shell-v129';"), SW("const CACHE = 'fred-shell-v130';", "const CACHE = 'fred-shell-v129';"))], /* the same cache: no phone would update */
  ['bundle', 'cache', H('--fw-bird:#88D2D9;', '--fw-bird:#88D2DA;')], /* the bundle edited by hand */
  ['extra', 'cache', H('<title>fred</title>', '<title>Fred</title>')], /* something else in the page changed */
  ['moved', 'cache', H('<meta name="color-scheme" content="light">\n<link rel="manifest" href="manifest.webmanifest">', '<link rel="manifest" href="manifest.webmanifest">\n<meta name="color-scheme" content="light">')], /* every line there, two in another order */
  ['swstrava', 'cache', SW("  if (isShell && url.pathname.startsWith('/strava/')) return;", '  ')], /* Strava's one-time code kept in the cache */
  ['swnever', 'cache', SW('  if (NEVER.test(url.hostname)) return;', '  ')],
  ['swother', 'cache', SW("const r = await fetch(e.request, { cache: 'no-cache' });", 'const r = await fetch(e.request);')],
  ['swreload', 'cache', SW('c.addAll(SHELL)', "c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))")], /* the change DECISIONS leaves for an item of its own */
  // the files, the links, the manifest, SHELL
  ['alpha', 'files', mk("ihdr.set([8, 2, 0, 0, 0], 8);", "ihdr.set([8, 2, 0, 0, 0], 8); if (n === 180) { const R = []; for (let y = 0; y < n; y++) { const r = Buffer.alloc(n * 4 + 1); for (let x = 0; x < n; x++) { rgb.copy(r, 1 + x * 4, (y * n + x) * 3, (y * n + x) * 3 + 3); r[4 + x * 4] = 255; } R.push(r); } ihdr[9] = 6; return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(Buffer.concat(R))), chunk('IEND', Buffer.alloc(0))]); }")], /* an alpha channel, every pixel opaque */
  ['trns', 'files', withChunk('icon-192.png', 'tRNS', Buffer.from([0, 23, 0, 155, 0, 204]))], /* fred blue made see-through */
  ['rounded', 'files', mk('#tile{position:absolute;', '#tile{border-radius:23%;position:absolute;')], /* HANDOFF.md's 23% corner */
  ['size', 'files', mk("{ file: 'apple-touch-icon.png', size: 180,", "{ file: 'apple-touch-icon.png', size: 192,")],
  ['nofile', 'files', d => fs.rmSync(path.join(d, 'icon-maskable-512.png'))],
  ['nolink', 'files', H('<link rel="icon" type="image/png" sizes="16x16" href="favicon-16.png">', '')],
  ['nosizes', 'files', H('<link rel="apple-touch-icon" sizes="180x180"', '<link rel="apple-touch-icon"')],
  ['oldtouch', 'files', H('href="apple-touch-icon.png"', 'href="icon-192.png"')],
  ['order', 'files', d => { const p = path.join(d, 'manifest.webmanifest'), m = JSON.parse(fs.readFileSync(p, 'utf8')); m.icons.splice(1, 0, m.icons.pop()); fs.writeFileSync(p, JSON.stringify(m)); }], /* DevTools shows them in this order: the maskable one no longer the last of the three */
  ['anymask', 'files', MF('"purpose": "maskable"', '"purpose": "any maskable"')], /* the small fred on every desktop too */
  ['nomask', 'files', MF(',\n    { "src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }', '')],
  ['theme', 'files', MF('"theme_color": "#F2F2F7"', '"theme_color": "#179BCC"')],
  ['noshell', 'files', SW("'./apple-touch-icon.png', ", '')],
  ['typo', 'files', SW("'./favicon-16.png'", "'./favicon-16.PNG.png'")], /* a file that is not there: nothing would install */
  ['nopkg', 'files', rep('package.json', ' tests/engine/icons.test.mjs', '')], /* npm test no longer runs the deploy's guard */
  ['softpkg', 'files', rep('package.json', 'tests/engine/icons.test.mjs"', 'tests/engine/icons.test.mjs || true"')],
  ['partial', 'files', d => { mk(PM, PM.replace('.74', '.66'))(d); gitc(d, 'commit', '-qm', 'half of it', '--', 'icon-maskable-512.png'); gitc(d, 'checkout', '--', MK); fs.copyFileSync(path.join(REPO, 'icon-maskable-512.png'), path.join(d, 'icon-maskable-512.png')); }, 'clone'], /* the right icon on disk, another one committed */
  ['oldsw', 'files', all(SW("  if (isShell && url.pathname.startsWith('/strava/')) return;", '  '), d => gitc(d, 'commit', '-qam', 'a later edit')), 'clone', 'oldpage'], /* swstrava, committed after the page was built */
  ['oldindex', 'files', all(H('<title>fred</title>', '<title>Fred</title>'), d => gitc(d, 'commit', '-qam', 'a later edit')), 'clone', 'oldpage'],
  ['unsaved', 'files', H('<title>fred</title>', '<title>Fred</title>'), 'clone', 'oldpage'], /* index.html changed and not committed */
  ['stray', 'files', d => { fs.copyFileSync(path.join(d, 'icon-512.png'), path.join(d, 'icon-old-try.png')); gitc(d, 'add', 'icon-old-try.png'); gitc(d, 'commit', '-qm', 'git add -A after a try'); }, 'clone'], /* published, linked from nowhere */
  ['outside', 'files', d => { fs.appendFileSync(path.join(d, 'settings/index.html'), '<!-- -->\n'); gitc(d, 'commit', '-qam', 'another page'); }, 'clone'],
  ['undone', 'files', d => { gitc(d, 'checkout', '832de64', '--', 'README.md'); gitc(d, 'commit', '-qam', 'README as it was'); }, 'clone'],
  ['mydata', 'files', d => { fs.appendFileSync(path.join(d, 'data/news.json'), '\n'); gitc(d, 'commit', '-qam', 'the news, by hand'); }, 'clone'], /* data/ is the news jobs' alone */
  ['straymerge', 'files', d => { fs.writeFileSync(path.join(d, 'x.txt'), 'x\n'); gitc(d, 'add', 'x.txt'); gitc(d, 'commit', '-qm', 'q106: x'); const t = gitc(d, 'rev-parse', 'HEAD').toString().trim(); gitc(d, 'checkout', '-q', '832de64'); gitc(d, 'merge', '-q', '--no-ff', '-m', 'Merge item 106: The new app icon', t); }, 'clone'], /* the same once merged */
  ['dropped', 'files', SW("'./assets/fonts/permanent-marker-latin-400-normal.woff2', ", '')],
  // fred
  ['small', 'fred', mk(P512, P512.replace('.86', '.84'))],
  ['inkwidth', 'fred', mk(P512, P512.replace('.86', '1.08'))], /* his ink, not his box, at 86% */
  ['nonudge', 'fred', mk(P512, P512.replace('.06', '0'))],
  ['tilenudge', 'fred', mk('translateY(${down * width * 100}%)', 'translateY(${down * 100}%)')], /* 6% of the tile, not of him */
  ['maskbig', 'fred', mk(PM, PM.replace('.74', '.86'))],
  ['centred', 'fred', mk('svg.style.transform = `', 'svg.style.transform = `translateX(-5%) ')], /* his ink centred, not his box */
  ['noshadow', 'fred', mk(BIRD, "FW.bird({ idp: 'icon', cast: false })")],
  ['santa', 'fred', mk(BIRD, "FW.bird({ idp: 'icon', wear: ['scarf'] })")],
  ['champ', 'fred', mk(BIRD, "FW.bird({ idp: 'icon', mood: 'worried' })")],
  ['bare', 'fred', mk(BIRD, "FW.bird({ idp: 'icon', wear: ['bare'] })")], /* no cap */
  ['flap', 'fred', mk('#tile svg{display:block;', '#tile .fw-ch-wing{transform:rotate(8deg);transform-origin:50% 50%} #tile svg{display:block;')], /* caught mid-flap */
  ['mirror', 'fred', mk('scale(${width})`', 'scale(${-width},${width})`')],
  ['nocss', 'fred', mk('await page.addStyleTag({ content: fwCss });', "await page.addStyleTag({ content: fwCss.replace(/\\.fw-rim\\{[^}]*\\}/g, '') });")], /* the light on him at full strength */
  ['oldicon', 'fred', d => fs.writeFileSync(path.join(d, 'icon-192.png'), execFileSync('git', ['-C', REPO, 'show', '832de64:icon-192.png'], { encoding: 'buffer' }))], /* the word tile left in place */
  ['dated', 'fred', H('<script id="fwJs">', "<script>document.addEventListener('DOMContentLoaded', () => { const b = FW.bird; FW.bird = o => b(Object.assign({}, o, new Date().getMonth() === 11 ? { wear: ['scarf'] } : {})); });</script>\n<script id=\"fwJs\">")], /* a drawing that follows the date */
  // the masks
  ['maskout', 'mask', mk(PM, PM.replace('.74', '.9'))], /* fred past the safe circle */
  ['maskchrome', 'mask', mk(PM, PM.replace('.74', '.75'))], /* more of his shadow cut by the circle Chrome on Android shows */
  ['masklow', 'mask', mk(PM, PM.replace('.04', '.16'))],
  ['maskfull', 'mask', mk(PM, PM.replace('.74', '1.1'))],
  ['anysafe', 'mask', mk(P512, P512.replace('.86', '.74').replace('.06', '.04'))], /* icon-512 small enough for the circle too: the phone step's words wrong */
  ['any192', 'mask', mk("{ file: 'icon-192.png', size: 192, width: .86, down: .06 }", "{ file: 'icon-192.png', size: 192, width: 1, down: .06 }")], /* his bill and wings cut there as well */
  ['touchcut', 'mask', mk("{ file: 'apple-touch-icon.png', size: 180, width: .86, down: .06 }", "{ file: 'apple-touch-icon.png', size: 180, width: 1, down: .08 }")], /* his shadow under an iPhone's corner */
  // the word
  ['birdtab', 'word', mk("for (const { file, size, width, down } of FRED) {", "for (const { file, size, width, down } of [...FRED, { file: 'favicon-32.png', size: 32, width: .86, down: .06 }, { file: 'favicon-16.png', size: 16, width: .86, down: .06 }]) {"), all(rep(MK, 'for (const { file, size, left, right, base } of WORD) {', 'for (const { file, size, left, right, base } of []) {'), draw)],
  ['tiny', 'word', mk(F16, F16.replace('left: 1, right: 15', 'left: 3, right: 13'))], /* as the big tile has it, 70% */
  ['blur', 'word', mk(F16, F16.replace('left: 1, right: 15, base: 11', 'left: 1.45, right: 14.55, base: 10.5'))], /* between the pixels */
  ['fuel', 'word', mk("c.fillText('fred'", "c.fillText('fuel'")],
  ['fred2', 'word', mk("c.fillText('fred'", "c.fillText('ferd'")],
  ['serif', 'word', mk("`800 ${px}px ${s.getPropertyValue('--font')}`", "`400 ${px}px Georgia, serif`")],
  ['ink', 'word', mk("c.fillStyle = s.getPropertyValue('--white');", "c.fillStyle = '#1C2440';")],
  ['lcd', 'word', d => { const s = fs.readFileSync(path.join(d, MK), 'utf8').replace("o += String.fromCharCode(Math.round(t / K / K)); }", "o += String.fromCharCode(Math.max(0, Math.min(255, Math.round(t / K / K) + (ch === 0 && t / K / K > 60 && t / K / K < 200 ? 24 : 0)))); }"); fs.writeFileSync(path.join(d, MK), s); draw(d); }], /* coloured fringes */
  ['high', 'word', mk(F32, F32.replace('base: 22', 'base: 14'))],
  // the script
  ['stale', 'script', d => { fs.copyFileSync(path.join(d, 'apple-touch-icon.png'), path.join(d, 'x.png')); rep(MK, "{ file: 'apple-touch-icon.png', size: 180, width: .86", "{ file: 'apple-touch-icon.png', size: 180, width: .88")(d); fs.rmSync(path.join(d, 'x.png')); }], /* the script changed, the files not made again */
  ['stamp', 'script', mk("chunk('IEND'", "chunk('tEXt', Buffer.from('Comment\\0' + process.hrtime.bigint())), chunk('IEND'")], /* other bytes each time */
  ['checkok', 'script', rep(MK, 'process.exit(bad ? 1 : 0);', 'process.exit(0);')],
  ['checkpix', 'script', rep(MK, "n ? `${n} of ${b.length} colour values differ, by ${max} at most` : ''", "''")], /* only the size compared */
  ['checkloose', 'script', rep(MK, 'if (d) n++;', 'if (d > 8) n++;')],
  ['checkbytes', 'script', rep(MK, "by ${max} at most` : ''", "by ${max} at most` : 'other bytes'")], /* the same pixels packed otherwise taken for a change */
  ['checkgit', 'script', rep(MK, "const head = GIT && old ? git('show', 'HEAD:' + file) : old", 'const head = old')], /* git not asked, and "as committed" said all the same */
  ['copy', 'script', rep(MK, '/* ---- write, or compare', "const OLD_FRED = '<svg viewBox=\"0 0 200 200\"></svg>';\n/* ---- write, or compare")],
  // served
  ['csp', 'serve', H("img-src 'self' data: blob:", "img-src https://fuel.bluebirdmultisport.com data: blob:")],
  ['badmanifest', 'serve', MF('"purpose": "maskable" }', '"purpose": "mask" }')],
  ['absent', 'serve', SW("'./favicon-16.png'", "'./favicon-18.png'")], /* one file missing: nothing installs */
  ['nopng', 'serve', SW("  const isSdk = url.hostname", "  if (/\\.png$/.test(url.pathname)) return;\n  const isSdk = url.hostname")], /* the icons never answered offline */
  ['keepold', 'serve', SW('keys.filter(k => k !== CACHE)', 'keys.filter(k => false)')],
  ['waits', 'serve', SW('.then(() => self.skipWaiting())', '')],
  // the screens and main
  ['screen', 'screens', H('<style id="fwCss">', '<style>nav.tabs{opacity:.9!important}</style>\n<style id="fwCss">')],
  ['onmain', 'main', H('<link rel="icon" type="image/png" sizes="16x16" href="favicon-16.png">\n', ''), 'main'], /* a main page with half of it */
  ['onmainnone', 'main', all(H('<link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">\n', ''), H('<link rel="icon" type="image/png" sizes="16x16" href="favicon-16.png">\n', ''), H('<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">', '<link rel="apple-touch-icon" href="icon-192.png">')), 'main'], /* main at v130 with none of the links */
  ['onmainshell', 'main', SW("'./favicon-32.png', ", ''), 'main'], /* main's worker without one of the icons */
  ['onmainlost', 'main', SW("'./icon-512.png',", ''), 'main'], /* main's worker without a file it had before */
  ['onmainsw', 'main', SW("const CACHE = 'fred-shell-v130';", "const CACHE = 'fred-shell-v129';"), 'main'], /* main's page beside an older worker */
  ['onmainold', 'main', H("const APP_BUILD='fred-shell-v130';", "const APP_BUILD='fred-shell-v129';"), 'main'], /* the links with the old version */
  ['onmaincomment', 'main', all(H('<link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">', '<!-- <link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">'), H('<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">', '<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png"> -->')), 'main'], /* main's links in a comment */
  ['onmainshellc', 'main', SW("  './icon-maskable-512.png',", "  // './icon-maskable-512.png',"), 'main'], /* main's four new icons in a comment */
  ['onmaindup', 'main', SW("'./favicon-32.png', ", "'./favicon-32.png', './icon-512.png', "), 'main'], /* a file twice in main's SHELL: nothing installs */
  ['onmainnofile', 'main', SW("'./favicon-32.png', ", "'./favicon-32.png', './favicon-48.png', "), 'main'], /* a file in main's SHELL that is not there: nothing installs */
  ['onmainhalf', 'main', all(H("const APP_BUILD='fred-shell-v130';", "const APP_BUILD='fred-shell-v129';"), H('<link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">\n', ''), H('<link rel="icon" type="image/png" sizes="16x16" href="favicon-16.png">\n', ''), H('<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">', '<link rel="apple-touch-icon" href="icon-192.png">')), 'main'] /* the page before the merge with item 106's worker */
].map(([n, o, ...f]) => [n, o, f.filter(x => typeof x === 'function'), f.includes('main'), f.includes('clone'), f.includes('oldpage')]);

const pick = (process.argv[2] || '').split(',').filter(Boolean), out = path.join(BASE, 'w', 'mut106.log'); fs.mkdirSync(path.dirname(out), { recursive: true });
let ran = 0, bad = []; const say = l => { fs.appendFileSync(out, l + '\n'); console.log(l); };
for (const [name, only, fns, asMain, asClone, oldPage] of M) {
  if (pick.length && !pick.includes(name)) continue; ran++;
  const dir = path.join(BASE, 'mut106-' + name), d = path.join(dir, 'site'); fs.rmSync(dir, { recursive: true, force: true });
  if (asClone) { fs.mkdirSync(dir, { recursive: true }); execFileSync('git', ['clone', '-q', '--shared', REPO, d], { stdio: 'pipe' }); }
  else for (const f of FILES) { fs.mkdirSync(path.dirname(path.join(d, f)), { recursive: true }); fs.copyFileSync(path.join(REPO, f), path.join(d, f)); }
  fs.symlinkSync(fs.realpathSync(path.join(REPO, 'node_modules')), path.join(d, 'node_modules'));
  try { for (const f of fns) f(d); } catch (e) { bad.push(name); say(name + ': BUILD ' + String(e.message).split('\n')[0] + (e.stderr ? ' ' + String(e.stderr).slice(0, 300) : '')); continue; }
  const page = path.join(dir, 'null.html'), from = oldPage ? REPO : d; fs.writeFileSync(page, fs.readFileSync(path.join(from, 'index.html'), 'utf8').replace(/const FIREBASE_CONFIG = \{[\s\S]*?\n\};/, 'const FIREBASE_CONFIG = null;')); fs.copyFileSync(path.join(from, 'sw.js'), path.join(dir, 'sw.js'));
  if (process.env.DRY) { console.log(name, 'built'); continue; }
  const args = asMain ? [path.join(path.dirname(MAIN), '../fred106/null.html'), page] : [page, MAIN], env = Object.assign({}, process.env, { Q106_ONLY: only, Q106_REPO: asClone ? d : REPO }, asMain || asClone ? {} : { Q106_SITE: d }); if (asMain || asClone) delete env.Q106_SITE;
  let log = ''; try { log = execFileSync('perl', ['../tools/timeout.pl', '600', process.execPath, 'q106.test.mjs', ...args], { cwd: KIT, env, encoding: 'utf8', maxBuffer: 64e6 }); } catch (e) { log = (e.stdout || '') + (e.stderr || ''); }
  fs.writeFileSync(path.join(dir, 'q106.log'), log);
  const last = log.trim().split('\n').pop(), fails = log.split('\n').filter(l => /^\s+FAIL /.test(l)).map(l => l.trim().slice(0, 170)); if (!/^FAIL \d+$/.test(last)) bad.push(name);
  say(name + ' (' + only + '): ' + last + (fails.length ? ' | ' + fails.slice(0, 2).join(' | ') : ''));
  if (/^FAIL \d+$/.test(last)) fs.rmSync(d, { recursive: true, force: true });
}
say(bad.length ? 'mut106: ' + bad.length + ' of ' + ran + ' did not FAIL: ' + bad.join(', ') : 'mut106: ' + ran + ' of ' + ran + (process.env.DRY ? ' built' : ' FAIL, as they must'));
