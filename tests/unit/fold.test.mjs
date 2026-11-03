import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { eventWindow, otherEventEntry, presentedEntry, transientEntry } from '../helpers/events.mjs';
import { toHost } from '../helpers/host.mjs';
import { loadClient } from '../helpers/load-client.mjs';
import { ROOT } from '../helpers/project.mjs';

const { testing } = loadClient();

test('T-U-01 fold: one row per exact path, newest first, latest description and coordinates', () => {
  const path = 'docs/research/RESEARCH_deepseek_harness.md';
  const rows = testing.foldRows(eventWindow([
    presentedEntry(689, [
      { path, description: 'older description' },
      { path, description: 'newest description' },
    ]),
    presentedEntry(700, [{ path: 'notes.md', description: 'a note' }]),
    otherEventEntry(705),
  ]));
  assert.deepEqual(toHost(rows), [
    { path: 'notes.md', description: 'a note', seq: 700, index: 0 },
    { path, description: 'newest description', seq: 689, index: 1 },
  ]);

  // The newer declaration in the same event (higher index) wins.
  const sameEvent = testing.foldRows(eventWindow([
    presentedEntry(323, [
      { path: '/tmp/lw/ef-bakeoff-waterfall.html' },
      { path: '/tmp/lw/shiv_sheet.xlsx' },
    ]),
  ]));
  assert.deepEqual(toHost(sameEvent.map((row) => [row.path, row.seq, row.index])), [
    ['/tmp/lw/shiv_sheet.xlsx', 323, 1],
    ['/tmp/lw/ef-bakeoff-waterfall.html', 323, 0],
  ]);

  // A newest declaration without a description clears the older description.
  const cleared = testing.foldRows(eventWindow([
    presentedEntry(689, [{ path: 'a.md', description: 'stale' }]),
    presentedEntry(690, [{ path: 'a.md' }]),
  ]));
  assert.deepEqual(toHost(cleared), [{ path: 'a.md', description: undefined, seq: 690, index: 0 }]);

  // Identity is the exact declared string: two spellings are two rows.
  const spellings = testing.foldRows(eventWindow([
    presentedEntry(1, [{ path: 'a.md' }, { path: './a.md' }]),
  ]));
  assert.deepEqual(toHost(spellings.map((row) => row.path)), ['./a.md', 'a.md']);
});

test('T-U-02 fold is order-independent across concatenated pages', () => {
  const olderPage = [
    presentedEntry(100, [{ path: 'old.md', description: 'old' }]),
    presentedEntry(200, [{ path: 'new.md', description: 'stale' }]),
  ];
  const newerPage = [
    presentedEntry(900, [{ path: 'new.md', description: 'fresh' }]),
  ];
  const inWindowOrder = testing.foldRows(eventWindow([...olderPage, ...newerPage]));
  const sameWindowReversed = testing.foldRows(eventWindow([...newerPage, ...olderPage]));
  assert.deepEqual(toHost(sameWindowReversed), toHost(inWindowOrder));
  assert.deepEqual(toHost(inWindowOrder), [
    { path: 'new.md', description: 'fresh', seq: 900, index: 0 },
    { path: 'old.md', description: 'old', seq: 100, index: 0 },
  ]);

  // Re-folding the merged set after folding one page separately is the same fold.
  const justOldPage = testing.foldRows(eventWindow(olderPage));
  assert.deepEqual(toHost(justOldPage.map((row) => row.path)), ['new.md', 'old.md']);
  const refolded = testing.foldRows(eventWindow([...olderPage, ...newerPage]));
  assert.deepEqual(toHost(refolded), toHost(inWindowOrder));
});

