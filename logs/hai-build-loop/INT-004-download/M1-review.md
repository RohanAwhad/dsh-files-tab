# M1 independent build review — INT-004 download (client surface)

Reviewer: independent BUILD_REVIEWER for milestone **M1** of `hai-build-loop`.
Fresh adversarial review: the reviewer did not write this code. The builder's
evidence file (`M1-builder.md`) was treated as reference only; every gate below
was re-run from the worktree on the delivered tree.

Date: 2026-11-03 (America/New_York). Session: `session-82ba3226-40de-490f-907b-ad28fd4ed013`.

Verdict: **PASS_WITH_WARN** — no BLOCKER, no scope violation. See §9 for the
machine-readable block and §7 for the two disclosed findings and one NIT.

---

## 1. Workspace identity and scope

| Fact | Expected | Observed | OK |
| --- | --- | --- | --- |
| source_root (read-only) | `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab` | same | ✅ |
| worktree_root | `.../dsh-files-tab/.hai-worktrees/INT-004-download` | same | ✅ |
| branch | `hai/INT-004-download` | same | ✅ |
| base_commit | `7aec6aebaeebbf8c84b0b44cc63cc2175647c8bb` | `git merge-base HEAD 7aec6ae` = `7aec6ae` | ✅ |
| HEAD (builder must not commit) | `9377c5987d28cb5bd383e808f2f0d70fdde1af9d` | same; `git log -1` = `docs: accept INT-004 download spec v6` | ✅ |
| `spec.md` | sha256 `b3f4d112…98d467`, 3792 lines, not modified | same hash, 3792 lines, not in `git status` | ✅ |
| `.hai/state.yaml` | sha256 `a1b0f0c2…e22969`, 560 lines, pre-existing `M` only | same hash, 560 lines; sole `.hai` entry in status is ` M .hai/state.yaml` | ✅ |

`python3 /home/rohan/.dsh/skills/hai-build-loop/scripts/worktree.py verify --worktree-root
/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download`

```
exit 0
source_changes: []
branch: hai/INT-004-download
base_commit: 7aec6aebaeebbf8c84b0b44cc63cc2175647c8bb
```

Note: the verify script's `source_inputs` records the **source checkout's** `spec.md`
(`1ba3be3d…`, still on `main` at the base commit, i.e. before the accepted v6 commit);
the execution worktree's committed `spec.md` is the pinned v6 `b3f4d112…`. Both are
consistent with the contract and `source_changes: []`.

**No commits:** HEAD equals the expected accepted-spec commit; `git log -3` shows
`9377c59 → 7aec6ae → bf917ad`, no builder commit, no dirty index.

**Scope (clean).** `git status --porcelain`:

```
 M .hai/state.yaml                          # pre-existing input authority, hash pinned
 M client.js
 M package.json
 M tests/helpers/document-stub.mjs
 M tests/helpers/harness.mjs
 M tests/helpers/load-client.mjs
 M tests/unit/boundaries.test.mjs
 M tests/unit/fold.test.mjs
 M tests/unit/registration.test.mjs
 M tests/unit/scaffold.test.mjs
?? logs/hai-build-loop/INT-004-download/M1-builder.md
?? tests/unit/download-dom.test.mjs
?? tests/unit/download-helpers.test.mjs
```

Every entry is inside the M1 permit (`client.js`, `package.json`, `tests/helpers/**`,
`tests/unit/**`, the new builder evidence file). `index.js`, `cordis.patch.yml`,
`integration/**`, `spec.md`, `.hai/**` (apart from the recorded state delta),
`devlogs.md`, `package-lock*` are untouched; there is no `package-lock.json`.
`logs/hai-build-loop/INT-004-download/` contains only tracked prior evidence plus the
builder's and this file — no stray gate run directories.

Diff size: `10 files changed, 534 insertions(+), 44 deletions(-)` (plus two new test
files, 110 + 236 lines, and the builder evidence file). Matches `M1-builder.md` §5.

---

## 2. What M1 actually changed

- `client.js` +162/−11: download helpers (`absolutePathFor`, `downloadName`,
  `fileMediaUrl`, `downloadModel`, `downloadLabelName`, `downloadAnchor`), the row
  anchor, `PreviewDownloadAction`, the second slot registration, `download.*` locale
  keys (en+zh), download CSS, `hooks.sessionList`, `rowModels`' required third
  argument, and the `testing` seam. INT-001 fold/backfill/preview/address logic is
  untouched (additive diff only; the backfill effect, fold, validators and
  `fileAddressFor` are byte-identical to HEAD).
