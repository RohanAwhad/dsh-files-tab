# M1 build review — INT-001 “Files” tab (dsh-files-tab)

- Role: independent `BUILD_REVIEWER` (M1), `hai-build-loop`.
- Verdict: **PASS**
- Session: `session-dade5d78-7944-450b-83c7-fad5f95fc37e`
- Reviewed at: 2026-10-22T22:47–22:52Z (America/New_York 18:47–18:52)
- Source root: `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab`
- Worktree root: `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab`
- Branch: `hai/INT-001-files-tab`
- HEAD: `06f54625ec73424812ff612caafedb16e49444e0`
- Base commit: `f2f983823fba5eee575a675ff29c756bf6fc4238`
- Spec: `spec.md` v5, sha256 `1ba3be3dfc63dd1ede3106e4309fd65d46de9e71cdc2685caea86f6581d4f081`, 2551 lines (matches the reviewed v5 hash in `logs/hai-build-loop/spec-review-round-5.md` and the handoff packet).
- Authority: `.hai/state.yaml` sha256 `fd260550420f5f04b2ae29fe72ddec49107b1119f5e60f40eab7d3796225f0c2`, 341 lines; G-3 validator exact counts pass.
- Evidence run: `logs/hai-build-loop/INT-001-files-tab/20261022T224700Z-m1review/` (this file is in it).

I did not rely on the builder's evidence directories beyond noting that they exist; every gate result below was produced in the run directory above.

## Workspace identity and scope

`python3 /home/rohan/.claude/skills/hai-build-loop/scripts/worktree.py verify --worktree-root "<worktree_root>"` → exit 0:
`source_changes: []`; the recorded source inputs are unchanged. Raw output:
`logs/hai-build-loop/INT-001-files-tab/20261022T224700Z-m1review/reviewer-workspace.txt`.

Verified:

- Branch/HEAD exactly `hai/INT-001-files-tab` / `06f5462`; no commit was created by the builder.
- Tracked diff (`git diff`, `git diff --cached`) is empty; the only working-tree entries are the intended untracked
  `package.json`, `index.js`, `cordis.patch.yml`, `client.js`, `tests/`, and `logs/…` evidence. No other path is
  untracked or modified (scope allowlist check: 0 unexpected lines).
- `spec.md` sha256 unchanged (`1ba3be3d…`), `.hai/state.yaml` unchanged (`fd260550…`), `devlogs.md` unchanged
  (`09d50594ba217924ac9f0fd4c382f1f2af7595777a4d056eaaa479c69659ca6d`) and clean vs HEAD.
- `git status --porcelain -- .hai ':(exclude).hai/state.yaml'` is empty; no other `.hai` path is dirty.
- Note: HEAD `06f5462` is the pre-build docs/spec commit; it already contains the approved spec and the authority
  delta. The builder did not modify or recommit either (`spec.md`/`.hai/state.yaml`/`devlogs.md` are clean vs HEAD),
  which is the required M1 invariant. The source-root checkout (`main` @ `f2f9838`) retains the pre-delta state; the
  worktree authority file is the one the spec names and it matches.

## Gate execution (reviewer-owned)

I generated `gate-driver.sh` in the evidence run dir from the spec's preamble body (`spec.md:1623-1663`, with `RUN`
pinned to this run directory) followed by the **verbatim** G-0, G-1, G-2 and G-3 blocks
(`spec.md:1668-1698`, `1707-1716`, `1723-1726`, `1740-1747`), and executed it under `set -Eeuo pipefail` with the
spec's `ERR`/`EXIT` traps. Exit 0.

