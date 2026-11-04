# M1 build evidence — INT-004 download (client surface) — `hai-build-loop`

> Revised after independent M1 review (findings M1-01, M1-02 fixed; M1-03 carried) — 2026-11-03

Builder: BUILDER agent for milestone **M1** of the build loop.
Spec: `spec.md` v6, sha256 `b3f4d1129386205ffc490971b243ad85dc5174a329c68f502606570b0f98d467` (3792 lines) — ACCEPTED.
Authority: `.hai/state.yaml`, sha256 `a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969` (560 lines) — never edited.

| Fact | Value |
| --- | --- |
| source_root (read-only) | `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab` |
| worktree_root / project root | `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download` |
| branch | `hai/INT-004-download` |
| base_commit | `7aec6aebaeebbf8c84b0b44cc63cc2175647c8bb` |
| HEAD (unchanged; no commits made) | `9377c5987d28cb5bd383e808f2f0d70fdde1af9d` |
| session_id | `session-82ba3226-40de-490f-907b-ad28fd4ed013` |

```text
$ python3 /home/rohan/.dsh/skills/hai-build-loop/scripts/worktree.py verify --worktree-root <worktree_root>
{ "source_changes": [], ... }   exit 0
```

M1 scope touched exactly the permitted paths: `client.js`, `package.json`,
`tests/helpers/**`, `tests/unit/**`, and this file. `index.js`,
`cordis.patch.yml`, `integration/**`, `spec.md`, `.hai/**`, `devlogs.md` and
`README` are untouched. Nothing was committed or pushed; no server, Playwright,
`dsh`, npm or profile command was run.

The ` M .hai/state.yaml` entry in `git status` is the **pre-existing** INT-004
checkpoint delta that is input authority (spec §2.1/§3.1): its sha256 still equals
the pinned `a1b0f0c2…`, so `.hai` was neither edited nor re-written.

---

## 1. Files changed