- `package.json` +1 line: exactly the fifth `dsh.client.inject` row; no other change.
- `tests/helpers/{document-stub,harness,load-client}.mjs`: base URI on the document
  stub, `URL` in the vm sandbox, and `loadRegisteredFace` widened to 2 registrations
  with the face taken from `conversation.view`. Minimal, no behavioral masking.
- `tests/unit/{boundaries,fold,scaffold,registration}.test.mjs`: amended per §10.3.
- New: `tests/unit/download-helpers.test.mjs` (T-U-18), `tests/unit/download-dom.test.mjs`
  (T-U-19, T-U-20), `T-U-21` added to `registration.test.mjs`.

---

## 3. Requirement verdicts (judged from `client.js`, not from the tests)

| Requirement | Verdict | Evidence (`client.js` unless stated) |
| --- | --- | --- |
| **R-017** one row control, sibling of activation button | PASS | Row `<li>` children are exactly `[button, a]` (`:428–466`); the anchor call is a direct sibling at `:459–465`, not nested; the button (`:439–458`) contains only spans. `downloadAnchor` (`:295–309`) builds a native `<a>`, no handler. Ready: `href` + `download=name` (`:301–303`); unresolved: no href/download, `aria-disabled="true"`, `title = download.unavailable` (`:304–307`); `data-dsh-files-download` = state (`:298`); both forms' `aria-label` = `t('download.label', {name})` (`:299`, name from `downloadLabelName` `:281–285`); visible `download.text` (`:308`). No menu/chevron/second control anywhere (grep in §6). |
| **R-018** exactly one preview-header control | PASS | One registration: `ctx.slots.inject('sidebar.right.tab.document.actions', …)` + `ctx.slots.register({ name, id: 'download', order: 10, locale: 'filesTab' }, PreviewDownloadAction)` (`:595–605`), no `inject`/`children`/`store`. `PreviewDownloadAction` (`:487–497`) returns `null` for absent/empty/non-string `absolutePath`, otherwise exactly one `data-dsh-files-preview-download` anchor; reads only prop + `t` + `document.baseURI`; no preview/sidebar state access. |
| **R-019** shipped `fileMediaUrl` URL + basename `download` | PASS | `fileMediaUrl` (`:258–261`) is semantically verbatim the shipped helper: `http(s)`/`dsh-app://app/` base guard, absolute non-UNC non-control path, `new URL('api/file?path=' + encodeURIComponent(abs), base).href` (relative specifier). `downloadName` (`:244–249`) is the trailing-separator-trimmed final segment. No `node:path`, no cross-plugin import, no `/api/` literal, no other route/scheme (grep §6; G-1). |
| **R-020** §4.2 rules 1–5 + reactive cwd | PASS | `absolutePathFor` (`:229–236`) implements rules in order: `\`→`/`, strip `^(?:\./)+`, strip `/+$`, empty→`undefined`, absolute (POSIX/drive/UNC) unchanged, unknown/empty `cwd`→`undefined`, else `` `${root}/${normalized}` `` (so `cwd==='/'`→`/p`). `FilesView` reads cwd via `useSessionList((state) => state.byId[sessionId]?.cwd)` (`:509`) and feeds `downloadModel(document.baseURI, cwd, row.path)` (`:539`); the face exposes `hooks.sessionList = ctx.sessions.list` (`:557`). No stat/open/fetch/probe. |
| **R-021** only the user-activated anchor GET | PASS | No `fetch(`/`XMLHttpRequest`/`sendBeacon`/`WebSocket`/`EventSource`/prefetch in `client.js` (grep empty; T-U-12, G-1 `no HTTP`). Anchors have no handler, so nothing is requested without activation. |
| **R-022** no state change from downloading | PASS | `downloadAnchor` props are only class/data-attr/aria-label and (ready) href/download or (unresolved) aria-disabled/title (`:296–308`); no `onClick`/`stopPropagation`, no state setter reachable. Row set/order/backfill/preview are unaffected by design; T-U-19/T-U-20 assert no `on[A-Z]` props. |
| **R-023** no plugin recovery/error UI, no new boundary | PASS | Exactly two `catch` clauses in the file (`:357` preview, `:368` paging) — the two INS-001 boundaries; no download error path, retry, fallback, Blob or banner exists. `downloadModel` has only `ready`/`unresolved`. |
| **R-024** PDF is the generic mechanism | PASS | No `pdf`/extension/suffix branch in `client.js` (grep empty); path → `absolutePathFor` → `fileMediaUrl`/`downloadName` only. |
| **R-007 amended** viewer-only row + one download control | PASS | Row has exactly one activation `<button>` (click/Enter/Space) and exactly one `<a>` sibling; no menu/chevron/native-open/reveal/copy-path strings; no `api/present`, no `loadHost`/`openNative` (`:406–480`, grep). |
| **R-001 amended / R-010** one conversation.view + one document.actions entry; manifest | PASS | `apply` (`:571–606`) registers exactly the `files` view (`:582–594`) and the `download` action (`:595–605`) through `slots.inject`. `package.json:19–25` is exactly the five pinned shipped rows; the fifth is `@deepseek-ai/dsh-client-ui-sidebar-documentpreview` (`:24`), nothing else changed. All five packages are shipped web client rows in the installed 0.2.0-rc.2 tree (`dsh.client.platform === 'web'` for each); `dsh-client-ui-open-in-app` lists the same document-preview package for the same slot precedent. |
| **R-013** read-only, no request, no storage | PASS | No storage/cookie writes, no HTTP API, no endpoint/patch changes; `index.js`/`cordis.patch.yml` untouched. |
| **INT-001 non-regression** | PASS | Fold (`:104–121`), validators (`:78–95`), address helper (`:186–208`), backfill decisions/loop (`:316–403`), preview boundary (`:353–361`), and the `conversation.view` registration are unchanged vs HEAD (additive diff). Tab identity `files`/5/`Files`/`filesTab` intact. `testing` exposes the new helpers + `PreviewDownloadAction` (`:611–629`) and nothing at runtime reads `testing`. Locale `en`/`zh` have identical eight-key sets including the three `download.*` keys (`:18–37`). CSS is scoped/namespaced `.dsh-files-tab*` / `.dsh-files-download*` (`:39–58`), no global selectors. DOM attributes/copy match §6.6/§6.7 (`:406–480`). |
| **Manifest inject rows shipped** | PASS | Individually read `package.json` of each of the five packages under the installed DSH `node_modules/@deepseek-ai/`: all declare `dsh.client.platform: "web"`; `dsh-client-ui-open-in-app`'s inject list contains `@deepseek-ai/dsh-client-ui-sidebar-documentpreview` and it registers the same `sidebar.right.tab.document.actions` slot (`:866–871`). |

---

## 4. Test-quality assessment (anti-cheat)

- **Exactly the 20 planned ids**: T-U-01…05, 07…21; TAP shows 20 top-level `ok`
  lines, all `T-U-*`, no duplicates; every title begins with its plan ID. T-U-06
  remains correctly absent.
- **No skipped/cancelled/todo/only**: `# skipped 0`, `# todo 0`, `# cancelled 0`;
  no `# SKIP`/`# TODO` markers; no `.skip`/`.only`/`todo` source markers.
- **Amended tests are stronger, not weaker**: the diffs of T-U-09/11/12/13/16 retain
  every prior assertion and add the v6 requirements (two registrations/two
  injections/face key sets/second hooks source; five-entry inject + single relative
  `api/file?path=` route string; sendBeacon/WebSocket/EventSource; required
  `downloadOf` third argument and `download` propagation; exactly two catch clauses).
  T-U-10/T-U-04 call-site changes are forced by the v6 required `downloadOf`
  argument and add assertions; no INT-001 assertion was deleted.
- **New tests are substantive, not tautological**: T-U-18 pins the full §4.2 helper
  matrix including `./`-runs, `cwd==='/'`, UNC, trailing `docs/`/`docs\`/absolute
  case, empty-after-normalize inputs, `%2F`/`%3A`/`%20` encoding, `dsh-app://app/`,
  and the §4.2 model table row by row. T-U-19 materializes the real `FilesViewBody`
  tree and asserts direct `<li>` children `['button','a']`, one anchor, one button,
  no other interactive node, both forms' names, ready href/download, unresolved
  inertness, no menu/role elements, and the late-`cwd` flip with identical
  row/order/coordinates; it additionally drives the real `FilesView` wiring.
  T-U-20 pins the preview control's ready/unresolved/null forms and base-URI
  behavior. T-U-21 pins two registrations/two slot names, the five-entry manifest,
  no forbidden slots, no `external`, and `require` = only `react`.
- **Not vacuous (my probes, §6)**: four independent mutations (drop `download` attr,
  drop `aria-disabled`, nest the anchor inside the button, use an absolute
  `/api/file` URL) are each detected by the expected tests, and the file is restored
  byte-identically.
- **Limitations (not defects)**: T-U-21 checks "every inject entry is a shipped
  client row" against the pinned list (the unit environment is offline by §10.1); I
  independently verified all five against the installed tree. T-U-19's late-`cwd`
  assertion re-models the same rows rather than re-mounting a live hook; the extra
  `FilesView` materialization covers the reactive path DOM-free, and browser proof
  is M2 (T-I checks) by design.
- **No test masks a regression**: helper changes only widen/sharpen the harness
  (`loadRegisteredFace` now requires exactly two registrations and selects the
  `conversation.view` entry by name).

---

## 5. Commands run (all from the worktree root unless noted)

| # | Command | Exit | Key output |
| --- | --- | --- | --- |
| 1 | `git rev-parse HEAD` / `git status --porcelain` | 0 | `9377c5987d28cb5bd383e808f2f0d70fdde1af9d`; scope list in §1 |
| 2 | `sha256sum spec.md .hai/state.yaml client.js package.json` | 0 | `b3f4d112…` (spec), `a1b0f0c2…` (state), `5404eb82…` (client), `95f9ddf0…` (package) |
| 3 | `worktree.py verify --worktree-root <worktree>` | 0 | `source_changes: []` |
| 4 | `node --check client.js` | 0 | (no output) |
| 5 | `node --check index.js` | 0 | (no output) |
| 6 | `node --test --test-reporter=tap "tests/**/*.test.mjs"` | 0 | `# tests 20`, `# pass 20`, `# fail 0`, `# cancelled 0`, `# skipped 0`, `# todo 0`; 20 top-level T-U `ok` lines (list in §4) |
| 7 | `source <(extract unit_tap_ok spec §12.1:2597–2613); unit_tap_ok <tap log>` | 0 | PASS (no output on success; both my log and the gate-run log) |
| 8 | Extract §12 preamble (2587–2634), G-0 (2637–2669), G-1 (2678–2693), G-2 (2703–2708); `bash -n` each | 0 | all four syntax-clean; G-0/G-1/G-2 bodies byte-identical to the §12.1 block (preamble differs only by §12.1's leading `# 0)` comment) |
| 9 | Run preamble+G-0+G-1+G-2 in a scratch `/tmp` run dir (only the `RUN` path changed; traps intact) | 0 | `gates.exit-codes.txt`: `G-0 OK`, `G-1 OK`, `G-2 OK`; `finalize.json` `{"exit":0,…}` |
| 10 | G-1 `static.txt` | 0 | `syntax OK`, `package.json OK`, `dsh.client.inject OK: five pinned shipped rows, document-preview exactly once, no dsh.client.external`, `client.js contract OK`, `hooks OK`, `no present routes`, `no HTTP`, `viewer-only DOM`, `download DOM`, `download route is the relative api/file specifier`, `second slot registration` |
| 11 | Static audits: grep `api/file?path=` (1 hit, `:260`), `/api/` (none), `require(` (only `react` `:9`), `catch` (2), `pdf|extension|suffix` (none), `fetch|XHR|beacon|WebSocket|EventSource` (none), `menu|chevron|copy|reveal|native|api/present|loadHost|openNative` (comments only) | 0 | clean |
| 12 | `node --test …` re-run after mutation probes; TAP titles diffed with run #6 | 0 | `# pass 20`, titles identical |
| 13 | DOM-free degenerate-path check (`/tmp/m1-review/edge-check.mjs`): `FilesViewBody` for declared `'/'`, `'./'`, `'///'` | 0 | all `unresolved` (no href, `aria-disabled="true"`); `aria-label` = `Download /`, `Download .`, `Download ///` |
| 14 | Scratch run dir removed (`/tmp`) | 0 | no run dir or mutation residue in the worktree |

The scratch run directory was under `/tmp` and removed afterwards; the worktree's
`logs/` tree has no M1 gate run directory.

---

## 6. Mutation probes (non-vacuity, independent of the builder)

Each probe mutated the worktree `client.js`, ran the full suite, then restored from a
`/tmp` copy; `sha256` was identical before and after every probe
(`5404eb8274910e672e8ccdd215c5bdf2176464bc8386ec07620f8b104ef4835a`).

| Probe | Mutation | Result |
| --- | --- | --- |
| P1 | removed `props.download = download.name` (ready anchor loses the name) | `# fail 2` — T-U-19, T-U-20 |
| P2 | removed `props['aria-disabled'] = 'true'` (inert form loses its state) | `# fail 2` — T-U-19, T-U-20 |
| P3 | moved the row anchor inside the activation `<button>` (nesting) | `# fail 1` — T-U-19 (direct-children assertion) |
| P4 | changed the specifier to an absolute `/api/file` URL | `# fail 2` — T-U-11 (no `/api/`), T-U-20 (deployment-prefixed base) |

Restore checked: `RESTORE OK 5404eb82…` after each probe; final `node --test` clean.
G-1/G-2 after restore: exit 0.

---

## 7. Findings

### M1-01 — WARN (evidence accuracy, not code)

- **Location**: `logs/hai-build-loop/INT-004-download/M1-builder.md:145–156`.
- **Issue**: the file presents an output block (`unit_tap_ok: PASS`, `SKIP lines: 0`,
  `SKIP/TODO markers: 0`, `T-U ok: 20`, `missing planned ids: none`) attributed to
  `$ source <(sed -n '2597,2613p' spec.md); unit_tap_ok "<run>/unit.txt"`. The
  extracted function (`spec.md:2597–2613`) prints **nothing** on success; those lines
  cannot be its output. The gate itself passes (I applied the verbatim function to
  two TAP logs with exit 0), so this does not hide a defect, but the evidence block
  is not the literal command output it claims to be.
- **Required fix**: replace that block with the literal command and its exit code
  (the function is silent on success), or explicitly label the extra lines as
  builder-added diagnostics.
- **Evidence**: `bash tapcheck.sh /tmp/m1-unit.txt` → `TAP_OK_EXIT=0` (no stdout);
  `unit_tap_ok.sh` contains no `echo` on success paths.

### M1-02 — NIT (evidence citation)

- **Location**: `M1-builder.md:60`.
- **Issue**: states `FilesView` "passes it to `downloadModel` at render (`:520`)";
  the actual call is `client.js:539` (`const models = rowModels(rows,
  previewErrorPath, (row) => downloadModel(document.baseURI, cwd, row.path));`).
  `:509` and `:557` are correct; only `:520` is wrong.
- **Required fix**: correct the citation to `client.js:539`.
- **Evidence**: `sed -n '509p;539p;557p' client.js`.

### M1-03 — NIT (degenerate input; disclosed, not blocking)

- **Location**: `client.js:281–285` (`downloadLabelName`) used at `:299`.
- **Issue**: for a declared path that normalizes to empty (`'/'`, `'./'`, `'///'`,
  which §4.2 rule 2 maps to the inert state), the unresolved control's accessible
  name falls back to the whole declared string (`Download /`, `Download .`,
  `Download ///`) rather than `Download <basename>`. The behavior is correct
  (unresolved, no request, no href) and §4.2/§6.6 do not pin a name for a
  file-less declared string; no test covers it.
- **Required fix**: optional — choose and pin a name for that edge (e.g. keep the
  empty basename or a placeholder), or record it as a known edge in M2's residual
  notes.
- **Evidence**: `node /tmp/m1-review/edge-check.mjs` (run from the worktree) output:
  `{"path":"/","state":"unresolved","name":"Download /","ariaDisabled":"true"}`,
  `{"path":"./","state":"unresolved","name":"Download .",…}`,
  `{"path":"///","state":"unresolved","name":"Download ///",…}`; M1 tests do not
  exercise it and the spec does not pin it.

No BLOCKER findings. No scope violation. No commit. No disallowed path touched.

---

## 8. Builder evidence cross-check

| Builder claim | Independent finding |
| --- | --- |
| identity/HEAD/base/spec/state hashes | ✅ all confirmed |
| `worktree.py verify` exit 0, `source_changes: []` | ✅ confirmed |
| touched only permitted paths; no commit | ✅ confirmed by `git status`/`git log` |
| `client.js` 632 lines (was 481) | ✅ confirmed (HEAD: 481; working tree: 632; diff +162/−11) |
| `package.json` +1 line, fifth inject row | ✅ confirmed |
| `node --check` both files exit 0 | ✅ confirmed |
| `# pass 20`, `# fail 0`, 20 top-level T-U ok lines in the same order | ✅ confirmed, identical titles |
| G-0/G-1/G-2 OK with the static.txt markers shown | ✅ confirmed by my own scratch run |
| `unit_tap_ok` criteria pass | ✅ confirmed by applying the verbatim function |
| R-017…R-024 / INT-001 implementation claims and line citations | ✅ except the `:520` citation (M1-02) |
| gate run dir removed, no residue | ✅ confirmed (no stray dir in `logs/`) |
| mutation table (7 probes) | plausible; 4 of my own probes confirm the tests are non-vacuous and the cited failure classes behave as claimed |
| `unit_tap_ok` output block | ⚠️ not the verbatim function's output (M1-01) |

---

## 9. Machine-readable verdict

```
M1_REVIEW_RESULT
verdict: PASS_WITH_WARN
head: 9377c5987d28cb5bd383e808f2f0d70fdde1af9d
worktree_verify: exit 0, source_changes []
scope_clean: true
gates_rerun:
  node_check: 0
  unit_tests: { pass: 20, fail: 0, cancelled: 0, skipped: 0, todo: 0, planned_ids: 20, missing: [] }
  unit_tap_ok: PASS
  g1_static: PASS
  g0_g1_g2_block: PASS (G-0 OK, G-1 OK, G-2 OK, exit 0)
requirement_verdicts:
  R-017: PASS — client.js:428-466 sibling <li> children [button, a]; downloadAnchor 295-309 two forms, same aria-label, no handler
  R-018: PASS — client.js:595-605 one document.actions registration id download/order 10/locale filesTab/no inject; PreviewDownloadAction 487-497 null-or-one
  R-019: PASS — client.js:258-261 verbatim shipped fileMediaUrl (relative api/file specifier, no /api/ literal); downloadName 244-249
  R-020: PASS — client.js:229-236 §4.2 rules 1-5; reactive cwd via useSessionList 509 → downloadModel 539; hooks.sessionList 557; no probe
  R-021: PASS — no fetch/XHR/beacon/WebSocket/EventSource/prefetch; anchors handler-free (295-309)
  R-022: PASS — download control adds no handler and no state access (295-309)
  R-023: PASS — exactly two catch clauses 357/368 (INS-001 only); no recovery/error UI
  R-024: PASS — no extension/PDF branch (grep empty)
  R-007_amended: PASS — one button + one sibling anchor per row; no menu/native-open/reveal/copy-path strings
  INT-001_nonregression: PASS — fold/validators/address/backfill/preview unchanged vs HEAD; locale en+zh identical 8-key sets; testing exposes new helpers; CSS scoped; DOM §6.6/§6.7
  manifest: PASS — package.json:19-25 exactly the five pinned shipped web rows; document-preview once; open-in-app precedent lists it
findings:
  - id: M1-01
    severity: WARN
    location: logs/hai-build-loop/INT-004-download/M1-builder.md:145-156
    issue: "unit_tap_ok output block cannot be produced by the quoted verbatim command (function prints nothing on success)"
    required_fix: "record the literal command+exit code, or label the extra lines as builder diagnostics"
    evidence: "source <(sed -n '2597,2613p' spec.md); unit_tap_ok <log> exits 0 silently; unit_tap_ok.sh has no success-path echo"
  - id: M1-02
    severity: NIT
    location: logs/hai-build-loop/INT-004-download/M1-builder.md:60
    issue: "cites the cwd→downloadModel call at client.js:520; actual is client.js:539"
    required_fix: "correct the citation to client.js:539"
    evidence: "sed -n '539p' client.js shows the downloadModel call"
  - id: M1-03
    severity: NIT
    location: client.js:281-285
    issue: "declared paths that normalize to empty ('/','./','///') get a non-basename accessible name (Download /) on the inert control; spec does not pin this edge"
    required_fix: "optionally pin/choose the name for this edge or disclose it in M2 residuals"
    evidence: "DOM-free check with path '/' → unresolved, aria-label 'Download /'"
evidence_file: logs/hai-build-loop/INT-004-download/M1-review.md
notes: >
  Independent re-run of every M1 gate on the delivered tree: syntax, 20/20 unit
  tests, spec-verbatim unit_tap_ok, and the G-0+G-1+G-2 block all exit 0. Scope is
  clean (only permitted paths, no commit, HEAD unchanged, spec/state hashes pinned).
  Four of my own mutations are caught by the new tests and restored byte-identically.
  Two evidence-accuracy findings (WARN + NIT) and one degenerate-input NIT are
  disclosed; none hides a correctness or contract defect, so the milestone is
  accepted with warnings for the builder to correct in the evidence file.
```