| Command | Exit / result | Evidence |
| --- | --- | --- |
| `bash "$RUN/gate-driver.sh"` (G-0…G-3, spec blocks verbatim) | 0; `G-0 OK`, `G-1 OK`, `G-2 OK`, `G-3 OK` | `gates.exit-codes.txt`, `driver-console.log`, `finalize.json` |
| G-0: failing `node --check` probe | 1 (expected) | `negative-control/node-check.log` |
| G-0: failing `node --test` probe | 1 (expected) | `negative-control/node-test.log` |
| G-0: failing left side of `tee` pipeline under `pipefail` | non-zero (expected) | `negative-control/summary.txt` |
| G-0: complete-16 criteria fixture | accepted | `negative-control/unit-criteria-pass.log` |
| G-0: fully skipped-16 criteria fixture | rejected | `negative-control/unit-criteria-skip.log` (`# skipped 16`) |
| G-1: `node --check client.js && node --check index.js` | 0 | `static.txt` (`syntax OK`) |
| G-1: package manifest node assertion | 0 | `static.txt` (`package.json OK`) |
| G-1: client contract (only `react`, no ESM) | 0 | `static.txt` (`client.js contract OK`) |
| G-1: loader/host/patch hooks | 0 | `static.txt` (`hooks OK`) |
| G-1: no `api/present` / no HTTP / viewer-only DOM | 0 | `static.txt` |
| G-2: `node --test --test-reporter=tap "tests/**/*.test.mjs"` | 0; `# pass 16`, `# fail 0`, `# cancelled 0`, `# skipped 0`, `# todo 0`; exactly 16 top-level `T-U-*` | `unit.txt` |
| G-3: `.hai` status / state hash / validator | 0; `hai-git-status.txt` 0 bytes; hash line exact; validator line exact | `hai-git-status.txt`, `hai-state.sha256`, `hai-validate.txt` |
| Exact spec unit command re-run | 0; 16/16, no skip/todo | `unit-rerun.txt` |
| Independent adversarial checks (fixture equality, shipped-helper address matrix, catch count, forbidden-surface scan, test IDs, YAML parse, scope allowlist) | 0 | `reviewer-adversarial.txt` |

G-0's four negative controls were verified directly in the logs, not only by the summary line. The skipped-fixture
rejection reason recorded by `unit_tap_ok` is the missing `# skipped 0` line; the complete fixture is accepted by the
same function. G-4, G-5, G-6, G-7 were deliberately not run (M2/M3 scope); no `dsh` command, package installation, or
network access was performed.

## Code review (read directly; file:line)

The scaffold and client match the approved contract:

- `package.json:2-25` — name `@local/dsh-files-tab`, `private`, `type: module`, `exports` `.`/`./client`,
  `dsh.bundle.patch`, `dsh.client` `platform: web`, `immediately: true`, and the exact four-entry inject list.
  No `dependencies`, `devDependencies`, `scripts`, or `workspaces`; no `.hai` reference.
- `index.js:1-2` — inert Host half (`export function apply() {}`).
- `cordis.patch.yml:1-4` — exactly one inserted row `files-tab` / `@local/dsh-files-tab`; YAML parses to exactly that.
- `client.js:6-9, 462-480` — one `window.__ModuleLoader__.load` with id `@local/dsh-files-tab`, factory
  `require('react')` only, `inject` = `['slots','sessions','sidebarRight','locale']`, and a `testing` seam exposing
  every §6.3 helper plus `FilesView`/`FilesViewBody`. No ESM syntax, cross-plugin imports, or network/storage.
- `client.js:436-459` — style effect (scoped `<style data-plugin="@local/dsh-files-tab">`), locale effect
  (`filesTab`, `en`/`zh` identical key sets), and exactly one `conversation.view` registration: id `files`,
  order `5`, label literal `Files`, locale `filesTab`, per-session inject face.
- `client.js:17-30` — dictionaries exactly the §6.7 keys/copy; no action/menu/native/reveal/copy-path keys.
- `client.js:32-46` — CSS scoped under `.dsh-files-tab`, shipped `--dsw-*` theme tokens, no global element selectors.
- `client.js:66-83, 92-109` — `isPresentedFile`/`isPresentedData` copied from the shipped deliverables predicates
  (§4.1 I-2); fold ignores transient/other events, validates paths, keeps one row per exact path, replaces only on a
  greater `(seq,index)`, carries the newest description including its absence, and sorts descending.
- `client.js:132-141` — `rowModels` keeps order, tags only `previewErrorPath` with `status: 'error'`, and exposes
  `empty`; the fold itself is never edited by a failure.
- `client.js:170-192, 199-202` — `sessionFileAddress`/`fileAddressFor`/`basename` are a faithful copy of the shipped
  browser-safe helpers; a 10-case matrix against `dsh-util-workspace-path` produced 0 mismatches
  (`reviewer-adversarial.txt`). Relative, `./`, absolute-inside/equal-cwd, absolute-outside, undefined-cwd,
  spaces/unicode/colon/backslash forms are all handled.
