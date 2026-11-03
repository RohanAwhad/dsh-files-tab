import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createDocumentStub } from '../helpers/document-stub.mjs';
import { eventWindow, presentedEntry } from '../helpers/events.mjs';
import { loadClient } from '../helpers/load-client.mjs';
import { childrenOf, findAll, textContent } from '../helpers/tree.mjs';

/** The three INT-004 copy keys, with the framework's `{name}` substitution. */
const COPY = {
  'download.label': 'Download {name}',
  'download.text': 'Download',
  'download.unavailable': "This file's location is unknown, so it cannot be downloaded.",
};

function t(key, vars) {
  const text = COPY[key];
  if (text === undefined) return key;
  return text.replace('{name}', vars?.name ?? '');
}

const BASE = 'http://127.0.0.1:9/';
const INTERACTIVE = new Set(['button', 'a', 'input', 'select', 'textarea']);

/** Every direct element child of a row `<li>`. */
function directChildren(rowNode) {
  return childrenOf(rowNode);
}

/** The row's single download anchor. */
function downloadAnchorOf(rowNode) {
  const anchors = findAll(rowNode, (node) => node.props?.['data-dsh-files-download'] !== undefined);
  assert.equal(anchors.length, 1, 'exactly one download control per row');
  return anchors[0];
}

/** The row's single activation button. */
function buttonOf(rowNode) {
  const buttons = findAll(rowNode, (node) => node.type === 'button');
  assert.equal(buttons.length, 1, 'exactly one activation button per row');
  return buttons[0];
}

/** No event handler of any kind is carried by the control (R-022). */
function assertNoHandlers(props) {
  const handlers = Object.keys(props).filter((key) => /^on[A-Z]/.test(key));
  assert.deepEqual(handlers, []);
}

