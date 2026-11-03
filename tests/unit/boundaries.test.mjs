import assert from 'node:assert/strict';
import { test } from 'node:test';

import { eventWindow, presentedEntry } from '../helpers/events.mjs';
import { toHost } from '../helpers/host.mjs';
import { loadClient } from '../helpers/load-client.mjs';
import { CLIENT_SOURCE } from '../helpers/project.mjs';
import { findAll } from '../helpers/tree.mjs';

const { testing } = loadClient();

const ADDRESS = 'dsh-resource://file/session/session-fixture/a.md';
const ROWS = [
  { path: 'a.md', description: 'first', seq: 5, index: 0 },
  { path: 'b.md', description: 'second', seq: 4, index: 1 },
];
const DOWNLOAD_OF = () => ({ state: 'unresolved' });

/** Run `fn` while capturing console.error calls. */
async function captureConsoleErrors(fn) {
  const errors = [];
  const original = console.error;
  console.error = (...args) => {
    errors.push(args);
  };
  try {
    const result = await fn();
    return { result, errors };
  } finally {
    console.error = original;
  }
}

test('T-U-13 INS-001 boundaries: preview, page, row model, and exactly two catch clauses', async () => {
  const opened = [];
  const preview = await captureConsoleErrors(() => {
    assert.equal(testing.attemptPreview((address) => opened.push(address), ADDRESS), 'ok');
    return testing.attemptPreview(() => {
      throw new Error('unclaimed address');
    }, ADDRESS);
  });
  assert.deepEqual(opened, [ADDRESS]);
  assert.equal(preview.result, 'error');
  assert.equal(preview.errors.length, 1, 'exactly one console error for a thrown preview');
  assert.equal(preview.errors[0][0].includes(ADDRESS), true);

  const page = await captureConsoleErrors(async () => testing.attemptPage(async () => {
    throw new Error('page failed');
  }));
  assert.equal(page.result, 'error');

  const models = testing.rowModels(ROWS, 'b.md', DOWNLOAD_OF);
  assert.deepEqual(models.map((row) => [row.path, row.seq, row.index, row.status]), [
    ['a.md', 5, 0, 'ok'],
    ['b.md', 4, 1, 'error'],
  ]);
  // Every row carries exactly the model the caller's `downloadOf` returned.
  assert.deepEqual(toHost(models.map((row) => row.download)), [
    { state: 'unresolved' },
    { state: 'unresolved' },
  ]);
  assert.equal(models.length, ROWS.length);
  assert.equal(models.empty, false);
  assert.equal(testing.rowModels([], 'a.md', DOWNLOAD_OF).empty, true);

  assert.equal(
    testing.nextBackfill({
      before: { openState: 'open', hasMore: true, count: 1, firstSeq: 10 },
      after: { openState: 'open', hasMore: true, count: 1, firstSeq: 10 },
      pageResult: page.result,
    }),
    'incomplete',
  );

  const catches = [...CLIENT_SOURCE.matchAll(/\bcatch\s*[({]/g)];
  assert.equal(catches.length, 2, 'only the two INS-001 boundaries may catch');
});

test('T-U-16 rendered failure surface and backfill status label', async () => {
  const rows = testing.foldRows(eventWindow([
    presentedEntry(5, [{ path: 'a.md', description: 'first' }]),
    presentedEntry(4, [{ path: 'b.md', description: 'second' }]),
  ]));
  const failedPath = 'b.md';

  const preview = await captureConsoleErrors(() => testing.attemptPreview(() => {
    throw new Error('unclaimed address');
  }, ADDRESS));
  assert.equal(preview.result, 'error');
  assert.equal(preview.errors.length, 1);

  const models = testing.rowModels(rows, failedPath, DOWNLOAD_OF);
  const tree = testing.FilesViewBody({
    models,
    empty: models.empty,
    backfill: 'complete',
    onActivate: () => {},
    t: (key) => key,
  });

  // The rendered row set and order are unchanged, including the coordinates.
  const rowNodes = findAll(tree, (node) => node.props['data-dsh-files-row'] !== undefined);
  assert.deepEqual(rowNodes.map((node) => node.props['data-dsh-files-path']), ['a.md', 'b.md']);
  assert.deepEqual(rowNodes.map((node) => node.props['data-dsh-files-seq']), ['5', '4']);
  assert.deepEqual(rowNodes.map((node) => node.props['data-dsh-files-index']), ['0', '0']);

  // The error status exists exactly on the failed row.
  const errorStatus = findAll(tree, (node) => node.props['data-dsh-files-status'] === 'error');
  assert.equal(errorStatus.length, 1);
  assert.equal(findAll(rowNodes[0], (node) => node.props['data-dsh-files-status'] === 'error').length, 0);
  assert.equal(findAll(rowNodes[1], (node) => node.props['data-dsh-files-status'] === 'error').length, 1);

  // Root contract attributes and the accessible name.
  assert.equal(tree.props['data-dsh-files-tab'], '');
  assert.equal(tree.props['data-dsh-files-backfill'], 'complete');
  assert.equal(tree.props['aria-label'], 'Files');
  assert.equal(findAll(tree, (node) => node.props['data-dsh-files-backfill-label'] !== undefined).length, 0);

  const buttons = findAll(tree, (node) => node.type === 'button');
  assert.equal(buttons.length, 2);
  assert.equal(buttons[1].props.type, 'button');
  assert.match(buttons[0].props['aria-label'], /a\.md/);
  assert.match(buttons[0].props['aria-label'], /first/);
  assert.match(buttons[1].props['aria-label'], /b\.md/);
  assert.match(buttons[1].props['aria-label'], /second/);
  assert.equal(findAll(tree, (node) => node.props.role === 'menu' || node.props.role === 'menuitem').length, 0);

  // The status label is visible for running/incomplete and absent for complete.
  for (const state of ['running', 'incomplete']) {
    const rendered = testing.FilesViewBody({
      models,
      empty: false,
      backfill: state,
      onActivate: () => {},
      t: (key) => key,
    });
    assert.equal(rendered.props['data-dsh-files-backfill'], state);
    const labels = findAll(rendered, (node) => node.props['data-dsh-files-backfill-label'] !== undefined);
    assert.equal(labels.length, 1);
    assert.equal(labels[0].children[0], `backfill.${state}`);
  }
});