- `client.js:209-233, 236-243` — pure `startBackfill` / `nextBackfill` decisions exactly match §4.2: wait while not
  open (never complete), page/complete on open, incomplete on error/non-open/page error/no progress, complete only on
  open + `!hasMore`; `grew` uses entry count or a decreased first seq.
- `client.js:245-265` — exactly two `try`/`catch` clauses in the whole source: `attemptPreview` (openResource) and
  `attemptPage` (loadOlder), both logging `console.error` and returning `'error'`; no other handler. Counted by the
  reviewer and asserted by T-U-13.
- `client.js:274-296` — cached face is stateless: each `backfill({started,onState})` call creates a fresh cancel flag
  and driver, sets `started.current = true` synchronously before the first page, re-reads the live snapshot/window after
  every await, maps page thrown/no-progress to `incomplete`, checks cancellation before every state write, and returns
  an idempotent cancel.
- `client.js:299-366` — `FilesViewBody` emits the §6.6 contract: root `[data-dsh-files-tab]` with always-present
  `[data-dsh-files-backfill]` and `aria-label="Files"`, status label only for running/incomplete, empty container with
  copy, a `<ul>` of `<li data-dsh-files-row …>` each with exactly one native `<button>` (basename + latest description
  accessible name, full path `title`), and a visible error span only on the failed row. No menu/secondary action.
- `client.js:373-417` — `FilesView` owns `useRef(false)` `started`, `cancelRef`, and the decision effect keyed on
  `openState`/`hasMore`; only a `page` decision calls `backfill` once; the returned cancel is invoked only by the
  mount-scoped effect cleanup; on activation a failed preview sets only that row's error path, success clears it.
- `client.js:420-433` — per-session face has exactly `{hooks, backfill, preview}`; `hooks.eventWindow` is the binding's
  event source; `preview` reads live `cwd` from `sessions.list.getSnapshot()` and calls
  `attemptPreview(openResource, fileAddressFor(...))`; absent binding yields a stable empty source and no-op backfill
  without adding a handler.
- `client.js:112-123` — the three selector functions are module-stable; no state or timers.

No shipped-package patch, Host route/service, session-format change, persistence, HTTP, menu/native action, or
`api/present` reference exists. `devlogs.md` and `.hai/` are untouched by the build.

## Accepted two-way choices (judged against spec text)

| Choice | Evidence | Assessment |
| --- | --- | --- |
| `rowModels` returns `RowModel[]` with its own `empty` property | `client.js:132-141`; `tests/unit/fold.test.mjs:125-135`, `boundaries.test.mjs:50-57` | Accepted: §4.2 explicitly says “plus `empty: rows.length === 0`”; §6.5 also gives the body a separate `empty` prop, which `FilesView` passes from the same value. Behavior is consistent and tested. |
| `attemptPage` is `async` and returns a promise | `client.js:257-265`; awaited at `client.js:282`; exercised with `await` in `boundaries.test.mjs:45-48` | Accepted: wrapping an async `loadOlder()` requires awaiting; the only production caller awaits, and the test awaits. No use treats the result as a synchronous string. |
| Live `openState`/`hasMore` sourcing | `client.js:236-243, 281-285, 376-377` | Accepted: the wrapper gates start on the live session snapshot `openState`/`hasMore`; the loop measures live snapshot `openState` and live window `hasMore`. The shipped controller updates both synchronously in `installWindow`/`prependWindow`; §4.2 requires live values after each await, which this does. |
| Empty state is rendered during `running` when the fold is empty | `client.js:308-315, 354-365` | Accepted: §4.2 defines empty solely as `rows.length === 0`, R-005 requires the visible empty state, and F-02 says rows loaded so far (possibly the empty state) stay rendered while deferring. |
| Error status span is inside the single row `<button>` | `client.js:344-349` | Accepted: §6.6 requires exactly one `<button>` per row and no nested interactive element; a non-interactive `<span>` does not add an action, the accessible name is set by the button's `aria-label`, and T-U-16 checks the failed-row status. |
| Module-stable selectors `selectRows`/`selectOpenState`/`selectHasMore` | `client.js:112-123` | Accepted: no state, no timers; suitable for the renderer's selector hook contract. |

No choice was found that changes human intent, public contracts, persistence, security posture, or done-gates.