test('T-U-19 row DOM: one sibling download anchor per row, ready and unresolved forms, late cwd', () => {
  const { testing } = loadClient();
  const rows = testing.foldRows(eventWindow([
    presentedEntry(20, [{ path: 'w8_forms/W-8BEN_RohanAwhad.pdf' }]),
    presentedEntry(10, [{ path: '/a/b/docs/x.pdf', description: 'absolute' }]),
  ]));
  const downloadOf = (row) => testing.downloadModel(BASE, undefined, row.path);
  const models = testing.rowModels(rows, null, downloadOf);

  const render = (nextModels) => testing.FilesViewBody({
    models: nextModels,
    empty: nextModels.empty,
    backfill: 'complete',
    onActivate: () => {},
    t,
  });
  const tree = render(models);
  const rowNodes = findAll(tree, (node) => node.props?.['data-dsh-files-row'] !== undefined);
  assert.equal(rowNodes.length, 2);

  // Row count, order and every declared coordinate are unchanged from the model.
  assert.deepEqual(rowNodes.map((node) => node.props['data-dsh-files-path']), [
    'w8_forms/W-8BEN_RohanAwhad.pdf',
    '/a/b/docs/x.pdf',
  ]);
  assert.deepEqual(rowNodes.map((node) => node.props['data-dsh-files-seq']), ['20', '10']);
  assert.deepEqual(rowNodes.map((node) => node.props['data-dsh-files-index']), ['0', '0']);

  for (const rowNode of rowNodes) {
    const children = directChildren(rowNode);
    assert.deepEqual(children.map((child) => child.type), ['button', 'a']);
    const button = children[0];
    const anchor = children[1];

    // The anchor is a sibling of the activation button, never nested either way.
    assert.equal(findAll(button, (node) => node === anchor).length, 0);
    assert.equal(findAll(anchor, (node) => node === button).length, 0);
    assert.equal(buttonOf(rowNode), button);
    assert.equal(downloadAnchorOf(rowNode), anchor);

    // The row has no other interactive element.
    const interactive = findAll(rowNode, (node) => INTERACTIVE.has(node.type));
    assert.deepEqual(interactive.map((node) => node.type).sort(), ['a', 'button']);

    // Both forms carry the same `Download <basename>` accessible name.
    assert.match(anchor.props['aria-label'], /^Download \S/);
    assertNoHandlers(anchor.props);
  }

  // Ready form: href + download (basename).
  const ready = rowNodes[1];
  const readyAnchor = downloadAnchorOf(ready);
  assert.equal(readyAnchor.props['data-dsh-files-download'], 'ready');
  assert.equal(readyAnchor.props.href, `${BASE}api/file?path=${encodeURIComponent('/a/b/docs/x.pdf')}`);
  assert.equal(new URL(readyAnchor.props.href).searchParams.get('path'), '/a/b/docs/x.pdf');
  assert.equal(readyAnchor.props.download, 'x.pdf');
  assert.equal(readyAnchor.props['aria-label'], 'Download x.pdf');
  assert.equal(readyAnchor.props['aria-disabled'], undefined);
  assert.equal(readyAnchor.props.title, undefined);
  assert.equal(textContent(readyAnchor), 'Download');

  // Unresolved form (unknown cwd): no href, no download, inert, same name.
  const unresolved = rowNodes[0];
  const unresolvedAnchor = downloadAnchorOf(unresolved);
  assert.equal(unresolvedAnchor.props['data-dsh-files-download'], 'unresolved');
  assert.equal('href' in unresolvedAnchor.props, false);
  assert.equal('download' in unresolvedAnchor.props, false);
  assert.equal(unresolvedAnchor.props['aria-disabled'], 'true');
  assert.equal(unresolvedAnchor.props.title, COPY['download.unavailable']);
  assert.equal(unresolvedAnchor.props['aria-label'], 'Download W-8BEN_RohanAwhad.pdf');
  assert.equal(textContent(unresolvedAnchor), 'Download');

  // No menu, action, or menu-role element exists anywhere in the tree.
  assert.equal(findAll(tree, (node) => node.props?.['data-dsh-files-menu'] !== undefined).length, 0);
  assert.equal(findAll(tree, (node) => node.props?.['data-dsh-files-action'] !== undefined).length, 0);
  assert.equal(findAll(tree, (node) => node.props?.role === 'menu' || node.props?.role === 'menuitem').length, 0);

  // Late cwd (SD-15/UC-14): the same rows re-modelled against a known workspace
  // root flip only that row's control from `unresolved` to `ready`.
  const lateModels = testing.rowModels(rows, null, (row) => testing.downloadModel(BASE, '/home/rohan/1_Projects', row.path));
  const lateTree = render(lateModels);
  const lateRows = findAll(lateTree, (node) => node.props?.['data-dsh-files-row'] !== undefined);
  assert.equal(lateRows.length, rowNodes.length);
  assert.deepEqual(
    lateRows.map((node) => [
      node.props['data-dsh-files-path'],
      node.props['data-dsh-files-seq'],
      node.props['data-dsh-files-index'],
    ]),
    rowNodes.map((node) => [
      node.props['data-dsh-files-path'],
      node.props['data-dsh-files-seq'],
      node.props['data-dsh-files-index'],
    ]),
  );

  const lateFirst = downloadAnchorOf(lateRows[0]);
  assert.equal(lateFirst.props['data-dsh-files-download'], 'ready');
  assert.equal(lateFirst.props.href, `${BASE}api/file?path=${encodeURIComponent('/home/rohan/1_Projects/w8_forms/W-8BEN_RohanAwhad.pdf')}`);
  assert.equal(new URL(lateFirst.props.href).searchParams.get('path'), '/home/rohan/1_Projects/w8_forms/W-8BEN_RohanAwhad.pdf');
  assert.equal(lateFirst.props.download, 'W-8BEN_RohanAwhad.pdf');
  assert.equal(lateFirst.props['aria-label'], 'Download W-8BEN_RohanAwhad.pdf');
  assert.equal('aria-disabled' in lateFirst.props, false);

  // The other row is untouched by the newly known cwd.
  const lateSecond = downloadAnchorOf(lateRows[1]);
  assert.equal(lateSecond.props['data-dsh-files-download'], 'ready');
  assert.equal(lateSecond.props.href, readyAnchor.props.href);
  assert.equal(lateSecond.props.download, readyAnchor.props.download);
  assert.equal(lateSecond.props['aria-label'], readyAnchor.props['aria-label']);

  // The stateful half reaches the same model through the reactive cwd source:
  // `useSessionList` selects `byId[sessionId].cwd` and feeds `downloadModel`
  // with `document.baseURI` (SD-15). Rendering with an empty session list keeps
  // the relative row unresolved; a later list resolves it in place.
  const viewDocument = createDocumentStub();
  const viewClient = loadClient({ document: viewDocument });
  const renderView = (byId) => viewClient.testing.FilesView({
    useEventWindow: (select) => select(eventWindow([
      presentedEntry(20, [{ path: 'w8_forms/W-8BEN_RohanAwhad.pdf' }]),
      presentedEntry(10, [{ path: '/a/b/docs/x.pdf' }]),
    ])),
    useSessionList: (select) => select({ byId }),
    useSession: (select) => select({ openState: 'open', hasMore: false }),
    sessionId: 'session-fixture',
    t,
    backfill: () => () => {},
    preview: () => 'ok',
  });

  const coldList = renderView({});
  assert.equal(coldList.type, viewClient.testing.FilesViewBody);
  assert.equal(coldList.props.models[0].download.state, 'unresolved');

  const liveList = renderView({ 'session-fixture': { cwd: '/home/rohan/1_Projects' } });
  assert.equal(liveList.props.models[0].download.state, 'ready');
  assert.equal(
    new URL(liveList.props.models[0].download.href).searchParams.get('path'),
    '/home/rohan/1_Projects/w8_forms/W-8BEN_RohanAwhad.pdf',
  );
  assert.equal(liveList.props.models[1].download.state, 'ready');
  assert.equal(
    new URL(liveList.props.models[1].download.href).searchParams.get('path'),
    '/a/b/docs/x.pdf',
  );
});

