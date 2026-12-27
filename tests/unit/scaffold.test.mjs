import assert from 'node:assert/strict';
import { test } from 'node:test';

import { readProjectFile } from '../helpers/project.mjs';

test('T-U-11 scaffold: package manifest, inert host row, patch, and client contract', () => {
  const pkg = JSON.parse(readProjectFile('package.json'));
  assert.equal(pkg.name, '@rohanawhad/dsh-files-tab');
  assert.equal(pkg.version, '1.0.0');
  assert.equal(pkg.license, 'MIT');
  assert.equal(pkg.engines.dsh, '^0.3.0-rc.5');
  assert.equal(pkg.type, 'module');
  assert.equal(pkg.description, 'Files tab listing files presented in the viewed session.');
  assert.deepEqual(pkg.exports, {
    '.': './index.js',
    './client': './client.js',
    './locale/*.json': './locale/*.json',
    './icon': './icon.svg',
  });
  assert.deepEqual(pkg.dsh, {
    bundle: { patch: './cordis.patch.yml' },
    client: {
      platform: 'web',
      immediately: true,
      inject: [
        '@deepseek-ai/dsh-client-ui-conversation',
        '@deepseek-ai/dsh-api-session-controller',
        '@deepseek-ai/dsh-client-ui-sidebar-right',
        '@deepseek-ai/dsh-client-locale',
        '@deepseek-ai/dsh-client-ui-sidebar-documentpreview',
      ],
    },
  });
  assert.equal(pkg.workspaces, undefined);
  assert.equal(pkg.dependencies, undefined);
  assert.equal(pkg.devDependencies, undefined);
  assert.deepEqual(pkg.scripts, { test: 'node --test --test-concurrency=1 tests/unit/*.test.mjs' });
  assert.equal(JSON.stringify(pkg).includes('.hai'), false);

  const index = readProjectFile('index.js').replace(/\/\*[\s\S]*?\*\//g, '').trim();
  assert.equal(index, 'export function apply() {}');

  const patch = readProjectFile('cordis.patch.yml');
  const meaningful = patch
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '' && !line.startsWith('#'));
  assert.deepEqual(meaningful, [
    '- insert:',
    '- id: files-tab',
    "name: '@rohanawhad/dsh-files-tab'",
  ]);

  const client = readProjectFile('client.js');
  const requires = [...client.matchAll(/require\(\s*['"]([^'"]+)['"]\s*\)/g)].map((match) => match[1]);
  assert.deepEqual(requires, ['react']);
  assert.doesNotMatch(client, /^[ \t]*(?:import|export)\b/m);
  assert.match(client, /window\.__ModuleLoader__\.load/);
  assert.match(client, /data-dsh-files-row/);
  for (const forbidden of [
    '.hai',
    'api/present',
    '/api/',
    'PRESENT_',
    'data-dsh-files-menu',
    'data-dsh-files-action',
    'role="menu"',
    'role="menuitem"',
    'chevron',
    'loadHost',
    'openNative',
  ]) {
    assert.equal(client.includes(forbidden), false, `client.js must not contain ${JSON.stringify(forbidden)}`);
  }

  // INT-004 (R-019): the one route string is the relative specifier the shipped
  // helper uses, resolved against the page base URI — never an absolute path.
  assert.equal(client.includes('api/file?path='), true);
  assert.equal(client.includes('/api/'), false);
  const apiPaths = [...new Set([...client.matchAll(/api\/[A-Za-z._-]+/g)].map((match) => match[0]))];
  assert.deepEqual(apiPaths, ['api/file']);
  assert.equal(client.includes('data-dsh-files-download'), true);
  assert.equal(client.includes('data-dsh-files-preview-download'), true);
});

test('T-U-12 read-only static scan: no browser storage keys and no HTTP', () => {
  const client = readProjectFile('client.js');
  for (const forbidden of [
    'localStorage',
    'sessionStorage',
    'indexedDB',
    'document.cookie',
    'fetch(',
    'XMLHttpRequest',
    'sendBeacon',
    'EventSource',
  ]) {
    assert.equal(client.includes(forbidden), false, `client.js must not contain ${JSON.stringify(forbidden)}`);
  }
  assert.equal(/new\s+WebSocket/.test(client), false);
});
