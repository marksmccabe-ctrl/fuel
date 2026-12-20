// The website gets only the files named in site-files.txt. This test fails when: an older publish step comes back; the publish job changes; the
// tests are switched off; or the files that stop GitHub's own branch publishing are gone. It stops the publish twice: npm test must pass first,
// and the publish job runs this test again itself. golden.test.mjs loads it too, so it still runs if package.json loses its name.
// When ANOTHER job starts to publish, this test is only a warning: that job does not wait for it. So before any change under .github goes to
// main, run npm test by hand. If this test fails after an undo or a merge, do not change it: put back the newer answer-sheet.yml and
// site-files.txt.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, mkdtempSync, mkdirSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import path from 'node:path';

const ROOT = fileURLToPath(new URL('../../', import.meta.url)), FLOW = '.github/workflows/answer-sheet.yml';
const text = f => readFileSync(ROOT + f, 'utf8');
const code = s => s.split('\n').filter(l => !/^\s*#/.test(l)).join('\n');                       // without whole-line comments
const ENV = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_')));              // a git hook sets GIT_DIR: without this the pretend commit would land in the real project
const TRACKED = execFileSync('git', ['-C', ROOT, 'ls-files', '-z'], { encoding: 'utf8', env: ENV }).split('\0').filter(Boolean);
const deploy = () => code(text(FLOW)).split(/^ {2}deploy:$/m)[1]?.split(/^ {2}(?=\S)/m)[0] || ''; // the publish job

test('the publish step, really run on a small pretend project, sends only the files on the list', () => {
  assert.ok(existsSync(ROOT + 'site-files.txt'), 'site-files.txt is gone: an older version came back');
  const step = /^ {6}- name: Assemble the site[^\n]*\n {8}run: \|\n((?: {10}[^\n]*\n|\s*\n)+)/m.exec(deploy());
  assert.ok(step, 'the publish step was not found');
  const dir = mkdtempSync(path.join(tmpdir(), 'publish-guard-')), P = path.join(dir, 'project'), git = (...a) => execFileSync('git', ['-C', P, '-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false', '-c', 'core.hooksPath=/dev/null', ...a], { encoding: 'utf8', env: ENV });
  const put = (f, s) => { mkdirSync(path.dirname(path.join(P, f)), { recursive: true }); writeFileSync(path.join(P, f), s); };
  try {
    const list = text('site-files.txt'), want = list.split('\n').filter(l => l && !l.startsWith('#')).sort();
    mkdirSync(P); for (const f of want) put(f, f);
    for (const f of [...TRACKED.filter(f => !want.includes(f)), 'NOTES.md', 'README.md', 'package.json', 'data/other.json', 'assets/strava/README.md', 'docs/a.md', 'audit/a.png', 'scripts/a.mjs', 'settings/notes.txt', '__/auth/notes.txt', '.hidden']) put(f, 'not for the website');
    put('site-files.txt', list); git('init', '-q'); git('add', '-Af'); git('commit', '-qm', 'pretend');
    put('left-over.txt', 'not in git');
    writeFileSync(path.join(dir, 'step.sh'), step[1].replace(/^ {10}/gm, ''));
    execFileSync('bash', ['-e', path.join(dir, 'step.sh')], { cwd: P, env: { ...ENV, RUNNER_TEMP: dir }, stdio: 'pipe' });
    const got = readdirSync(path.join(P, '_site'), { recursive: true, withFileTypes: true }).filter(e => !e.isDirectory()).map(e => path.relative(path.join(P, '_site'), path.join(e.parentPath, e.name))).sort();
    assert.deepEqual(got, want);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('the publish job does these six things and nothing else, only after the tests, and checks the list itself', () => {
  const job = deploy(), steps = job.split(/^ {4}steps:$/m)[1] || '';
  assert.match(job, /^ {4}needs: \[answer-sheet, pages-mode\]/m);
  assert.match(job, /^ {4}if: needs\.pages-mode\.outputs\.build_type == 'workflow'$/m);
  const kinds = steps.split(/^ {6}- /m).slice(1).map(s => /^name: Assemble the site/.test(s) ? 'assemble' : /^name: Check the file list again[^\n]*\n {8}run: node --test tests\/engine\/site-files\.test\.mjs tests\/engine\/publish-guard\.test\.mjs\n$/.test(s) ? 'check' : (/^(?:id: \w+\n\s+)?uses: ([\w\/-]+)@/.exec(s) || [])[1] || s.split('\n')[0]);
  assert.deepEqual(kinds, ['actions/checkout', 'assemble', 'check', 'actions/configure-pages', 'actions/upload-pages-artifact', 'actions/deploy-pages']);
  assert.deepEqual([...steps.matchAll(/^ {8}(\w[\w-]*):/gm)].map(m => m[1]).filter(k => !['run', 'uses'].includes(k)), ['with']);
  assert.match(steps, /uses: actions\/upload-pages-artifact@\S+\n {8}with:\n {10}path: _site\n(?! {10})/);
});

test('nothing else under .github publishes the website, and the tests still run before the publish', () => {
  const flow = code(text(FLOW)), rest = flow.replace(deploy(), '');
  for (const f of TRACKED.filter(f => f.startsWith('.github/'))) assert.doesNotMatch(f === FLOW ? rest : code(text(f)), /deploy-pages|upload-pages-artifact|pages\/(builds|deployments)|gh-pages|id-token['"]?:\s*['"]?write|write-all/, f + ' publishes by itself');
  assert.match(rest, /^ {6}- name: Answer sheet[^\n]*\n {8}run: npm test *(#[^\n]*)?\n(?! {8}\S)/m, 'the step that runs the tests changed'); assert.doesNotMatch(rest, /continue-on-error/);
});

test('"Deploy from a branch" would stop with an error: its settings file is broken on purpose, and nothing tells GitHub to skip it', () => {
  assert.deepEqual(TRACKED.filter(f => /(^|\/)\.nojekyll$/.test(f)), [], 'a .nojekyll file makes GitHub publish everything');
  for (const f of ['_config.yml', 'docs/_config.yml']) { assert.ok(TRACKED.includes(f), f + ' is gone'); assert.equal(code(text(f)).trim(), 'do not publish: the whole project: [', f + ' must stay broken'); }
});
