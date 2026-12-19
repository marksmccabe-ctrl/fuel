// node scripts/icons/make-icons.mjs            writes the six icon files at the repo's root
// node scripts/icons/make-icons.mjs --check    writes nothing: says whether the committed files are what this draws (exit 1 if not): the
//                                              files here are read, and git is asked whether its last commit has those very files
// node scripts/icons/make-icons.mjs --out DIR  writes them into DIR instead
// Item 106: the app icon. Run it from any folder, after `npm ci` and `npx playwright install chromium` (the tests' Playwright). Run it
// again only when fred's drawing changes (a new fred world bundle, see scripts/fw-inline.mjs) or a size below does, then look at each PNG.
//
//   icon-512.png, icon-192.png    fred on fred blue, for the manifest (purpose any)
//   apple-touch-icon.png          the same at 180 px, for an iPhone's or iPad's home screen
//   icon-maskable-512.png         fred a little smaller, for the manifest (purpose maskable: Android cuts its own shape from it)
//   favicon-32.png, favicon-16.png  the "fred" word tile, for a browser tab (below 40 px fred would be a smudge)
//
// Nothing is drawn here twice: fred is FW.bird() from the bundle inlined in index.html (its fwCss and fwJs blocks), the blue, the white and
// the word's font are the app's own tokens (--brand, --white, --font), read from index.html too. FW.bird() with nothing to wear is the same
// on every date: no holiday, birthday or Kitty look. It is still: the page has no html.fw-anim, and the script stops if anything moves.
//
// The sizes are the brand guide's ("App icon", the hero's page: svg{width:86%; transform:translateY(6%)} in a centred tile): the width is
// the drawing's BOX, FW.bird()'s whole 200 x 200 viewBox, as a share of the tile, centred; the nudge is a share of that box's own height.
// So at 512 px fred's box is 440 px wide and sits 26 px low; his ink (wing to tail) is about 80% of the box.
//
// The files: square, opaque, no rounded corners (the phone cuts those), 8-bit RGB with no alpha channel, nothing but IHDR, IDAT and IEND.
// The same machine writes the same bytes each time. Another one may not: the word tile is set in the app's font, the system's own (SF Pro on
// a Mac; another system has another face, so make the favicons on a Mac), curves can differ by a shade at their edges from one processor to
// another, and zlib can pack the same pixels into other bytes. --check compares pixels, and says how far off they are.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { deflateSync } from 'node:zlib';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const FRED = [
  { file: 'icon-512.png', size: 512, width: .86, down: .06 },
  { file: 'icon-192.png', size: 192, width: .86, down: .06 },
  { file: 'apple-touch-icon.png', size: 180, width: .86, down: .06 },
  { file: 'icon-maskable-512.png', size: 512, width: .74, down: .04 }
];
/* the word: today's icon's (white, weight 800), as wide as a tab needs it to be read, its letters not squeezed together (the big tile's
   -0.05em runs them into each other at these sizes); its ink starts and ends on whole pixels and it stands on one */
const WORD = [
  { file: 'favicon-32.png', size: 32, left: 2, right: 30, base: 22 },
  { file: 'favicon-16.png', size: 16, left: 1, right: 15, base: 11 }
];

const args = process.argv.slice(2), CHECK = args.includes('--check'), OUT = args.includes('--out') ? resolve(args[args.indexOf('--out') + 1] || '') : ROOT;
const die = m => { console.error('make-icons: ' + m); process.exit(1); };

const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
const one = (re, what) => { const m = html.match(new RegExp(re, 'g')) || []; if (m.length !== 1) die(`index.html has ${m.length} ${what}, not 1`); return new RegExp(re).exec(html)[1]; };
const fwCss = one('<style id="fwCss">([\\s\\S]*?)</style>', 'fwCss blocks'), fwJs = one('<script id="fwJs">([\\s\\S]*?)</script>', 'fwJs blocks');
const appCss = [...html.slice(html.indexOf(fwCss) + fwCss.length).split('</head>')[0].matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]).join('\n');

