import { createReactStub } from './react-stub.mjs';
import { createDocumentStub } from './document-stub.mjs';
import { loadClient } from './load-client.mjs';

/** One deferred promise plus its settle functions. */
export function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

/** Let pending promise continuations run without timers. */
export async function flush(times = 6) {
  for (let i = 0; i < times; i += 1) {
    await new Promise((resolve) => setImmediate(resolve));
  }
}

/**
 * A live session binding stub with mutable snapshot and window.
 * @returns the binding plus setters used between paging steps.
 */
export function createBinding({ window, snapshot, loadOlder }) {
  let currentWindow = window;
  let currentSnapshot = snapshot;
  return {
    binding: {
      session: {
        getSnapshot: () => currentSnapshot,
        loadOlder,
      },
      eventSource: {
        getSnapshot: () => currentWindow,
        subscribe: () => () => {},
      },
    },
    setWindow(next) {
      currentWindow = next;
    },
    setSnapshot(next) {
      currentSnapshot = next;
    },
    getWindow: () => currentWindow,
    getSnapshot: () => currentSnapshot,
  };
}

/**
 * A context stub that records the plugin's registrations and disposers.
 * @returns the context and its observation state.
 */
export function createPluginContext({ binding, sessionsById = {} } = {}) {
  const state = {
    effects: [],
    localeRegistrations: [],
    slotInjections: [],
    injections: [],
    registrations: [],
    opened: [],
    bindings: [],
    disposed: [],
  };
  const disposer = (label) => () => {
    state.disposed.push(label);
  };
  const ctx = {
    effect(callback, label) {
      const cleanup = callback();
      state.effects.push({ label, cleanup });
      return disposer(label);
    },
    locale: {
      register(ns, dicts) {
        state.localeRegistrations.push({ ns, dicts });
        return disposer(`locale:${ns}`);
      },
    },
    slots: {
      inject(key, callback) {
        state.slotInjections.push(key);
        const injection = callback();
        state.injections.push(injection);
        return injection;
      },
      register(options, component) {
        state.registrations.push({ options, component });
        return disposer('slot-entry');
      },
    },
    sessions: {
      binding(sessionId) {
        state.bindings.push(sessionId);
        return binding;
      },
      list: {
        getSnapshot: () => ({ byId: sessionsById }),
        subscribe: () => () => {},
      },
    },
    sidebarRight: {
      openResource(address) {
        state.opened.push(address);
      },
    },
  };
  return { ctx, state };
}

/**
 * Load the module and run its `apply` against a recording context, then return
 * the registered per-session inject face (the runtime path the view uses).
 * The plugin registers two slot entries since INT-004; the face belongs to the
 * `conversation.view` entry — the second entry declares no inject face.
 */
export function loadRegisteredFace({ binding, sessionsById = {} } = {}) {
  const document = createDocumentStub();
  const loaded = loadClient({ document });
  const { ctx, state } = createPluginContext({ binding, sessionsById });
  loaded.module.apply(ctx);
  if (state.registrations.length !== 2) {
    throw new Error(`expected two slot registrations, got ${state.registrations.length}`);
  }
  const options = state.registrations.find((entry) => entry.options.name === 'conversation.view')?.options;
  if (options === undefined) throw new Error('no conversation.view registration');
  return { loaded, state, document, options, face: options.inject('session-fixture') };
}

/** A React stub re-export for tests that also materialize components. */
export { createReactStub };
