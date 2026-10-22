import assert from 'node:assert/strict';
import { test } from 'node:test';

import { eventWindow, presentedEntry } from '../helpers/events.mjs';
import { createBinding, flush, loadRegisteredFace } from '../helpers/harness.mjs';
import { loadClient } from '../helpers/load-client.mjs';

const { testing } = loadClient();

const measure = (openState, hasMore, count, firstSeq) => ({ openState, hasMore, count, firstSeq });

test('T-U-08 backfill decisions gate start and completion on the open session', () => {
  const { startBackfill, nextBackfill } = testing;

  for (const openState of ['cold', 'loading']) {
    for (const hasMore of [true, false]) {
      assert.equal(startBackfill({ openState, hasMore, started: false }), 'wait');
      assert.notEqual(startBackfill({ openState, hasMore, started: false }), 'complete');
    }
  }
  assert.equal(startBackfill({ openState: 'open', hasMore: true, started: false }), 'page');
  assert.equal(startBackfill({ openState: 'open', hasMore: false, started: false }), 'complete');
  assert.equal(startBackfill({ openState: 'error', hasMore: true, started: false }), 'incomplete');
  assert.equal(startBackfill({ openState: 'error', hasMore: false, started: false }), 'incomplete');

  const before = measure('open', true, 10, 100);
  const grown = measure('open', true, 20, 50);
  assert.equal(nextBackfill({ before, after: grown, pageResult: 'ok' }), 'continue');
  assert.equal(nextBackfill({ before, after: measure('open', true, 10, 40), pageResult: 'ok' }), 'continue');
  assert.equal(nextBackfill({ before, after: measure('open', false, 20, 50), pageResult: 'ok' }), 'complete');
  assert.equal(nextBackfill({ before, after: before, pageResult: 'ok' }), 'incomplete');
  assert.equal(nextBackfill({ before, after: grown, pageResult: 'error' }), 'incomplete');
  for (const openState of ['cold', 'loading', 'error']) {
    assert.equal(nextBackfill({ before, after: measure(openState, false, 0, undefined), pageResult: 'ok' }), 'incomplete');
    assert.equal(nextBackfill({ before, after: measure(openState, true, 20, 50), pageResult: 'ok' }), 'incomplete');
  }
});

test('T-U-15 once-per-activation guard holds through snapshot republication', async () => {
  const { startBackfill } = testing;
  for (const openState of ['cold', 'loading', 'open', 'error']) {
    for (const hasMore of [true, false]) {
      assert.equal(startBackfill({ openState, hasMore, started: true }), 'wait');
    }
  }

  const resolvers = [];
  let loadOlderCalls = 0;
  const scene = createBinding({
    window: eventWindow([presentedEntry(500, [{ path: 'old.md', description: 'old' }])], true),
    snapshot: { openState: 'open', hasMore: true },
    loadOlder() {
      loadOlderCalls += 1;
      return new Promise((resolve) => {
        resolvers.push(resolve);
      });
    },
  });
  const { face } = loadRegisteredFace({ binding: scene.binding });
  const started = { current: false };
  const cancelRef = { current: null };
  let cancelCalls = 0;
  let backfillCalls = 0;
  const states = [];
  let state = 'running';

  const report = (next) => {
    state = next;
    states.push(next);
  };

  // Emulate the wrapper's decision effect: it re-evaluates the pure decision on
  // every mount/snapshot change and calls the injected loop only on `page`.
  const evaluate = () => {
    if (state === 'complete' || state === 'incomplete') return;
    const snapshot = scene.getSnapshot();
    const decision = startBackfill({ openState: snapshot.openState, hasMore: snapshot.hasMore, started: started.current });
    if (decision === 'wait') {
      state = 'running';
      return;
    }
    if (decision === 'incomplete' || decision === 'complete') {
      report(decision);
      return;
    }
    backfillCalls += 1;
    const cancel = face.backfill({ started, onState: report });
    cancelRef.current = () => {
      cancelCalls += 1;
      cancel();
    };
  };

  evaluate();
  assert.equal(started.current, true);
  assert.equal(loadOlderCalls, 1);
  assert.notEqual(cancelRef.current, null);

  // Three republications while the first page promise is unresolved.
  for (let i = 0; i < 3; i += 1) {
    scene.setSnapshot({ openState: 'open', hasMore: true, revision: i + 1 });
    evaluate();
    await flush(1);
  }
  assert.equal(backfillCalls, 1, 'exactly one backfill loop');
  assert.equal(loadOlderCalls, 1, 'no duplicate page request');
  assert.equal(cancelCalls, 0, 'republication must not cancel the running loop');
  assert.equal(state, 'running');
  assert.deepEqual(states, [], 'no spurious terminal status');

  // One real page with growth and more history: the same loop continues once.
  scene.setWindow(eventWindow([
    presentedEntry(400, [{ path: 'older.md' }]),
    presentedEntry(500, [{ path: 'old.md' }]),
  ], true));
  resolvers.shift()();
  await flush();
  assert.equal(loadOlderCalls, 2);

  // The final page exhausts history: exactly one `complete`.
  scene.setWindow(eventWindow([
    presentedEntry(100, [{ path: 'oldest.md' }]),
    presentedEntry(400, [{ path: 'older.md' }]),
    presentedEntry(500, [{ path: 'old.md' }]),
  ], false));
  scene.setSnapshot({ openState: 'open', hasMore: false });
  resolvers.shift()();
  await flush();
  assert.deepEqual(states, ['complete']);
  assert.equal(state, 'complete');
});

test('T-U-17 unmount cancels paging and a fresh activation starts a new loop', async () => {
  const resolvers = [];
  let loadOlderCalls = 0;
  const scene = createBinding({
    window: eventWindow([presentedEntry(900, [{ path: 'new.md' }])], true),
    snapshot: { openState: 'open', hasMore: true },
    loadOlder() {
      loadOlderCalls += 1;
      return new Promise((resolve) => {
        resolvers.push(resolve);
      });
    },
  });
  const { face } = loadRegisteredFace({ binding: scene.binding });

  // First activation: starts paging, then unmounts (mount-scoped cancel).
  const firstStarted = { current: false };
  const firstStates = [];
  const cancel = face.backfill({ started: firstStarted, onState: (state) => firstStates.push(state) });
  assert.equal(firstStarted.current, true);
  assert.equal(loadOlderCalls, 1);
  cancel();
  scene.setWindow(eventWindow([
    presentedEntry(800, [{ path: 'older.md' }]),
    presentedEntry(900, [{ path: 'new.md' }]),
  ], false));
  scene.setSnapshot({ openState: 'open', hasMore: false });
  resolvers.shift()();
  await flush();
  assert.equal(loadOlderCalls, 1, 'no further page request after cancel');
  assert.deepEqual(firstStates, [], 'no late state write after cancel');

  // Fresh activation (new ref) with the same cached face starts a new loop.
  const secondStarted = { current: false };
  const secondStates = [];
  face.backfill({ started: secondStarted, onState: (state) => secondStates.push(state) });
  assert.equal(secondStarted.current, true);
  assert.equal(loadOlderCalls, 2);
  resolvers.shift()();
  await flush();
  assert.deepEqual(secondStates, ['complete']);
});
