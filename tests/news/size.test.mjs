// node --test 'tests/news/*.test.mjs' — the size limit of data/news.json: prune() must measure the file as it is saved (indented, with its
// last line break), because that is what validate.mjs weighs. Measured compact, a file between the two sizes was never trimmed and failed
// the check instead: the daily job stopped this way from Oct 13 to Nov 30, 2026.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {run, prune, emptyDoc, LIMITS} from '../../scripts/news/build.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const NOW = Date.parse('2026-10-01T12:00:00Z'), DAY = 864e5;
const compact = d => Buffer.byteLength(JSON.stringify(d)), saved = d => Buffer.byteLength(JSON.stringify(d, null, 1) + '\n');

// headlines like the real ones, newest first, until the saved file is 20 KB over the limit; its compact size is still under it
function between() {
  const doc = emptyDoc(NOW);
  for (let i = 0; saved(doc) <= LIMITS.bytes + 20 * 1024; i++) {
    const published = new Date(NOW - i * 3600e3).toISOString().replace('.000Z', 'Z');
    doc.items.push({id: `item-${i}`, section: 'other', type: 'article', source: 'Example', source_id: 'example', title: `Headline ${i} ${'t'.repeat(80)}`, url: `https://news.example/${i}/${'u'.repeat(90)}`,
      date: published.slice(0, 10), published, category: 'cycling', sub: 'Racing', sports: ['bike'], tested: false, minutes: 4});
  }
  assert.ok(compact(doc) < LIMITS.bytes, 'the compact size is under the limit'); assert.ok(saved(doc) > LIMITS.bytes, 'the saved size is over it');
  assert.ok(doc.items.at(-1).date > new Date(NOW - LIMITS.itemDays * DAY).toISOString().slice(0, 10), 'no item is too old: only the size can remove one');
  return doc;
}

test('size: a file under the limit compact but over it as saved is trimmed, the oldest items first, and no more than needed', () => {
  const doc = between(), ids = doc.items.map(i => i.id), last = doc.items.slice();
  prune(doc, NOW);
  assert.ok(saved(doc) <= LIMITS.bytes, `saved size ${saved(doc)}, limit ${LIMITS.bytes}`);
  assert.ok(doc.items.length < ids.length); assert.deepEqual(doc.items.map(i => i.id), ids.slice(0, doc.items.length), 'the newest items stay, in order');
  assert.ok(saved(Object.assign({}, doc, {items: last.slice(0, doc.items.length + 1)})) > LIMITS.bytes, 'one more item would not fit');
});
test('size: what the job writes passes the check that runs after it (build, then validate.mjs, as in news-job.yml)', async t => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'fred-size-')), file = path.join(d, 'data/news.json'); t.after(() => fs.rmSync(d, {recursive: true, force: true}));
  fs.mkdirSync(path.join(d, 'data')); for (const f of ['news.schema.json', 'sources.json']) fs.copyFileSync(path.join(ROOT, 'data', f), path.join(d, 'data', f));
  fs.writeFileSync(file, JSON.stringify(between(), null, 1) + '\n');
  const r = await run({job: 'calendar', root: d, now: NOW, fetchImpl: async () => { throw new Error('no network in the calendar job'); }, env: {}, log: () => {}});
  assert.deepEqual(r.problems, []); assert.equal(r.newsChanged, true); assert.equal(fs.statSync(file).size, saved(r.doc), 'the size prune() measures is the size on disk');
  const v = spawnSync(process.execPath, [path.join(ROOT, 'scripts/news/validate.mjs'), file], {encoding: 'utf8'});
  assert.equal(v.status, 0, v.stderr); assert.match(v.stdout, /valid/);
});
