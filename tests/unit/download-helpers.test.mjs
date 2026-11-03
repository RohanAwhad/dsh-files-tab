import assert from 'node:assert/strict';
import { test } from 'node:test';

import { toHost } from '../helpers/host.mjs';
import { loadClient } from '../helpers/load-client.mjs';

const { testing } = loadClient();

const BASE = 'http://127.0.0.1:9/?token=t';
const PAGE = 'http://127.0.0.1:9/';
const ABS = '/a/b c.pdf';

test('T-U-18 download helpers: path resolution, URL, name, and the model matrix', () => {
  const { absolutePathFor, downloadName, fileMediaUrl, downloadModel } = testing;

  // absolutePathFor (§4.2 rules 1–5, R-020).
  assert.equal(
    absolutePathFor('/home/rohan/1_Projects', 'w8_forms/W-8BEN_RohanAwhad.pdf'),
    '/home/rohan/1_Projects/w8_forms/W-8BEN_RohanAwhad.pdf',
  );
  assert.equal(absolutePathFor('/a/b', './docs/x.pdf'), '/a/b/docs/x.pdf');
  assert.equal(absolutePathFor('/a/b', '././docs/x.pdf'), '/a/b/docs/x.pdf');
  assert.equal(absolutePathFor('/a/b', '/a/b/docs/x.pdf'), '/a/b/docs/x.pdf');
  assert.equal(absolutePathFor('/a/b', '/tmp/other/x.pdf'), '/tmp/other/x.pdf');
  assert.equal(absolutePathFor('/a/b', 'C:\\work\\x.pdf'), 'C:/work/x.pdf');
  assert.equal(absolutePathFor('/a/b', 'C:/work/x.pdf'), 'C:/work/x.pdf');
  assert.equal(absolutePathFor('/a/b', 'docs\\x.pdf'), '/a/b/docs/x.pdf');
  assert.equal(absolutePathFor('/a/b/', 'docs/x.pdf'), '/a/b/docs/x.pdf');
  assert.equal(absolutePathFor('/', 'p'), '/p');
  assert.equal(absolutePathFor(undefined, 'docs/x.pdf'), undefined);
  assert.equal(absolutePathFor('', 'docs/x.pdf'), undefined);
  assert.equal(absolutePathFor('/a/b', '\\\\srv\\share\\x.pdf'), '//srv/share/x.pdf');

  // The one normative trailing-separator policy: separators at the end of the
  // declared string are not part of the resolved path (§4.2 rule 1).
  assert.equal(absolutePathFor('/a/b', 'docs/'), '/a/b/docs');
  assert.equal(absolutePathFor('/a/b', 'docs\\'), '/a/b/docs');
  assert.equal(absolutePathFor('/a/b', '/a/b/docs/'), '/a/b/docs');
  for (const empty of ['/', './', '///']) {
    assert.equal(absolutePathFor('/a/b', empty), undefined, `${JSON.stringify(empty)} names no file`);
    assert.equal(absolutePathFor(undefined, empty), undefined);
  }

  // downloadName (R-019): final non-empty segment, trailing separators ignored.
  assert.equal(downloadName('/a/b.pdf'), 'b.pdf');
  assert.equal(downloadName('/a/.pdf'), '.pdf');
  assert.equal(downloadName('/a/README'), 'README');
  assert.equal(downloadName('/a/docs/'), 'docs');
  assert.equal(downloadName('/a/docs\\'), 'docs');
  assert.equal(downloadName('C:/work/x.pdf'), 'x.pdf');
  assert.equal(downloadName('name'), 'name');

  // fileMediaUrl: the shipped helper's semantics, copied (R-019).
  assert.equal(
    fileMediaUrl(BASE, ABS),
    'http://127.0.0.1:9/api/file?path=%2Fa%2Fb%20c.pdf',
  );
  assert.equal(fileMediaUrl(BASE, ABS), `${PAGE}api/file?path=${encodeURIComponent(ABS)}`);
  // The query value is full `encodeURIComponent` output, not the address
  // helper's keep-`:`-literal rule.
  assert.equal(
    fileMediaUrl(BASE, '/a/b:c.pdf'),
    'http://127.0.0.1:9/api/file?path=%2Fa%2Fb%3Ac.pdf',
  );
  assert.equal(new URL(fileMediaUrl(BASE, ABS)).searchParams.get('path'), ABS);
  assert.equal(fileMediaUrl(BASE, 'docs/x.pdf'), undefined);
  assert.equal(fileMediaUrl(BASE, '//srv/share/x.pdf'), undefined);
  assert.equal(fileMediaUrl(BASE, '/a/b\u0001.pdf'), undefined);
  assert.equal(fileMediaUrl('ftp://x/', ABS), undefined);
  assert.equal(fileMediaUrl('dsh-app://app/', ABS), 'dsh-app://app/api/file?path=%2Fa%2Fb%20c.pdf');

  // downloadModel: the §4.2 example table, row by row.
  const model = (cwd, path) => toHost(downloadModel(BASE, cwd, path));

  const joined = model('/home/rohan/1_Projects', 'w8_forms/W-8BEN_RohanAwhad.pdf');
  assert.deepEqual(Object.keys(joined).sort(), ['href', 'name', 'state']);
  assert.equal(joined.state, 'ready');
  assert.equal(joined.name, 'W-8BEN_RohanAwhad.pdf');
  assert.equal(
    new URL(joined.href).searchParams.get('path'),
    '/home/rohan/1_Projects/w8_forms/W-8BEN_RohanAwhad.pdf',
  );

  const dotRelative = model('/a/b', './docs/x.pdf');
  assert.equal(dotRelative.state, 'ready');
  assert.equal(dotRelative.name, 'x.pdf');
  assert.equal(new URL(dotRelative.href).searchParams.get('path'), '/a/b/docs/x.pdf');

  const inside = model('/a/b', '/a/b/docs/x.pdf');
  assert.equal(inside.state, 'ready');
  assert.equal(new URL(inside.href).searchParams.get('path'), '/a/b/docs/x.pdf');

  const outside = model('/a/b', '/tmp/other/x.pdf');
  assert.equal(outside.state, 'ready');
  assert.equal(new URL(outside.href).searchParams.get('path'), '/tmp/other/x.pdf');

  const backslash = model('/a/b', 'docs\\x.pdf');
  assert.equal(backslash.state, 'ready');
  assert.equal(new URL(backslash.href).searchParams.get('path'), '/a/b/docs/x.pdf');

  assert.deepEqual(model(undefined, 'docs/x.pdf'), { state: 'unresolved' });
  assert.deepEqual(model('', 'docs/x.pdf'), { state: 'unresolved' });
  assert.deepEqual(model('/a/b', '\\\\srv\\share\\x.pdf'), { state: 'unresolved' });

  // Trailing separator on a declared directory name: ready, name `docs`.
  const trailing = model('/a/b', 'docs/');
  assert.equal(trailing.state, 'ready');
  assert.equal(trailing.name, 'docs');
  assert.equal(new URL(trailing.href).searchParams.get('path'), '/a/b/docs');
});
