import assert from 'node:assert/strict';
import { test } from 'node:test';

import { eventWindow } from '../helpers/events.mjs';
import { createDocumentStub } from '../helpers/document-stub.mjs';
import { toHost } from '../helpers/host.mjs';
import { createPluginContext } from '../helpers/harness.mjs';
import { loadClient } from '../helpers/load-client.mjs';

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

test('T-U-09 registration contract: one conversation.view entry and one inject face', () => {
  const document = createDocumentStub();
  const loaded = loadClient({ document });
  const binding = createBinding();
  const { ctx, state } = createPluginContext({ binding });
  loaded.module.apply(ctx);

  assert.deepEqual(state.slotInjections, ['conversation.view']);
  assert.equal(state.registrations.length, 1);
  const { options, component } = state.registrations[0];
  assert.equal(options.name, 'conversation.view');
  assert.equal(options.id, 'files');
  assert.equal(options.order, 5);
  assert.equal(options.label, 'Files');
  assert.equal(options.locale, 'filesTab');
  assert.equal(component, loaded.testing.FilesView);
  assert.equal(typeof options.inject, 'function');

  const face = options.inject(SESSION_ID);
  assert.deepEqual(Object.keys(face).sort(), ['backfill', 'hooks', 'preview']);
  assert.equal('loadHost' in face, false);
  assert.equal('openNative' in face, false);
  assert.equal(typeof face.hooks.eventWindow.getSnapshot, 'function');
  assert.equal(typeof face.hooks.eventWindow.subscribe, 'function');
  assert.equal(face.hooks.eventWindow.getSnapshot(), binding.eventSource.getSnapshot());
  assert.equal(typeof face.backfill, 'function');
  assert.equal(typeof face.preview, 'function');

  const cancel = face.backfill({ started: { current: false }, onState: () => {} });
  assert.equal(typeof cancel, 'function');
  assert.equal(face.preview('docs/a.md'), 'ok');
  assert.deepEqual(state.opened, ['dsh-resource://file/session/session-fixture/docs/a.md']);

  // Style and locale effects own real disposers.
  assert.equal(state.effects.length, 2);
  assert.equal(state.effects[0].label, 'files-tab: styles');
  assert.equal(state.effects[1].label, 'files-tab: dictionaries');
  assert.equal(document.head.children.length, 1);
  assert.equal(document.head.children[0].dataset.plugin, '@local/dsh-files-tab');
  state.effects[0].cleanup();
  assert.equal(document.head.children.length, 0);

  assert.equal(state.localeRegistrations.length, 1);
  const locale = state.localeRegistrations[0];
  assert.equal(locale.ns, 'filesTab');
  assert.deepEqual(Object.keys(locale.dicts).sort(), ['en', 'zh']);
  assert.deepEqual(Object.keys(locale.dicts.en).sort(), Object.keys(locale.dicts.zh).sort());
  assert.deepEqual(Object.keys(locale.dicts.en).sort(), [
    'backfill.incomplete',
    'backfill.running',
    'empty.hint',
    'empty.title',
    'status.previewError',
  ]);
  state.effects[1].cleanup();
  assert.deepEqual(state.disposed, ['locale:filesTab']);
});

test('T-U-10 module identity and loader contract', () => {
  const loaded = loadClient();
  assert.equal(loaded.id, '@local/dsh-files-tab');
  assert.deepEqual(toHost(loaded.module.inject), ['slots', 'sessions', 'sidebarRight', 'locale']);
  assert.equal(typeof loaded.module.apply, 'function');
  for (const key of [
    'foldRows',
    'isPresentedData',
    'isPresentedFile',
    'fileAddressFor',
    'basename',
    'startBackfill',
    'nextBackfill',
    'attemptPreview',
    'attemptPage',
    'rowModels',
    'FilesView',
    'FilesViewBody',
  ]) {
    assert.equal(key in loaded.testing, true, `testing.${key} must exist`);
  }
  assert.equal(typeof loaded.testing.FilesView, 'function');
  assert.equal(typeof loaded.testing.FilesViewBody, 'function');
});