## Test quality review

All 16 planned T-U IDs exist, execute from the shipped `client.js` through a stubbed loader (`tests/helpers/load-client.mjs`), and are not skipped, todo, or tautological:

- T-U-01/02/03/04/14 (`tests/unit/fold.test.mjs:13-165`): exact-path identity, latest description including absence,
  `(seq,index)` ordering, order-independent/reversed-page fold, malformed event/file/transient filtering, `empty`,
  and pinned FIX-3b/FIX-3c scope. The fixture was independently compared to the real pinned logs:
  9/9 and 1/1 events, exact `type`/`seq`/`data` equality (`reviewer-adversarial.txt`).
- T-U-05/07 (`address.test.mjs:12-57`): all §4.3 forms and encodings, plus basename edges.
- T-U-08/15/17 (`backfill.test.mjs:12-174`): every start/next decision branch; once-per-activation guard with three
  snapshot republications, one loop, one `loadOlder`, no spurious cancel or status flip; unmount cancel with no late
  page/state write and a fresh activation loop. These use the shipped `startBackfill`/face `backfill`; the wrapper
  harness is the one §10.3 T-U-15 prescribes.
- T-U-13/16 (`boundaries.test.mjs:32-135`): both authorized catch boundaries, one console error for a thrown preview,
  exactly two catch clauses in the loaded source, unchanged row model with failed-row status, DOM-free body rendering,
  row set/order/coordinates, single button, accessible name, no menu roles, status label present for running/incomplete
  and absent for complete, and root attributes.
- T-U-09/10 (`registration.test.mjs:27-108`): exact one registration and options, face keys exactly
  `backfill`/`hooks`/`preview` (no `loadHost`/`openNative`), loader id/inject list, style/locale disposers, exact locale
  key set and dictionary parity, testing seam presence.
- T-U-11/12 (`scaffold.test.mjs:6-76`): full manifest/inert/patch/client contract, no ESM/`.hai`/route/menu/native
  strings, no browser storage/HTTP.

No test rewrites expected values around a shim, duplicates `client.js` logic for pure helpers, or asserts the gate
itself. The only unit-coverage nuance is below (NIT M1-01); it is a deliberate consequence of the §10.3 test design,
not a weakened test.

## Findings

No `CODE_BLOCKER`, `SPEC_CHANGE_REQUESTED`, or `HAI_CHANGE_REQUESTED`.

- **M1-01 — NIT — `client.js:373-417`; test plan §10.3.** The unit suite does not materialize the real `FilesView`
  component, so its decision effect and the `onActivate` preview-error state wiring are verified by inspection, not by
  rendering; T-U-15/T-U-17 exercise the shipped guard/loop via the specified harness and T-U-16 the body. Impact:
  low; the more complex effect path is scheduled for M2 integration (T-I-06/T-I-11) and activation is T-I-04/T-I-05;
  the failure wiring is simple and read directly. Correction: none required for M1; optionally cover direct
  `FilesView` wiring when M2/M3 adds component/integration tests. Not a gate residual.
- **M1-02 — NIT — `client.js:132-141`.** `rowModels` hides metadata on an array instance (`models.empty`). It is
  spec-sanctioned (§4.2) and consistently consumed (`FilesView` passes `empty: models.empty`; T-U-04/T-U-13/T-U-16
  assert it), but it is fragile if a future caller spreads or serializes the array. Correction: none; leave as the
  approved contract unless a future spec revision makes the pair explicit.

## R coverage for M1

Legend: **verified** = code read + unit/static gate executed by this reviewer; **deferred** = rendered/installer gate
is M2/M3 by the milestone split and was not run or claimed here.

