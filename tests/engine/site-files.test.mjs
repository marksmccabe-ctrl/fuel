// The website gets only the files named in site-files.txt (answer-sheet.yml, "Assemble the site"). This test is the guard, both ways:
// every file the app loads from its own address is on the list and in git, and only app files are on the list.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const text = f => readFileSync(ROOT + f, 'utf8');
const LIST = text('site-files.txt').split('\n').filter(l => l && !l.startsWith('#')), HTML = text('index.html'), SW = text('sw.js');

test('site-files.txt: each line once, a file in git, none left out of the archive', () => {
  const tracked = new Set(execFileSync('git', ['-C', ROOT, 'ls-files', '-z'], { encoding: 'utf8' }).split('\0'));
  assert.equal(new Set(LIST).size, LIST.length, 'nothing twice');
  for (const f of LIST) { assert.match(f, /^[\w.-]+(\/[\w.-]+)*$/, f + ': a plain path'); assert.ok(tracked.has(f), f + ' is in git'); }
  const attr = execFileSync('git', ['-C', ROOT, 'check-attr', 'export-ignore', '--', ...LIST], { encoding: 'utf8' });
  assert.equal(attr.split('\n').filter(l => l && !/: unspecified$/.test(l)).join(), '');
});

test('everything the app loads from its own address is on the list', () => {
  const shell = [.../const SHELL = \[([\s\S]*?)\];/.exec(SW)[1].matchAll(/'([^']*)'/g)].map(m => m[1]);
  const links = [...HTML.split('</head>')[0].matchAll(/<link\b[^>]*\bhref="([^"]+)"/g)].map(m => m[1]);
  const srcs = [...HTML.matchAll(/(?:src="|url\(["']?)((?:\.\/)?assets\/[^"')]+)/g)].map(m => m[1]);
  const named = [...shell, ...links, ...srcs, ...JSON.parse(text('manifest.webmanifest')).icons.map(i => i.src), 'data/news.json', 'sw.js', 'settings/index.html', 'strava/callback/index.html',
    ...execFileSync('git', ['-C', ROOT, 'ls-files', '-z', '--', '__', 'assets/fonts'], { encoding: 'utf8' }).split('\0').filter(Boolean)]; // the sign-in helper's files and the fonts with their licences, all of them
  assert.ok(HTML.includes('data/news.json') && srcs.length >= 4, 'the app was read');
  for (const n of named) { const f = n.replace(/^\.\//, '') || 'index.html'; if (!/^\w+:|^\/\//.test(f)) assert.ok(LIST.includes(f), f + ' is loaded by the app but not in site-files.txt'); }
});

test('only app files are on the list: a new one needs its place added here too', () => {
  const TOP = /^(index\.html|sw\.js|manifest\.webmanifest|(favicon-(16|32)|apple-touch-icon|icon-(192|512|maskable-512))\.png)$/;
  const PLACES = /^(assets\/fonts\/[\w-]+\.(woff2|txt)|assets\/strava\/[\w-]+\.svg|data\/news\.json|settings\/index\.html|strava\/callback\/index\.html|__\/(auth|firebase)\/[\w\/-]+\.(js|html|json))$/;
  for (const f of LIST) assert.ok(TOP.test(f) || PLACES.test(f), f + ' is not an app file');
});
