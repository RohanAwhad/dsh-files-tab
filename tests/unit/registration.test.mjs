import assert from 'node:assert/strict';
import { test } from 'node:test';

import { eventWindow } from '../helpers/events.mjs';
import { createDocumentStub } from '../helpers/document-stub.mjs';
import { toHost } from '../helpers/host.mjs';
import { createPluginContext } from '../helpers/harness.mjs';
import { loadClient } from '../helpers/load-client.mjs';
import { readProjectFile } from '../helpers/project.mjs';

const SESSION_ID = 'session-fixture';

function createBinding() {
  const snapshot = { openState: 'open', hasMore: false };
  const window = eventWindow([]);
  return {
    session: {
      getSnapshot: () => snapshot,
      loadOlder: async () => {},
    },
    eventSource: {
      getSnapshot: () => window,
      subscribe: () => () => {},
    },
  };
}

test('T-U-09 registration contract: the files view and the preview-header download entry', () => {
  const document = createDocumentStub();
  const loaded = loadClient({ document });
  const binding = createBinding();
  const sessionsById = { [SESSION_ID]: { cwd: '/home/rohan/1_Projects' } };
  const { ctx, state } = createPluginContext({ binding, sessionsById });
  loaded.module.apply(ctx);

  // Exactly two entries, one per slot this plugin owns.
  assert.deepEqual(state.slotInjections, ['conversation.view', 'sidebar.right.tab.document.actions']);
  assert.equal(state.registrations.length, 2);

  const filesEntry = state.registrations.find((entry) => entry.options.name === 'conversation.view');
  assert.notEqual(filesEntry, undefined);
  assert.equal(filesEntry.options.id, 'files');
  assert.equal(filesEntry.options.order, 5);
  assert.equal(filesEntry.options.label, 'Files');
  assert.equal(filesEntry.options.locale, 'filesTab');
  assert.equal(filesEntry.component, loaded.testing.FilesView);
  assert.equal(typeof filesEntry.options.inject, 'function');

  const face = filesEntry.options.inject(SESSION_ID);
  assert.deepEqual(Object.keys(face).sort(), ['backfill', 'hooks', 'preview']);
  assert.equal('loadHost' in face, false);
  assert.equal('openNative' in face, false);
  assert.deepEqual(Object.keys(face.hooks).sort(), ['eventWindow', 'sessionList']);
  assert.equal(typeof face.hooks.eventWindow.getSnapshot, 'function');
  assert.equal(typeof face.hooks.eventWindow.subscribe, 'function');
  assert.equal(face.hooks.eventWindow.getSnapshot(), binding.eventSource.getSnapshot());
  assert.equal(typeof face.hooks.sessionList.getSnapshot, 'function');
  assert.equal(typeof face.hooks.sessionList.subscribe, 'function');
  assert.equal(face.hooks.sessionList.getSnapshot().byId[SESSION_ID].cwd, '/home/rohan/1_Projects');
  assert.equal(typeof face.backfill, 'function');
  assert.equal(typeof face.preview, 'function');

  const cancel = face.backfill({ started: { current: false }, onState: () => {} });
  assert.equal(typeof cancel, 'function');
  assert.equal(face.preview('docs/a.md'), 'ok');
  assert.deepEqual(state.opened, ['dsh-resource://file/session/session-fixture/docs/a.md']);

  // The second entry registers only the preview-header control: no inject face.
  const downloadEntry = state.registrations.find((entry) => entry.options.name === 'sidebar.right.tab.document.actions');
  assert.notEqual(downloadEntry, undefined);
  assert.equal(downloadEntry.options.id, 'download');
  assert.equal(downloadEntry.options.order, 10);
  assert.equal(downloadEntry.options.locale, 'filesTab');
  assert.equal(downloadEntry.component, loaded.testing.PreviewDownloadAction);
  assert.equal('inject' in downloadEntry.options, false);
  assert.equal('children' in downloadEntry.options, false);
  assert.equal('store' in downloadEntry.options, false);

  // Style and locale effects own real disposers, and so does every entry.
  assert.equal(state.effects.length, 2);
  assert.equal(state.effects[0].label, 'files-tab: styles');
  assert.equal(state.effects[1].label, 'files-tab: dictionaries');
  assert.equal(document.head.children.length, 1);
  assert.equal(document.head.children[0].dataset.plugin, '@rohanawhad/dsh-files-tab');
  state.effects[0].cleanup();
  assert.equal(document.head.children.length, 0);
  assert.equal(state.injections.length, 2);
  for (const dispose of state.injections) assert.equal(typeof dispose, 'function');
  state.injections[0]();
  state.injections[1]();

  assert.equal(state.localeRegistrations.length, 1);
  const locale = state.localeRegistrations[0];
  assert.equal(locale.ns, 'filesTab');
  assert.deepEqual(Object.keys(locale.dicts).sort(), ['en', 'zh']);
  assert.deepEqual(Object.keys(locale.dicts.en).sort(), Object.keys(locale.dicts.zh).sort());
  assert.deepEqual(Object.keys(locale.dicts.en).sort(), [
    'backfill.incomplete',
    'backfill.running',
    'download.label',
    'download.text',
    'download.unavailable',
    'empty.hint',
    'empty.title',
    'status.previewError',
  ]);
  assert.equal(locale.dicts.en['download.label'], 'Download {name}');
  assert.equal(locale.dicts.zh['download.label'], '下载 {name}');
  state.effects[1].cleanup();
  assert.deepEqual(state.disposed, ['slot-entry', 'slot-entry', 'locale:filesTab']);
});