test('T-U-20 preview-header control: one anchor from the owner absolutePath, or nothing', () => {
  const document = createDocumentStub();
  const loaded = loadClient({ document });
  const Action = loaded.testing.PreviewDownloadAction;
  const controlOf = (element) => findAll(element, (node) => node.props?.['data-dsh-files-preview-download'] !== undefined);

  const ready = Action({ absolutePath: '/a/b/x.pdf', t });
  assert.equal(ready.type, 'a');
  assert.equal(ready.props['data-dsh-files-preview-download'], 'ready');
  assert.equal(ready.props.href, `${BASE}api/file?path=${encodeURIComponent('/a/b/x.pdf')}`);
  assert.equal(new URL(ready.props.href).searchParams.get('path'), '/a/b/x.pdf');
  assert.equal(ready.props.download, 'x.pdf');
  assert.equal(ready.props['aria-label'], 'Download x.pdf');
  assert.equal(textContent(ready), 'Download');
  assertNoHandlers(ready.props);
  assert.equal(controlOf(ready).length, 1, 'exactly one preview-header control');

  // The UNC path is declined by the shipped URL helper: the inert form.
  const unresolved = Action({ absolutePath: '\\\\srv\\share\\x.pdf', t });
  assert.equal(unresolved.type, 'a');
  assert.equal(unresolved.props['data-dsh-files-preview-download'], 'unresolved');
  assert.equal('href' in unresolved.props, false);
  assert.equal('download' in unresolved.props, false);
  assert.equal(unresolved.props['aria-disabled'], 'true');
  assert.equal(unresolved.props['aria-label'], 'Download x.pdf');
  assert.equal(unresolved.props.title, COPY['download.unavailable']);
  assert.equal(textContent(unresolved), 'Download');
  assertNoHandlers(unresolved.props);
  assert.equal(controlOf(unresolved).length, 1);

  // No path, no control: nothing is simulated outside the shipped header.
  assert.equal(Action({ absolutePath: undefined, t }), null);
  assert.equal(Action({ absolutePath: '', t }), null);
  assert.equal(Action({ t }), null);

  // The URL is read from `document.baseURI` at render time (§3.3 item 17).
  const prefixed = loadClient({ document: createDocumentStub({ baseURI: 'http://127.0.0.1:9/app/?token=t' }) });
  const deployed = prefixed.testing.PreviewDownloadAction({ absolutePath: '/a/b/x.pdf', t });
  assert.equal(deployed.props.href, `http://127.0.0.1:9/app/api/file?path=${encodeURIComponent('/a/b/x.pdf')}`);
});
