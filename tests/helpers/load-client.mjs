import vm from 'node:vm';

import { CLIENT_SOURCE } from './project.mjs';
import { createReactStub } from './react-stub.mjs';

/**
 * Load `client.js` from source as a classic script with a stubbed module loader,
 * then materialize the captured factory to reach its `testing` seam (SD-05).
 * @param options - optional `document` stub and custom sandbox `console`.
 * @returns the loader id, the materialized module, and its testing seam.
 */
export function loadClient(options = {}) {
  const captured = [];
  const sandbox = {
    window: {
      __ModuleLoader__: {
        load(config) {
          captured.push(config);
        },
      },
    },
    console: options.console ?? console,
    // The plugin builds the media URL with the browser's `URL`; a fresh vm
    // context has no web globals, so the host one stands in for the page's.
    URL,
  };
  if (options.document !== undefined) sandbox.document = options.document;
  vm.createContext(sandbox);
  vm.runInContext(CLIENT_SOURCE, sandbox, { filename: 'client.js' });
  if (captured.length !== 1) {
    throw new Error(`expected exactly one window.__ModuleLoader__.load call, got ${captured.length}`);
  }
  const registration = captured[0];
  const React = options.react ?? createReactStub();
  const module = registration.factory((name) => {
    if (name !== 'react') throw new Error(`unexpected require(${JSON.stringify(name)})`);
    return React;
  });
  return { id: registration.id, module, testing: module.testing, React };
}