test('T-U-03 validation ignores malformed data, file entries, transients, and other events', () => {
  const valid = { turn: 1, callId: 'call-1', files: [{ path: 'kept.md', description: 'kept' }] };
  const malformedData = [
    null,
    [],
    'not an object',
    42,
    {},
    { turn: 0, callId: 'c', files: [] },
    { turn: -1, callId: 'c', files: [] },
    { turn: 1.5, callId: 'c', files: [] },
    { turn: '1', callId: 'c', files: [] },
    { turn: 1, callId: '', files: [] },
    { turn: 1, callId: 7, files: [] },
    { turn: 1, callId: 'c', files: 'nope' },
  ];
  for (const data of malformedData) {
    const entry = { type: 'event', event: { type: 'deliverables/presented', seq: 10, data } };
    assert.deepEqual(toHost(testing.foldRows(eventWindow([entry]))), [], `data ${JSON.stringify(data)} must be ignored`);
  }

  const malformedFiles = [
    null,
    [],
    'file',
    {},
    { path: '' },
    { path: '   ' },
    { path: 42 },
    { path: 'bad-description.md', description: 42 },
  ];
  const mixed = {
    type: 'event',
    event: { type: 'deliverables/presented', seq: 11, data: { ...valid, files: [...malformedFiles, ...valid.files] } },
  };
  const rows = testing.foldRows(eventWindow([
    transientEntry(5),
    transientEntry(6, { type: 'deliverables/presented', seq: 6, data: valid }),
    otherEventEntry(7),
    mixed,
  ]));
  assert.deepEqual(toHost(rows), [{ path: 'kept.md', description: 'kept', seq: 11, index: 8 }]);
  assert.equal(testing.isPresentedData(valid), true);
  assert.equal(testing.isPresentedData(null), false);
  assert.equal(testing.isPresentedFile({ path: 'a.md' }), true);
  assert.equal(testing.isPresentedFile({ path: 'a.md', description: 1 }), false);
});

test('T-U-04 empty decision follows an empty fold', () => {
  const downloadOf = () => ({ state: 'unresolved' });
  const emptyModels = testing.rowModels(testing.foldRows(eventWindow([])), null, downloadOf);
  assert.equal(emptyModels.empty, true);
  assert.equal(emptyModels.length, 0);

  const models = testing.rowModels(testing.foldRows(eventWindow([
    presentedEntry(1, [{ path: 'a.md' }]),
  ])), null, downloadOf);
  assert.equal(models.empty, false);
  assert.equal(models.length, 1);
  assert.deepEqual(toHost(models[0].download), { state: 'unresolved' });
});

test('T-U-14 scope fold uses only the viewed session\'s presented events', () => {
  const fixture = JSON.parse(readFileSync(join(ROOT, 'tests/fixtures/scope-events.json'), 'utf8'));
  const parentId = 'session-b072e824-afbf-49e3-b7cc-ddda6aa36924';
  const childId = '37f5a024-6fba-48a6-abab-82389aa1dae7';
  const toEntries = (events) => events.map((event) => ({ type: 'event', event }));
  assert.equal(fixture[parentId].length, 9);
  assert.equal(fixture[childId].length, 1);

  const childRows = testing.foldRows(eventWindow(toEntries(fixture[childId])));
  assert.equal(childRows.length, 1);
  assert.equal(childRows[0].path, '/tmp/lw/two-sink-decomposition.md');
  assert.equal(childRows[0].seq, 136);
  assert.equal(childRows[0].index, 0);
  assert.equal(typeof childRows[0].description, 'string');

  const parentRows = testing.foldRows(eventWindow(toEntries(fixture[parentId])));
  assert.deepEqual(toHost(parentRows.map((row) => [row.path, row.seq, row.index])), [
    ['/tmp/lw/sankey_qa.png', 896, 0],
    ['/tmp/lw/report_site/index.html', 862, 0],
    ['/tmp/lw/known_repos_additions.yaml', 794, 0],
    ['/tmp/lw/sankey.svg', 696, 1],
    ['/tmp/lw/remediation-rootcause-draft.md', 360, 0],
    ['/tmp/lw/shiv_sheet.xlsx', 321, 1],
    ['/tmp/lw/ef-bakeoff-waterfall.html', 321, 0],
  ]);
  const childPaths = new Set(childRows.map((row) => row.path));
  assert.equal(parentRows.some((row) => childPaths.has(row.path)), false);
  assert.equal(parentRows.some((row) => row.path === '/tmp/lw/two-sink-decomposition.md'), false);
});
