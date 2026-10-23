import assert from 'node:assert/strict';
import { test } from 'node:test';

import { loadClient } from '../helpers/load-client.mjs';

const { testing } = loadClient();

const SID = 'session-f027af7b-ffb0-44d2-bde6-b407af1893ad';
const CWD = '/home/rohan/1_Projects/lightwell';
const PREFIX = `dsh-resource://file/session/${SID}/`;

test('T-U-05 address: relative, ./ prefixes, cwd-relative, outside, and encoding', () => {
  assert.equal(
    testing.fileAddressFor(SID, CWD, 'docs/research/RESEARCH_deepseek_harness.md'),
    `${PREFIX}docs/research/RESEARCH_deepseek_harness.md`,
  );
  assert.equal(testing.fileAddressFor(SID, CWD, './docs/a.md'), `${PREFIX}docs/a.md`);
  assert.equal(testing.fileAddressFor(SID, CWD, '././docs/a.md'), `${PREFIX}docs/a.md`);

  // Absolute path inside cwd is carried without the cwd prefix.
  assert.equal(testing.fileAddressFor(SID, CWD, `${CWD}/src/app.ts`), `${PREFIX}src/app.ts`);
  assert.equal(
    testing.fileAddressFor(SID, CWD, `${CWD.replace(/\//g, '\\')}\\src\\app.ts`),
    `${PREFIX}src/app.ts`,
  );

  // Absolute path equal to cwd is carried as the empty path.
  assert.equal(testing.fileAddressFor(SID, CWD, CWD), PREFIX);
  assert.equal(testing.fileAddressFor(SID, CWD, `${CWD}/`), PREFIX);
  assert.equal(testing.fileAddressFor(SID, `${CWD}/`, CWD), PREFIX);

  // Absolute path outside cwd keeps its absolute path inside the session address.
  assert.equal(testing.fileAddressFor(SID, CWD, '/tmp/term_evidence.png'), `${PREFIX}/tmp/term_evidence.png`);

  // Unknown cwd carries the absolute path in the session address.
  assert.equal(testing.fileAddressFor(SID, undefined, '/tmp/lw/sankey.svg'), `${PREFIX}/tmp/lw/sankey.svg`);
  assert.equal(testing.fileAddressFor(SID, undefined, '/tmp/lw/sankey.svg').startsWith(PREFIX), true);

  // Spaces, unicode, literal colons, and backslashes are encoded per segment.
  assert.equal(testing.fileAddressFor(SID, CWD, './src/a b/ü:x.md'), `${PREFIX}src/a%20b/%C3%BC:x.md`);
  assert.equal(testing.fileAddressFor(SID, CWD, 'src\\nested\\a b.md'), `${PREFIX}src/nested/a%20b.md`);
  assert.equal(testing.fileAddressFor(SID, CWD, 'C:\\work\\a b.md'), `${PREFIX}C:/work/a%20b.md`);

  // The session id keeps its own colon literal.
  assert.equal(
    testing.fileAddressFor('session-a:b', undefined, 'docs/x.md'),
    'dsh-resource://file/session/session-a:b/docs/x.md',
  );
});

test('T-U-07 basename: slash, backslash, bare name, and trailing separator', () => {
  assert.equal(testing.basename('/a/b.md'), 'b.md');
  assert.equal(testing.basename('a\\b.md'), 'b.md');
  assert.equal(testing.basename('name'), 'name');
  assert.equal(testing.basename('/a/b/'), '');
  assert.equal(testing.basename('a\\b\\'), '');
});