/* ---- PNG: 8-bit RGB, each row with the filter that leaves it smallest ---- */
const CRC = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc = b => { let c = 0xFFFFFFFF; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
const chunk = (type, data) => { const b = Buffer.alloc(data.length + 12); b.writeUInt32BE(data.length, 0); b.write(type, 4, 'latin1'); data.copy(b, 8); b.writeUInt32BE(crc(b.subarray(4, data.length + 8)), data.length + 8); return b; };
function png(rgb, n) {
  const w = n * 3, rows = []; let up = Buffer.alloc(w);
  const paeth = (a, b, c) => { const p = a + b - c, x = Math.abs(p - a), y = Math.abs(p - b), z = Math.abs(p - c); return x <= y && x <= z ? a : y <= z ? b : c; };
  for (let y = 0; y < n; y++) { const r = rgb.subarray(y * w, y * w + w); let best = null;
    for (let f = 0; f < 5; f++) { const o = Buffer.alloc(w + 1); o[0] = f; let s = 0;
      for (let i = 0; i < w; i++) { const a = i < 3 ? 0 : r[i - 3], b = up[i], c = i < 3 ? 0 : up[i - 3]; const v = (r[i] - [0, a, b, (a + b) >> 1, paeth(a, b, c)][f]) & 255; o[i + 1] = v; s += v < 128 ? v : 256 - v; }
      if (!best || s < best.s) best = { s, o }; }
    rows.push(best.o); up = r; }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(n, 0); ihdr.writeUInt32BE(n, 4); ihdr.set([8, 2, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(Buffer.concat(rows), { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

/* ---- drawing: a page with the bundle, its CSS and the app's :root tokens, nothing else of the app ---- */
const browser = await chromium.launch({ args: ['--force-color-profile=srgb'] });
const files = new Map(), ctx = await browser.newContext({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 1, reducedMotion: 'reduce' }), page = await ctx.newPage();
await page.route('**/*', r => r.abort());
await page.setContent('<!doctype html><html lang="en"><head></head><body></body></html>');
await page.addStyleTag({ content: fwCss });
await page.evaluate(css => { const s = new CSSStyleSheet(); s.replaceSync(css); const el = document.createElement('style'); el.textContent = [...s.cssRules].filter(r => r.selectorText === ':root').map(r => r.cssText).join('\n'); document.head.append(el); }, appCss);
await page.addStyleTag({ content: 'html,body{margin:0;padding:0} #tile{position:absolute;left:0;top:0;overflow:hidden;background:var(--brand)} #tile svg{display:block;width:100%;height:100%;overflow:hidden}' });
await page.addScriptTag({ content: fwJs });
const px = async b64 => Buffer.from(await page.evaluate(async s => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = new OffscreenCanvas(i.width, i.height).getContext('2d'); c.drawImage(i, 0, 0);
  const d = c.getImageData(0, 0, i.width, i.height).data; let o = ''; for (let k = 0; k < d.length; k += 4) { if (d[k + 3] !== 255) throw new Error('a see-through pixel'); o += String.fromCharCode(d[k], d[k + 1], d[k + 2]); } return btoa(o); }, b64), 'base64');

const brand = await page.evaluate(() => { const s = getComputedStyle(document.documentElement), v = k => s.getPropertyValue(k).trim(); return { brand: v('--brand'), white: v('--white'), font: v('--font'), v: window.FW && FW.version }; });
if (!/^#179BCC$/i.test(brand.brand)) die(`the app's --brand is ${brand.brand}, not fred blue #179BCC`);
if (!brand.v || !brand.font || !brand.white) die('the bundle or the app\'s tokens were not found in index.html');

for (const { file, size, width, down } of FRED) {
  /* the svg fills the tile and is scaled about its middle, so no edge is snapped to a pixel; the nudge comes before the scale: down x width of the tile */
  const anims = await page.evaluate(([size, width, down]) => { document.body.innerHTML = `<div id="tile" style="width:${size}px;height:${size}px">${FW.bird({ idp: 'icon' })}</div>`;
    const svg = document.querySelector('#tile svg'); if (svg.getAttribute('viewBox') !== '0 0 200 200') throw new Error('fred\'s box is ' + svg.getAttribute('viewBox')); svg.style.transform = `translateY(${down * width * 100}%) scale(${width})`; return document.getAnimations().length; }, [size, width, down]);
  if (anims) die(`${file}: ${anims} animations running`);
  files.set(file, png(await px((await page.screenshot({ clip: { x: 0, y: 0, width: size, height: size } })).toString('base64')), size));
}
for (const { file, size, left, right, base } of WORD) {
  /* drawn 32 times as big and averaged down, so a pixel is the share of it the letters cover */
  const b64 = await page.evaluate(([n, left, right, base]) => { const K = 32, s = getComputedStyle(document.documentElement), c = new OffscreenCanvas(n * K, n * K).getContext('2d', { willReadFrequently: true });
    c.fillStyle = s.getPropertyValue('--brand'); c.fillRect(0, 0, n * K, n * K); c.fillStyle = s.getPropertyValue('--white');
    const font = px => { c.font = `800 ${px}px ${s.getPropertyValue('--font')}`; const m = c.measureText('fred'); return { l: m.actualBoundingBoxLeft, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight }; };
    /* (a pixel of the big drawing narrower, so its soft edge never reaches the next column) */
    const m = font(1000), k = font(1000 * ((right - left) * K - 1) / m.w); c.fillText('fred', left * K + .5 + k.l, base * K);
    const d = c.getImageData(0, 0, n * K, n * K).data; let o = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (let ch = 0; ch < 3; ch++) { let t = 0; for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) t += d[((y * K + j) * n * K + x * K + i) * 4 + ch]; o += String.fromCharCode(Math.round(t / K / K)); }
    return btoa(o); }, [size, left, right, base]);
  files.set(file, png(Buffer.from(b64, 'base64'), size));
}

/* ---- write, or compare with what is there (and, at the repo's root, what is there with git's last commit: a redrawn file left out of
   a commit is right here and wrong on the site) ---- */
const git = (...a) => { try { return execFileSync('git', ['-C', ROOT, ...a], { maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { return null; } };
const GIT = CHECK && resolve(OUT) === resolve(ROOT) && String(git('rev-parse', '--show-prefix')) === '\n'; /* (the repo's own root, not a folder in some other repo) */
let bad = 0;
if (!CHECK) mkdirSync(OUT, { recursive: true });
for (const [file, buf] of files) {
  const at = join(OUT, file), old = existsSync(at) ? readFileSync(at) : null, same = !!old && old.equals(buf);
  if (!CHECK) { writeFileSync(at, buf); console.log(`make-icons: ${file} ${buf.length} bytes${same ? ', as it was' : old ? ', changed' : ', new'}`); continue; }
  const head = GIT && old ? git('show', 'HEAD:' + file) : old, left = !old || (head && head.equals(old)) ? '' : head ? 'is not the one in git\'s last commit: commit it' : 'is not in git\'s last commit: commit it';
  if (same) { if (left) bad++; console.log(`make-icons: ${file} ${left ? 'DIFFERS: it matches here, but ' + left : 'matches, byte for byte'}`); continue; }
  let how = 'missing';
  if (old) { try { const a = await px(old.toString('base64')), b = await px(buf.toString('base64')); let n = 0, max = 0; for (let i = 0; i < Math.max(a.length, b.length); i++) { const d = Math.abs((a[i] ?? 999) - (b[i] ?? 999)); if (d) n++; max = Math.max(max, d); }
    how = a.length !== b.length ? 'another size' : n ? `${n} of ${b.length} colour values differ, by ${max} at most` : ''; } catch (e) { how = e.message.split('\n')[0]; } }
  if (!how && left) how = 'it matches here, but ' + left;
  if (how) { bad++; console.log(`make-icons: ${file} DIFFERS: ${how}`); } else console.log(`make-icons: ${file} matches, pixel for pixel (packed otherwise)`);
}
await browser.close();
console.log(`make-icons: fred world v${brand.v}, ${files.size} files${CHECK ? (bad ? `, ${bad} not as ${GIT ? 'committed' : 'drawn'}` : GIT ? ', all as committed' : ', all as drawn (git not asked)') : ' in ' + OUT}`);
process.exit(bad ? 1 : 0);