| R | M1 evidence (code + reviewer-run tests/static) | M1 status | Deferred proof |
| --- | --- | --- | --- |
| R-001 | one inert Host row (`index.js`, patch), one client registration (`client.js:436-459`), T-U-09/10/11, G-1 | verified | T-I-01/T-I-02, G-7 |
| R-002 | registration id/order/label/locale (`client.js:450-454`), T-U-09 | verified | tab strip T-I-02/T-I-08 |
| R-003 | fold source/validators (`client.js:66-109`), T-U-01/02/03/14 | verified | live add T-I-03/T-I-06, T-U-16 is body |
| R-004 | fold replacement/order, basename, row attrs (`client.js:92-109, 199-202, 327-330`), T-U-01/07/16 | verified | T-I-03/T-I-06/T-I-07 |
| R-005 | unconditional registration; empty from zero rows (`client.js:132-141, 308-315`), T-U-04/09 | verified | T-I-08 empty UI |
| R-006 | shipped-copy address + preview command (`client.js:170-192, 425-431`), T-U-05/09 | verified | T-I-04 viewer open |
| R-007 | no menu/native/reveal/copy; one button; activation calls preview (`client.js:299-366, 412-414`), T-U-09/16, G-1 scans | verified | T-I-05/T-I-10 rendered negative surface |
| R-008 | start/next decisions, once-per-activation, cancel (`client.js:209-296, 383-405`), T-U-08/15/17 | verified | deferral/backfill T-I-06/T-I-11 |
| R-009 | only the viewed binding's window (`client.js:92-109, 420-424`), T-U-14 (fixture exact vs logs) | verified | T-I-07 rendered scope |
| R-010 | manifest/scaffold (`package.json`, T-U-11, G-1) | verified | T-I-01 installer add |
| R-011 | one loader registration, no ESM/build (`client.js:6-9`, T-U-10/11, G-1) | verified | T-I-01/T-I-02 module execution |
| R-012 | only `react`; copied helpers; no cross-plugin values (T-U-11, G-1, address matrix) | verified | — (static) |
| R-013 | no HTTP/storage/writes (T-U-12, G-1, `reviewer-adversarial.txt`) | verified | network/live-profile checks T-I-09/T-I-10, G-7 |
| R-014 | no workspaces/.hai/deps; `.hai` status clean (T-U-11, G-1, G-3) | verified | scope/installer G-6/G-7/G-10 |
| R-015 | two INS-001 catches; preview/page/row-model/status; validators (T-U-03/08/13/16) | verified | rendered failure/incomplete surfaces T-I-06/T-I-11 |
| R-016 | live window selector/fold (`client.js:112-114, 375`), T-U-01/02 | verified | live append is disclosed unit-only residual (Appendix B) |

M1 does **not** claim R-001…R-016 are complete end-to-end; the rendered, browser, installer, and cleanup proofs are
the M2/M3 gates named above.

## Residuals and risks for M2/M3

- G-4 (fixture provision/boot), G-5 (rendered UI), G-6 (cleanup/residue), G-7 (live-profile read-only + isolated
  installer round-trip), and G-8/G-9/G-10 are not run or claimed in M1. In particular: tab-strip order, real viewer
  opening, empty-state copy, FIX-2 first-paint deferral/backfill completion, rendered scope, keyboard activation,
  the no-menu negative surface, network attribution, installer add/remove, and cleanup remain unproven here.
- The §10.3 test design leaves direct `FilesView` rendering to integration; the effect is scheduled for T-I-06/T-I-11
  and activation for T-I-04/T-I-05. The preview-failure wiring (state selection) is code-inspection only at M1; the
  failure itself cannot be provoked through a shipped row address (UC-05) and is covered at command/body level by
  T-U-13/T-U-16. See NIT M1-01.
- R-016 end-to-end append still requires a model turn; unit fold coverage is the approved residual (§10.4 UC-07,
  Appendix B item 5).
- Manual checks M-01…M-08 (live profile, visual consistency, empty copy, long-session usability, keyboard/focus, scope
  by inspection, viewer-only confirmation, literal label under a non-English locale) remain human-owned.
- The `.hai` authority delta is clean at the recorded hash; no builder commit exists. Any later commit of
  `spec.md`/`.hai`/`devlogs.md` when publishing M1 must follow the authorized boundary and the repository format; this
  review makes no commit.

## Confirmation

- `spec.md`, `.hai/state.yaml`, and `devlogs.md` were not modified by the builder: tracked diff empty; hashes match
  HEAD (`1ba3be3d…`, `fd260550…`, `09d50594…`); `.hai` scope status is empty.
- No commit was created (`git log` HEAD remains `06f5462`, base `f2f9838`).
- No code was written by this reviewer; only evidence files under
  `logs/hai-build-loop/INT-001-files-tab/20261022T224700Z-m1review/` were created.
- M1 verdict: **PASS**. No blockers; two non-blocking NITs; all four in-scope gates pass with reviewer-run evidence.