test('T-U-10 module identity and loader contract', () => {
  const loaded = loadClient();
  assert.equal(loaded.id, '@rohanawhad/dsh-files-tab');
  assert.deepEqual(toHost(loaded.module.inject), ['slots', 'sessions', 'sidebarRight', 'locale']);
  assert.equal(typeof loaded.module.apply, 'function');
  for (const key of [
    'foldRows',
    'isPresentedData',
    'isPresentedFile',
    'fileAddressFor',
    'basename',
    'absolutePathFor',
    'downloadName',
    'fileMediaUrl',
    'downloadModel',
    'startBackfill',
    'nextBackfill',
    'attemptPreview',
    'attemptPage',
    'rowModels',
    'FilesView',
    'FilesViewBody',
    'PreviewDownloadAction',
  ]) {
    assert.equal(key in loaded.testing, true, `testing.${key} must exist`);
  }
  assert.equal(typeof loaded.testing.FilesView, 'function');
  assert.equal(typeof loaded.testing.FilesViewBody, 'function');
  assert.equal(typeof loaded.testing.PreviewDownloadAction, 'function');
});


test('T-U-21 manifest and registration wiring: two slots, five shipped inject rows, no third entry', () => {
  const pkg = JSON.parse(readProjectFile('package.json'));
  const inject = pkg.dsh.client.inject;
  const SHIPPED = [
    '@deepseek-ai/dsh-client-ui-conversation',
    '@deepseek-ai/dsh-api-session-controller',
    '@deepseek-ai/dsh-client-ui-sidebar-right',
    '@deepseek-ai/dsh-client-locale',
    '@deepseek-ai/dsh-client-ui-sidebar-documentpreview',
  ];
  // The document-preview row (the slot's declaring package) is named exactly once
  // and every entry is one of the pinned shipped client rows.
  assert.equal(inject.filter((entry) => entry === '@deepseek-ai/dsh-client-ui-sidebar-documentpreview').length, 1);
  for (const entry of inject) {
    assert.equal(SHIPPED.includes(entry), true, `${entry} must be a pinned shipped client row`);
    assert.match(entry, /^@deepseek-ai\/dsh-/);
  }
  assert.equal(pkg.dsh.client.external, undefined);
  assert.equal(new Set(inject).size, inject.length, 'no duplicate dsh.client.inject entry');

  // The recorded context shows exactly the two intended slot registrations and
  // no third entry anywhere (notably not the preview's other action slots).
  const loaded = loadClient({ document: createDocumentStub() });
  const { ctx, state } = createPluginContext({ binding: createBinding() });
  loaded.module.apply(ctx);
  assert.equal(state.registrations.length, 2);
  assert.deepEqual(state.registrations.map((entry) => entry.options.name).sort(), [
    'conversation.view',
    'sidebar.right.tab.document.actions',
  ]);
  assert.deepEqual(state.slotInjections, ['conversation.view', 'sidebar.right.tab.document.actions']);
  for (const options of state.registrations.map((entry) => entry.options)) {
    assert.notEqual(options.name, 'sidebar.right.tab.document.unpreviewable');
    assert.notEqual(options.name, 'sidebar.right.tab.files.actions');
  }

  // No cross-plugin value import: the plugin requires `react` and nothing else,
  // and declares no non-baseline external module.
  const client = readProjectFile('client.js');
  const requires = [...client.matchAll(/require\(\s*['"]([^'"]+)['"]\s*\)/g)].map((match) => match[1]);
  assert.deepEqual(requires, ['react']);
});