| Path | Change | Δ |
| --- | --- | --- |
| `client.js` | INT-004 implementation (helpers, row anchor, preview control, second slot, locale, CSS, `hooks.sessionList`, `testing` seam) | 632 lines (was 481) |
| `package.json` | fifth `dsh.client.inject` row `@deepseek-ai/dsh-client-ui-sidebar-documentpreview`; nothing else | +1 line |
| `tests/helpers/document-stub.mjs` | `createDocumentStub({ baseURI })`, default `http://127.0.0.1:9/` (both download components read `document.baseURI`) | +3 |
| `tests/helpers/load-client.mjs` | sandbox supplies `URL` (a fresh `vm` context has no web globals; the plugin resolves the media URL with the browser's `URL`) | +3 |
| `tests/helpers/harness.mjs` | `loadRegisteredFace` accepts/returns **two** registrations, face from the `conversation.view` entry; `slots.inject` records each entry's disposer (`state.injections`); `sessions.list` stub is a snapshot with `getSnapshot` + `subscribe` | +19 |
| `tests/unit/boundaries.test.mjs` | T-U-13/T-U-16 pass the required third `rowModels(..., downloadOf)` argument; T-U-13 asserts every row's `download` equals `downloadOf(row)` | +13 |
| `tests/unit/fold.test.mjs` | T-U-04 passes `downloadOf` (assertions unchanged, plus the row's download model) | +6 |
| `tests/unit/registration.test.mjs` | T-U-09 amended to two registrations/two injections/second entry/hooks key set/disposers/download copy; T-U-10 extended with the five new `testing` keys; **T-U-21 added** | +110 |
| `tests/unit/scaffold.test.mjs` | T-U-11 five-entry inject list + the single relative `api/file?path=` route string (no `/api/`, no other `api/` path); T-U-12 extended with `sendBeacon`/`WebSocket`/`EventSource` | +21 |
| `tests/unit/download-helpers.test.mjs` | **new** — T-U-18 download helper matrix | 110 |
| `tests/unit/download-dom.test.mjs` | **new** — T-U-19 row DOM, T-U-20 preview-header control | 236 |

---

## 2. How each requirement is implemented

Line references are to the delivered `client.js` (632 lines).

| R | Implementation |
| --- | --- |
| **R-017** (one row control, sibling anchor, both forms, same name) | `downloadAnchor` (`:295`) renders the single native `<a>`; `FilesViewBody` emits it as the **second direct child** of the row `<li>`, after the activation `<button>` (`:459`) — two siblings, no nesting, no `onClick`, no `stopPropagation`, no portal. Ready: `href` + `download=<basename>`; unresolved: no `href`, no `download`, `aria-disabled="true"`, `title` = `download.unavailable`. Both forms carry `aria-label` = `t('download.label', { name })` (`:299`), i.e. `Download <basename>`, and the inert form keeps the declared basename (`downloadLabelName`, `:281`). The visible text is `download.text`. |
| **R-018** (one preview-header control) | One `ctx.slots.inject('sidebar.right.tab.document.actions', …)` + `ctx.slots.register({ name, id: 'download', order: 10, locale: 'filesTab' }, PreviewDownloadAction)` (`:595–605`); no `inject` face. `PreviewDownloadAction` (`:487`) returns `null` for a missing/empty `absolutePath` and otherwise exactly one anchor with `data-dsh-files-preview-download` and class `dsh-files-download--preview`; it reads only its prop, `t`, and `document.baseURI`. |
| **R-019** (media URL + anchor name) | `fileMediaUrl` (`:258`) is the shipped helper's verbatim semantics (`http(s)`/`dsh-app://app/` base, absolute non-UNC non-control path) returning `new URL(`api/file?path=${encodeURIComponent(absolutePath)}`, base).href` — a **relative** specifier, never `/api/…`. `downloadName` (`:244`) is the final non-empty segment with trailing `/`/`\` ignored. No `node:path`, no cross-plugin import, no other route/scheme. |
| **R-020** (absolute-path resolution) | `absolutePathFor` (`:229`) implements §4.2 rules 1–5 in order: `\`→`/`, strip leading `./` runs, strip trailing separators, empty-after-normalize → `undefined`, absolute (POSIX / Windows drive / UNC) unchanged, unknown-or-empty `cwd` → `undefined`, else join one `/`. `downloadModel` (`:271`) maps any `undefined` to `{ state: 'unresolved' }`; nothing stats/probes/fetches. Reactivity: `FilesView` consumes `useSessionList((state) => state.byId[sessionId]?.cwd)` (`:509`) and passes it to `downloadModel` at render (`:539`); the injected face exposes `hooks.sessionList = ctx.sessions.list` (`:557`) — the shipped snapshot store, no cwd copy on the cached face. |
| **R-021** (anchor-only network surface) | No `fetch`/`XMLHttpRequest`/`sendBeacon`/`WebSocket`/`EventSource`, no prefetch, no probe; the anchors carry no handler, so the browser's own GET is the whole effect. Verified statically by T-U-11/T-U-12 and G-1 (`no HTTP`). |
| **R-022** (no state change) | The control is a plain anchor with no handler; `downloadAnchor` sets only `className`, the surface attribute, `aria-label`, and (ready) `href`/`download` or (unresolved) `aria-disabled`/`title`. No state setter is reachable from it; T-U-19/T-U-20 assert no `on[A-Z]*` prop on either surface. |
| **R-023** (no recovery / no error UI) | The only failure surface is `{ state: 'unresolved' }`; no retry, no fallback route, no Blob, no banner, and **no new `try`/`catch`** — `client.js` still contains exactly the two INS-001 boundaries (`attemptPreview`, `attemptPage`), asserted by T-U-13 (`/\bcatch\s*[({]/g` → 2). |
| **R-024** (PDF is generic) | No extension inspection anywhere: the path goes `absolutePathFor` → `fileMediaUrl`/`downloadName`; no suffix branch, no renderer choice. |
| **INT-001 non-regression** | Fold, ordering/description rules, validators, address helper, backfill decisions + loop ownership, preview error surface, scope, live window updates, tab identity (`id 'files'`, `order 5`, `label 'Files'`), inert Host row and one `conversation.view` registration are unchanged; every INT-001 test still passes. |
| **§6.6 DOM/copy** | Row: `<li data-dsh-files-row data-dsh-files-path data-dsh-files-seq data-dsh-files-index>` > exactly one `button` + exactly one `a[data-dsh-files-download]`, no menu/action/role elements. Preview: `a[data-dsh-files-preview-download]` outside `[data-dsh-files-tab]`. Locale `filesTab` gains `download.label` (`Download {name}` / `下载 {name}`), `download.text` (`Download` / `下载`), `download.unavailable`, in `en` + `zh` with identical key sets (§6.7). CSS adds `.dsh-files-download`, `.dsh-files-download--row`, `.dsh-files-download--preview`, `.dsh-files-download[aria-disabled="true"]`, and the row is `display:flex` with the button `flex:1 1 auto` and the anchor auto-width (SD-12). |
| **§6.3 `testing` seam** | `foldRows`, `isPresentedData`, `isPresentedFile`, `fileAddressFor`, `basename`, `absolutePathFor`, `downloadName`, `fileMediaUrl`, `downloadModel`, `startBackfill`, `nextBackfill`, `attemptPreview`, `attemptPage`, `rowModels`, `FilesView`, `FilesViewBody`, `PreviewDownloadAction`. Nothing at runtime reads `testing`. |

---

## 3. Commands and outputs

Working directory for every command: the worktree root.

### 3.1 Syntax (T-S-01)

```text
$ node --check client.js && node --check index.js
(no output)   exit 0
```

### 3.2 Unit gate (T-S-01…T-S-03 / G-2 command)

```text
$ node --test --test-reporter=tap "tests/**/*.test.mjs"
exit 0
```

TAP tail (verbatim):

```text
1..20
# tests 20
# suites 0
# pass 20
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 66.606783
```

Top-level `ok` lines (verbatim, run order):

```text
ok 1 - T-U-05 address: relative, ./ prefixes, cwd-relative, outside, and encoding
ok 2 - T-U-07 basename: slash, backslash, bare name, and trailing separator
ok 3 - T-U-08 backfill decisions gate start and completion on the open session
ok 4 - T-U-15 once-per-activation guard holds through snapshot republication
ok 5 - T-U-17 unmount cancels paging and a fresh activation starts a new loop
ok 6 - T-U-13 INS-001 boundaries: preview, page, row model, and exactly two catch clauses
ok 7 - T-U-16 rendered failure surface and backfill status label
ok 8 - T-U-19 row DOM: one sibling download anchor per row, ready and unresolved forms, late cwd
ok 9 - T-U-20 preview-header control: one anchor from the owner absolutePath, or nothing
ok 10 - T-U-18 download helpers: path resolution, URL, name, and the model matrix
ok 11 - T-U-01 fold: one row per exact path, newest first, latest description and coordinates
ok 12 - T-U-02 fold is order-independent across concatenated pages
ok 13 - T-U-03 validation ignores malformed data, file entries, transients, and other events
ok 14 - T-U-04 empty decision follows an empty fold
ok 15 - T-U-14 scope fold uses only the viewed session's presented events
ok 16 - T-U-09 registration contract: the files view and the preview-header download entry
ok 17 - T-U-10 module identity and loader contract
ok 18 - T-U-21 manifest and registration wiring: two slots, five shipped inject rows, no third entry
ok 19 - T-U-11 scaffold: package manifest, inert host row, patch, and client contract
ok 20 - T-U-12 read-only static scan: no browser storage keys and no HTTP
```

### 3.3 `unit_tap_ok` (extracted verbatim from spec §12.1:3162–3263)

The gate block below was extracted byte-for-byte with
`sed -n '3162,3263p' spec.md > .m1-gates.sh` (preamble + G-0 + G-1 + G-2) and run
as-is (`bash .m1-gates.sh`, exit 0). It created the run directory
`logs/hai-build-loop/INT-004-download/<UTC stamp>/`; that directory and the scratch
extract were **removed** afterwards so the M1 tree carries only the permitted
paths (the ordered G-0…G-10 run and its evidence belong to M3).

`gates.exit-codes.txt`:

```text
G-0 OK
G-1 OK
G-2 OK
```

`unit_tap_ok` applied to `unit.txt` (the G-2 criteria function, verbatim). The
function `return`s 0 **silently** on success — every `echo` in it is a failure
diagnostic written to stderr (`spec.md:2599–2611`) — so the honest record of this
check is the command plus its exit code, not a printed transcript:

```text
$ source <(sed -n '2597,2613p' spec.md); unit_tap_ok "<run>/unit.txt"
(no output)   exit 0
```

Re-verified on the delivered tree for this revision, with a fresh TAP log written
outside the worktree (so the tree is untouched):

```text
$ node --test --test-reporter=tap "tests/**/*.test.mjs" > /tmp/m1fix-unit.txt 2>&1
exit 0
$ source <(sed -n '2597,2613p' spec.md); unit_tap_ok "/tmp/m1fix-unit.txt"
(no output)   exit 0
```

Diagnostics **added in this evidence file, not printed by the command** — they are
`grep` counts over the same TAP log; `unit_tap_ok` emits none of them:

```text
# pass 20                       (criterion: >= 20)          grep '^# pass '
top-level ok lines: 20         (criterion: >= 20)          grep -c '^ok '
top-level T-U-* ok lines: 20   (criterion: exactly 20)     grep -cE '^ok [0-9]+ - T-U-[0-9]{2}( |$)'
# SKIP lines: 0                 (criterion: none)           grep -c '^# SKIP'
SKIP/TODO markers on ok lines: 0 (criterion: none)          grep -cE '^ok [0-9]+ - .*# (SKIP|TODO)'
# fail 0 / # cancelled 0 / # skipped 0 / # todo 0: all present (1 line each)
missing planned ids: none      (unit_tap_ok exit 0 ⇒ its per-id grep loop `spec.md:2609–2611` found all 20)
```

Criteria facts: `# fail 0`, `# cancelled 0`, `# skipped 0`, `# todo 0` all present;
no `# SKIP` line; no `# SKIP`/`# TODO` marker on a top-level `ok` line; `# pass`
= 20 (≥ 20 required); 20 top-level `ok` lines; exactly 20 top-level `T-U-*` `ok`
lines; every planned id `T-U-01…T-U-05`, `T-U-07…T-U-21` present.

G-0's negative control (same run) shows the criteria are not vacuous:

```text
node --check: detected non-zero
node --test: detected non-zero
pipefail pipeline: detected non-zero
unit criteria: complete run accepted
unit criteria: fully skipped run rejected
```

### 3.4 G-1 static contract (verbatim §12 G-1 block)

`static.txt` (every line is a success marker; block exit 0 → `G-1 OK`):

```text
syntax OK
package.json OK
dsh.client.inject OK: five pinned shipped rows, document-preview exactly once, no dsh.client.external
client.js contract OK
hooks OK
no present routes
no HTTP
viewer-only DOM
download DOM
download route is the relative api/file specifier
second slot registration
```

This includes the two INT-004 assertions: the five-entry `dsh.client.inject`
(`…documentpreview` named exactly once, no `dsh.client.external`) and
`grep -q "api/file?path=" client.js && ! grep -q "/api/" client.js && ! grep -q "api/present" client.js`.

### 3.5 Static route-string audit (direct)

```text
$ grep -n "api/file?path=" client.js
260:      return new URL(`api/file?path=${encodeURIComponent(absolutePath)}`, base).href;
$ grep -n "/api/" client.js
(none)
$ grep -o "api/[A-Za-z._-]*" client.js | sort -u
api/file
$ grep -n "require(" client.js
9:    const React = require('react');
```

---

## 4. Unit-test plan mapping (20/20 executed)

| ID | Where | Asserts (per §10.3) |
| --- | --- | --- |
| T-U-01 | `fold.test.mjs` | fold identity/order/latest description/coordinates |
| T-U-02 | `fold.test.mjs` | order-independence across pages |
| T-U-03 | `fold.test.mjs` | malformed data/file entries, transients, other events ignored |
| T-U-04 | `fold.test.mjs` | empty decision (now passes `downloadOf`; row model carries it) |
| T-U-05 | `address.test.mjs` | preview address matrix |
| T-U-07 | `address.test.mjs` | basename matrix |
| T-U-08 | `backfill.test.mjs` | start/next decisions and the open-session gate |
| T-U-09 | `registration.test.mjs` | **amended**: exactly two registrations + two injections; `conversation.view` (`files`/5/`Files`/`filesTab`/`FilesView`) with face keys `backfill,hooks,preview`, hooks keys exactly `eventWindow,sessionList`, working `preview`; `sidebar.right.tab.document.actions` (`download`/10/`filesTab`/`PreviewDownloadAction`, no `inject`/`children`/`store`); injected slot names exactly the two slots; style/locale/entry disposers |
| T-U-10 | `registration.test.mjs` | loader id, `inject` services, `testing` seam (incl. the five new keys) |
| T-U-11 | `scaffold.test.mjs` | **amended**: manifest fields + five-entry inject in order; `workspaces` undefined; inert `index.js`; one patch row; `react` only; no ESM; no `.hai`/`api/present`/menu strings; the only `api/` path is the relative `api/file?path=` specifier; download DOM attributes present |
| T-U-12 | `scaffold.test.mjs` | **extended**: no storage/cookie writes, no `fetch(`/XHR/beacon/WebSocket/EventSource |
| T-U-13 | `boundaries.test.mjs` | **amended**: two INS-001 boundaries, `rowModels(rows, failedPath, downloadOf)` propagates `download` for every row; exactly two `catch` clauses |
| T-U-14 | `fold.test.mjs` | scope fold (parent/child fixtures) |
| T-U-15 | `backfill.test.mjs` | once-per-activation guard |
| T-U-16 | `boundaries.test.mjs` | **amended**: rendered failure/status surface with the required `downloadOf` |
| T-U-17 | `backfill.test.mjs` | unmount cancels; fresh activation pages again |
| T-U-18 | `download-helpers.test.mjs` (**new**) | `absolutePathFor` matrix (join, `./`, inside/outside `cwd`, Windows drive, backslash, `cwd === '/'`, unknown/empty `cwd`, UNC, trailing separators `docs/`+`docs\`+`/a/b/docs/`, empty-after-normalize `/`,`./`,`///`); `downloadName` (`.pdf`, extensionless, trailing `/`/`\`, Windows, separator-free); `fileMediaUrl` exact `http://127.0.0.1:9/api/file?path=<encodeURIComponent>` incl. `%3A` for `:`, decoded query round-trip, and `undefined` for relative/UNC/control-char/`ftp://` base while `dsh-app://app/` is accepted; `downloadModel` the §4.2 table row by row including the two `unresolved` rows and the trailing-separator row (`ready`, name `docs`) |
| T-U-19 | `download-dom.test.mjs` (**new**) | per row exactly one `button` and exactly one `a[data-dsh-files-download]` that are **direct siblings** of the `<li>` (neither nested in the other), no other interactive element, no handler props; ready `href`/`download`/`aria-label`; unresolved no `href`/no `download`/`aria-disabled`/title/`aria-label` = `Download <basename>`; no menu/action/role elements; late-`cwd` re-model flips only that row `unresolved`→`ready` with row count/order/`data-dsh-files-*` identical; plus (extra, DOM-free) `FilesView` materialized with hook-prop stubs shows the same transition through the real wiring — `useSessionList` selects `byId[sessionId].cwd` and `document.baseURI` feeds `downloadModel` (empty list → `unresolved`, later list → `ready` with the joined path) |
| T-U-20 | `download-dom.test.mjs` (**new**) | `PreviewDownloadAction`: one `ready` control with the `api/file` href, `download="x.pdf"`, `aria-label`, visible `download.text`, no handlers; UNC → unresolved form with the same name and `download.unavailable` title; `undefined`/`''`/absent `absolutePath` → `null`; never a second control; href follows `document.baseURI` (incl. a deployment-prefixed base) |
| T-U-21 | `registration.test.mjs` (**new**) | exactly two slot registrations whose names are the two slots; document-preview inject row named exactly once and every entry a pinned shipped client row; no registration into `sidebar.right.tab.document.unpreviewable` / `sidebar.right.tab.files.actions`; `dsh.client.external` absent; `require` only `react` |

### 4.1 DOM-free sanity runs (per test file)

```text
$ node --test --test-reporter=tap tests/unit/download-helpers.test.mjs   → 1..1, # pass 1, exit 0
$ node --test --test-reporter=tap tests/unit/download-dom.test.mjs      → 1..2, # pass 2, exit 0
```

### 4.2 Non-vacuity probes (mutation → expected failure → byte-identical restore)

`client.js`/`package.json` were backed up, mutated, tested, and restored; the
combined sha256 was identical before and after (`RESTORE OK` in every run).

| Mutation | Detected by |
| --- | --- |
| row download anchor removed | `not ok 1 - T-U-19`, `# fail 1` |
| anchor wrapped so it is no longer a direct sibling | `not ok 1 - T-U-19`, `# fail 1` |
| unresolved form given an `href` | `not ok 1 - T-U-19` / `not ok 2 - T-U-20`, `# fail 2` |
| §4.2 rule-1 trailing-separator strip removed | `not ok 1 - T-U-18`, `# fail 1` |
| second slot registration dropped | `not ok 1 - T-U-09` / `not ok 3 - T-U-21`, `# fail 2` |
| document-preview inject row dropped | `not ok 1 - T-U-11`, `# fail 1` |
| `FilesView` ignores `useSessionList` (cwd forced `undefined`) | `not ok 1 - T-U-19`, `# fail 1` |

---

## 5. Tree state (only permitted paths)

```text
$ git status --porcelain
 M .hai/state.yaml                       # pre-existing input authority (hash pinned, never edited)
 M client.js
 M package.json
 M tests/helpers/document-stub.mjs
 M tests/helpers/harness.mjs
 M tests/helpers/load-client.mjs
 M tests/unit/boundaries.test.mjs
 M tests/unit/fold.test.mjs
 M tests/unit/registration.test.mjs
 M tests/unit/scaffold.test.mjs
?? tests/unit/download-dom.test.mjs
?? tests/unit/download-helpers.test.mjs
?? logs/hai-build-loop/INT-004-download/M1-builder.md

$ git diff --stat
 .hai/state.yaml                  | 227 ++++++++++++++++++++++++++++++++++++++-
 client.js                        | 173 +++++++++++++++++++++++++++--
 package.json                     |   3 +-
 tests/helpers/document-stub.mjs  |   3 +-
 tests/helpers/harness.mjs        |  19 +++-
 tests/helpers/load-client.mjs    |   3 +
 tests/unit/boundaries.test.mjs   |  13 ++-
 tests/unit/fold.test.mjs         |   6 +-
 tests/unit/registration.test.mjs | 110 +++++++++++++++++++++++---
 tests/unit/scaffold.test.mjs     |  21 +++-
 10 files changed, 534 insertions(+), 44 deletions(-)

new files: tests/unit/download-helpers.test.mjs (110 lines),
           tests/unit/download-dom.test.mjs (236 lines),
           logs/hai-build-loop/INT-004-download/M1-builder.md (this file)
```

---

## 6. Design notes

- **One control builder, two surfaces.** `downloadAnchor` is the only place the
  anchor is created; the surfaces differ only in the `data-dsh-files-*`
  attribute name and the class modifier, so the ready/unresolved contract, the
  accessible name and the no-handler rule cannot drift between them.
- **State decided once.** `downloadModel` is the only place `ready`/`unresolved`
  is decided. It returns `{ state, href, name }` or `{ state: 'unresolved' }`
  (no third state, no error object), which is why INT-004 needs no exception
  boundary — `INS-001`'s two boundaries are untouched.
- **Reactive `cwd`, stateless face.** `hooks.sessionList` is the shipped
  `ctx.sessions.list` snapshot itself; the cached inject face stores no session
  data, and `FilesView` selects `byId[sessionId]?.cwd` by hook, so a late `cwd`
  re-renders the row controls without a reload (SD-15).
- **Row layout.** The `<li>` is a flex row: activation button `flex:1 1 auto`,
  anchor auto-width — the two hit areas cannot overlap, and the anchor is a
  sibling so neither activation can reach the other control.
- **Name stability.** The unresolved control uses the declared path's basename
  (`downloadName` on the declared path) so its `aria-label` is already
  `Download <basename>` before a `cwd` arrives and does not change when the row
  becomes `ready` (T-U-19 pins this).
- **Test sandbox.** A fresh `vm` context has no `URL`; the test loader injects the
  host's `URL` so the plugin's real browser-global call is exercised unchanged
  (no test-only code path in `client.js`). `document.baseURI` lives on the
  document stub (`http://127.0.0.1:9/`), overridable per test.
- **No new exception handling, no request, no state write.** `client.js` still
  has exactly two `catch` clauses; the new code has no async call, no storage
  key, and no handler prop.

## 7. Residuals / notes for the reviewer

- **Deliberate, disclosed:** this milestone implements the code + unit/static
  surfaces only. Rendered/real-browser proof (`T-I-12…T-I-15`, `M-09`/`M-10`) and
  the ordered G-0…G-10 evidence run are **M2/M3**, per the build plan; no
  integration file was touched in M1.
- **T-U-19 carries one assertion beyond §10.3's minimum:** after the specified
  `rowModels` re-model it materializes `FilesView` with hook-prop stubs and asserts
  the same `unresolved`→`ready` transition through the real `useSessionList` →
  `downloadModel` wiring (SD-15), so the reactive source is exercised, not just
  exposed by the face. No new top-level test or plan ID was added (the suite stays
  at exactly 20 `T-U-*` tests).
- **T-U-04, T-U-10 touched although §10.3's amendment list does not name them:**
  `rowModels`' third argument became required in v6 (§4.2), so T-U-04's call site
  had to pass a deterministic `downloadOf` (assertions unchanged, one added
  `download` assertion); T-U-10's `testing`-key list was extended with the five
  new helpers so the seam contract stays checked. No planned ID changed and no
  assertion was weakened.
- **Directories created for the verbatim gate run were removed** (run directory +
  scratch extract) so M1 leaves only the permitted paths; the verbatim outputs
  are recorded in §3.3/§3.4 above. `logs/hai-build-loop/INT-004-download/` had no
  M1 gate directory before and has none now.
- **Carried spec NITs** (documentation-only, per `SPEC_APPROVED.md`) are not
  addressed: they are outside the M1 file scope.

### Accepted residual (carried)

**M1-03 — accepted, not fixed in M1.** A declared path that normalizes to empty
(`'/'`, `'./'`, `'///'`; §4.2 rule 2) makes `absolutePathFor` (`:229–236`) return
`undefined`, so `downloadModel` (`:271–278`) yields `{ state: 'unresolved' }` and
the row/preview control renders the inert form — no `href`, no `download`,
`aria-disabled="true"`, `title` = `download.unavailable`, and no request of any
kind. Its accessible name, however, comes from `downloadLabelName` (`:281–285`)
and falls back to `Download <declared string>` rather than a basename:
`Download /`, `Download .` (the trailing separator is trimmed by `downloadName`,
`:244–249`), `Download ///`. `spec.md` does not pin a name for a file-less
declared string and no M1 test covers it, while the behavior is otherwise correct
(inert, no request, no state change), so it is **accepted and disclosed here for the
final delivery report** rather than changed in M1. Verified DOM-free on the
delivered tree: each of `'/'`, `'./'`, `'///'` → `state: unresolved`,
`aria-label` `Download /` / `Download .` / `Download ///`, `aria-disabled: true`,
no `href`.
