// Item 106 (fred, Nov 5): the app icon's files. The deploy publishes the files in site-files.txt after this answer sheet passes, and sw.js
// installs its whole SHELL at once (cache.addAll: one file missing and no phone can install or update), so this test is the guard: every file
// SHELL, the manifest and the page's <link>s name is tracked by git, published and the right type and size. And what the files are: opaque
// square PNGs to the corners of fred blue (#179BCC; no alpha, no rounded corner, nothing drawn on the outermost pixels, so nothing cut),
// fred on the four big ones and the white word on the two favicons. No browser: the PNGs are read here. scripts/icons/make-icons.mjs draws
// them (its --check says whether they are what it draws now); the kit's q106 test measures fred in them and runs the service worker.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { inflateSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const text = f => readFileSync(ROOT + f, 'utf8'), git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { encoding: 'utf8' });
const HTML = text('index.html'), SW = text('sw.js'), MANIFEST = JSON.parse(text('manifest.webmanifest'));
const SHELL = [.../const SHELL = \[([\s\S]*?)\];/.exec(SW)[1].matchAll(/'([^']*)'/g)].map(m => m[1]);
const LINKS = [...HTML.split('</head>')[0].matchAll(/<link\b[^>]*>/g)].map(m => Object.fromEntries([...m[0].matchAll(/([a-z-]+)="([^"]*)"/g)].map(a => [a[1], a[2]])));
const FRED = { 'icon-512.png': 512, 'icon-192.png': 192, 'apple-touch-icon.png': 180, 'icon-maskable-512.png': 512 }, WORD = { 'favicon-32.png': 32, 'favicon-16.png': 16 };

/* a PNG as these must be: 8-bit RGB (colour type 2: no alpha channel), not interlaced, no tRNS (a see-through colour) */
function png(file) {
  const b = readFileSync(ROOT + file), idat = [], types = []; assert.equal(b.subarray(0, 8).toString('latin1'), '\x89PNG\r\n\x1a\n', file + ' is a PNG');
  for (let i = 8; i < b.length;) { const n = b.readUInt32BE(i), t = b.toString('latin1', i + 4, i + 8); types.push(t); if (t === 'IDAT') idat.push(b.subarray(i + 8, i + 8 + n)); i += n + 12; }
  const w = b.readUInt32BE(16), h = b.readUInt32BE(20);
  assert.deepEqual([...b.subarray(24, 29)], [8, 2, 0, 0, 0], file + ': 8-bit RGB, no alpha channel'); assert.ok(!types.includes('tRNS'), file + ': no see-through colour');
  const raw = inflateSync(Buffer.concat(idat)), W = w * 3, px = Buffer.alloc(W * h); assert.equal(raw.length, (W + 1) * h, file + ': whole');
  for (let y = 0; y < h; y++) { const f = raw[y * (W + 1)];
    for (let i = 0; i < W; i++) { const a = i < 3 ? 0 : px[y * W + i - 3], up = y ? px[(y - 1) * W + i] : 0, c = y && i >= 3 ? px[(y - 1) * W + i - 3] : 0;
      const p = a + up - c, pa = Math.abs(p - a), pb = Math.abs(p - up), pc = Math.abs(p - c);
      px[y * W + i] = raw[y * (W + 1) + 1 + i] + [0, a, up, (a + up) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? up : c][f]; } }
  return { w, h, at: (x, y) => '#' + px.toString('hex', (y * w + x) * 3, (y * w + x) * 3 + 3).toUpperCase() };
}

test('every file the service worker installs, the manifest and the page link is in git and published', () => {
  const tracked = new Set(git('ls-files', '-z').split('\0')), plain = s => s.replace(/^\.\//, '') || 'index.html';
  assert.ok(SHELL.length >= 11 && new Set(SHELL).size === SHELL.length, 'SHELL read, nothing twice: ' + SHELL.join(' '));
  const named = [...SHELL.map(s => ['SHELL', s]), ...MANIFEST.icons.map(i => ['the manifest', i.src]), ...LINKS.map(l => ['<link rel="' + l.rel + '">', l.href])];
  for (const [who, f] of named) { assert.ok(!/^\w+:|^\/\/|\?/.test(f), who + ' names a file of the site: ' + f); assert.ok(tracked.has(plain(f)), who + ' names ' + f + ', which git does not track'); assert.ok(readFileSync(ROOT + plain(f)).length > 0, f + ' is not empty'); }
  /* (the deploy is `git archive` of the files named in site-files.txt; it leaves out a path marked export-ignore) */
  const files = [...new Set(named.map(n => plain(n[1])))]; assert.equal(git('check-attr', 'export-ignore', '--', ...files).split('\n').filter(l => l && !/: unspecified$/.test(l)).join(), '', 'none left out of the published site');
  const site = text('site-files.txt').split('\n'); assert.deepEqual(files.filter(f => !site.includes(f)), [], 'all on the list the deploy publishes');
  for (const f of [...Object.keys(FRED), ...Object.keys(WORD)]) assert.ok(SHELL.includes('./' + f), 'SHELL has ' + f);
});

test('the cache and the build are the same version', () => {
  const c = /const CACHE = '(fred-shell-v\d+)'/.exec(SW)[1], b = /const APP_BUILD='(fred-shell-v\d+)'/.exec(HTML)[1]; assert.equal(b, c); assert.ok(+c.slice(12) >= 130, c);
});

test('the manifest: icon-192 and icon-512 for any use, the maskable one apart, its other fields as they were', () => {
  const { icons, ...rest } = MANIFEST;
  assert.deepEqual(icons, [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }, { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }]);
  assert.deepEqual(rest, { name: 'fred', short_name: 'fred', description: 'Ride fueling: bottles, gels, sodium and what to wear, from the forecast and your profile.', start_url: './', scope: './', display: 'standalone', background_color: '#F2F2F7', theme_color: '#F2F2F7' });
});

test('the page links: the manifest, the two favicons and the 180 px home-screen icon, each once', () => {
  assert.deepEqual(LINKS, [{ rel: 'manifest', href: 'manifest.webmanifest' }, { rel: 'icon', type: 'image/png', sizes: '32x32', href: 'favicon-32.png' }, { rel: 'icon', type: 'image/png', sizes: '16x16', href: 'favicon-16.png' }, { rel: 'apple-touch-icon', sizes: '180x180', href: 'apple-touch-icon.png' }]);
});

test('the PNGs: their sizes, opaque, fred blue to every edge; fred on the big ones, the white word on the favicons', () => {
  for (const [file, size] of Object.entries({ ...FRED, ...WORD })) {
    const p = png(file), seen = new Set(); assert.deepEqual([p.w, p.h], [size, size], file + ': its size');
    for (let i = 0; i < size; i++) for (const [x, y] of [[i, 0], [i, size - 1], [0, i], [size - 1, i]]) assert.equal(p.at(x, y), '#179BCC', `${file}: fred blue at its edge (${x}, ${y})`);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) seen.add(p.at(x, y));
    /* fred's ink, body, belly and beak (the bundle's --fw-ink, --fw-bird, --fw-paper, --fw-beak); the word is white on blue and what lies between */
    if (file in FRED) for (const c of ['#1C2440', '#88D2D9', '#FBF6EC', '#F6B23E']) assert.ok(seen.has(c), `${file}: fred's ${c}`);
    else { assert.ok(seen.has('#FFFFFF'), file + ': the white word'); for (const c of seen) { const [r, g, b] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), t = (r - 23) / 232; assert.ok(Math.abs(155 + 100 * t - g) <= 1 && Math.abs(204 + 51 * t - b) <= 1, `${file}: only white on blue, not ${c}`); } }
  }
});
