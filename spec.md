# INT-001 — "Files" tab for files presented in the viewed session

Canonical specification for human-approved intent **INT-001** (`dsh-files-tab`).
This is the only canonical spec for this intent; it is the input to `hai-build-loop`.

| Field | Value |
| --- | --- |
| Spec version | `v5` |
| Authority file | `<worktree_root>/.hai/state.yaml` |
| Authority sha256 | `fd260550420f5f04b2ae29fe72ddec49107b1119f5e60f40eab7d3796225f0c2` |
| Authority lines | 341 |
| Authority captured_through | `tool-result:session-dade5d78-7944-450b-83c7-fad5f95fc37e:seq-853` |
| Authority snapshot source session | `session-76b698ce-88df-4d44-9267-5af6cb9b09a9` |
| Authority validator | `valid: 3 intents, 10 decisions, 1 instructions, 7 research, 5 assumptions, 4 observations, 0 unapproved actions, 5 evidence, 0 open questions` |
| Source root (read-only) | `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab` |
| Execution worktree root (project root) | `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab` |
| Branch | `hai/INT-001-files-tab` |
| Base commit | `f2f983823fba5eee575a675ff29c756bf6fc4238` |
| Human session id | `session-dade5d78-7944-450b-83c7-fad5f95fc37e` |
| Harness under test | DSH 0.2.0-rc.2 (installed at `/home/rohan/.local/share/mise/installs/node/24.21.0/lib/node_modules/@deepseek-ai/dsh`) |

**Normative language.** `MUST` / `MUST NOT` / `SHOULD` appear only inside traced
requirements `R-*`. Every `R-*` names its human-approved source (`INT-*`, `DEC-*`,
`INS-*`); `H*` evidence supports those records and is not a substitute for them.
Sections 3–6 and 9–12 describe the design and verification of those requirements;
agent-owned choices are `SD-*` in §7 and soft dependencies are `ASM-*` in §7.
Notes labelled "non-normative" record verified environment facts and do not add
requirements.

**Revision history.** `v1` (2026-10-22T15:37Z, sha256 `fff8c313…`) specified a
row-activation preview plus a two-action row menu (native open, file-manager
reveal) that used the shipped `api/present.*` routes. `v2` (sha256
`28bc6c4d…`, the reviewed round-2 content) applies the human resolution recorded
as `H4` and the amended `DEC-006`: row
activation opens the file only in the DSH right-sidebar viewer used by the
present tool's delivery cards; there is no row menu, no native open, no
file-manager reveal, and no copy-path action; all `api/present.*` use is removed.
It adds `INS-001` (narrow exception handling authorized at exactly two command
boundaries) and resolves spec-review round 1: `F-1-02` backfill start/complete
gating on `openState === 'open'`, `F-1-03` gate exit-code masking plus a negative
control, `F-1-04` a disposable copy of the live profile instead of mutating it,
`F-1-05` honest design-constraint traces, `F-1-06` an automated preview-failure
test, `F-1-07` a real subagent-child fixture (FIX-3c) beside the fork pair,
`F-1-08` a pinned `workspace.json` v2 schema, and `F-1-09` a G-6 path allowlist.
Stable `R-*`, `F-*`, `UC-*`, `SD-*`, `ASM-*` and `T-*` IDs are preserved; removed
or replaced items are listed explicitly in §§5, 9, 10 and in the return packet.
`v3` resolves spec-review round 2 without changing any human
requirement or the authority file: `F-2-01` the unit gate uses the verified Node
24.21.0 form `node --test --test-reporter=tap "tests/**/*.test.mjs"` (the
`tests/` directory form cannot run); `F-2-02` every `dsh` command in the
live-profile proof runs only against a disposable copy under `$RUN`, because
`--dump-config` rewrites `<profile>/cordis.yml` — the live profile is never passed
to `dsh`; `F-2-03` the superseded "for native open" purpose of `DEC-004` is
disclosed in §2.1; `F-2-04` an explicit once-per-activation `started` guard in
§4.2/§6.8; `F-2-05`/`F-2-11` two DOM-free component tests (T-U-16, T-U-17);
`F-2-06` the shipped delivery card's own `api/present.host` read is disclosed and
the plugin is scoped to no request; `F-2-07` copy round-trip preconditions plus a
recorded repair path; `F-2-08` an `EXIT` finalizer; `F-2-09` a machine-checked
`traceability.json`; `F-2-10` an explicit `workspaces === undefined` assertion;
and NITs `F-2-12`…`F-2-14`. New tests T-U-15, T-U-16, T-U-17; no IDs removed.
`v4` resolves spec-review round 3 without changing any human
requirement or the authority file: `F-3-01`/`F-3-02` replace the live-profile-copy
round-trip with (i) read-only live-profile evidence that is re-checked after the run
and (ii) an installer round-trip on a fresh isolated profile created from the same
shipped web template in the disposable `$RUN/dsh-home` — no copy of the live
profile exists, and no `dsh` command is ever given the live `DSH_HOME`;
`F-3-03` the unit gate rejects skipped, cancelled, or todo tests (and G-0/T-S-06
gains a skipped-suite negative control); `F-3-04` the once-per-activation `started`
guard is explicitly owned by the stateful `FilesView` and passed to the stateless
injected `backfill`; `F-3-05` G-1 gains the `workspaces`/`.hai` package assertion
that G-10 and T-S-02 cite; `F-3-06` the FIX-3b child reference is cited as the
`subagent/catalog` event at seq 737; `F-3-07` the live `node_modules/@local`
listing is recorded and diffed; `F-3-08` G-8 asserts report content instead of
existence only. Stable IDs are preserved; no test ID is added or removed, and the
live-profile claims are narrowed to what the gates execute.
`v5` (this revision, 2026-10-22T22:15Z) resolves spec-review round 4 with no change
to any human requirement, test ID, or the authority file: `F-4-01` the run
directory is defined as an absolute path at the preamble
(`RUN="$(pwd -P)/logs/hai-build-loop/INT-001-files-tab/$(date -u +%Y%m%dT%H%M%SZ)"`),
so every `$RUN/…` argument dereferenced inside a `cd` subshell in G-7 (and in
§12.1) resolves, which makes the installer round-trip executable as written;
`F-4-02` G-8 no longer requires the `G-6 OK` line that G-6 writes only later (its
loop is `G-0`…`G-5` plus `G-7`, matching the documented order G-8 → G-9 → G-6 →
G-10) and its evidence list no longer names `cleanup.json`, which G-6 produces;
NITs `F-4-03` Appendix A now states that the round-trip was executed with the
gate's absolute `RUN` instead of claiming the shipped relative-`RUN` form ran
verbatim, `F-4-04` G-10 gains a read-only worktree-status allowlist check and
drops the unverified "no shipped package was modified" claim, and `F-4-05` T-I-10
scopes the no-menu/action assertion to the Files view (`[data-dsh-files-tab]`).
No other gate assertion, requirement, or stable ID changes.

---

## 1. Purpose and non-goals

### 1.1 Purpose

A DSH Web session accumulates files the model declares through the `present`
tool. Today the only place those files appear is the end-of-turn delivery card
inside the transcript, so finding a file requires scrolling back through the
conversation. INT-001 asks for a third conversation view tab — `Files` — that
lists every file declared in the session currently being viewed and opens those
files directly in the same DSH right-sidebar viewer that the present tool's
delivery cards use.

The feature ships as one local, client-only DSH plugin bundle (`@local/dsh-files-tab`)
at the repository root. The Host half inserts one inert row; the browser half
registers one `conversation.view` entry and derives everything it shows from the
viewed session's durable `deliverables/presented` events.

Observable success: with the bundle installed in a web profile, opening a session
that presented files shows `Chat · Files · Trajectory`; selecting `Files` shows
one row per declared path, newest first, with the latest description; clicking a
row (or pressing Enter/Space on it) opens the file in the right-sidebar viewer; a
session with no declarations shows a clear empty state; and no row exposes any
other action.

### 1.2 Non-goals

- No change to any shipped package, Host API, session format, session event
  vocabulary, or RPC surface (DEC-001).
- No replacement or restyling of the shipped per-turn delivery cards, and no
  change to the `present` tool.
- No aggregation across sessions, workspaces, child sessions, subagent sessions,
  or forks (DEC-008).
- No new persistent client or Host state, no new endpoints, no settings page, no
  feature toggle (DEC-001).
- No row action menu and no row action other than opening the viewer: no
  "open in default application", no "reveal in file manager", no "copy path", and
  no call to any `api/present.*` route from the plugin (DEC-006 as amended by H4).
  The shipped delivery card's own `api/present.host` read on mount is shipped page
  behavior, not a plugin action (§3.3 item 6). See §8.
- No search, filter, sort, group, pin, delete, or in-place file action.
- No file mutation, upload, or editing; files are opened read-only.
- No build step, bundler, transpiler, or new runtime dependency for the plugin.
- No modification of `.hai/` tooling, state, or dependencies (DEC-009).

---

## 2. Traceability summary and normative requirements

### 2.1 Authority records used

Normative, under `human_approved`: **INT-001** with **DEC-001 … DEC-009** and
**INS-001**. The human records `H1`, `H2`, `H3`, `H4` are the human's own words;
they are normative *evidence* for the `DEC-*`/`INS-*` text that cites them, not a
second requirement set. `A1` (agent proposal), `RES-001 … RES-007`, and
`OBS-001 … OBS-004` are context; `ASM-001 … ASM-005` (in `.hai`) plus
`ASM-006 … ASM-011` (this spec) are soft assumptions.

- `DEC-006` was **overwritten in place** by the H4 checkpoint: it now states the
  viewer-only row interaction (no menu, no native open, no reveal, no copy path).
  The v1 text of DEC-006 is superseded and is not authority.
- `INS-001` (new, evidence `[H4]`) authorizes narrow exception handling at exactly
  two command boundaries — the preview command and the history-backfill paging
  step — and no other try/catch. This explicit authorization satisfies the
  repository owner's "no try/catch unless explicitly requested" policy for those
  two boundaries only (reviewer `F-1-11`).
- `DEC-004` still carries the phrase "the latest event seq/index **for native
  open**". That purpose is superseded by the later `H4` answer and the amended
  `DEC-006`: no native-open action exists, and the retained `(seq, index)` are used
  only for row ordering and the declared `data-dsh-files-seq` /
  `data-dsh-files-index` attributes (R-004). `DEC-004` is not contradicted: its
  behavior-bearing clauses — one row per exact path, newest first, the newest
  description including its absence, and the latest coordinates — are all
  implemented. This spec does not edit the authority file; a future checkpoint may
  amend the stale clause (§8 item 5, reviewer `F-2-03`).
- `DEC-010` belongs to the completed, unrelated INT-003 (publish the repository)
  and is out of scope. `INT-002` (recon) and `INT-003` (publish) are completed
  `one_shot_operation` intents; they impose no behavior on this feature.
- The H4 checkpoint delta (H4, amended DEC-006, INS-001, `captured_through`) lives
  in the worktree's `.hai/state.yaml` at the hash in the header and is
  deliberately **uncommitted**. It is input authority for the build, not a build
  change: the build does not modify or commit it (`G-3`).

### 2.2 Requirement → source table

| R | Statement (short) | Source |
| --- | --- | --- |
| R-001 | Local client-only bundle; one inert Host row; one `conversation.view` entry; no shipped-package patches; no Host API or session-format change | DEC-001, INT-001 |
| R-002 | Entry id `files`, label exactly `Files`, order `5`; strip reads Chat, Files, Trajectory | DEC-002, INT-001 |
| R-003 | Rows derive only from durable `deliverables/presented` events read through the viewed session's client event window, folded across all loaded turns and pages | DEC-003, INT-001 |
| R-004 | One row per declared path (exact string), newest first, latest description wins, latest `(seq,index)` retained for ordering and row attributes only | DEC-004, INT-001 |
| R-005 | Entry registered for every session; emptiness never hides it; visible empty state | DEC-005, INT-001 |
| R-006 | Row activation opens the shipped right-sidebar viewer via the session file address | DEC-006, INT-001 |
| R-007 | Row activation (click / Enter / Space) is the row's only action; no menu, no native open, no reveal, no copy path, no `api/present.*` call | DEC-006 (as amended), INT-001 |
| R-008 | First activation pages older history to whole-session coverage, but never starts or completes before `openState === 'open'` | DEC-007, INT-001 |
| R-009 | Scope is the viewed session's own declarations only; child/subagent/forked sessions excluded | DEC-008, INT-001 |
| R-010 | Plugin is the repository root, npm name `@local/dsh-files-tab`, private, ESM, `exports` `.` + `./client`, `dsh` bundle+client manifest | DEC-009, INT-001 (design constraint; shipped manifest contract §3.3) |
| R-011 | Browser half registers through the shipped client-module contract; no build step | DEC-001, DEC-009, INT-001 (design constraint; shipped loader contract §3.3) |
| R-012 | No cross-plugin value imports; baseline modules only (e.g. `react`); small browser-safe helpers are copied in | DEC-001, INT-001 (design constraint; RES-007) |
| R-013 | Session/Host data is read-only; no new endpoints, no new persistent storage, no `.hai` writes, no outbound HTTP from the plugin | DEC-001, INT-001 (design constraint; read-only extension of DEC-001) |
| R-014 | `.hai/` stays a nested independent project; root scaffold coexists without touching it; no runtime dependencies; no npm workspaces | DEC-009, DEC-001 (design constraint; project-root guard) |
| R-015 | Bounded, explicit failure behavior for preview, backfill, and malformed data; the only two exception boundaries are authorized by INS-001 | DEC-006, DEC-007, INS-001, INT-001 |
| R-016 | Rows follow the live event window without a reload (append/prepend) | DEC-003, INT-001 |

**Coverage:** DEC-001 → R-001, R-011, R-012, R-013, R-014; DEC-002 → R-002;
DEC-003 → R-003, R-016; DEC-004 → R-004; DEC-005 → R-005; DEC-006 → R-006, R-007,
R-015; DEC-007 → R-008, R-015; DEC-008 → R-009; DEC-009 → R-010, R-014;
INS-001 → R-015; INT-001 → all.

**Trace honesty (reviewer F-1-05).** Every requirement has a human-approved
source. For R-010, R-011, R-012, R-013 and R-014, and for the *mechanism*
paragraphs of R-015, the human decision authorizes the bundle form, location,
read-only posture, and bounded behavior, while the precise field set, loader
usage, copy-in rule, no-write surface, and failure surface are **agent design
constraints derived from the verified shipped contracts in §3.3** (`RES-004`,
`RES-005`, `RES-007`, installed 0.2.0-rc.2 source). They are labelled as such in
the table and are not claimed to be verbatim human text. No requirement is
derived from research, observations, or assumptions alone; those records never
authorize behavior.

### 2.3 Normative requirements

**R-001 — Delivery form.**
The feature MUST be delivered as a local DSH plugin bundle whose Host half is one
inserted Host row that performs no work, and whose Client half registers exactly
one `conversation.view` entry. The implementation MUST NOT patch, fork, shim, or
modify any shipped package, and MUST NOT add or change any Host API, Host route,
Host service, session format, or session event type.
*Trace: DEC-001, INT-001.*

**R-002 — Tab identity and position.**
The entry MUST register with `id: "files"`, `label: "Files"` (the literal string),
and `order: 5`, using the shipped `conversation.view` list registration options
so that the shipped ascending-order projection renders `Chat`, `Files`,
`Trajectory`. It MUST NOT replace, shadow, clone, re-order, or relabel the `chat`
or `trajectory` entries.
*Trace: DEC-002, INT-001.*

**R-003 — Data source.**
The row set MUST be derived exclusively from durable `deliverables/presented`
session events observed through the viewed session's client event window
(`ctx.sessions.binding(sessionId).eventSource`), folded across every loaded turn
and every loaded history page. Rows MUST NOT be derived from assistant prose,
tool-call arguments or results, the shipped per-turn delivery cards, client-only
transient events, or any other event type.
*Trace: DEC-003, INT-001.*

**R-004 — Identity, ordering, and retention.**
For each distinct declared path (identity is the exact declared string) the view
MUST render exactly one row. Rows MUST be ordered newest declaration first, i.e.
descending by `(seq, index)`. A row MUST show the description of its newest
declaration when that declaration has one; when the newest declaration has no
description the row MUST NOT show a stale description from an older declaration.
The retained `(seq, index)` of the newest declaration MUST determine row order and
MUST be exposed as the row's `data-dsh-files-seq` / `data-dsh-files-index`
attributes; it MUST NOT be sent to any server (no native-open request exists).
A declaration whose `path` is absent, not a string, or whitespace-only MUST be
ignored.
*Trace: DEC-004 (its "for native open" clause is superseded by H4/DEC-006, §2.1),
INT-001.*

**R-005 — Always present, with an empty state.**
The entry MUST be registered unconditionally for every session and MUST NOT be
hidden, disabled, unmounted, or omitted because the session has no declarations.
When the folded row set is empty the view MUST render a visible empty state
instead of a blank area or an error.
*Trace: DEC-005, INT-001.*
Non-normative boundary: the shipped header projects the strip only when
`!hideChrome && tabs.length > 1` (verified in
`dsh-client-ui-conversation/lib/client.js`, `ConversationSessionHeader`;
`hideChrome` is the session's `blank` display state), so the strip is absent
while a session is still blank (a new session with no prompt yet); this feature
neither changes nor works around that shipped rule.

**R-006 — Row activation opens the right-sidebar viewer.**
Activating a row MUST open the file in the shipped right-sidebar viewer by
calling `ctx.sidebarRight.openResource(address)`, where `address` is built with
the shipped `fileAddressFor(sessionId, cwd, path)` construction for the viewed
session and the row's declared path. That construction always yields a
session-scoped `dsh-resource://file/session/<encoded sessionId>/<path segments>`
address: a workspace-relative path is carried as its relative segments, an
absolute path under `cwd` is carried without the `cwd` prefix, an absolute path
equal to `cwd` is carried as the empty path, and an absolute path outside `cwd`
is carried as the absolute path inside the session-scoped address (there is no
separate absolute-address form).
*Trace: DEC-006, INT-001.*

**R-007 — Viewer-only row interaction.**
A row MUST be activated by a primary click anywhere on it, or by `Enter` or
`Space` while its activation button is focused; activation MUST do exactly what
R-006 requires and nothing else. The row MUST NOT expose a menu, a chevron, a
secondary control, or any action other than opening the viewer, and the plugin
MUST NOT open the file in the host's default application, reveal it in a file
manager, copy its path, or call any `api/present.*` route. The row's accessible
name MUST be the displayed basename, extended by the newest description when one
exists.
*Trace: DEC-006 (as amended), INT-001; evidence H4.*

**R-008 — Whole-session coverage on first activation, gated on the open session.**
On the first activation of the view for a session — the shipped shell mounts only
the active view — the view MUST page older history (`SessionFace.loadOlder()`)
until the viewed session's event window reports `hasMore: false`, so the list
covers every declaration in the session without the user scrolling the transcript.
The loop MUST NOT start, and the view MUST NOT report `complete`, until the
session snapshot reports `openState === 'open'`; while the session is cold,
loading, or not yet published the view MUST keep its backfill status `running` and
defer the loop, and a `hasMore: false` value observed before the session is open
MUST be ignored. Once open, the loop MUST start when `hasMore` is true, report
`complete` immediately when `hasMore` is false, stop with `incomplete` when a page
produces no progress, when a paging step throws, or when the session leaves
`open`, and stop silently on unmount. It MUST NOT spin or page indefinitely. A
later activation MAY attempt backfill again.
*Trace: DEC-007, INT-001.*

**R-009 — Scope.**
The list MUST contain only declarations found in the viewed session's own event
window. Declarations belonging to child, subagent, forked, or otherwise related
sessions MUST NOT be read, fetched, or merged. When a related session is itself
the viewed session, its own declarations are listed (it is then "the viewed
session").
*Trace: DEC-008, INT-001.*

**R-010 — Package identity and location.**
The plugin package MUST be the repository root (source:
`/home/rohan/1_Projects/dsh_plugins/dsh-files-tab`; execution:
`<worktree_root>`), with npm `name` `@local/dsh-files-tab`, `private: true`,
`type: "module"`, an `exports` map exposing `.` and `./client`, and a `dsh`
manifest declaring `bundle.patch` and `client` (`platform`, `immediately`,
`inject`). The exact field set follows the shipped bundle/app-boot manifest
contract (§3.3); DEC-009 fixes the location and the name.
*Trace: DEC-009, INT-001.*

**R-011 — Client half through the shipped loader; no build step.**
The browser half MUST register exactly one lazy factory through
`window.__ModuleLoader__.load({ id: "@local/dsh-files-tab", factory })` as a
plain script (no ESM `import`/`export` syntax in `client.js`), MUST be served from
`exports["./client"]`, and MUST NOT require any build, transpile, bundle, or code
generation step to install or run.
*Trace: DEC-001, DEC-009, INT-001.*

**R-012 — No cross-plugin value imports.**
`client.js` MUST NOT import values from any other plugin or shipped package. It
MAY obtain baseline modules from the client module loader through `require`
(verified baseline: `react`) and declares no `dsh.client.external` specifiers. The
small browser-safe helpers it needs (session file address construction and
basename) MUST be copied into the plugin.
*Trace: DEC-001, INT-001.*

**R-013 — Read-only, side-effect-free runtime.**
The implementation MUST treat session data as read-only: it MUST NOT write to
session logs, Host state, settings, `.hai/` files, or the plugin profile at
runtime; MUST NOT add a Host endpoint; MUST NOT issue any HTTP request of its own
(no `fetch`, no `XMLHttpRequest`); and MUST NOT introduce new persistent browser
storage (localStorage, sessionStorage, IndexedDB, cookies). The only persisted
state involved is the shipped per-session conversation view preference, written by
the shipped conversation store when a tab is selected, not by this plugin.
*Trace: DEC-001, INT-001.*

**R-014 — Coexistence with the existing project root.**
`.hai/` MUST remain a nested, independent npm project: its `package.json`,
`node_modules`, scripts, tooling, and tracked files MUST be unchanged and
unaffected by this work (the pre-existing checkpoint delta in
`.hai/state.yaml` is input authority, not a build change). The root-level plugin
scaffold MUST NOT declare npm workspaces (its `package.json` MUST NOT contain a
`workspaces` field or any workspace/glob entry naming `.hai`), MUST NOT depend on
`.hai` code, and MUST NOT add runtime dependencies.
*Trace: DEC-009, DEC-001.*

**R-015 — Explicit, bounded failure behavior.**
(a) **Preview.** If `openResource` throws (an address no registered sidebar tab
type claims), the list MUST NOT change (no row removal, no persisted state), the
row MUST show a visible error status, and the failure MUST be logged to the
console; nothing is retried automatically.
(b) **Backfill.** If a paging step throws, or paging stops before `hasMore: false`,
the view MUST show a visible "older files may be missing" status (`incomplete`)
while still listing every row loaded so far; no automatic retry. (The shipped
`loadOlder()` does not throw today, §3.3 item 4; the authorized catch guards that
command boundary against a contract change and maps any throw to the same
`incomplete` state.)
(c) **Malformed data.** Malformed event data or file entries MUST be ignored
without rendering a row and without throwing.
`INS-001` authorizes exactly the exception boundary in (a) (the preview command)
and the one in (b) (the backfill paging step) and nothing else; the implementation
MUST NOT add any other `try`/`catch` or blanket error handling. Because the human
explicitly authorized those two boundaries, they satisfy the repository's
no-try/catch policy; no further handler is approved.
*Trace: DEC-006, DEC-007, INS-001, INT-001.*

**R-016 — Live window updates.**
The rendered rows MUST follow the viewed session's event window: when the window
publishes an append or prepend, the rows for the newly loaded events MUST be
rendered without a reload or a second activation.
*Trace: DEC-003, INT-001.*

---

## 3. Architecture and component boundaries

### 3.1 Repository layout (execution worktree)

```text
<worktree_root>/
  package.json          # @local/dsh-files-tab, private, type module, exports ., ./client, dsh bundle+client
  index.js              # Host half: export function apply() {}   (inert)
  cordis.patch.yml      # - insert: [{ id: files-tab, name: '@local/dsh-files-tab' }]
  client.js             # hand-written client module (classic script, no ESM syntax)
  tests/                # node --test unit tests (offline, no dependencies) + small event fixtures
  integration/          # offline fixture provisioner, Playwright UI checks, cleanup
  .hai/                 # existing mission-control project — nested, independent, untouched
  devlogs.md            # project devlog (existing)
  logs/hai-build-loop/  # run evidence (untracked output)
```

Non-normative: the base commit contains only `.hai/`, `devlogs.md`, and `logs/`;
the scaffold above is what this intent adds. `.hai/` already contains its own
`package.json`, `node_modules`, `scripts/`, `scripts/validate-state.ts`, and
`state.yaml`; the root package is a separate npm project.

### 3.2 Runtime boundaries

| Layer | Owner | Contract used | Direction |
| --- | --- | --- | --- |
| Host (Node) | this bundle's `index.js` + `cordis.patch.yml` | one inert Loader row; the row's existence puts the package's `dsh.client` half into the browser graph | contributes nothing at runtime |
| Browser boot | shipped `dsh-client-modules` | `window.__DSH_BOOT__` graph row; `window.__ModuleLoader__.load`; baseline `react` | loads this one script |
| Slot system | shipped `dsh-client-ui-renderer` / `dsh-client-ui-slots` | `ctx.slots.inject` + `ctx.slots.register` into `conversation.view` (list kind, session scope) | registration only |
| Conversation shell | shipped `dsh-client-ui-conversation` | projects list entries (ascending `order`) into the tab strip; mounts only the active view via `renderSlot(..., { only })`; persists the per-session view choice | renders this view when selected |
| Session data | shipped `dsh-api-session-controller` | `ctx.sessions.binding(sessionId).eventSource` (contiguous window), `SessionFace.loadOlder()`, `useSession` snapshot (`hasMore`, `loadingOlder`, `openState`), `ctx.sessions.list` (`cwd`) | read-only |
| Right sidebar | shipped `dsh-client-ui-sidebar-right` | `ctx.sidebarRight.openResource(address)`; shipped file preview types claim `dsh-resource://file/**` for session scope | outbound command, no HTTP |
| Copy / locale | shipped `dsh-client-locale` | `ctx.locale.register(ns, { en, zh })`; entry `locale` declaration supplies `t` | registration only |

The shipped deliverables **client** package is deliberately not a dependency:
the plugin reads only the durable `deliverables/presented` session event type and
never the deliverables components, services, or HTTP routes.

### 3.3 Verified shipped contracts this design depends on

All paths below are relative to
`/home/rohan/.local/share/mise/installs/node/24.21.0/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/`.

1. `conversation.view` is a **list** slot with owner props
   `{ inspectCall, viewRequest, openView, completeViewRequest }`
   (`dsh-client-ui-conversation/lib/types/client/contract/slots.d.ts`).
   List entries accept `{ id, order, label }`, where `label` is a string or a
   thunk (`dsh-client-ui-slots/lib/types/index.d.ts`, `SlotLabel`).
2. The conversation package projects entries in ascending order into the tab strip
   (`viewTabs()`), drops `trajectory` when Developer Tools are disabled, renders
   `role="tab"` buttons inside `[data-conversation-tabs]`, and mounts only the
   active view (`renderSlot('conversation.view', ..., { only: viewId })`).
   Strip visibility is `!hideChrome && tabs.length > 1`
   (`dsh-client-ui-conversation/lib/client.js`).
   Shipped occupants: `chat` (`order: 0`, `dsh-client-ui-chat`), `trajectory`
   (`order: 10`, `dsh-client-ui-trajectory`).
3. `SessionBinding` exposes `{ sessionId, session, eventSource, ctx }`; the event
   window is `{ entries, hasMore, revision, change }` with entries of
   `{ type: 'event', event } | { type: 'transient', event }`
   (`dsh-api-session-controller/lib/types/client/contract/events.d.ts`,
   `.../client/sessions/service.d.ts`). `SessionSnapshot` exposes `openState`
   (`'cold' | 'loading' | 'open' | 'error'`), `hasMore`, and `loadingOlder`
   (`.../contract/snapshot.d.ts`). `SessionBinding.session` exposes
   `loadOlder()` and `getSnapshot()` (`.../contract/session.d.ts`,
   `.../sessions/session.js`), so an async loop can read the live snapshot after
   each await instead of the render-time value.
4. The initial history page and `loadOlder()` share
   `HISTORY_PAGE_OPTIONS = { maxMessages: 500, turnWindow: { minMessages: 50, minTurns: 2 } }`;
   `loadOlder()` is a no-op when the session is not open, `hasMore` is false, or
   another page is loading; it never throws (failures are swallowed after a
   console error) (`dsh-api-session-controller/lib/client.js`, `doOpen`,
   `loadOlder`).
5. `present` appends exactly one durable event per successful final result:
   `deliverables/presented` with `{ turn, callId, files }`, where `files` items are
   `{ path, description? }`; failed/interrupted calls append nothing
   (`dsh-tool-present/lib/index.js` lines ~60–125;
   `dsh-tool-present/lib/types/types.d.ts` registers the event in `SessionEventMap`;
   `dsh-session/lib/types/known-event-types.d.ts` covers durable event types).
6. The shipped deliverables UI folds the same events **per turn only** for its
   end-of-turn cards (`dsh-client-ui-deliverables/lib/client.js`,
   `deliverablesDefinition`); no session-wide list exists. In 0.2.0-rc.2 the
   delivery card also auto-reads the desktop host on mount: a `useEffect` calls
   `reloadPresentedHost()` while `host === null`, and `readHost` issues a plain
   `fetch("/api/present.host")` (`PRESENT_HOST_PATH`), so that GET is expected page
   traffic whenever a transcript containing a delivery card mounts. Only the card's
   per-file menu reaches `api/present.open`
   (`PRESENT_OPEN_PATH = "/api/present.open"`); no other consumer was found. This
   plugin uses neither route and issues no request of its own (R-013).
7. Preview: the shipped chat opens files with
   `ctx.sidebarRight.openResource(fileAddressFor(sessionId, cwd, path))`
   (`dsh-client-ui-chat/lib/client.js`, chat registration `openFile`;
   `dsh-util-workspace-path/lib/index.js`, `fileAddressFor`/`sessionFileAddress`),
   and the document/image preview types claim session-scoped file addresses; the
   shipped text fallback's `canOpen` is verified in
   `dsh-client-ui-sidebar-documentpreview/lib/client.js`
   (`patterns: ["dsh-resource://file/**"]`,
   `canOpen: (address) => parseFileAddress(address)?.scope === "session"`).
   `openResource` throws for an address no registered tab type claims
   (`dsh-client-ui-sidebar-right/lib/client.js`, `placeResource`).
8. Client-module loader: a bundle is `dsh.client` metadata in its `package.json`
   plus `exports["./client"]`; factories receive a synchronous `require` over the
   module table; baseline modules need no declaration, non-baseline ones would
   need `dsh.client.external`
   (`dsh-client-modules/lib/types/client/manifest.d.ts`,
   `dsh-client-modules/lib/types/index.d.ts`).
9. Local-plugin pattern proven in this workspace by `@local/dsh-turn-rewind`
   (`/home/rohan/1_Projects/dsh_plugins/dsh-turn-rewind/{package.json,index.js,cordis.patch.yml,client.js}`):
   inert `apply()`, one patch row, one hand-written `client.js` with
   `window.__ModuleLoader__.load`, `require('react')`, `ctx.effect` for styles and
   dictionaries, `ctx.slots.inject(...)` around `ctx.slots.register(...)`.
10. Per-session conversation view preference: the shipped store persists at
    `localStorage['dsh.conversation.<sessionId>']` as JSON
    `{ draft, view, viewRequest }`, and `readConversationViewPreference` reads
    `stored.view` before the Slot store materializes
    (`dsh-client-ui-conversation/lib/client.js`, `CONVERSATION_STORE_KEY`,
    `readConversationViewPreference`). The session selection store persists
    `localStorage['dsh.sessions.current']` as `{ "sessionId": ... }`
    (`dsh-client-store/lib/index.js`, `attachPersistence`). Both are used only to
    drive tests, not by the plugin.
11. The workspace sidebar hides subagent sessions:
    `sessionVisible` returns `false` when `session.origin === 'subagent'`
    (`dsh-client-ui-workspace/lib/client.js`), so a subagent child cannot be
    opened from the sidebar even when its log is present.
12. Workspace storage is the shipped v2 domain `workspaceDomainSpec`
    (`dsh-workspace/lib/types/spec.d.ts`): unit `{ name: "workspace", version: 2 }`,
    `global` fields `initialized`, `workspaceIds`, `archivedSessionIds`,
    `pinnedSessionIds` (plus optional `defaultWorkspaceId`), and a `workspaces`
    table keyed by workspace id with records `{ path, title, sessionIds,
    createdAt, updatedAt }` (ISO-8601 strings; `sessionIds` order is display
    order). The on-disk shape is `{ unit, global, tables: { workspaces } }` as
    verified in `~/.dsh/storages/workspace.json`.

### 3.4 Component boundaries (single plugin)

| Component | Responsibility | May depend on |
| --- | --- | --- |
| Bundle manifest | identity, patch, client row metadata | nothing |
| Host row (`index.js`) | inert; exists only to publish the client half | nothing |
| `client.js` factory | register locale dictionaries, one scoped style tag, one slot entry | `react` (require), client services (`slots`, `sessions`, `sidebarRight`, `locale`) |
| Fold/validation/decision helpers (inside `client.js`) | pure event-data → rows; pure backfill decisions; pure failure mapping | nothing |
| Address helper (inside `client.js`) | pure path → session file address | nothing |
| `FilesView` / `FilesViewBody` component | stateful half: hooks, commands, one backfill start; presentational half: emit the §6.6 DOM from a pure row/status model | injected face + standard session props |
| Integration scripts | offline fixture + browser checks | Playwright from `.hai/node_modules` |

There is exactly one plugin and one client module. No other component may read or
write the view's DOM, and no shipped file is edited.

---

## 4. Data model, I/O contracts, validation, and state ownership

### 4.1 Inputs

**I-1. Session event window (read-only).**
Source: `ctx.sessions.binding(sessionId).eventSource` (an `ObservableSnapshot`).
Shape: `{ entries: SessionEventLikeEntry[], hasMore: boolean, revision: number, change }`;
`SessionEventLikeEntry = { type: 'event', event: SessionEvent } | { type: 'transient', event: AssistantLiveChunkEvent }`.
Only entries with `type === 'event'` and `event.type === 'deliverables/presented'`
are read. Entries are contiguous and ordered by `seq`; prepends add older entries
at the front, appends add newer entries at the end.

**I-2. `deliverables/presented` payload.**
`{ turn: number (≥1, safe integer), callId: string (non-empty), files: Array<{ path: string, description?: string }> }`.
Validation is identical to the shipped predicates (`isPresentedData`,
`isPresentedFile` in `dsh-client-ui-deliverables/lib/client.js`):
event data is a non-null non-array object with `turn` a safe-integer ≥ 1, `callId`
a non-empty string, and `files` an array; each file is a non-null non-array object
with a string `path` whose `trim()` is non-empty and, when present, a string
`description`. Invalid data or file entries are ignored (R-015c).

**I-3. Session snapshot (read-only).**
`useSession` provides `hasMore`, `loadingOlder`, `openState`
(`'cold' | 'loading' | 'open' | 'error'`). `openState` is the gate for backfill
start and completion (R-008).

**I-4. Session cwd (read-only).**
`ctx.sessions.list.getSnapshot().byId[sessionId]?.cwd`, read at action time, used
only for address construction (same source the shipped chat uses).

### 4.2 Derived model

```ts
interface FilesRow {
  path: string;          // exact declared string (identity)
  description?: string;  // description of the newest declaration, if any
  seq: number;           // seq of the newest declaration
  index: number;         // index within that event's files[]
}
// rows sorted by (seq, index) descending; seq/index also exposed as row attributes
```

**Fold rules (R-003, R-004, R-016).**
1. Iterate the window's `entries` in their contiguous order; ignore transient
   entries and every event type other than `deliverables/presented`.
2. For each declaration `{ path, description }` at `(seq, index)`, if `path` is
   invalid skip it.
3. Keep one entry per distinct `path`; replace the stored row when
   `(seq, index)` is greater than the stored `(seq, index)`; the stored
   `description` becomes the newer declaration's description **including its
   absence** (do not keep a stale older description).
4. Sort the final rows by `(seq, index)` descending.
5. The fold is order-independent over the concatenation of all loaded pages, so a
   prepend or append republishes the same rules over the larger set.

**Row render model (R-015a).** `rowModels(rows, previewErrorPath)` returns
`RowModel[]`, where `RowModel = FilesRow & { status: 'ok' | 'error' }`: the rows in
order with `status: 'error'` on the row whose `path` equals `previewErrorPath` and
`'ok'` otherwise, plus `empty: rows.length === 0`. The component renders from this
model only; the failure itself never edits the fold.

**Empty state (R-005):** `rows.length === 0`.

**Backfill decision (R-008, R-015b).**

```ts
type BackfillState = 'running' | 'complete' | 'incomplete';
type StartDecision = 'wait' | 'page' | 'complete' | 'incomplete';
type StartedRef = { current: boolean };   // owned by FilesView, one per mount
startBackfill({ openState, hasMore, started }): StartDecision
nextBackfill({ before, after, pageResult }): 'continue' | 'complete' | 'incomplete'
```

Rules (pure; unit-tested as T-U-08, T-U-15):

- `startBackfill` returns `'wait'` immediately when `started === true`: this
  activation's single loop already owns the transition, so a snapshot change or a
  second call while the loop runs can never start another loop. Otherwise:
  `openState === 'open'` → `hasMore ? 'page' : 'complete'`; `openState === 'error'`
  → `'incomplete'`; otherwise (`'cold'`, `'loading'`) → `'wait'`. While the
  decision is `'wait'` the view keeps `data-dsh-files-backfill="running"`, does not
  call `loadOlder()`, and ignores a `hasMore: false` observation; the decision is
  re-evaluated when the session snapshot changes (no timers).
- `nextBackfill`: `after.openState === 'error'` or `after.openState !== 'open'` →
  `'incomplete'`; `pageResult === 'error'` → `'incomplete'`; `!after.hasMore` →
  `'complete'`; `!grew(after, before)` → `'incomplete'`; otherwise `'continue'`,
  where `grew` means the window's entry count increased or its first entry's `seq`
  decreased.
- **Ownership of `started` (reviewer F-3-04).** The flag lives in the stateful
  `FilesView` wrapper as a per-activation `StartedRef` (a React `useRef(false)`
  created by the mount), **not** in the injected face, which the shipped renderer
  caches per (entry × binding) and reuses across activations. The wrapper's
  decision effect (keyed on `openState` and `hasMore`) evaluates
  `startBackfill({ openState, hasMore, started: started.current })` on mount and on
  every session-snapshot change; only a `'page'` decision calls the injected
  `backfill({ started, onState })`, and it does so at most once per mount. That one
  call is the only loop: it sets `started.current = true` synchronously before its
  first `loadOlder()` and never clears it while mounted. Every later evaluation
  (after `started.current` becomes true, including every snapshot republish while
  the first page is unresolved) therefore returns `'wait'` or reads a terminal
  state, so a snapshot republish cannot start a second loop, issue a duplicate page
  request, or flip `running` to `incomplete` while the first loop is still
  succeeding. Cancellation is *not* tied to the decision effect: the loop's cancel
  is invoked by a mount-scoped effect cleanup, so a snapshot change cannot cancel a
  running loop either (T-U-17). A remount (a second activation) creates a new ref
  and may page again. No timers, no automatic retry.
- The loop reads live session state after each await: it re-reads
  `binding.session.getSnapshot()` (live `openState`, `hasMore`, `loadingOlder`) and
  the live event window, never the values captured at render time.
- The paging call is wrapped by the single authorized boundary helper
  `attemptPage(loadOlder) -> 'ok' | 'error'` (INS-001); `'error'` is passed to
  `nextBackfill` as no progress.

### 4.3 Outputs and commands

**O-1. Rows.** Rendered in the view; the `data-dsh-files-*` attributes in §6.6 are
the machine-readable form for tests and are not a public API.

**O-2. Preview command.** `ctx.sidebarRight.openResource(address)` where
`address = fileAddressFor(sessionId, cwd, row.path)`:
- normalization: `\` → `/`; strip leading `./` runs;
- if the path is workspace-relative → `sessionFileAddress(sessionId, path)`;
- if absolute and equal to `cwd` → `sessionFileAddress(sessionId, "")`;
- if absolute and inside `cwd` → `sessionFileAddress(sessionId, pathWithoutCwdPrefix)`;
- otherwise → `sessionFileAddress(sessionId, absolutePath)`;
- `sessionFileAddress(sessionId, path)` = `dsh-resource://file/session/` +
  `encodeURIComponent(sessionId)` (keeping `:` literal) + `/` + each path segment
  encoded (keeping `:` literal, `/` separators preserved).
This is a copy of the shipped browser-safe helper (`dsh-util-workspace-path` via
`dsh-client-ui-chat`), adapted per R-012. There is no second output: the plugin
sends no HTTP request and writes no state.

### 4.4 State ownership

| State | Owner | Persistence | Notes |
| --- | --- | --- | --- |
| Session events, turns, seq, callId, cwd | Host / session log | durable, owned by DSH | read-only here |
| Folded rows | this view | derived per render (memoized on the window snapshot) | no copy stored |
| Backfill state (`running/complete/incomplete`) | this view | transient (React state) | resets per mount |
| Per-activation `started` flag (`StartedRef`) | `FilesView` wrapper | transient (`useRef`, one per mount) | passed to the injected `backfill`; never stored in the cached face; resets on remount |
| Preview error path (one row) | this view | transient | cleared on the next activation or unmount |
| Selected conversation view | shipped conversation store | `localStorage`, per session | written by shipped code when a tab is clicked; this plugin writes nothing |

Explicit non-writes: no session append, no Host state mutation, no settings
change, no profile change at runtime, no `.hai/` file change, no new
localStorage/sessionStorage/IndexedDB/cookie keys, no new Host route, no HTTP
request.

---

## 5. User/system flows

**F-01 — Tab projection.**
1. Browser boots the client graph; this bundle's factory registers the `files`
   entry with `conversation.view` (id `files`, order 5, label `Files`).
2. The conversation shell projects entries ascending: Chat (0), Files (5),
   Trajectory (10) — Trajectory absent only if Developer Tools are disabled
   (shipped rule).
3. Header renders `Chat · Files · Trajectory` with Files not selected; Chat stays
   the default view (shipped fallback).

**F-02 — First activation, deferral, and rendering.**
1. User clicks `Files`; the shipped shell mounts only this view.
2. First render reads the window and folds rows, but the backfill status is
   **not** derived from `hasMore` alone: if the session snapshot is not yet
   `open`, the status is `running`, no `loadOlder()` call is made, and a
   `hasMore: false` value is ignored (deferred, not skipped). The rows loaded so
   far are still rendered (possibly the empty state).
3. When the snapshot becomes `open`, the decision is re-evaluated once: `hasMore:
   false` → `complete`; otherwise the bounded paging loop starts and the rows
   update as the window republishes; status ends `complete` or `incomplete`.
4. New declarations appended later appear without reload (R-016).

**F-03 — Row preview.**
1. User activates a row (click anywhere on it, or Enter/Space on its focused
   button).
2. View computes the session address for the row's path and calls
   `ctx.sidebarRight.openResource(address)` through the single preview command
   boundary (INS-001).
3. Right sidebar opens/expands, shows a file tab titled with the file's basename,
   bound to the viewed session; unsupported types fall back to the shipped text
   preview.
4. List state is unchanged. If the command throws, F-07a applies.

**F-04 — removed in v2.** The v1 row-action menu flow (metadata fetch, native
open, reveal, menu error handling) is withdrawn by DEC-006 as amended (H4). No
row exposes a menu or a secondary action; a reader of v1 must not implement
`loadHost`/`openNative`, menu DOM, menu locale keys, or `api/present.*` calls.

**F-05 — Live window change.**
Window publishes append/prepend → the injected selector re-renders → fold runs on
the new snapshot → rows update (newest first, latest description, coordinates).

**F-06 — Empty session.**
A session with no `deliverables/presented` events (and any number of turns), once
open, shows the empty state, zero rows, and no error. `data-dsh-files-backfill` is
`complete` when the open session reports `hasMore: false`; if paging had to run, it
ends `complete` or `incomplete` with zero rows. While the session is still opening,
the status stays `running` per F-02 and is never `complete` before it is open.

**F-07 — Failure branches.**
- F-07a Preview throws (an address no sidebar tab type claims) → row error status
  visible, console error, no list change, no retry.
- F-07b Backfill stops early (a paging step throws or no progress) →
  `data-dsh-files-backfill="incomplete"` plus the visible "older files may be
  missing" status; loaded rows stay listed.
- F-07c Malformed event/file data → declaration ignored; no row, no throw; the
  rest of the list is unaffected.

---

## 6. API/interface sketch (non-implementing)

### 6.1 Package manifest (root `package.json`)

```jsonc
{
  "name": "@local/dsh-files-tab",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "description": "Files tab listing files presented in the viewed session.",
  "exports": { ".": "./index.js", "./client": "./client.js" },
  "dsh": {
    "bundle": { "patch": "./cordis.patch.yml" },
    "client": {
      "platform": "web",
      "immediately": true,
      "inject": [
        "@deepseek-ai/dsh-client-ui-conversation",
        "@deepseek-ai/dsh-api-session-controller",
        "@deepseek-ai/dsh-client-ui-sidebar-right",
        "@deepseek-ai/dsh-client-locale"
      ]
    }
  }
}
```
No `dependencies`, no `devDependencies`, no `scripts` that need installation.
`immediately` matches the proven local pattern; the inject list names the client
rows this bundle composes after (all four are shipped client rows — verified
`dsh.client` metadata in their `package.json`). The deliverables client package is
deliberately absent (R-003 reads durable events, not its services).

### 6.2 Host row (`index.js`, `cordis.patch.yml`)

```js
/** Host half of the files-tab bundle; the Client module owns the UI. */
export function apply() {}
```

```yaml
# Files-tab bundle: one inert Host row carrying the Client half.
- insert:
    - id: files-tab
      name: '@local/dsh-files-tab'
```

### 6.3 Client module registration (`client.js`)

```js
window.__ModuleLoader__.load({
  id: '@local/dsh-files-tab',
  factory(require) {
    const React = require('react');
    // pure helpers (fold/validate/address/basename/backfill decisions/failure mapping)
    return {
      inject: ['slots', 'sessions', 'sidebarRight', 'locale'],
      apply(ctx) { /* style effect, locale effect, slots.inject(...) */ },
      testing: { /* pure helpers + FilesView/FilesViewBody for DOM-free tests (SD-05) */ },
    };
  },
});
```

Registration options (exact values required by R-002):

```ts
ctx.slots.inject('conversation.view', () =>
  ctx.slots.register({
    name: 'conversation.view',
    id: 'files',
    order: 5,
    label: 'Files',            // literal string; not localized (SD-07)
    locale: 'filesTab',        // synthesizes the `t` prop for component copy
    inject: (sessionId) => FilesInjectedFace,
  }, FilesView)
)
```

The `testing` object exposes, at minimum: `foldRows`, the I-2 validators,
`fileAddressFor`, `basename`, `startBackfill`, `nextBackfill`, `attemptPreview`,
`attemptPage`, `rowModels`, `FilesView`, and `FilesViewBody`. Nothing at runtime
reads `testing`.

### 6.4 Injected face (per session binding)

```ts
type StartedRef = { current: boolean };  // created by FilesView, one per mount

interface FilesInjectedFace {
  hooks: { eventWindow: ObservableSnapshot<SessionEventWindow> }; // → prop useEventWindow
  backfill: (opts: { started: StartedRef; onState: (s: BackfillState) => void }) => () => void;
  preview: (path: string) => 'ok' | 'error'; // attemptPreview(openResource, fileAddressFor(...))
}
```

`hooks` values become selector-hook props via the shipped renderer
(`bindInjectSources`); that is why the component consumes `useEventWindow`
rather than a raw observable. `backfill` and `preview` are plain functions
created per entry × session binding (the shipped renderer caches the inject face
per binding). **The cached face is stateless with respect to paging**: each
`backfill({ started, onState })` call creates a fresh loop closure (its own cancel
flag and async driver) that reads and writes the caller-owned `started` ref and
reports status through `onState`. `FilesView` — the stateful half — owns
`started` (a per-mount `useRef(false)`), calls `backfill` at most once per mount
from its decision effect, and keeps the returned cancel in a ref that a
mount-scoped effect invokes on unmount; a snapshot change therefore neither
restarts nor cancels the loop. An unmount during paging performs no further
`loadOlder()` and no further state write (T-U-17). No loop state survives a call or
is shared between activations.

`preview` is the only exception boundary besides backfill: it calls
`attemptPreview((address) => ctx.sidebarRight.openResource(address), address)`,
which catches a thrown command, logs it with `console.error`, and returns
`'error'`; `'ok'` otherwise (INS-001, R-015a). No other `try`/`catch` exists in
the plugin.

Non-normative robustness: if `ctx.sessions.binding(sessionId)` is absent when the
face is built, the face exposes a stable empty window source and a no-op `backfill`
so the view renders its empty state instead of throwing into the header. This is a
guard, not an exception handler, and is not covered by INS-001. The session-scoped
slot normally guarantees a binding (the shipped `chat` entry throws in that case);
rendering an empty tab is the smaller failure.

### 6.5 Component props

```ts
interface FilesViewProps extends Omit<FilesInjectedFace, 'hooks'> {
  useEventWindow: <T>(select: (w: SessionEventWindow) => T) => T; // from the injected hooks
  sessionId: SessionId;                       // standard session prop
  useSession: <T>(select: (s: SessionSnapshot) => T) => T; // standard session prop
  t: (key: FilesCopyKey, vars?: Record<string, string | number>) => string; // from `locale`
  // shipped owner props are accepted and unused: inspectCall, viewRequest, openView, completeViewRequest
}

interface FilesViewBodyProps {                // pure presentational half (SD-05)
  models: RowModel[];                         // rowModels(rows, previewErrorPath)
  empty: boolean;
  backfill: BackfillState;
  onActivate: (row: FilesRow) => void;
  t: (key: FilesCopyKey, vars?: Record<string, string | number>) => string;
}
```

`FilesView` is the stateful half (hook props, backfill, preview command, local
state); it returns `React.createElement(FilesViewBody, props)` and nothing else.
`FilesViewBody` is the only component that emits the §6.6 DOM, so a DOM-free test
can materialize it with a React stub, walk the returned element tree, and assert
the rendered failure/status attributes without a browser (T-U-16).

### 6.6 DOM contract (agent-owned testability surface, SD-05)

| Selector | Meaning |
| --- | --- |
| `[data-plugin="@local/dsh-files-tab"]` on a `<style>` element | CSS installed by this plugin |
| `[data-dsh-files-tab]` | view root (present for empty and non-empty lists) |
| `[data-dsh-files-backfill]` | value `running` \| `complete` \| `incomplete`; always present on the root |
| `[data-dsh-files-row][data-dsh-files-path][data-dsh-files-seq][data-dsh-files-index]` | one row per path, in render order, on the row's `<li>` |
| `[data-dsh-files-row] button` | the row's single activation control (opens the viewer) |
| `[data-dsh-files-empty]` | empty-state container |
| `[data-dsh-files-status="error"]` | row error status for a preview failure, on the failed row |
| `[data-dsh-files-backfill-label]` | visible status text for `running`/`incomplete` |

Accessible names (literal English, localized copy may differ): the row's
activation button is named by the displayed basename plus the newest description
when present; the view root has `aria-label` equal to the literal `Files`.

Structure: a `<ul>` of `<li data-dsh-files-row …>` items, each containing exactly
one `<button type="button">` that fills the row and performs the activation on
click, `Enter`, and `Space` (native button semantics). There are **no**
menu/action elements: `[data-dsh-files-menu]`, `[data-dsh-files-action]`,
`[role="menu"]`, `[role="menuitem"]`, and any chevron control are absent
(R-007); no nested interactive elements exist inside the row.

Names are namespaced `data-dsh-files-*` deliberately: the shipped right-sidebar
files tab already uses `data-files-*` (`data-files-row`, `data-files-path`,
`data-files-root`, `data-files-state`) — verified in
`dsh-client-ui-sidebar-files/lib/client.js` — so reusing them would make
integration selectors ambiguous.

### 6.7 Copy / locale

Namespace `filesTab`, dictionaries `en` and `zh` with identical keys (SD-07):

| Key | English |
| --- | --- |
| `empty.title` | No files presented in this session yet. |
| `empty.hint` | Files declared with the present tool appear here. |
| `backfill.running` | Loading older files… |
| `backfill.incomplete` | Some older files may be missing. |
| `status.previewError` | Could not open this file. |

No action, menu, native-open, reveal, or copy-path keys exist (DEC-006 as
amended). Tab label stays the literal `Files` (R-002); it is not routed through
`t`.

### 6.8 Backfill loop contract

Two cooperating halves; the wrapper owns the flag and the face owns no state
between calls (reviewer `F-3-04`).

```text
# (a) FilesView (stateful wrapper), once per mount:
started   = useRef(false)                  // the per-activation flag; NOT in the face
cancelRef = useRef(null)                   // the running loop's cancel, if any
state     = 'running'                      // terminal states never pre-open

effect A on [openState, hasMore]:          // decision only; never cancels the loop
  if state is terminal: return
  if started.current: return               // the one loop already owns the transition
  d = startBackfill({ openState, hasMore, started: started.current })
  if d == 'wait':       state = 'running'; return   // no loadOlder, ignore hasMore
  if d == 'incomplete': state = 'incomplete'; return
  if d == 'complete':   state = 'complete';   return
  // d == 'page' and the session is open: the single loop for this activation
  cancelRef.current = backfill({ started, onState })   // at most one call per mount

effect B on []:                            // mount-scoped
  return () => { if (cancelRef.current) { cancelRef.current(); cancelRef.current = null } }
```

```text
# (b) injected backfill({started, onState}) — a fresh closure per call, no cross-call state:
if started.current:
  return a no-op cancel                    // already started; the wrapper calls this once
started.current = true                     // before the first page; never cleared here
cancelled = false
start async driver:
  while not cancelled:
    before = live (entries.length, entries[0]?.event.seq)
    pageResult = attemptPage(loadOlder)    // INS-001 boundary; never rethrows
    after  = live (openState, hasMore, entries.length, entries[0]?.event.seq)
    switch nextBackfill({ before, after, pageResult }):
      'continue': next iteration
      'complete': if not cancelled then onState('complete'); stop
      'incomplete': if not cancelled then onState('incomplete'); stop
return () => { cancelled = true }          // idempotent; called by effect B on unmount
```

Stop conditions and start decisions are pure and unit-testable (SD-04). The
wrapper's evaluation of `startBackfill` is what makes the loop start at most once
per activation: after the loop has set `started.current = true`, every later
evaluation returns `'wait'` (or a terminal state), so a snapshot-churn burst
during paging re-renders only — it cannot start a second loop, cannot issue a
duplicate page request, and cannot flip `running` to `incomplete` while the first
loop is still succeeding (T-U-15). Because the cancel is owned by the mount-scoped
effect B rather than by the decision effect A, a snapshot change cannot cancel a
running loop. The loop reads live session state after each await — never the
render-time snapshot — so a concurrent chat page-load cannot make it spin, and a
false `hasMore: false` observed before the session is open cannot terminate it.
Unmounting cancels through the `backfill` return value (effect B's cleanup) and
leaves no late state write (T-U-17). A second activation of the view is a new mount
with a fresh `StartedRef` and may page again. The face object itself may be cached
per binding; no loop or flag state is stored on it.

### 6.9 Integration/test interfaces

All commands in this list run with `DSH_HOME=<run>/dsh-home` exported unless a
step names another home.

- Fixture home: `DSH_HOME=<run>/dsh-home`; sessions root `<run>/dsh-home/sessions`;
  storage `<run>/dsh-home/storages/workspace.json` (schema in §10.2).
- Isolated profile: `dsh --profile hai-files-tab-fixture --from-default-profile web --dump-config`,
  then `dsh plugin --profile hai-files-tab-fixture add <worktree_root>`.
- Server: `DSH_HOME=<run>/dsh-home dsh --profile hai-files-tab-fixture --port 0 --no-open`
  prints `dsh web: http://127.0.0.1:<port>/?token=<token>` to its log; the token
  URL is written to `<run>/web-url.txt` (mode 600) and used by Playwright. The
  provisioner starts this server detached, records its PID in `<run>/web.pid` and
  its port in `<run>/web.port`, so the separate UI-check and cleanup processes can
  reach and stop it.
- Browser: `require('<worktree_root>/.hai/node_modules/playwright')` (installed
  Playwright 1.62.1; no install step).
- Live-profile evidence (read-only; the live profile is never written and never
  passed to `dsh`): `LIVE=$HOME/.dsh/profiles/web`; `sha256sum` of the five
  installer-managed files, `ls -la "$LIVE"`, and a normalized listing of
  `"$LIVE/node_modules/@local"` are recorded before and after the run and must be
  identical (G-7). Live access is limited to `sha256sum`, `ls`, `find`, and
  existence tests.
- Isolated installer round-trip (G-7): a fresh profile `files-tab-installer` is
  created from the shipped web template inside the disposable `$RUN/dsh-home`
  (`dsh --profile files-tab-installer --from-default-profile web --dump-config`),
  then `dsh plugin --profile files-tab-installer add "$BUNDLE"` (default
  `$BUNDLE=$(pwd)`, the worktree root) and `remove @local/dsh-files-tab` run there
  only. No copy of the live profile is made. `dsh --dump-config` is **not**
  read-only: shipped `prepareProfile` unconditionally runs
  `writeFileSync(join(profile.dir, "cordis.yml"), PROFILE_ROOT_CONFIG)`
  (`dsh/lib/profile-boot-BZ2ZjNWi.js`; `PROFILE_ROOT_FILENAME = "cordis.yml"`), so
  the baseline dump is taken on the isolated profile and its write is recorded;
  that is exactly why the live profile is never passed to any `dsh` command. The
  shipped installer the CLI uses is `runPluginCommand` → pnpm in the profile dir →
  `reconcile` (adds/removes the bundle name in `package.json`'s
  `dsh.profile.bundles`). Installer-managed files are `package.json`,
  `cordis.patch.yml`, `cordis.yml`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`; the
  shipped template creates the first four (no lock, no `node_modules`), and the
  installer also writes `node_modules` links plus
  `.plugin-manager/logs/operation-*` logs (disclosed residue, §12 G-7).

---

## 7. Assumptions and agent decisions

### 7.1 Assumptions (soft; from `.hai` plus new ones)

| ID | Assumption | If false |
| --- | --- | --- |
| ASM-001 | The client-hmr transport stat-polls each graph row's client bundle, so editing `client.js` rebuilds the plugin in an open page without a refresh. | Iteration needs a plugin re-registration toggle or page reload; no product behavior changes. |
| ASM-002 | Installing one more local bundle into a web profile stays stable despite the profile being rewritten historically by refactory-dsh healing. | The plugin disappears until reinstalled or the profile entry is made durable; the isolated installer round-trip (G-7) still proves the mechanism without touching the live profile. |
| ASM-003 | **No longer applicable in v2.** It assumed the shipped `api/present.open` / `api/present.host` routes were an acceptable integration point. The amended DEC-006 removes native actions, so the plugin uses no route at all. | — (no consequence; retained for ID stability). |
| ASM-004 | Auto-loading the session's older history pages on first activation is acceptable for typical session sizes. | Very long sessions make the first open slower; the fallback is lazy paging or a Host query (out of scope here). `SD-04` caps the loop with progress checks, and `R-015b` makes an early stop visible. |
| ASM-005 | Files declared by `present` remain present and accessible when the tab is used later. | A moved/deleted file: the shipped preview still opens and shows its own failed-body state, or `openResource` throws and R-015a applies; the list itself is unaffected. |
| ASM-006 | The live UI at `http://127.0.0.1:3080` cannot be authenticated by automation: every request is 401 unless it carries a signed, authority-bound cookie; the launch token is printed once at process start and is not recoverable from the running server; the `my-webbridge` Chrome holds no such cookie and the tunnel authority is behind Cloudflare Access. Verified at spec time (Appendix A). | If an authenticated page becomes available, the same Playwright script can be pointed at it via the URL environment variable (diagnostic mode, §10.1); no product change. Rendered evidence currently comes from a disposable isolated instance (`SD-08`). |
| ASM-007 | The pinned fixture session logs and the files they declare stay byte-identical and on disk. Verified at spec time with sha256 + existence (Appendix A). | The integration script fails with a precise message naming the missing fixture/path; replace the fixture with another pinned session. |
| ASM-008 | The shipped `conversation.view` contract (list options, ascending order, only-active-view mounted, strip rules), the per-session view-preference key, and the shipped `deliverables/presented` payload remain as verified for 0.2.0-rc.2. | A shipped change to the slot, store, or event contract requires a plugin update; the plugin never patches the shipped code. |
| ASM-009 | The isolated fixture instance runs the same shipped `web` profile template and the same installed 0.2.0-rc.2 packages as the live profile, so its rendered evidence is representative. | Re-run the UI checks against a human-authenticated live page; no product change. |
| ASM-010 | A hand-written plain-script `client.js` served from `exports["./client"]` is accepted by the shipped client-module loader without a build artifact. | The bundle would need the deployment's client build tooling; the plugin contract (R-011) would change. Verified for `@local/dsh-turn-rewind` in an isolated instance (Appendix A). |
| ASM-011 | The shipped web template is a faithful composition base: a profile created with `--from-default-profile web` in the disposable `$RUN/dsh-home` composes the same shipped loader rows as the live profile's shipped portion, and a local `link:` bundle installed there composes exactly one additional row. This is a **template** assumption, not a claim that the live profile's own local-bundle stack is reproduced: the live profile's local bundles, their relative `node_modules/@local` links, and its `dsh.profile.bundles` order are neither copied nor claimed. | If the shipped template's composition differs, G-7's baseline dump records it and the one-row delta and post-remove dump equality fail loudly; installer mechanics would then need re-verification. The live profile is unaffected either way: it is only read (`sha256sum`, `ls`, `find`), never written and never passed to `dsh`. |

### 7.2 Agent decisions (`SD-*`, reversible)

| ID | Decision | Rationale / affected IDs |
| --- | --- | --- |
| SD-01 | Identifiers: slot entry id `files`; bundle/entry display `@local/dsh-files-tab`; DOM namespace `data-dsh-files-*`; style tag `data-plugin="@local/dsh-files-tab"`. | Avoids the shipped `data-files-*` namespace of the right-sidebar files tab; keeps test selectors unambiguous. R-002, R-005. |
| SD-02 | Row layout: basename as the primary label, latest description as secondary text when present, full path in the `title` attribute; no icons, no count header, no grouping. | Minimal, scannable list; the strip already labels the view. R-004, R-005, R-007. |
| SD-03 | Row activation and preview failure surface: one `<li>` row with one full-width `<button>`; the click/Enter/Space handler calls the `preview` command; a thrown command sets that row's error status (cleared on the next activation or unmount); the failure is logged once with `console.error`; no menu, portal, or secondary control. | Smallest viewer-only interaction that satisfies R-006/R-007 and keeps R-015a observable; no clipping or nesting issues; the single catch is authorized by INS-001. |
| SD-04 | Backfill loop: the stateful `FilesView` wrapper owns the per-activation `started` ref (`useRef(false)`, one per mount) and a `cancelRef`; its decision effect (keyed on `openState`/`hasMore`) evaluates the pure `startBackfill({ openState, hasMore, started })` and only a `'page'` decision calls the stateless injected `backfill({ started, onState })`, at most once per mount — that call is the single async loop; the returned cancel is held in `cancelRef` and invoked only by a mount-scoped effect cleanup (unmount), so a snapshot change neither restarts nor cancels the loop; stops on `!hasMore`, no progress, a thrown page, or a non-open session; status surfaced through `data-dsh-files-backfill` + one status line. | Satisfies R-008/R-015b without timers or retries; the flag's owner and the cancel's owner are explicit, so the cached inject face holds no cross-activation state and a second activation can page again while snapshot churn during paging cannot start a second loop, a duplicate page, or a cancellation (T-U-15), and unmount leaves no late write (T-U-17). The decisions are pure and unit-tested. |
| SD-05 | Testability seams: the `data-dsh-files-*` attributes and aria names in §6.6; the factory additionally returns a `testing` object exposing `foldRows`, validators, `fileAddressFor`, `basename`, `startBackfill`, `nextBackfill`, `attemptPreview`, `attemptPage`, `rowModels`, and the `FilesView` / `FilesViewBody` components. Nothing at runtime reads `testing`. | Enables DOM-free `node --test` coverage of the exact shipped file without a build step or duplicate logic, including the INS-001 boundaries, the child-session scope fold, the rendered failure/status attributes (T-U-16), the once-per-activation guard (T-U-15), and unmount cancellation (T-U-17). R-003, R-004, R-006, R-008, R-009, R-015. |
| SD-06 | Styling: one `<style data-plugin="@local/dsh-files-tab">` injected through `ctx.effect`, scoped under a `.dsh-files-tab` root using shipped theme tokens (e.g. `--dsw-alias-label-primary`, `--dsw-alias-label-secondary`, `--dsw-alias-bg-layer-2`, `--dsw-radius-sm`, `--dsw-alias-brand-primary`); no global element selectors and no reading other plugins' DOM/CSS. | Matches the proven local pattern and the shipped theme; avoids collisions. R-001, R-012, R-013. |
| SD-07 | Copy: `dsh-client-locale` namespace `filesTab` with `en` + `zh` and identical key sets for all component copy; the tab label stays the literal `Files` per DEC-002. | Satisfies DEC-002 literally while following the plugin guidance for visible text. R-002, R-005. |
| SD-08 | Verification split: rendered UI evidence on a disposable isolated `DSH_HOME` instance driven by Playwright; installer *mechanics* are proven by a round-trip on a **fresh isolated profile from the shipped web template** inside the disposable `$RUN/dsh-home` (never a copy of the live profile). Every `dsh` invocation (`--dump-config`, `plugin add`, `plugin remove`) uses `DSH_HOME="$RUN/dsh-home"` for that isolated profile; the live profile is only read with `sha256sum`, `ls`, `find`, and existence tests and is **never passed to a `dsh` command**, because `--dump-config` rewrites `<profile>/cordis.yml` with the shipped constant. The profile's pre-add baseline is recorded before the add; the dump's write of the same shipped constant is recorded and the pre-add file set is re-verified after the post-remove dump. | The live page cannot be authenticated by automation (ASM-006); the isolated instance exercises the same captured packages and the same shipped app. The isolated round-trip verifies the shipped installer's add/remove behavior (one composed row, manifest reversion, dump equality) and the live profile's non-mutation; it deliberately does **not** claim composition inside the live profile's local-bundle stack, whose relative `@local` links and bundle list are neither copied nor exercised. Installing the plugin into the live profile is a post-merge/user action (M-01), and the running-live-page claim is stated as unproven in Appendix B. R-001, R-010. |
| SD-09 | Fixtures: byte-identical copies of six real session logs (five scenarios plus one true subagent child) staged into the isolated home with a fixed v2 `workspace.json`; no writes to `~/.dsh/sessions`; expectations pinned by sha256, ids, and the exact expected row sets. | Deterministic, offline, includes duplicate paths, cross-event ordering, a pre-window declaration, an empty session, a fork pair, and a parent → subagent-child scope case. R-003, R-004, R-005, R-008, R-009. |
| SD-10 | **Withdrawn in v2.** v1 used SD-10 to exclude "copy path" as an agent decision. DEC-006 as amended by H4 now decides the viewer-only row interaction (no menu, no native open, no reveal, no copy path), so no agent decision remains here. | Retained only for ID stability; no requirement depends on it. R-007. |
| SD-11 | Path identity for row collapse is the exact declared string; normalization happens only when building the preview address; display uses the declared string and its basename. The retained `(seq, index)` are ordering keys and declared row attributes, not a native-open request; `DEC-004`'s "for native open" purpose is superseded by H4/DEC-006 (§2.1). | Literal reading of DEC-004 ("one row per path"); no surprising merges of distinct spellings, and no stale authority phrase silently becomes behavior. R-004, R-006. |

---

## 8. Escalations

**None.** The round-1 `HUMAN_ESCALATION` (`F-1-01`, the H2/DEC-006 "copy path"
conflict) was answered by the human and checkpointed: `H4` records the verbatim
answer ("not necessarily open in default app … like open in sidebar in the dsh ui
itself. nothing else."), the `row_actions` selection `Viewer only — no row menu`,
and the `error_handling` selection `Keep narrow boundary catches`. `DEC-006` was
amended in place and `INS-001` was added; the spec now implements that authority
and no open question remains.

Considered and deliberately not escalated:

1. **Viewer-only interaction removes shipped-route integration.** This is the
   human's explicit choice (H4), not an agent omission; R-007 and §1.2 state it,
   and `ASM-003` is retired.
2. **Rendered evidence cannot use the live 3080 page.** This is an environment
   authentication constraint, not a human product decision. It is handled by
   `SD-08`/`ASM-006` and disclosed; the installer claim is proven on a fresh
   isolated profile from the same shipped template, and no `dsh` command —
   including `--dump-config`, which rewrites `cordis.yml` — is ever run against
   the live profile.
3. **`DEC-005` "always visible" vs the shipped strip rule.** The shipped header
   hides the whole strip for a blank session; this is a shipped behavior of the
   hosting surface, not a content-based hiding of this entry. R-005 keeps this
   entry unconditionally registered and never empty-hidden.
4. **A true subagent child cannot be opened from the sidebar.** The shipped
   sidebar filters `origin === 'subagent'` sessions (§3.3 item 11). Rather than
   invent a UI route, the child's own-rows behavior is proven at the fold level
   (T-U-14) and the parent's exclusion is proven in the UI (T-I-07b).
5. **`DEC-004`'s "for native open" phrase.** The later `H4` answer and the amended
   `DEC-006` supersede that purpose; the spec implements `DEC-004`'s
   behavior-bearing clauses and uses the retained coordinates only for ordering and
   the declared DOM attributes (§2.1). This is a disclosed authority residue, not a
   conflict that needs a human decision; a future checkpoint may amend the clause.
   No escalation is open.

---

## 9. Use cases

### UC-01 — Happy path: find and preview a presented file (FIX-1)
**Setup:** workspace `dsh_ios_app` with fixture `session-f027af7b-…`.
**Steps:** open the session → observe tabs → click `Files` → observe one row →
click the row.
**Expected:** tabs read `Chat`, `Files`, `Trajectory`; Files is selected after the
click; one row for `docs/research/RESEARCH_deepseek_harness.md` with the newest
description; clicking opens the right sidebar on the same session with a preview
titled by the basename and rendered content; no menu or other action appears.
**Covers:** R-001, R-002, R-003, R-004, R-005, R-006, R-007, R-011, R-016.

### UC-02 — Empty state
**Setup:** fixture `session-89eaa811-…` (one turn, no declarations).
**Steps:** open → click `Files`.
**Expected:** tab present and selectable; `[data-dsh-files-empty]` visible with the
empty copy; zero rows; no error status; `data-dsh-files-backfill="complete"` only
after the session is open; switching to Chat and back re-renders the same state.
**Covers:** R-005, R-002, R-008 (completion gate).

### UC-03 — Collapse, newest first, latest description and coordinates
**Setup:** FIX-1 (same path twice in one event, different descriptions) and FIX-3a
(two paths in one event, indices 0/1).
**Steps:** open Files on each.
**Expected:** FIX-1 → exactly one row, latest description (index 1) shown, row
coordinates `seq=689,index=1`; FIX-3a → two rows ordered `shiv_sheet.xlsx`
(index 1) before `ef-bakeoff-waterfall.html` (index 0), both `seq=323`.
**Covers:** R-003, R-004, R-016.

### UC-04 — Whole-session coverage without scrolling, with deferral
**Setup:** FIX-2 `session-d1225ddc-…` (26 turns; declarations at `seq` 863 and 902,
far outside the initial tail page: last turn starts at 1482 and 1510).
**Steps:** open the session → install a DOM observer → click `Files` → wait for
`data-dsh-files-backfill="complete"`. Repeat from a restored view preference so
the view mounts while the session is still opening.
**Expected:** at first paint the oldest expected row (`/tmp/slack_preview.png`,
seq 863) is absent; the status is `running` with `[data-dsh-files-backfill-label]`
present; `complete` is never observed before both rows exist; after completion both
rows exist, newest first (`/tmp/term_evidence.png` seq 902, then
`/tmp/slack_preview.png` seq 863), `data-dsh-files-backfill="complete"`, and the
label element is absent (the visible "status line disappears"); an `incomplete`
run shows the label with the "Some older files may be missing." copy; no chat
scrolling was performed; in the restored-view mount the same final state is
reached.
**Covers:** R-003, R-004, R-008, R-016, R-015b.

### UC-05 — Viewer activation, keyboard, and preview-failure surface
**Setup:** FIX-1; for the failure branch, a unit-level injected `openResource`
that throws (`T-U-13`). The throw cannot be provoked through a shipped row address
(every session-scoped file address is claimed, §3.3 item 7), so the branch is
unit-tested rather than driven through the UI.
**Steps:** click the row → repeat by focusing the row button and pressing Enter →
repeat with Space → invoke the preview command with a throwing opener.
**Expected:** each activation opens the right-sidebar viewer for the same session
with a tab titled by the basename; there is no menu, no chevron, and no other
control; the plugin issues no HTTP request of its own (`T-U-12`, `T-S-03`) and no
`api/present.open` request is made — the shipped delivery card's own
`GET /api/present.host` on mount is expected page traffic, not plugin traffic
(§3.3 item 6); a throw yields the row error status on that row, the same rows in
the same order, a single console error, and no retry (T-U-13, T-U-16).
**Covers:** R-006, R-007, R-015a.

### UC-06 — Scope: fork and child sessions are excluded
**Setup:** workspace `lightwell` containing FIX-3a `session-157218c4-…`, its seeded
fork FIX-3b `session-b072e824-…` (which is the parent of the true subagent child
FIX-3c `37f5a024-…`), and FIX-3c's log staged in the same fixture home.
**Steps:** open FIX-3a → Files → wait for a terminal backfill state → assert rows;
open FIX-3b → Files → wait → assert rows. For the child's own view, fold FIX-3c's
pinned presented events offscreen (T-U-14) because the shipped sidebar hides
subagent sessions.
**Expected:** FIX-3a → exactly its two rows; none of the fork-only paths
(`/tmp/lw/report_site/index.html`, `/tmp/lw/sankey.svg`,
`/tmp/lw/remediation-rootcause-draft.md`,
`/tmp/lw/known_repos_additions.yaml`, `/tmp/lw/sankey_qa.png`) appears. FIX-3b →
exactly its seven rows (table below); the child-only path
`/tmp/lw/two-sink-decomposition.md` does not appear even though FIX-3c's log is
present in the fixture home. FIX-3c's own fold → exactly one row for
`/tmp/lw/two-sink-decomposition.md` at `seq 136`.
**Covers:** R-009.

### UC-07 — Live updates
**Setup:** unit-level window snapshots; end-to-end append requires a model turn
(not authorized).
**Steps:** fold a window, then fold the same window with an appended
`deliverables/presented` entry.
**Expected:** the new row appears, ordering/latest rules apply, no reload.
**Covers:** R-016; end-to-end append is a disclosed residual (Appendix B).

### UC-08 — Regression: Chat and Trajectory
**Setup:** any fixture session.
**Steps:** click `Chat` → interact with the transcript (scroll) → click `Trajectory`
→ click `Files` → switch session and back.
**Expected:** Chat renders its timeline; Trajectory renders its timeline; switching
views keeps each view working; the Files view re-mounts and re-renders correctly;
the selected view persists per session through the shipped store.
**Covers:** R-001, R-002, R-005, R-013.

### UC-09 — Malformed data tolerance
**Setup:** unit fixtures with malformed event payloads.
**Steps:** fold mixed valid/invalid entries.
**Expected:** invalid declarations are ignored; valid ones render; no throw.
**Covers:** R-003, R-004, R-015c.

### UC-10 — Bounds and termination
**Setup:** FIX-2 (needs paging), a synthetic long window, and a mount during
session opening.
**Steps:** activate Files; switch away while paging; return; mount while the
session is loading.
**Expected:** paging terminates (no infinite loop, no repeated page requests after
completion); repeated snapshot changes during paging do not start a second loop,
issue a duplicate page request, or flip the status to `incomplete` (T-U-15);
switching away stops paging and performs no late state write or further page
request (T-U-17); returning re-activates normally; the list is never left in
`running` after a page failure (it becomes `incomplete`); a view mounted during
loading stays `running`, never reports `complete` before the session is open, and
pages once the session opens.
**Covers:** R-008, R-015b.

---

## 10. Automated test plan

### 10.1 Test environment contract

- Unit tests: Node 24.21.0 built-in runner, offline, no dependencies:
  `node --test --test-reporter=tap "tests/**/*.test.mjs"` — the verified form
  (spec-time probe on Node 24.21.0: exit 0 with `# fail 0`; a deliberately failing
  test exits 1 with `# fail 1`; the directory form `node --test tests/` fails with
  `Cannot find module '<dir>/tests'` and must not be used). The glob is quoted so
  Node expands it; it matches test files at any depth under `tests/` and cannot
  pick up `integration/*.mjs`. Only `*.test.mjs` files are test entries: fixtures
  and helpers live under `tests/fixtures/` and `tests/helpers/` with non-test
  names, and every top-level test title begins with its plan ID (`T-U-nn`), so a
  run that executes nothing cannot pass G-2. G-2 also rejects tests that did not
  execute: it requires the TAP summary lines `# fail 0`, `# cancelled 0`,
  `# skipped 0`, `# todo 0`, no `# SKIP`/`# TODO` marker on any top-level `ok` line,
  at least 16 passing tests, and exactly the 16 planned `T-U-*` top-level titles
  (reviewer `F-3-03`).
- `client.js` is loaded by each test from its source with a stubbed
  `window.__ModuleLoader__`, a stubbed `require` returning a minimal React stub,
  and the captured factory materialized to read `testing` (SD-05). The React stub
  is `{ createElement, Fragment, useState, useMemo, useEffect, useRef }`, where
  `createElement` returns a plain `{ type, props, children }` object; `FilesViewBody`
  is materialized as an element tree and walked without a browser (T-U-16), and the
  paging loop is driven through the injected `backfill` face with a deferred
  `loadOlder` counter plus an explicit cancel (T-U-17).
- Integration tests: Playwright 1.62.1 from `<worktree_root>/.hai/node_modules`
  (no install), an isolated `DSH_HOME` under the run dir, the isolated profile
  described in §6.9, and a local `dsh web` instance on an OS-assigned port.
  No model/AI calls, no paid services, no writes to `~/.dsh/sessions`.
- Network recording: the UI runner records every request URL+method to
  `<run>/network.json`. HTTP assertions are scoped: the plugin issues no request
  (`T-U-12`, `T-S-03`), so the assertions are (i) no `api/present.open` request at
  any point (T-I-10) and (ii) T-I-09's model-completion endpoint check. The shipped
  delivery card's own `GET /api/present.host` on mount is expected page traffic;
  `network.json` lists it as expected and it must not be counted as a failure
  (§3.3 item 6, reviewer `F-2-06`). Never assert "the run made no requests at all".
- Live-profile evidence and isolated installer round-trip: the live profile
  `$HOME/.dsh/profiles/web` is **read only** (`sha256sum`, `ls`, `find`, existence
  tests) and its five managed files, `ls` listing, and
  `node_modules/@local` listing are re-checked identically after the run; **no
  `dsh` command ever runs with `DSH_HOME=$HOME/.dsh`**, because `--dump-config`
  rewrites `<profile>/cordis.yml`. The installer round-trip runs against a fresh
  `files-tab-installer` profile created from the shipped web template inside the
  disposable `$RUN/dsh-home` (never a copy of the live profile). It proves
  installer mechanics and composition on the shipped template plus non-mutation of
  the live profile; it does not claim composition inside the live profile's
  local-bundle stack (SD-08, ASM-011, G-7).
- Diagnostic `--url <app URL>` mode: drives an existing instance instead of the
  isolated one. It is **not** gate evidence: any check whose fixture preconditions
  (the pinned session ids) are absent records `skipped: fixture-missing` and does
  not count as a pass. G-5 always runs in isolated mode.
- All evidence under `<worktree_root>/logs/hai-build-loop/INT-001-files-tab/<run>/`.

**App readiness and first-run chrome (verified against the isolated instance).**
On a fresh `DSH_HOME` the page shows first-run modal(s); the runner dismisses them
if present (buttons `Configure later`, then `Continue`) and then waits for the
workspace sidebar and, after opening a session, `[data-conversation-tabs]`
(timeout 30 s). Failure to reach either state fails T-I-01.

**Session selection.** Preferred: preseed the selection store before load with
`page.addInitScript` setting `localStorage['dsh.sessions.current']` to
`{"sessionId":"<fixture id>"}` (the shipped store persists exactly this JSON — see
`createSnapshotStore(..., { persist: { name: 'dsh.sessions.current' } })` and
`attachPersistence` in `dsh-client-store/lib/index.js`), then assert the expected
session is the one mounted (its title appears in the header and the tab strip
exists). Fallback: click the fixture's workspace title, then the exact session
title from the table below. The runner records which path was used in
`ui-checks.json`.

**Restored-view mount (T-I-11).** In addition to the session selection, preseed
the per-session conversation store before load:
`localStorage['dsh.conversation.<sessionId>'] = '{"draft":"","view":"files","viewRequest":null}'`.
The shipped `readConversationViewPreference` reads `stored.view` before the Slot
store materializes (§3.3 item 10), so the Files view mounts during the session's
opening phase — the exact condition reviewer F-1-02 identified.

**Locator contract** (all shipped, verified in the packages named): tab strip
`[data-conversation-tabs] [role="tab"]` (text/label and `aria-selected`); this
view `[data-dsh-files-tab]`; rows `[data-dsh-files-row]` + `data-dsh-files-*`
attributes and the row's `button`; right sidebar `[data-sidebar-right-session="<id>"]`,
`[data-sidebar-right-open]`, `[data-sidebar-right-tab]`; preview bodies
`[data-document-preview]` / `[data-document-markdown]` / `[data-image-preview]` /
`[data-textpreview-failed]` (`dsh-client-ui-sidebar-documentpreview`). Assertions
use roles/names and these attributes, never hashed CSS-module class names.

### 10.2 Fixture manifest (pinned; SD-09)

| Fixture | Session id (byte-identical copy) | Source under `~/.dsh/sessions` | sha256 | Bytes | cwd (workspace) | Turns / events | Role |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FIX-1 | `session-f027af7b-ffb0-44d2-bde6-b407af1893ad` | `--home-rohan-1_Projects-dsh_ios_app--/…` | `1887bf15b1e0bb1818cbfc1fa5175240d6d58263d415f08bd762c6a4eefd6ecc` | 963736 | `/home/rohan/1_Projects/dsh_ios_app` | 1 / 699 | happy path, collapse, preview, regression |
| FIX-2 | `session-d1225ddc-6cef-49da-a690-91539bb351fa` | `--home-rohan-1_Projects-lightwell--/session-d1225ddc-…` | `cfcbde61acd7a44e9b509e78d5672ddc7301a171272edd26fbe6f7c9c45bcbfe` | 2254590 | `/home/rohan/1_Projects/lightwell` | 26 / 1519 | backfill, deferral, cross-event ordering |
| FIX-3a | `session-157218c4-2366-40b3-8398-e6520e1df759` | `--home-rohan-1_Projects-lightwell--/session-157218c4-…` | `0981f54faf1df3435f36d1c52604b285e5ec3d3fec4749a50542eb9214230aad` | 437614 | `/home/rohan/1_Projects/lightwell` | 2 / 330 | fork base, same-event ordering |
| FIX-3b | `session-b072e824-afbf-49e3-b7cc-ddda6aa36924` | `--home-rohan-1_Projects-lightwell--/session-b072e824-…` | `725fdf120d743808bd18f2a3b7fde80dd231b56470d6dbdb9495788efb0f16c2` | 1405612 | `/home/rohan/1_Projects/lightwell` | 23 / 1123 | seeded fork of FIX-3a (`isSeeded: true`, `delegationDepth: 0`); parent of FIX-3c; must NOT contribute rows to FIX-3a |
| FIX-3c | `37f5a024-6fba-48a6-abab-82389aa1dae7` | `--home-rohan-1_Projects-lightwell--/37f5a024-…` | `472b9bc1e4a4578b3f8f56920979ea86daa5ed6302b5c7d64d030115db7628a8` | 216281 | `/home/rohan/1_Projects/lightwell` | 1 / 143 | true subagent child of FIX-3b (`origin: "subagent"`, `parentSession` = FIX-3b, `delegationDepth: 1`); its path must NOT appear in FIX-3b; staged to prove the exclusion is not due to a missing log |
| FIX-4 | `session-89eaa811-f448-480e-a221-7d78c7c00567` | `--home-rohan-1_Projects-lightwell--/session-89eaa811-…` | `cac31e5ec109ff7cfc6328abd3b0b2bc8fb03b71eeeb5bf7b552ed670780cbf8` | 49574 | `/home/rohan/1_Projects/lightwell` | 1 / 49 | empty state |

Expected fold (oracle; identical to the DEC-004 rules):

| Fixture | Expected rows (render order) |
| --- | --- |
| FIX-1 | `docs/research/RESEARCH_deepseek_harness.md` — seq 689, index 1, description "Same file (structure verified: TL;DR → Overview → 16 Key Findings → Design Decisions → Eliminated Options → Next Challenge → Practical Guide → 30 Gotchas → Hardware → Next Steps → Appendices A–E → 36 source groups)" |
| FIX-2 | `/tmp/term_evidence.png` — seq 902, index 0, description "Live-run evidence — real claude opus cost events + usage.json on the ai-lightwell factory node"; then `/tmp/slack_preview.png` — seq 863, index 0, description "Slack render preview — cost-tracking update as a reply under Shiv's v0.5.0 cut in #lw-integration-grp" |
| FIX-3a | `/tmp/lw/shiv_sheet.xlsx` — seq 323, index 1; then `/tmp/lw/ef-bakeoff-waterfall.html` — seq 323, index 0 |
| FIX-3b | seven rows, in order: `/tmp/lw/sankey_qa.png` (896,0); `/tmp/lw/report_site/index.html` (862,0); `/tmp/lw/known_repos_additions.yaml` (794,0); `/tmp/lw/sankey.svg` (696,1); `/tmp/lw/remediation-rootcause-draft.md` (360,0); `/tmp/lw/shiv_sheet.xlsx` (321,1); `/tmp/lw/ef-bakeoff-waterfall.html` (321,0) |
| FIX-3c | one row: `/tmp/lw/two-sink-decomposition.md` — seq 136, index 0 (proven by the unit fold T-U-14; not opened in the UI) |
| FIX-3b-only paths (must be absent from FIX-3a) | `/tmp/lw/report_site/index.html`, `/tmp/lw/sankey.svg`, `/tmp/lw/remediation-rootcause-draft.md`, `/tmp/lw/known_repos_additions.yaml`, `/tmp/lw/sankey_qa.png` |
| FIX-3c-only path (must be absent from FIX-3b) | `/tmp/lw/two-sink-decomposition.md` |
| FIX-4 | none |

FIX-3b's log contains 9 `deliverables/presented` events carrying 12 file entries
across 7 unique paths (the v1 wording "nine declarations" was imprecise). FIX-3b's
own log references the child at a `subagent/catalog` event at seq 737
(`childId: 37f5a024-6fba-48a6-abab-82389aa1dae7`, `mode: continuable`; the event
type is `subagent/catalog`, not `subagent`), and FIX-3c's header carries
`parentSession` = FIX-3b, `origin: "subagent"`, `delegationDepth: 1`.

Session titles for the click fallback (latest `session/title` event in each log;
the runner records the observed sidebar text when a title does not match, rather
than guessing):

| Fixture | Display title |
| --- | --- |
| FIX-1 | `DeepSeek harness features and use cases` |
| FIX-2 | `Reading recent Telegram voice notes` |
| FIX-3a | `Pulling meeting minutes for information sources` |
| FIX-3b | `Pulling meeting minutes for information sources (1)` |
| FIX-3c (not opened; sidebar hides subagent sessions) | `READ-ONLY recon. Do not modify` |
| FIX-4 | `Locating lightwell-meeting-minutes.com codebase` |

Referenced files (existence + hash recorded by the provisioner; ASM-007):

| Path | sha256 | Bytes |
| --- | --- | --- |
| `/home/rohan/1_Projects/dsh_ios_app/docs/research/RESEARCH_deepseek_harness.md` | `9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0` | 110268 |
| `/tmp/term_evidence.png` | `7cbcc3de7b119d427ed540c5aedd7a8db15b6a3e8d872a94d28dd088a3e939a1` | 286642 |
| `/tmp/slack_preview.png` | `18cee3da6906077fc2870493035f027a70c6ac40eb3c489be2e6b0c90d626fa7` | 194955 |
| `/tmp/lw/ef-bakeoff-waterfall.html` | `53b9e536e4ba027b83fe56ba38d1932fc8f5437c6f99cd72ddf3d4a80e1ba739` | 32069 |
| `/tmp/lw/shiv_sheet.xlsx` | `83ad47c39adff876911f05f6451d2de3ac2ab049b02587d02ed6e2c7d459372f` | 71801 |
| `/tmp/lw/two-sink-decomposition.md` | `dfeca64249dcc0b5a81be3ac925ea75408978832b0d83cc3ae48e1a548b9c043` | 9548 |

DEC-007 boundary evidence (FIX-2): 1519 events; the last two `turn/start` events are
at seq 1482 and 1510; the declarations are at seq 863 and 902. The initial page is
the tail page (`maxMessages: 500`, 50-message/2-turn floor), so it begins at a turn
boundary a few turns before the tail and cannot reach seq 902. The UI check still
asserts the first-paint absence of the seq-863 row (self-validating fixture
precondition) instead of relying on this argument.

Fixture provisioning (isolated home only):

```text
<home>/sessions/--home-rohan-1_Projects-dsh_ios_app--/session-f027af7b-.../session.v4.jsonl.zstd
<home>/sessions/--home-rohan-1_Projects-lightwell--/session-d1225ddc-.../session.v4.jsonl.zstd
<home>/sessions/--home-rohan-1_Projects-lightwell--/session-157218c4-.../session.v4.jsonl.zstd
<home>/sessions/--home-rohan-1_Projects-lightwell--/session-b072e824-.../session.v4.jsonl.zstd
<home>/sessions/--home-rohan-1_Projects-lightwell--/37f5a024-.../session.v4.jsonl.zstd
<home>/sessions/--home-rohan-1_Projects-lightwell--/session-89eaa811-.../session.v4.jsonl.zstd
<home>/storages/workspace.json
```

`workspace.json` is pinned to the shipped v2 shape (§3.3 item 12):

```json
{
  "unit": { "name": "workspace", "version": 2 },
  "global": {
    "initialized": true,
    "workspaceIds": [
      "1f0b7c1e-5a2d-4e3f-9b6a-0c1d2e3f4a51",
      "2a1c8d2f-6b3e-4f40-8c7b-1d2e3f405162"
    ],
    "archivedSessionIds": [],
    "pinnedSessionIds": [],
    "defaultWorkspaceId": "1f0b7c1e-5a2d-4e3f-9b6a-0c1d2e3f4a51"
  },
  "tables": {
    "workspaces": {
      "1f0b7c1e-5a2d-4e3f-9b6a-0c1d2e3f4a51": {
        "path": "/home/rohan/1_Projects/dsh_ios_app",
        "title": "dsh_ios_app",
        "sessionIds": ["session-f027af7b-ffb0-44d2-bde6-b407af1893ad"],
        "createdAt": "2026-10-22T00:00:00.000Z",
        "updatedAt": "2026-10-22T00:00:00.000Z"
      },
      "2a1c8d2f-6b3e-4f40-8c7b-1d2e3f405162": {
        "path": "/home/rohan/1_Projects/lightwell",
        "title": "lightwell",
        "sessionIds": [
          "session-d1225ddc-6cef-49da-a690-91539bb351fa",
          "session-157218c4-2366-40b3-8398-e6520e1df759",
          "session-b072e824-afbf-49e3-b7cc-ddda6aa36924",
          "session-89eaa811-f448-480e-a221-7d78c7c00567"
        ],
        "createdAt": "2026-10-22T00:00:00.000Z",
        "updatedAt": "2026-10-22T00:00:00.000Z"
      }
    }
  }
}
```

FIX-3c is staged on disk with its pinned hash but is **not** listed in
`tables.workspaces[…].sessionIds`: the shipped sidebar hides `origin: "subagent"`
sessions, so listing it would add no openable row, and the exclusion proof does not
depend on it. The provisioner validates this document against the shipped
`workspaceDomainState`/`workspaceRecord` shape (unit name/version, global keys,
record fields, ISO timestamps, session ids) and asserts runtime discovery (each of
the five listed fixture sessions appears and opens) rather than trusting the file
shape (SD-09).

### 10.3 Unit tests (`tests/`, `node --test`)

| ID | Assertion | Covers |
| --- | --- | --- |
| T-U-01 | Fold: one row per exact path; newest first by `(seq,index)`; latest description wins; latest coordinates retained; absence of a description clears the older one | R-003, R-004, UC-01, UC-03 |
| T-U-02 | Fold is order-independent across concatenated pages (same result whether entries are in window order or a prepended set is folded separately then merged by re-folding) | R-003, R-008, UC-04 |
| T-U-03 | Validation: non-object/array/null data, `turn<1`, non-integer `turn`, empty `callId`, non-array `files`, invalid file entries, transient entries, other event types → ignored | R-003, R-015c, UC-09 |
| T-U-04 | Empty decision: zero rows → empty state true | R-005, UC-02 |
| T-U-05 | Address: relative path, `./` prefixes, absolute inside `cwd`, absolute equal to `cwd` → `sessionFileAddress(sessionId, "")`, absolute outside `cwd`, `cwd === undefined` → the absolute path carried in the session address, spaces/unicode/`:`/backslashes → exact `dsh-resource://file/session/...` strings (including the absolute-path-inside-session form) | R-006, UC-01 |
| T-U-07 | Basename: `/a/b.md`, `a\b.md`, `name`, trailing separator | R-004, UC-03 |
| T-U-08 | Backfill decisions: `startBackfill` → `wait` for `cold`/`loading` (both `hasMore` values, never `complete`), `page` for open+hasMore, `complete` for open+!hasMore, `incomplete` for error; `nextBackfill` → `continue` on growth+hasMore, `complete` on `!hasMore`, `incomplete` on no progress, page error, non-open, or error openState; never `complete` from a pre-open `!hasMore` | R-008, R-015b, UC-04, UC-10 |
| T-U-09 | Registration contract: stubbed `ctx` records one `conversation.view` registration with `id 'files'`, `order 5`, `label 'Files'`, `locale 'filesTab'`, and a per-session inject face whose keys are exactly `backfill`, `hooks`, `preview` (no `loadHost`, no `openNative`); disposers registered for style/locale | R-001, R-002, R-007, R-011 |
| T-U-10 | Module identity: the captured loader id is `@local/dsh-files-tab`; the factory returns `inject` containing `slots`, `sessions`, `sidebarRight`, `locale` | R-001, R-011 |
| T-U-11 | Scaffold: `package.json` fields (R-010), `package.json.workspaces === undefined` and no workspace glob/entry naming `.hai`, inert `index.js`, patch inserts exactly one row, `client.js` requires only `react`, `client.js` has no ESM `import`/`export`, no `.hai` references, no `api/present` strings, no app route builder | R-010, R-011, R-012, R-014 |
| T-U-12 | Read-only static scan: `client.js` contains no `localStorage`/`sessionStorage`/`indexedDB`/`document.cookie` writes and no `fetch(`/`XMLHttpRequest` (the plugin performs no HTTP) | R-013 |
| T-U-13 | Failure boundaries (INS-001): `attemptPreview(throwingOpen, address)` → `'error'` and one `console.error`; `attemptPreview(okOpen, address)` → `'ok'`; `rowModels(rows, path)` returns every row in unchanged order with `status:'error'` only on that path and `empty` unchanged; `attemptPage(throwingLoadOlder)` → `'error'` and `nextBackfill` maps it to `incomplete`; the loaded source contains exactly two `catch` clauses (`/\bcatch\s*[({]/g`) — the two authorized boundaries, no other handler | R-015a, R-015b, INS-001, UC-05 |
| T-U-14 | Scope fold: folding FIX-3c's pinned `deliverables/presented` events yields exactly one row for `/tmp/lw/two-sink-decomposition.md` at `(136,0)`; folding FIX-3b's pinned events yields exactly its seven rows and never the child path; a fold over one session's events can never include another session's declarations | R-009, UC-06 |
| T-U-15 | Once-per-activation guard (F-2-04, F-3-04): `startBackfill` returns `wait` for every `(openState, hasMore)` input once `started` is true; a harness owns a `StartedRef` and a `cancelRef` and emulates the wrapper's decision effect — on each of three window/snapshot republications while the first `loadOlder` promise is unresolved it re-evaluates `startBackfill({ openState, hasMore, started: ref.current })` and calls `backfill({ started: ref, onState })` only on a `page` decision — then asserts exactly one `backfill` loop, exactly one `loadOlder` call, no duplicate page request, that the mount-scoped cancel was not invoked by the republications, and that the status never flips `running` → `incomplete` spuriously (only a real page error or no progress may set it) | R-008, R-015b, UC-04, UC-10 |
| T-U-16 | Rendered failure surface (DOM-free component test, F-2-05): `attemptPreview(throwingOpen, address)` logs exactly one console error; `FilesViewBody` materialized through the React stub from `rowModels(rows, failedPath)` (a) keeps the same row set and order with the same `data-dsh-files-path`/`-seq`/`-index` values, (b) emits `[data-dsh-files-status="error"]` on exactly the failed row, (c) emits `[data-dsh-files-backfill-label]` for `running` and `incomplete`, omits it for `complete`, and keeps `[data-dsh-files-backfill]` equal to the state | R-008, R-015a, R-015b, UC-05 |
| T-U-17 | Unmount during paging (DOM-free, F-2-11, F-3-04): with a stubbed binding (`loadOlder` counter returning a deferred promise), a window, and a `StartedRef`, call `backfill({ started: ref, onState })` once (as the wrapper's decision effect does), let it start paging, invoke the returned cancel from the mount-scoped cleanup (effect B / unmount, not from a snapshot change), then resolve the deferred page — assert no further `loadOlder` call and no `onState` callback after cancel; a fresh activation afterwards (new ref, new `backfill` call) starts a new loop and completes normally (one page, `complete`) | R-008, UC-10 |

`tests/fixtures/scope-events.json` holds the exact `deliverables/presented` event
objects (type, seq, data) extracted from FIX-3b and FIX-3c; the provisioner
cross-checks that the staged logs contain the same events (count, seq, path).

Every top-level test title begins with its plan ID (`test('T-U-01 …')`); G-2
asserts that every planned T-U ID appears in the TAP output, so an empty glob match
or a silently skipped file cannot pass the gate.

Removed in v2: **T-U-06** (route builder) — no route exists.
Added in v3: **T-U-15** (once-per-activation guard), **T-U-16** (rendered
failure/status), **T-U-17** (unmount during paging); IDs T-U-01…T-U-05 and
T-U-07…T-U-14 are unchanged.

### 10.4 Integration tests (isolated instance, Playwright)

| ID | Assertion | Covers |
| --- | --- | --- |
| T-I-01 | Provisioning: isolated home created; profile composed from the default `web` template; `dsh plugin add` links the worktree bundle; `--dump-config` contains the `files-tab` row and `@local/dsh-files-tab`; server boots; token URL parsed; fixture hashes (six logs) and referenced-file hashes (six files) recorded; `workspace.json` validates against the pinned v2 shape and every listed fixture opens | R-010, R-011, ASM-007 |
| T-I-02 | FIX-1: tab strip order `Chat`, `Files`, `Trajectory`; `style[data-plugin="@local/dsh-files-tab"]` present (module executed); Files click mounts `[data-dsh-files-tab]`; no page errors | R-001, R-002, R-011, UC-01, UC-08 |
| T-I-03 | FIX-1 rows: exactly one row, `data-dsh-files-path="docs/research/RESEARCH_deepseek_harness.md"`, seq 689, index 1, basename text, latest description text visible | R-003, R-004, R-016, UC-01, UC-03 |
| T-I-04 | FIX-1 preview: clicking the row opens/expands the right sidebar for the same session (`[data-sidebar-right-session]`, `[data-sidebar-right-open]`), a tab titled with the basename exists, and the markdown preview body renders (heading text present); the row set and order are unchanged afterwards | R-006, UC-01 |
| T-I-05 | FIX-1 activation paths: a mouse click on the row opens the viewer; focusing the row's button and pressing `Enter` opens it again; pressing `Space` does the same; each activation leaves exactly one row and the same order; no `[data-dsh-files-menu]`, `[data-dsh-files-action]`, `[role="menu"]`, or `[role="menuitem"]` exists anywhere in the view | R-007, UC-05 |
| T-I-06 | FIX-2 backfill (click path): a MutationObserver installed before the click records the first paint with the seq-863 row absent, `data-dsh-files-backfill="running"`, and `[data-dsh-files-backfill-label]` present; it transitions to `complete`, at which point the label element is absent; the final list is exactly two rows in the order `term_evidence.png` (902) then `slack_preview.png` (863); `complete` is never observed while the seq-863 row is absent; no chat scrolling | R-008, R-015b, R-003, R-004, UC-04 |
| T-I-07 | FIX-3 scope, two parts: (a) FIX-3a after a terminal backfill state → exactly two rows — `shiv_sheet.xlsx` with `data-dsh-files-seq="323"`/`data-dsh-files-index="1"` then `ef-bakeoff-waterfall.html` with `323`/`0`; none of the five FIX-3b-only paths. (b) FIX-3b after a terminal backfill state → exactly its seven rows in the pinned order with the pinned coordinates 896/0, 862/0, 794/0, 696/1, 360/0, 321/1, 321/0; `/tmp/lw/two-sink-decomposition.md` absent even though FIX-3c's log is staged (hash verified) | R-004, R-009, UC-06 |
| T-I-08 | FIX-4 empty: tab present, `[data-dsh-files-empty]` visible with copy, zero rows, no error, `data-dsh-files-backfill="complete"` only once the session is open; Chat → Files → Trajectory switching works; returning to Files shows the same state | R-005, R-008, UC-02, UC-08 |
| T-I-09 | No live model activity: the staged fixture copies are byte-identical before/after (sha256), and the recorded network log contains no request whose path ends in a model-completion endpoint (`/chat/completions`, `/completions`, `/responses`, `/messages`, or `/generateContent`); the full request log is recorded, so the assertion is a scoped endpoint check, not a substring heuristic | R-013, INT-001 |
| T-I-10 | Viewer-only negative surface: during the whole FIX-1 run the network log contains no `api/present.open` request; the shipped delivery card's `GET /api/present.host` (if recorded) is attributed to the shipped card and listed as expected (§3.3 item 6) — the plugin itself issues no request; no menu/action element exists at any point within `[data-dsh-files-tab]` (the Files view); activating a row twice re-opens the same preview and never changes the row set; the row's accessible name contains the basename and the description | R-007, R-013, UC-05 |
| T-I-11 | Mount-while-loading deferral (F-1-02 regression): with the session selection and the `dsh.conversation.<FIX-2>` view preference preselected, the page mounts the Files view while the session is still opening; the recorded `data-dsh-files-backfill` transition sequence starts at `running` with `[data-dsh-files-backfill-label]` present and never shows `complete` while the seq-863 row is absent; the final state is `complete` with both pinned rows and the label absent | R-008, R-015b, UC-04, UC-10 |

Replaced in v2: **T-I-05** (menu/native actions), **T-I-10** (host metadata route),
**T-I-11** (native route failures) — their subject matter is withdrawn by the
amended DEC-006; the IDs now carry the viewer-only and deferral checks.

### 10.5 Static/process gates

| ID | Check |
| --- | --- |
| T-S-01 | `node --check client.js` and `node --check index.js` pass |
| T-S-02 | `package.json` contract check (name/private/type/exports/`dsh` fields, plus `workspaces === undefined` and no `.hai` reference) |
| T-S-03 | `client.js` requires only `react`; no ESM syntax; `window.__ModuleLoader__.load` present; no cross-plugin import strings; no `api/present` string; no `fetch(`/`XMLHttpRequest`; no menu selectors |
| T-S-04 | `.hai/state.yaml` hash equals `fd260550…` before and after the run; no other `.hai` path is dirty; the validator reports the exact counts in the header |
| T-S-05 | Live-profile evidence plus isolated installer round-trip: the live profile is only read (`sha256sum` of the five installer-managed files, `ls -la`, and a normalized `node_modules/@local` listing, each recorded before and after and required identical; no `dsh` command receives `DSH_HOME=$HOME/.dsh`); in a fresh `files-tab-installer` profile created from the shipped web template inside the disposable `$RUN/dsh-home`, `dsh plugin add` creates the bundle link and exactly one composed row relative to the recorded baseline dump, `remove` reverts `dsh.profile.bundles` and the dependency, the pre-add file set is restored byte-for-byte (only `package.json` may be restored from the pre-add snapshot with its `diff -u` recorded; the installer-created `pnpm-lock.yaml` is removed because the shipped template has none), the dead `node_modules/@local/dsh-files-tab` link that the shipped `remove` leaves behind is pruned and verified absent, the post-remove `--dump-config` output is byte-identical to the baseline dump, and the residue is only pnpm bookkeeping plus `.plugin-manager/logs/operation-*`. It does not claim composition inside the live profile's own local-bundle stack (ASM-011, SD-08) |
| T-S-06 | Gate instrumentation negative control: a deliberately failing `node --check`, a deliberately failing `node --test`, a failing left-hand side of a `tee` pipeline, and a fully skipped 16-test suite (which the G-2 acceptance criteria must reject) are all detected as non-zero/rejected by the same `set -euo pipefail` convention the gates use; the same criteria must accept a complete 16-test run |

T-S-01…T-S-06 are executed by the gates: T-S-01/T-S-02/T-S-03 by G-1, T-S-04 by
G-3, T-S-05 by G-7, T-S-06 by G-0.

### 10.6 Mapping summary

- R-001 → T-U-09, T-U-10, T-I-01, T-I-02, T-S-02, T-S-03, T-S-05
- R-002 → T-U-09, T-I-02, T-I-08
- R-003 → T-U-01, T-U-02, T-U-03, T-I-03, T-I-06
- R-004 → T-U-01, T-U-07, T-I-03, T-I-06, T-I-07
- R-005 → T-U-04, T-I-08
- R-006 → T-U-05, T-I-04
- R-007 → T-U-09, T-I-04, T-I-05, T-I-10
- R-008 → T-U-08, T-U-15, T-U-17, T-I-06, T-I-08, T-I-11
- R-009 → T-U-14, T-I-07
- R-010 → T-U-11, T-S-02, T-I-01
- R-011 → T-U-09, T-U-10, T-U-11, T-S-01, T-S-03, T-I-01, T-I-02
- R-012 → T-U-11, T-S-03
- R-013 → T-U-12, T-I-09, T-I-10, T-S-03, T-S-04
- R-014 → T-U-11, T-S-04
- R-015 → T-U-03, T-U-08, T-U-13, T-U-16, T-I-06, T-I-11
- R-016 → T-U-01, T-U-02, T-I-03, T-I-06
- INS-001 → T-U-08, T-U-13 (including the exactly-two-catch assertion), T-I-10
- INT-001 / UC-01…UC-10 are covered by the union above; UC-07's end-to-end
  append is a manual/unit residual (Appendix B).

Added in v3: T-U-15, T-U-16 and T-U-17 (see §10.3); no test ID was removed. G-9
checks this mapping mechanically from `$RUN/traceability.json` (exactly the
R-001…R-016 rows, every listed test ID present in this test plan), and the
independent build reviewer recomputes `sha256sum` of that file and records
`traceability_sha256: <hash>` plus `verdict: PASS` in its review evidence.

---

## 11. Manual verification checklist

These are the checks automation cannot own. Each is optional for the build loop's
own PASS but is listed in its final report with the residual status.

- [ ] **M-01 — Viewer activation in a real browser (human, live profile).** With the
  bundle installed in the live profile and an authenticated page open, click a
  Files row (and separately press Enter/Space on a focused row). Expected: the
  file opens in the DSH right-sidebar viewer for the same session; no menu or other
  row action appears. Record which file. Remove the bundle afterwards.
- [ ] **M-02 — Visual consistency.** Files view matches Chat/Trajectory spacing,
  typography, light/dark theme (colors come from theme tokens), and does not shift
  the header.
- [ ] **M-03 — Empty-state copy.** Read the empty state on a session without
  declarations; confirm wording and that the tab remains selectable.
- [ ] **M-04 — Long-session usability.** On FIX-2, confirm the first activation
  shows the loading status, stays responsive, and settles; on a restored-view mount
  confirm the status is `running` during opening and settles to `complete`.
- [ ] **M-05 — Keyboard and focus.** Tab reaches each row button; Enter/Space opens
  the viewer; focus is visible; no hidden secondary control receives focus.
- [ ] **M-06 — Scope by inspection.** Open FIX-3a, FIX-3b and (if a UI route exists)
  FIX-3c; confirm each list contains only that session's files and that FIX-3b's
  list does not contain FIX-3c's file.
- [ ] **M-07 — Viewer-only confirmation.** Confirm the row exposes no menu and no
  "open in default app", "reveal", or "copy path" affordance anywhere — matching
  the human's "nothing else" instruction (H4).
- [ ] **M-08 — Literal tab label under a non-English locale.** Confirm the label
  remains `Files` (DEC-002, SD-07).

---

## 12. Done gates

Ordered; each gate is executable and independently checkable. A gate passes only
when its commands exit 0 and its evidence file exists in the run directory.

**Exit-code discipline (reviewer F-1-03).** Every gate block runs under
`set -Eeuo pipefail` with an `ERR` trap that appends one line to
`$RUN/gates.exit-codes.txt` naming the gate, exit code, line, and command, then
exits non-zero. Each successful gate appends `G-n OK`. Because `pipefail` is set,
a failing `node --check`, `node --test`, provisioner, UI checker, validator, or
`sha256sum -c` on the left side of a `tee` pipeline fails the block instead of
being masked. `G-0` proves this instrumentation with deliberate failures, so the
gate runner cannot report false PASS on the primary gates.

**Failure-path finalizer (reviewer F-2-08).** The same preamble arms an `EXIT`
trap that always runs — success or failure — and is idempotent: it kills the
detached server named by `$RUN/web.pid` when that process is still alive, removes
the isolated `$RUN/dsh-home`, and records what it did in `$RUN/finalize.txt` plus a
one-line `$RUN/finalize.json`. G-6's cleanup performs the same removal on the
success path and must tolerate already-removed resources; the finalizer covers
every earlier failure (G-4/G-5/G-7 included) so a failed run cannot orphan the
server or the disposable home. `finalize.json` and `finalize.txt` are written after
the last gate, so they are legitimately absent from G-8's `evidence-index.txt`.

**Unit-gate acceptance criteria (reviewer F-3-03).** The preamble also defines
`unit_tap_ok FILE`, the single implementation of G-2's acceptance criteria: TAP
summary lines `# fail 0`, `# cancelled 0`, `# skipped 0`, `# todo 0`; no `# SKIP`
line or `# SKIP`/`# TODO` marker on a top-level `ok` line; `# pass` ≥ 16; at least
16 top-level `ok` lines; exactly 16 top-level `T-U-*` `ok` lines; and every planned
`T-U-*` ID present. G-2 applies it to `$RUN/unit.txt`, and G-0 applies it to a
complete fixture (must accept) and a fully skipped fixture (must reject), so a
suite that executes nothing can never pass the unit gate.

Preamble (run once; `RUN` is an absolute path under the worktree, and every gate
block below assumes `RUN` is exported and the cwd is the worktree):

```bash
cd /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab
set -Eeuo pipefail
# Absolute by definition: G-7 dereferences "$RUN/..." from inside `cd` subshells (reviewer F-4-01).
export RUN="$(pwd -P)/logs/hai-build-loop/INT-001-files-tab/$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$RUN"
GATE=preamble
: > "$RUN/gates.exit-codes.txt"
trap 'code=$?; printf "%s FAIL exit=%s line=%s cmd=%s\n" "${GATE:-unknown}" "$code" "$LINENO" "$BASH_COMMAND" >> "$RUN/gates.exit-codes.txt"; exit "$code"' ERR
gate_ok() { printf '%s OK\n' "$GATE" >> "$RUN/gates.exit-codes.txt"; }
unit_tap_ok() { # G-2 acceptance criteria for one TAP log (reviewer F-3-03)
  local f=$1 n
  grep -q "^# fail 0$" "$f" || { echo "G-2 criteria: missing '# fail 0'" >&2; return 1; }
  grep -q "^# cancelled 0$" "$f" || { echo "G-2 criteria: missing '# cancelled 0'" >&2; return 1; }
  grep -q "^# skipped 0$" "$f" || { echo "G-2 criteria: missing '# skipped 0'" >&2; return 1; }
  grep -q "^# todo 0$" "$f" || { echo "G-2 criteria: missing '# todo 0'" >&2; return 1; }
  if grep -q "^# SKIP" "$f"; then echo "G-2 criteria: suite-level SKIP marker" >&2; return 1; fi
  if grep -qE "^ok [0-9]+ - .*# (SKIP|TODO)" "$f"; then echo "G-2 criteria: a top-level test was skipped or marked todo" >&2; return 1; fi
  n="$(sed -nE 's/^# pass ([0-9]+)$/\1/p' "$f")"
  if [ -z "$n" ] || [ "$n" -lt 16 ]; then echo "G-2 criteria: '# pass' is not >= 16 (got '${n:-none}')" >&2; return 1; fi
  if [ "$(grep -c '^ok ' "$f")" -lt 16 ]; then echo "G-2 criteria: fewer than 16 top-level ok lines" >&2; return 1; fi
  if [ "$(grep -cE '^ok [0-9]+ - T-U-[0-9]{2}( |$)' "$f")" -ne 16 ]; then echo "G-2 criteria: top-level T-U-* test count is not 16" >&2; return 1; fi
  for id in T-U-01 T-U-02 T-U-03 T-U-04 T-U-05 T-U-07 T-U-08 T-U-09 T-U-10 T-U-11 T-U-12 T-U-13 T-U-14 T-U-15 T-U-16 T-U-17; do
    grep -qE "^ok [0-9]+ - $id( |$)" "$f" || { echo "G-2 criteria: missing planned test $id" >&2; return 1; }
  done
  return 0
}
finalize() {
  local rc=$?
  set +e
  {
    if [ -f "$RUN/web.pid" ]; then
      pid="$(cat "$RUN/web.pid")"
      if kill -0 "$pid" 2>/dev/null; then kill "$pid" 2>/dev/null && echo "killed web.pid=$pid"; else echo "web.pid=$pid already gone"; fi
    else
      echo "no web.pid"
    fi
    rm -rf "$RUN/dsh-home" && echo "removed dsh-home"
  } > "$RUN/finalize.txt" 2>&1
  printf '{"exit":%s,"web_pid_file":%s,"dsh_home_absent":%s}\n' \
    "$rc" \
    "$( [ -f "$RUN/web.pid" ] && echo true || echo false )" \
    "$( [ -e "$RUN/dsh-home" ] && echo false || echo true )" > "$RUN/finalize.json"
  exit "$rc"
}
trap finalize EXIT
echo "$RUN"
```

### G-0 — Gate instrumentation negative control
```bash
GATE=G-0
mkdir -p "$RUN/negative-control"
printf 'const x = ;\n' > "$RUN/negative-control/bad-syntax.js"
if node --check "$RUN/negative-control/bad-syntax.js" > "$RUN/negative-control/node-check.log" 2>&1; then
  echo "G-0 FAIL: node --check accepted invalid syntax" >&2; exit 1
fi
cat > "$RUN/negative-control/failing.test.mjs" <<'JS'
import { test } from 'node:test';
import assert from 'node:assert/strict';
test('deliberately fails', () => { assert.equal(1, 2); });
JS
if node --test --test-reporter=tap "$RUN/negative-control/failing.test.mjs" > "$RUN/negative-control/node-test.log" 2>&1; then
  echo "G-0 FAIL: node --test accepted a failing test" >&2; exit 1
fi
if bash -c 'set -euo pipefail; false 2>&1 | tee /dev/null'; then
  echo "G-0 FAIL: a failing left-hand pipeline did not fail the shell" >&2; exit 1
fi
cat > "$RUN/negative-control/unit-criteria.test.mjs" <<'JS'
import { test } from 'node:test';
const ids = ['T-U-01','T-U-02','T-U-03','T-U-04','T-U-05','T-U-07','T-U-08','T-U-09','T-U-10','T-U-11','T-U-12','T-U-13','T-U-14','T-U-15','T-U-16','T-U-17'];
const skip = process.env.CONTROL_SKIP === '1';
for (const id of ids) test(id + ' control', { skip }, () => {});
JS
node --test --test-reporter=tap "$RUN/negative-control/unit-criteria.test.mjs" > "$RUN/negative-control/unit-criteria-pass.log" 2>&1
CONTROL_SKIP=1 node --test --test-reporter=tap "$RUN/negative-control/unit-criteria.test.mjs" > "$RUN/negative-control/unit-criteria-skip.log" 2>&1
unit_tap_ok "$RUN/negative-control/unit-criteria-pass.log" || { echo "G-0 FAIL: criteria rejected a complete 16-test run" >&2; exit 1; }
if unit_tap_ok "$RUN/negative-control/unit-criteria-skip.log"; then
  echo "G-0 FAIL: criteria accepted a fully skipped run" >&2; exit 1
fi
{ echo "node --check: detected non-zero"; echo "node --test: detected non-zero"; echo "pipefail pipeline: detected non-zero"; echo "unit criteria: complete run accepted"; echo "unit criteria: fully skipped run rejected"; } | tee "$RUN/negative-control/summary.txt"
gate_ok
```
Evidence: `negative-control/summary.txt`, `negative-control/*.log`. Each of the
four `if` branches proves its failure mode; if any probe exits 0 (or the criteria
accept the skipped log) the gate fails. The complete fixture also proves the G-2
criteria are satisfiable, not merely strict (reviewer `F-3-03`).

### G-1 — Static contract
```bash
GATE=G-1
test -s package.json; test -s index.js; test -s cordis.patch.yml; test -s client.js
{ node --check client.js && node --check index.js && echo "syntax OK"; } 2>&1 | tee "$RUN/static.txt"
node -e 'const p=require("./package.json");const a=[];if(p.name!=="@local/dsh-files-tab")a.push("name");if(p.private!==true)a.push("private");if(p.type!=="module")a.push("type");if(p.exports?.["."]!=="./index.js")a.push("exports[.]");if(p.exports?.["./client"]!=="./client.js")a.push("exports[./client]");if(p.dsh?.bundle?.patch!=="./cordis.patch.yml")a.push("dsh.bundle.patch");if(p.dsh?.client?.platform!=="web")a.push("dsh.client.platform");if(p.workspaces!==undefined)a.push("workspaces");if(JSON.stringify(p).includes(".hai"))a.push(".hai reference");if(a.length){console.error("BAD",a);process.exit(1)};console.log("package.json OK")' 2>&1 | tee -a "$RUN/static.txt"
node -e 'const fs=require("fs");const s=fs.readFileSync("client.js","utf8");const req=[...s.matchAll(/require\(\s*[\x27"]([^\x27"]+)[\x27"]\s*\)/g)].map(m=>m[1]);const bad=req.filter(x=>x!=="react");if(bad.length){console.error("non-baseline require:",bad);process.exit(1)};if(/^[ \t]*(?:import|export)\b/m.test(s)){console.error("ESM syntax in client.js");process.exit(1)};console.log("client.js contract OK")' 2>&1 | tee -a "$RUN/static.txt"
{ grep -q "window.__ModuleLoader__.load" client.js && grep -q "export function apply" index.js && grep -q "@local/dsh-files-tab" cordis.patch.yml && echo "hooks OK"; } 2>&1 | tee -a "$RUN/static.txt"
{ ! grep -q "api/present" client.js && echo "no present routes"; } 2>&1 | tee -a "$RUN/static.txt"
{ ! grep -qE "fetch\(|XMLHttpRequest" client.js && echo "no HTTP"; } 2>&1 | tee -a "$RUN/static.txt"
{ grep -q "data-dsh-files-row" client.js && ! grep -q "data-dsh-files-menu" client.js && ! grep -q "data-dsh-files-action" client.js && echo "viewer-only DOM"; } 2>&1 | tee -a "$RUN/static.txt"
gate_ok
```
Evidence: `static.txt`. Pass: every line in the file is a success marker; the
block's exit code is 0 (recorded as `G-1 OK` in `gates.exit-codes.txt`).

### G-2 — Unit tests
```bash
GATE=G-2
node --test --test-reporter=tap "tests/**/*.test.mjs" 2>&1 | tee "$RUN/unit.txt"
unit_tap_ok "$RUN/unit.txt"
gate_ok
```
Pass: exit 0 and `unit_tap_ok "$RUN/unit.txt"` succeeds. `unit_tap_ok` (defined in
the preamble) requires the TAP summary lines `# fail 0`, `# cancelled 0`,
`# skipped 0`, `# todo 0`; rejects a `# SKIP` line or any `# SKIP`/`# TODO` marker
on a top-level `ok` line; requires `# pass` ≥ 16; requires at least 16 top-level
`ok` lines and exactly 16 top-level `T-U-*` `ok` lines; and requires every planned
T-U ID (T-U-01…T-U-05, T-U-07…T-U-17) as a top-level test title. The ID and
`# pass` assertions make both an empty glob match and a fully skipped suite fail
instead of passing with zero executed tests (reviewers `F-2-01`, `F-3-03`).
Evidence: `unit.txt`.

### G-3 — `.hai` integrity and authority snapshot
```bash
GATE=G-3
{ git status --porcelain -- .hai ':(exclude).hai/state.yaml' || true; } | tee "$RUN/hai-git-status.txt"
test ! -s "$RUN/hai-git-status.txt"
sha256sum .hai/state.yaml | tee "$RUN/hai-state.sha256"
grep -q "^fd260550420f5f04b2ae29fe72ddec49107b1119f5e60f40eab7d3796225f0c2  .hai/state.yaml$" "$RUN/hai-state.sha256"
( cd .hai && ./node_modules/.bin/tsx scripts/validate-state.ts state.yaml ) 2>&1 | tee "$RUN/hai-validate.txt"
grep -q "^valid: 3 intents, 10 decisions, 1 instructions, 7 research, 5 assumptions, 4 observations, 0 unapproved actions, 5 evidence, 0 open questions$" "$RUN/hai-validate.txt"
gate_ok
```
Pass: no `.hai` path other than the recorded `state.yaml` checkpoint delta is
dirty; the state hash equals the authority hash; the validator prints exactly the
counts above. `hai-state.sha256` is the evidence line proving the hash; the
`grep -q` line above it is the assertion.

### G-4 — Isolated fixture provision + boot
```bash
GATE=G-4
node integration/provision-fixture.mjs --run-dir "$RUN" | tee "$RUN/provision.json"
gate_ok
```
Pass: exit 0; `provision.json` records the isolated home, profile name, port, the
token-URL file, `web.pid`, six fixture copy hashes (all match §10.2), six
referenced-file hashes, the pinned `workspace.json` validation, and a runtime
discovery assertion (each listed fixture session appears in the sidebar and opens).
Evidence: `provision.json`, `isolated-dump-config.txt`,
`dsh-home/**/session.v4.jsonl.zstd` hashes, `$RUN/web-url.txt` (mode 600).

### G-5 — Rendered UI checks (primary rendered gate)
```bash
GATE=G-5
node integration/ui-checks.mjs --run-dir "$RUN" | tee "$RUN/ui-checks.json"
gate_ok
```
Pass: exit 0; every T-I-02…T-I-11 check reports `pass`; screenshots exist for
FIX-1 rows, preview, activation paths, FIX-2 before/after backfill and the
restored-view mount, FIX-4 empty, FIX-3a scope, FIX-3b scope; zero uncaught page
errors; zero unexpected failed requests; `network.json` recorded. No residual
native-handoff caveat exists in v4 (no native action is implemented).

### G-6 — Cleanup and no residue
```bash
GATE=G-6
node integration/cleanup.mjs --run-dir "$RUN" | tee "$RUN/cleanup.json"
grep -v -E '^( M \.hai/state\.yaml| M devlogs\.md|\?\? spec\.md|\?\? logs/.*|\?\? (package\.json|index\.js|cordis\.patch\.yml|client\.js|tests/|integration/))$' "$RUN/git-status.txt" > "$RUN/git-status-unexpected.txt" || true
test ! -s "$RUN/git-status-unexpected.txt"
gate_ok
```
Pass: server process gone; port not listening; isolated `dsh-home` removed (the G-7
`files-tab-installer` profile lives inside it, so removing the home removes it
too); source fixture hashes unchanged; `~/.dsh/sessions` untouched (pre/post
hashes); `git status
--porcelain` contains only the allowlisted paths above — the untracked canonical
`spec.md`, the `logs/` run/checkpoint directories, the modified authority
`state.yaml`, the updated `devlogs.md`, and the intended scaffold. Any other path
fails the gate (reviewer F-1-09). `git-status.txt` is produced by G-8 before this
gate runs. Cleanup is idempotent: `cleanup.mjs` must record an already-stopped
server or already-removed resource as cleaned (not as a failure), so a second call
and the preamble's `EXIT` finalizer both succeed (reviewer `F-2-08`).

### G-7 — Live-profile evidence and isolated installer round-trip
```bash
GATE=G-7
LIVE="$HOME/.dsh/profiles/web"
IPHOME="$RUN/dsh-home"
IPROFILE=files-tab-installer
IPD="$IPHOME/profiles/$IPROFILE"
bundle="${BUNDLE:-$(pwd)}"
managed=(package.json cordis.patch.yml cordis.yml pnpm-workspace.yaml)
norm_rows() { grep -E '^(- id: |  name: )' "$1"; }
snapshot_local() { if [ -d "$1" ]; then ( cd "$1" && find . -maxdepth 1 -printf '%y %p -> %l\n' | sort ); else echo "ABSENT"; fi; }
# 7a) live profile: non-mutating reads only. No dsh command ever receives $HOME/.dsh.
( cd "$LIVE" && sha256sum "${managed[@]}" pnpm-lock.yaml ) > "$RUN/live-profile-before.sha256"
ls -la "$LIVE" > "$RUN/live-profile-ls-before.txt"
snapshot_local "$LIVE/node_modules/@local" > "$RUN/live-profile-local-before.txt"
test ! -e "$LIVE/node_modules/@local/dsh-files-tab"
test ! -L "$LIVE/node_modules/@local/dsh-files-tab"
test -f "$LIVE/pnpm-lock.yaml"
# 7b) fresh isolated profile from the shipped web template, in the disposable home
rm -rf "$IPD"
DSH_HOME="$IPHOME" dsh --profile "$IPROFILE" --from-default-profile web --dump-config > "$RUN/installer-profile-dump-baseline-raw.txt" 2>&1
test -f "$IPD/package.json"
test ! -d "$IPD/node_modules"
norm_rows "$RUN/installer-profile-dump-baseline-raw.txt" > "$RUN/installer-profile-rows-baseline.txt"
( cd "$IPD" && sha256sum cordis.yml ) > "$RUN/installer-profile-cordis-after-baseline-dump.sha256"
grep -E '  cordis\.yml$' "$RUN/live-profile-before.sha256" > "$RUN/installer-profile-live-cordis.sha256" || true
diff -u "$RUN/installer-profile-live-cordis.sha256" "$RUN/installer-profile-cordis-after-baseline-dump.sha256" > "$RUN/installer-profile-cordis-rewrite.diff" || true
test ! -s "$RUN/installer-profile-cordis-rewrite.diff"
( cd "$IPD" && sha256sum "${managed[@]}" ) > "$RUN/installer-profile-before.sha256"
test ! -e "$IPD/pnpm-lock.yaml"
rm -rf "$RUN/installer-profile-pre-add"; mkdir -p "$RUN/installer-profile-pre-add"
( cd "$IPD" && cp -a "${managed[@]}" "$RUN/installer-profile-pre-add/" )
# 7c) add the bundle: the link exists and exactly one composed row appears
DSH_HOME="$IPHOME" dsh plugin --profile "$IPROFILE" add "$bundle" 2>&1 | tee "$RUN/installer-profile-add.txt"
test -L "$IPD/node_modules/@local/dsh-files-tab"
readlink "$IPD/node_modules/@local/dsh-files-tab" > "$RUN/installer-profile-bundle-link.txt"
DSH_HOME="$IPHOME" dsh --profile "$IPROFILE" --dump-config > "$RUN/installer-profile-dump-installed-raw.txt" 2>&1
norm_rows "$RUN/installer-profile-dump-installed-raw.txt" > "$RUN/installer-profile-rows-installed.txt"
grep -q "dsh-files-tab" "$RUN/installer-profile-dump-installed-raw.txt"
diff -u "$RUN/installer-profile-rows-baseline.txt" "$RUN/installer-profile-rows-installed.txt" > "$RUN/installer-profile-row-delta.diff" || true
grep -q "^+- id: files-tab$" "$RUN/installer-profile-row-delta.diff"
grep -q "^+  name: '@local/dsh-files-tab'$" "$RUN/installer-profile-row-delta.diff"
test "$(grep -c '^+- id: ' "$RUN/installer-profile-row-delta.diff")" = "1"
# 7d) remove: the manifest reverts; prune the dead link the shipped remove leaves behind
DSH_HOME="$IPHOME" dsh plugin --profile "$IPROFILE" remove @local/dsh-files-tab 2>&1 | tee "$RUN/installer-profile-remove.txt"
! grep -q "dsh-files-tab" "$IPD/package.json"
: > "$RUN/installer-profile-repair.txt"
if [ -L "$IPD/node_modules/@local/dsh-files-tab" ] || [ -e "$IPD/node_modules/@local/dsh-files-tab" ]; then
  rm -f "$IPD/node_modules/@local/dsh-files-tab"
  echo "pruned dead link node_modules/@local/dsh-files-tab (shipped remove leaves it behind)" >> "$RUN/installer-profile-prune.txt"
fi
test ! -e "$IPD/node_modules/@local/dsh-files-tab"
test ! -L "$IPD/node_modules/@local/dsh-files-tab"
rmdir "$IPD/node_modules/@local" 2>/dev/null || true
if ! ( cd "$IPD" && sha256sum -c "$RUN/installer-profile-before.sha256" ) > "$RUN/installer-profile-restore.txt" 2>&1; then
  if grep -E 'FAILED$' "$RUN/installer-profile-restore.txt" | grep -qvE '^package\.json: FAILED$'; then
    echo "G-7 FAIL: unexpected installer-managed delta (only package.json is repairable)" >&2; exit 1
  fi
  { echo "== package.json (pre-add snapshot -> profile after remove)"; diff -u "$RUN/installer-profile-pre-add/package.json" "$IPD/package.json" || true; } >> "$RUN/installer-profile-repair.txt"
  cp -a "$RUN/installer-profile-pre-add/package.json" "$IPD/package.json"
  echo "restored package.json from the pre-add snapshot" >> "$RUN/installer-profile-repair.txt"
  ( cd "$IPD" && sha256sum -c "$RUN/installer-profile-before.sha256" ) 2>&1 | tee -a "$RUN/installer-profile-restore.txt"
fi
if [ -e "$IPD/pnpm-lock.yaml" ]; then
  rm -f "$IPD/pnpm-lock.yaml"
  echo "removed pnpm-lock.yaml created by the installer (absent in the pre-add template state)" >> "$RUN/installer-profile-repair.txt"
fi
test ! -e "$IPD/pnpm-lock.yaml"
# 7e) the dump after removal (and after any repair) is byte-identical to the baseline
#     dump; that dump rewrites cordis.yml with the same shipped constant, so the
#     pre-add file set is re-verified once more afterwards
DSH_HOME="$IPHOME" dsh --profile "$IPROFILE" --dump-config > "$RUN/installer-profile-dump-after-remove-raw.txt" 2>&1
diff -u "$RUN/installer-profile-dump-baseline-raw.txt" "$RUN/installer-profile-dump-after-remove-raw.txt" > "$RUN/installer-profile-dump-after-remove.diff" || true
test ! -s "$RUN/installer-profile-dump-after-remove.diff"
( cd "$IPD" && sha256sum -c "$RUN/installer-profile-before.sha256" ) 2>&1 | tee "$RUN/installer-profile-restore-after-dump.txt"
# 7f) residue: after the prune only pnpm bookkeeping and .plugin-manager logs remain
( cd "$IPD" && find node_modules -maxdepth 3 -printf '%y %p -> %l\n' | sort ) > "$RUN/installer-profile-node-modules-after.txt"
grep -vE '^[dfl] node_modules(/(\.modules\.yaml|\.pnpm-workspace-state-v1\.json|\.pnpm(/.*)?))? -> $' "$RUN/installer-profile-node-modules-after.txt" > "$RUN/installer-profile-residue-unexpected.txt" || true
test ! -s "$RUN/installer-profile-residue-unexpected.txt"
( cd "$IPD" && find . -mindepth 1 -maxdepth 1 -printf '%y %p\n' | sort ) > "$RUN/installer-profile-top-after.txt"
grep -vE '^[dfl] \./(package\.json|cordis\.patch\.yml|cordis\.yml|pnpm-workspace\.yaml|node_modules|\.plugin-manager)$' "$RUN/installer-profile-top-after.txt" > "$RUN/installer-profile-top-unexpected.txt" || true
test ! -s "$RUN/installer-profile-top-unexpected.txt"
( cd "$IPD" && find .plugin-manager -maxdepth 3 -printf '%y %p\n' | sort ) > "$RUN/installer-profile-plugin-manager-tree.txt"
grep -vE '^[dfl] \.plugin-manager(/logs(/operation-[^/]+(/pnpm\.log)?)?)?$' "$RUN/installer-profile-plugin-manager-tree.txt" > "$RUN/installer-profile-plugin-manager-unexpected.txt" || true
test ! -s "$RUN/installer-profile-plugin-manager-unexpected.txt"
# 7g) the live profile is unchanged (non-mutating reads only)
( cd "$LIVE" && sha256sum -c "$RUN/live-profile-before.sha256" ) 2>&1 | tee "$RUN/live-profile-live-unchanged.txt"
ls -la "$LIVE" > "$RUN/live-profile-ls-after.txt"
diff -u "$RUN/live-profile-ls-before.txt" "$RUN/live-profile-ls-after.txt" > "$RUN/live-profile-ls.diff" || true
test ! -s "$RUN/live-profile-ls.diff"
snapshot_local "$LIVE/node_modules/@local" > "$RUN/live-profile-local-after.txt"
diff -u "$RUN/live-profile-local-before.txt" "$RUN/live-profile-local-after.txt" > "$RUN/live-profile-local.diff" || true
test ! -s "$RUN/live-profile-local.diff"
test ! -e "$LIVE/node_modules/@local/dsh-files-tab"
test ! -L "$LIVE/node_modules/@local/dsh-files-tab"
gate_ok
```
Pass: two independent, executable claims.
(i) **Live profile unchanged.** The live profile's five installer-managed files
(`live-profile-before.sha256` re-verified by `sha256sum -c`), its `ls -la` listing,
and its normalized `node_modules/@local` listing
(`live-profile-local-before.txt` vs `-after.txt`) are byte-identical after the run,
and no `dsh-files-tab` link exists there. All live access is read-only.
(ii) **Installer mechanics on the shipped template.** In a fresh
`files-tab-installer` profile (created by the shipped `--from-default-profile web`
inside the disposable `$RUN/dsh-home`; the template creates `package.json`,
`cordis.patch.yml`, `cordis.yml`, `pnpm-workspace.yaml` and no `node_modules` or
lock), the add creates the `@local/dsh-files-tab` link and exactly **one** new
composed row (`files-tab` / `@local/dsh-files-tab`) relative to the recorded
baseline dump; the remove reverts `dsh.profile.bundles` (the package name no longer
appears in the profile's `package.json`); the baseline dump's write of
`cordis.yml` equals the live file's recorded hash (`installer-profile-cordis-rewrite.diff`
is empty, i.e. both hold the shipped constant); the four pre-add files are byte-identical
to the pre-add snapshot after the recorded repairs — `package.json` restored from
the snapshot (its `diff -u` recorded in `installer-profile-repair.txt`) and the
installer-created `pnpm-lock.yaml` removed because the template has none; the dead
`node_modules/@local/dsh-files-tab` link that the shipped remove leaves behind is
pruned (recorded) and verified absent; the post-remove `--dump-config` output is
byte-identical to the baseline dump and the pre-add files are re-verified after
that dump (which rewrites `cordis.yml` with the same shipped constant); and the
only remaining residue is pnpm's `node_modules` bookkeeping plus
`.plugin-manager/logs/operation-*/pnpm.log`.
Evidence: `live-profile-before.sha256`, `live-profile-ls-before.txt`,
`live-profile-local-before.txt`, `live-profile-live-unchanged.txt`,
`live-profile-ls-after.txt`, `live-profile-ls.diff`,
`live-profile-local-after.txt`, `live-profile-local.diff`,
`installer-profile-dump-baseline-raw.txt`, `installer-profile-rows-baseline.txt`,
`installer-profile-cordis-after-baseline-dump.sha256`,
`installer-profile-live-cordis.sha256`, `installer-profile-cordis-rewrite.diff`,
`installer-profile-before.sha256`, `installer-profile-pre-add/`,
`installer-profile-add.txt`, `installer-profile-bundle-link.txt`,
`installer-profile-dump-installed-raw.txt`, `installer-profile-rows-installed.txt`,
`installer-profile-row-delta.diff`, `installer-profile-remove.txt`,
`installer-profile-prune.txt` (written when the shipped remove left the link),
`installer-profile-restore.txt`, `installer-profile-repair.txt` (written when a
repair ran), `installer-profile-dump-after-remove-raw.txt`,
`installer-profile-dump-after-remove.diff`, `installer-profile-restore-after-dump.txt`,
`installer-profile-node-modules-after.txt`,
`installer-profile-residue-unexpected.txt`, `installer-profile-top-after.txt`,
`installer-profile-top-unexpected.txt`, `installer-profile-plugin-manager-tree.txt`,
`installer-profile-plugin-manager-unexpected.txt`.

Scope, honestly stated (reviewers `F-3-01`, `F-3-02`, `F-3-07`): this gate
**does not copy the live profile** and never claims that its isolated profile
reproduces the live profile's local-bundle stack. The live profile's `@local`
bundles, their relative `node_modules/@local` link targets, and its
`dsh.profile.bundles` order are neither copied nor installed against — the earlier
copy design was not executable because a copied relative link graph dangles and
because `dsh plugin add` re-links the whole graph (11 row additions instead of 1)
and `dsh plugin remove` leaves its own link behind. What is proven is what the gate
executes: the shipped installer's add/remove mechanics and row composition on a
profile built from the same shipped web template, plus non-mutation of the live
profile. Installing the plugin into the live profile is a **post-merge/user
action** outside this run (M-01); composition inside the live profile's own
local-bundle stack is not proven here and is not claimed anywhere in this spec.

`BUNDLE` defaults to the worktree root (`$(pwd)`); it exists so the same block can
be dry-run against a stub local bundle in a disposable `DSH_HOME` (spec-time
executability check), and the gate uses the default.

Liveness (reviewers `F-2-02`, `F-3-01`): the **live profile is never passed to any
`dsh` command**. `dsh --dump-config` is not read-only — shipped `prepareProfile`
unconditionally rewrites `<profile>/cordis.yml` with `PROFILE_ROOT_CONFIG`
(`dsh/lib/profile-boot-BZ2ZjNWi.js:185-190`) — so every `dsh` invocation above runs
with `DSH_HOME="$RUN/dsh-home"` against the isolated profile, and live access is
limited to `sha256sum`, `ls`, `find`, and existence tests. Disclosures: the
`files-tab-installer` profile lives inside the disposable `$RUN/dsh-home` and is
removed with it by G-6 and by the preamble's `EXIT` finalizer on failure; the
prune and repair steps above are recorded in their own evidence files rather than
hidden.
### G-8 — Evidence completeness and report
```bash
GATE=G-8
ls -R "$RUN" | tee "$RUN/evidence-index.txt"
sha256sum spec.md .hai/state.yaml package.json client.js index.js cordis.patch.yml | tee "$RUN/artifacts.sha256"
git status --porcelain | tee "$RUN/git-status.txt"
test -s "$RUN/SUMMARY.md"
test -s "$RUN/TRACEABILITY.md"
test -s "$RUN/traceability.json"
for g in G-0 G-1 G-2 G-3 G-4 G-5 G-6 G-7 G-8 G-9 G-10; do
  grep -qE "(^|[^0-9])$g([^0-9]|$)" "$RUN/SUMMARY.md"
done
grep -qx "Escalations: none" "$RUN/SUMMARY.md"
for g in G-0 G-1 G-2 G-3 G-4 G-5 G-7; do grep -qx "$g OK" "$RUN/gates.exit-codes.txt"; done
test "$(grep -cE '^\| R-0[0-9]{2} \|' "$RUN/TRACEABILITY.md")" -eq 16
for i in 001 002 003 004 005 006 007 008 009 010 011 012 013 014 015 016; do
  grep -qE "^\| R-$i \|" "$RUN/TRACEABILITY.md"
done
grep -qx "Escalations: none" "$RUN/TRACEABILITY.md"
grep -q "INS-001" "$RUN/TRACEABILITY.md"
run_name="$(basename "$RUN")"
grep -qF "$run_name" devlogs.md
gate_ok
```
Pass: `static.txt`, `unit.txt`, `hai-*`, `provision.json`, `ui-checks.json`,
screenshots, `negative-control/`, `live-profile-*`,
`installer-profile-*`, `gates.exit-codes.txt`, `evidence-index.txt`,
`artifacts.sha256`, `git-status.txt`, `SUMMARY.md`, `TRACEABILITY.md`, and the
machine-readable `traceability.json` exist. Content assertions replace the earlier
existence-only checks (reviewer `F-3-08`): `SUMMARY.md` names every gate G-0…G-10
and contains the exact line `Escalations: none`; `gates.exit-codes.txt` — written
by the gates themselves, not by the report author — already contains `G-0 OK`
through `G-5 OK` plus `G-7 OK` at this point (G-8 runs before G-9/G-6/G-10, so the
`G-6`, `G-9` and `G-10` lines — and G-6's `cleanup.json` — are produced later and
are only required to be planned in `SUMMARY.md`);
`TRACEABILITY.md` carries exactly one markdown table row per requirement, each
beginning `| R-0NN |` (sixteen rows, R-001…R-016), plus the exact line
`Escalations: none` and an `INS-001` mention. `devlogs.md` records this run by
directory name. `git-status.txt` is written here, before G-6 consumes it.
`finalize.txt`/`finalize.json` are written by the preamble's `EXIT` finalizer after
the last gate, so they are legitimately absent from `evidence-index.txt`.

### G-9 — Traceability audit (machine-checked mapping)
```bash
GATE=G-9
test -s "$RUN/traceability.json"
node -e 'const fs=require("fs");
const mapping=JSON.parse(fs.readFileSync(process.argv[1],"utf8"));
const spec=fs.readFileSync(process.argv[2],"utf8");
const rows=mapping.coverage;
if(!Array.isArray(rows)||rows.length!==16){console.error("traceability: expected exactly 16 coverage rows, got",rows&&rows.length);process.exit(1)}
const want=Array.from({length:16},(_,i)=>"R-"+String(i+1).padStart(3,"0"));
const got=rows.map((r)=>r.requirement);
if(got.join(",")!==want.join(",")){console.error("traceability: coverage ids are not exactly R-001…R-016 in order:",got.join(","));process.exit(1)}
const specIds=new Set([...spec.matchAll(/\|\s*(T-[UIS]-\d{2})\s*\|/g)].map((m)=>m[1]));
for(const r of rows){
  if(typeof r.implementing!=="string"||r.implementing.trim()===""){console.error("traceability: "+r.requirement+" has no implementing file/section");process.exit(1)}
  if(!Array.isArray(r.tests)||r.tests.length===0){console.error("traceability: "+r.requirement+" lists no tests");process.exit(1)}
  if(typeof r.source!=="string"||!/^(INT|DEC|INS)-/.test(r.source)){console.error("traceability: "+r.requirement+" has no INT/DEC/INS source");process.exit(1)}
  for(const t of r.tests){if(!specIds.has(t)){console.error("traceability: "+r.requirement+" lists "+t+", which is not in the spec test plan");process.exit(1)}}
}
const r15=rows.find((r)=>r.requirement==="R-015");
if(!r15.tests.includes("T-U-13")){console.error("traceability: R-015 must list the INS-001 boundary test T-U-13");process.exit(1)}
console.log("traceability mapping OK: 16 requirements; every listed test id exists in the spec test plan");
' "$RUN/traceability.json" spec.md 2>&1 | tee "$RUN/traceability-check.txt"
sha256sum "$RUN/traceability.json" | tee "$RUN/traceability.sha256"
test -s "$RUN/TRACEABILITY.md"
grep -q "Escalations: none" "$RUN/TRACEABILITY.md"
grep -q "INS-001" "$RUN/TRACEABILITY.md"
gate_ok
```
Pass: `traceability.json` is checked mechanically, not asserted in prose — exactly
sixteen rows in R-001…R-016 order, every row with a non-empty implementing
file/section, a `DEC-*`/`INS-*`/`INT-*` source, and a non-empty passing-test list;
every listed test ID must exist in this spec's §10 test plan; and R-015 must list
the INS-001 boundary test `T-U-13`. The gate also records the mapping hash
(`traceability.sha256`). `TRACEABILITY.md` remains the human summary: one line per
requirement with implementing file/section and passing test IDs from §10.6,
`INS-001` coverage for R-015, and `Escalations: none` unless a genuine human-owned
conflict was found (do not invent one). **Reviewer sign-off:** the independent build
reviewer re-computes `sha256sum "$RUN/traceability.json"`, requires equality with
`traceability.sha256`, spot-checks the mapping against the real files and test
results, and records `traceability_sha256: <hash>` plus `verdict: PASS` in its own
review evidence; the build handoff carries that line (reviewer `F-2-09`).

### G-10 — Scope guard
```bash
GATE=G-10
git status --porcelain -- .hai ':(exclude).hai/state.yaml' | tee "$RUN/scope-hai-status.txt"
test ! -s "$RUN/scope-hai-status.txt"
git status --porcelain | grep -v -E '^( M \.hai/state\.yaml| M devlogs\.md|\?\? spec\.md|\?\? logs/.*|\?\? (package\.json|index\.js|cordis\.patch\.yml|client\.js|tests/|integration/))$' > "$RUN/scope-status-unexpected.txt" || true
test ! -s "$RUN/scope-status-unexpected.txt"
test "$(node -e 'const p=require("./package.json");process.stdout.write(String(Object.keys(p.dependencies??{}).length+Object.keys(p.devDependencies??{}).length))')" = "0"
grep -q "no HTTP" "$RUN/static.txt"
gate_ok
```
Pass only if: the only changed or untracked worktree paths are the declared new
files, the recorded authority delta, `spec.md`/`logs/` run evidence and
`devlogs.md` (`scope-status-unexpected.txt` is empty — the same allowlist G-6
enforces); the bundle patches only its own one-row insert (G-1 `hooks OK` and
T-U-11); no new Host route/endpoint (G-1 `no HTTP` line and T-S-03); no new
persistent storage key (T-U-12); no root
`dependencies`/`devDependencies`; no root `workspaces` field or workspace entry
naming `.hai` (G-1's `workspaces === undefined` and no-`.hai`-reference package
assertions, T-S-02, and T-U-11); no `.hai` change other than
the recorded authority delta; no product behavior beyond the viewer-only Files tab;
the only new runtime files are the four scaffold files (`package.json`, `index.js`,
`cordis.patch.yml`, `client.js`) plus `tests/` and `integration/`.

### 12.1 Exact ordered command list (build loop)

One shell block, in this order. `G-0` runs first because every later gate's exit
code depends on the instrumentation it proves. `G-8` runs before `G-6` because
G-6 consumes `$RUN/git-status.txt`.

```bash
# 0) enter the execution tree, create the evidence run directory, arm the traps
cd /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab
set -Eeuo pipefail
# Absolute by definition: G-7 dereferences "$RUN/..." from inside `cd` subshells (reviewer F-4-01).
export RUN="$(pwd -P)/logs/hai-build-loop/INT-001-files-tab/$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$RUN"
GATE=preamble
: > "$RUN/gates.exit-codes.txt"
trap 'code=$?; printf "%s FAIL exit=%s line=%s cmd=%s\n" "${GATE:-unknown}" "$code" "$LINENO" "$BASH_COMMAND" >> "$RUN/gates.exit-codes.txt"; exit "$code"' ERR
gate_ok() { printf '%s OK\n' "$GATE" >> "$RUN/gates.exit-codes.txt"; }
unit_tap_ok() { # G-2 acceptance criteria for one TAP log (reviewer F-3-03)
  local f=$1 n
  grep -q "^# fail 0$" "$f" || { echo "G-2 criteria: missing '# fail 0'" >&2; return 1; }
  grep -q "^# cancelled 0$" "$f" || { echo "G-2 criteria: missing '# cancelled 0'" >&2; return 1; }
  grep -q "^# skipped 0$" "$f" || { echo "G-2 criteria: missing '# skipped 0'" >&2; return 1; }
  grep -q "^# todo 0$" "$f" || { echo "G-2 criteria: missing '# todo 0'" >&2; return 1; }
  if grep -q "^# SKIP" "$f"; then echo "G-2 criteria: suite-level SKIP marker" >&2; return 1; fi
  if grep -qE "^ok [0-9]+ - .*# (SKIP|TODO)" "$f"; then echo "G-2 criteria: a top-level test was skipped or marked todo" >&2; return 1; fi
  n="$(sed -nE 's/^# pass ([0-9]+)$/\1/p' "$f")"
  if [ -z "$n" ] || [ "$n" -lt 16 ]; then echo "G-2 criteria: '# pass' is not >= 16 (got '${n:-none}')" >&2; return 1; fi
  if [ "$(grep -c '^ok ' "$f")" -lt 16 ]; then echo "G-2 criteria: fewer than 16 top-level ok lines" >&2; return 1; fi
  if [ "$(grep -cE '^ok [0-9]+ - T-U-[0-9]{2}( |$)' "$f")" -ne 16 ]; then echo "G-2 criteria: top-level T-U-* test count is not 16" >&2; return 1; fi
  for id in T-U-01 T-U-02 T-U-03 T-U-04 T-U-05 T-U-07 T-U-08 T-U-09 T-U-10 T-U-11 T-U-12 T-U-13 T-U-14 T-U-15 T-U-16 T-U-17; do
    grep -qE "^ok [0-9]+ - $id( |$)" "$f" || { echo "G-2 criteria: missing planned test $id" >&2; return 1; }
  done
  return 0
}
finalize() {
  local rc=$?
  set +e
  {
    if [ -f "$RUN/web.pid" ]; then
      pid="$(cat "$RUN/web.pid")"
      if kill -0 "$pid" 2>/dev/null; then kill "$pid" 2>/dev/null && echo "killed web.pid=$pid"; else echo "web.pid=$pid already gone"; fi
    else
      echo "no web.pid"
    fi
    rm -rf "$RUN/dsh-home" && echo "removed dsh-home"
  } > "$RUN/finalize.txt" 2>&1
  printf '{"exit":%s,"web_pid_file":%s,"dsh_home_absent":%s}\n' \
    "$rc" \
    "$( [ -f "$RUN/web.pid" ] && echo true || echo false )" \
    "$( [ -e "$RUN/dsh-home" ] && echo false || echo true )" > "$RUN/finalize.json"
  exit "$rc"
}
trap finalize EXIT
echo "$RUN"

# 1) G-0 gate instrumentation negative control
GATE=G-0
mkdir -p "$RUN/negative-control"
printf 'const x = ;\n' > "$RUN/negative-control/bad-syntax.js"
if node --check "$RUN/negative-control/bad-syntax.js" > "$RUN/negative-control/node-check.log" 2>&1; then
  echo "G-0 FAIL: node --check accepted invalid syntax" >&2; exit 1
fi
cat > "$RUN/negative-control/failing.test.mjs" <<'JS'
import { test } from 'node:test';
import assert from 'node:assert/strict';
test('deliberately fails', () => { assert.equal(1, 2); });
JS
if node --test --test-reporter=tap "$RUN/negative-control/failing.test.mjs" > "$RUN/negative-control/node-test.log" 2>&1; then
  echo "G-0 FAIL: node --test accepted a failing test" >&2; exit 1
fi
if bash -c 'set -euo pipefail; false 2>&1 | tee /dev/null'; then
  echo "G-0 FAIL: a failing left-hand pipeline did not fail the shell" >&2; exit 1
fi
cat > "$RUN/negative-control/unit-criteria.test.mjs" <<'JS'
import { test } from 'node:test';
const ids = ['T-U-01','T-U-02','T-U-03','T-U-04','T-U-05','T-U-07','T-U-08','T-U-09','T-U-10','T-U-11','T-U-12','T-U-13','T-U-14','T-U-15','T-U-16','T-U-17'];
const skip = process.env.CONTROL_SKIP === '1';
for (const id of ids) test(id + ' control', { skip }, () => {});
JS
node --test --test-reporter=tap "$RUN/negative-control/unit-criteria.test.mjs" > "$RUN/negative-control/unit-criteria-pass.log" 2>&1
CONTROL_SKIP=1 node --test --test-reporter=tap "$RUN/negative-control/unit-criteria.test.mjs" > "$RUN/negative-control/unit-criteria-skip.log" 2>&1
unit_tap_ok "$RUN/negative-control/unit-criteria-pass.log" || { echo "G-0 FAIL: criteria rejected a complete 16-test run" >&2; exit 1; }
if unit_tap_ok "$RUN/negative-control/unit-criteria-skip.log"; then
  echo "G-0 FAIL: criteria accepted a fully skipped run" >&2; exit 1
fi
{ echo "node --check: detected non-zero"; echo "node --test: detected non-zero"; echo "pipefail pipeline: detected non-zero"; echo "unit criteria: complete run accepted"; echo "unit criteria: fully skipped run rejected"; } | tee "$RUN/negative-control/summary.txt"
gate_ok

# 2) G-1 static contract
GATE=G-1
test -s package.json; test -s index.js; test -s cordis.patch.yml; test -s client.js
{ node --check client.js && node --check index.js && echo "syntax OK"; } 2>&1 | tee "$RUN/static.txt"
node -e 'const p=require("./package.json");const a=[];if(p.name!=="@local/dsh-files-tab")a.push("name");if(p.private!==true)a.push("private");if(p.type!=="module")a.push("type");if(p.exports?.["."]!=="./index.js")a.push("exports[.]");if(p.exports?.["./client"]!=="./client.js")a.push("exports[./client]");if(p.dsh?.bundle?.patch!=="./cordis.patch.yml")a.push("dsh.bundle.patch");if(p.dsh?.client?.platform!=="web")a.push("dsh.client.platform");if(p.workspaces!==undefined)a.push("workspaces");if(JSON.stringify(p).includes(".hai"))a.push(".hai reference");if(a.length){console.error("BAD",a);process.exit(1)};console.log("package.json OK")' 2>&1 | tee -a "$RUN/static.txt"
node -e 'const fs=require("fs");const s=fs.readFileSync("client.js","utf8");const req=[...s.matchAll(/require\(\s*[\x27"]([^\x27"]+)[\x27"]\s*\)/g)].map(m=>m[1]);const bad=req.filter(x=>x!=="react");if(bad.length){console.error("non-baseline require:",bad);process.exit(1)};if(/^[ \t]*(?:import|export)\b/m.test(s)){console.error("ESM syntax in client.js");process.exit(1)};console.log("client.js contract OK")' 2>&1 | tee -a "$RUN/static.txt"
{ grep -q "window.__ModuleLoader__.load" client.js && grep -q "export function apply" index.js && grep -q "@local/dsh-files-tab" cordis.patch.yml && echo "hooks OK"; } 2>&1 | tee -a "$RUN/static.txt"
{ ! grep -q "api/present" client.js && echo "no present routes"; } 2>&1 | tee -a "$RUN/static.txt"
{ ! grep -qE "fetch\(|XMLHttpRequest" client.js && echo "no HTTP"; } 2>&1 | tee -a "$RUN/static.txt"
{ grep -q "data-dsh-files-row" client.js && ! grep -q "data-dsh-files-menu" client.js && ! grep -q "data-dsh-files-action" client.js && echo "viewer-only DOM"; } 2>&1 | tee -a "$RUN/static.txt"
gate_ok

# 3) G-2 unit tests (skip-proof criteria)
GATE=G-2
node --test --test-reporter=tap "tests/**/*.test.mjs" 2>&1 | tee "$RUN/unit.txt"
unit_tap_ok "$RUN/unit.txt"
gate_ok

# 4) G-3 .hai integrity and authority snapshot
GATE=G-3
{ git status --porcelain -- .hai ':(exclude).hai/state.yaml' || true; } | tee "$RUN/hai-git-status.txt"
test ! -s "$RUN/hai-git-status.txt"
sha256sum .hai/state.yaml | tee "$RUN/hai-state.sha256"
grep -q "^fd260550420f5f04b2ae29fe72ddec49107b1119f5e60f40eab7d3796225f0c2  .hai/state.yaml$" "$RUN/hai-state.sha256"
( cd .hai && ./node_modules/.bin/tsx scripts/validate-state.ts state.yaml ) 2>&1 | tee "$RUN/hai-validate.txt"
grep -q "^valid: 3 intents, 10 decisions, 1 instructions, 7 research, 5 assumptions, 4 observations, 0 unapproved actions, 5 evidence, 0 open questions$" "$RUN/hai-validate.txt"
gate_ok

# 5) G-4 isolated fixture provision + boot
GATE=G-4
node integration/provision-fixture.mjs --run-dir "$RUN" | tee "$RUN/provision.json"
gate_ok

# 6) G-5 rendered UI checks
GATE=G-5
node integration/ui-checks.mjs --run-dir "$RUN" | tee "$RUN/ui-checks.json"
gate_ok

# 7) G-7 live-profile evidence + isolated installer round-trip
GATE=G-7
LIVE="$HOME/.dsh/profiles/web"
IPHOME="$RUN/dsh-home"
IPROFILE=files-tab-installer
IPD="$IPHOME/profiles/$IPROFILE"
bundle="${BUNDLE:-$(pwd)}"
managed=(package.json cordis.patch.yml cordis.yml pnpm-workspace.yaml)
norm_rows() { grep -E '^(- id: |  name: )' "$1"; }
snapshot_local() { if [ -d "$1" ]; then ( cd "$1" && find . -maxdepth 1 -printf '%y %p -> %l\n' | sort ); else echo "ABSENT"; fi; }
# 7a) live profile: non-mutating reads only. No dsh command ever receives $HOME/.dsh.
( cd "$LIVE" && sha256sum "${managed[@]}" pnpm-lock.yaml ) > "$RUN/live-profile-before.sha256"
ls -la "$LIVE" > "$RUN/live-profile-ls-before.txt"
snapshot_local "$LIVE/node_modules/@local" > "$RUN/live-profile-local-before.txt"
test ! -e "$LIVE/node_modules/@local/dsh-files-tab"
test ! -L "$LIVE/node_modules/@local/dsh-files-tab"
test -f "$LIVE/pnpm-lock.yaml"
# 7b) fresh isolated profile from the shipped web template, in the disposable home
rm -rf "$IPD"
DSH_HOME="$IPHOME" dsh --profile "$IPROFILE" --from-default-profile web --dump-config > "$RUN/installer-profile-dump-baseline-raw.txt" 2>&1
test -f "$IPD/package.json"
test ! -d "$IPD/node_modules"
norm_rows "$RUN/installer-profile-dump-baseline-raw.txt" > "$RUN/installer-profile-rows-baseline.txt"
( cd "$IPD" && sha256sum cordis.yml ) > "$RUN/installer-profile-cordis-after-baseline-dump.sha256"
grep -E '  cordis\.yml$' "$RUN/live-profile-before.sha256" > "$RUN/installer-profile-live-cordis.sha256" || true
diff -u "$RUN/installer-profile-live-cordis.sha256" "$RUN/installer-profile-cordis-after-baseline-dump.sha256" > "$RUN/installer-profile-cordis-rewrite.diff" || true
test ! -s "$RUN/installer-profile-cordis-rewrite.diff"
( cd "$IPD" && sha256sum "${managed[@]}" ) > "$RUN/installer-profile-before.sha256"
test ! -e "$IPD/pnpm-lock.yaml"
rm -rf "$RUN/installer-profile-pre-add"; mkdir -p "$RUN/installer-profile-pre-add"
( cd "$IPD" && cp -a "${managed[@]}" "$RUN/installer-profile-pre-add/" )
# 7c) add the bundle: the link exists and exactly one composed row appears
DSH_HOME="$IPHOME" dsh plugin --profile "$IPROFILE" add "$bundle" 2>&1 | tee "$RUN/installer-profile-add.txt"
test -L "$IPD/node_modules/@local/dsh-files-tab"
readlink "$IPD/node_modules/@local/dsh-files-tab" > "$RUN/installer-profile-bundle-link.txt"
DSH_HOME="$IPHOME" dsh --profile "$IPROFILE" --dump-config > "$RUN/installer-profile-dump-installed-raw.txt" 2>&1
norm_rows "$RUN/installer-profile-dump-installed-raw.txt" > "$RUN/installer-profile-rows-installed.txt"
grep -q "dsh-files-tab" "$RUN/installer-profile-dump-installed-raw.txt"
diff -u "$RUN/installer-profile-rows-baseline.txt" "$RUN/installer-profile-rows-installed.txt" > "$RUN/installer-profile-row-delta.diff" || true
grep -q "^+- id: files-tab$" "$RUN/installer-profile-row-delta.diff"
grep -q "^+  name: '@local/dsh-files-tab'$" "$RUN/installer-profile-row-delta.diff"
test "$(grep -c '^+- id: ' "$RUN/installer-profile-row-delta.diff")" = "1"
# 7d) remove: the manifest reverts; prune the dead link the shipped remove leaves behind
DSH_HOME="$IPHOME" dsh plugin --profile "$IPROFILE" remove @local/dsh-files-tab 2>&1 | tee "$RUN/installer-profile-remove.txt"
! grep -q "dsh-files-tab" "$IPD/package.json"
: > "$RUN/installer-profile-repair.txt"
if [ -L "$IPD/node_modules/@local/dsh-files-tab" ] || [ -e "$IPD/node_modules/@local/dsh-files-tab" ]; then
  rm -f "$IPD/node_modules/@local/dsh-files-tab"
  echo "pruned dead link node_modules/@local/dsh-files-tab (shipped remove leaves it behind)" >> "$RUN/installer-profile-prune.txt"
fi
test ! -e "$IPD/node_modules/@local/dsh-files-tab"
test ! -L "$IPD/node_modules/@local/dsh-files-tab"
rmdir "$IPD/node_modules/@local" 2>/dev/null || true
if ! ( cd "$IPD" && sha256sum -c "$RUN/installer-profile-before.sha256" ) > "$RUN/installer-profile-restore.txt" 2>&1; then
  if grep -E 'FAILED$' "$RUN/installer-profile-restore.txt" | grep -qvE '^package\.json: FAILED$'; then
    echo "G-7 FAIL: unexpected installer-managed delta (only package.json is repairable)" >&2; exit 1
  fi
  { echo "== package.json (pre-add snapshot -> profile after remove)"; diff -u "$RUN/installer-profile-pre-add/package.json" "$IPD/package.json" || true; } >> "$RUN/installer-profile-repair.txt"
  cp -a "$RUN/installer-profile-pre-add/package.json" "$IPD/package.json"
  echo "restored package.json from the pre-add snapshot" >> "$RUN/installer-profile-repair.txt"
  ( cd "$IPD" && sha256sum -c "$RUN/installer-profile-before.sha256" ) 2>&1 | tee -a "$RUN/installer-profile-restore.txt"
fi
if [ -e "$IPD/pnpm-lock.yaml" ]; then
  rm -f "$IPD/pnpm-lock.yaml"
  echo "removed pnpm-lock.yaml created by the installer (absent in the pre-add template state)" >> "$RUN/installer-profile-repair.txt"
fi
test ! -e "$IPD/pnpm-lock.yaml"
# 7e) the dump after removal (and after any repair) is byte-identical to the baseline
#     dump; that dump rewrites cordis.yml with the same shipped constant, so the
#     pre-add file set is re-verified once more afterwards
DSH_HOME="$IPHOME" dsh --profile "$IPROFILE" --dump-config > "$RUN/installer-profile-dump-after-remove-raw.txt" 2>&1
diff -u "$RUN/installer-profile-dump-baseline-raw.txt" "$RUN/installer-profile-dump-after-remove-raw.txt" > "$RUN/installer-profile-dump-after-remove.diff" || true
test ! -s "$RUN/installer-profile-dump-after-remove.diff"
( cd "$IPD" && sha256sum -c "$RUN/installer-profile-before.sha256" ) 2>&1 | tee "$RUN/installer-profile-restore-after-dump.txt"
# 7f) residue: after the prune only pnpm bookkeeping and .plugin-manager logs remain
( cd "$IPD" && find node_modules -maxdepth 3 -printf '%y %p -> %l\n' | sort ) > "$RUN/installer-profile-node-modules-after.txt"
grep -vE '^[dfl] node_modules(/(\.modules\.yaml|\.pnpm-workspace-state-v1\.json|\.pnpm(/.*)?))? -> $' "$RUN/installer-profile-node-modules-after.txt" > "$RUN/installer-profile-residue-unexpected.txt" || true
test ! -s "$RUN/installer-profile-residue-unexpected.txt"
( cd "$IPD" && find . -mindepth 1 -maxdepth 1 -printf '%y %p\n' | sort ) > "$RUN/installer-profile-top-after.txt"
grep -vE '^[dfl] \./(package\.json|cordis\.patch\.yml|cordis\.yml|pnpm-workspace\.yaml|node_modules|\.plugin-manager)$' "$RUN/installer-profile-top-after.txt" > "$RUN/installer-profile-top-unexpected.txt" || true
test ! -s "$RUN/installer-profile-top-unexpected.txt"
( cd "$IPD" && find .plugin-manager -maxdepth 3 -printf '%y %p\n' | sort ) > "$RUN/installer-profile-plugin-manager-tree.txt"
grep -vE '^[dfl] \.plugin-manager(/logs(/operation-[^/]+(/pnpm\.log)?)?)?$' "$RUN/installer-profile-plugin-manager-tree.txt" > "$RUN/installer-profile-plugin-manager-unexpected.txt" || true
test ! -s "$RUN/installer-profile-plugin-manager-unexpected.txt"
# 7g) the live profile is unchanged (non-mutating reads only)
( cd "$LIVE" && sha256sum -c "$RUN/live-profile-before.sha256" ) 2>&1 | tee "$RUN/live-profile-live-unchanged.txt"
ls -la "$LIVE" > "$RUN/live-profile-ls-after.txt"
diff -u "$RUN/live-profile-ls-before.txt" "$RUN/live-profile-ls-after.txt" > "$RUN/live-profile-ls.diff" || true
test ! -s "$RUN/live-profile-ls.diff"
snapshot_local "$LIVE/node_modules/@local" > "$RUN/live-profile-local-after.txt"
diff -u "$RUN/live-profile-local-before.txt" "$RUN/live-profile-local-after.txt" > "$RUN/live-profile-local.diff" || true
test ! -s "$RUN/live-profile-local.diff"
test ! -e "$LIVE/node_modules/@local/dsh-files-tab"
test ! -L "$LIVE/node_modules/@local/dsh-files-tab"
gate_ok

# 8) G-8 evidence index, content assertions, artifacts (writes git-status.txt)
GATE=G-8
ls -R "$RUN" | tee "$RUN/evidence-index.txt"
sha256sum spec.md .hai/state.yaml package.json client.js index.js cordis.patch.yml | tee "$RUN/artifacts.sha256"
git status --porcelain | tee "$RUN/git-status.txt"
test -s "$RUN/SUMMARY.md"
test -s "$RUN/TRACEABILITY.md"
test -s "$RUN/traceability.json"
for g in G-0 G-1 G-2 G-3 G-4 G-5 G-6 G-7 G-8 G-9 G-10; do
  grep -qE "(^|[^0-9])$g([^0-9]|$)" "$RUN/SUMMARY.md"
done
grep -qx "Escalations: none" "$RUN/SUMMARY.md"
for g in G-0 G-1 G-2 G-3 G-4 G-5 G-7; do grep -qx "$g OK" "$RUN/gates.exit-codes.txt"; done
test "$(grep -cE '^\| R-0[0-9]{2} \|' "$RUN/TRACEABILITY.md")" -eq 16
for i in 001 002 003 004 005 006 007 008 009 010 011 012 013 014 015 016; do
  grep -qE "^\| R-$i \|" "$RUN/TRACEABILITY.md"
done
grep -qx "Escalations: none" "$RUN/TRACEABILITY.md"
grep -q "INS-001" "$RUN/TRACEABILITY.md"
run_name="$(basename "$RUN")"
grep -qF "$run_name" devlogs.md
gate_ok

# 9) G-9 traceability audit
GATE=G-9
test -s "$RUN/traceability.json"
node -e 'const fs=require("fs");
const mapping=JSON.parse(fs.readFileSync(process.argv[1],"utf8"));
const spec=fs.readFileSync(process.argv[2],"utf8");
const rows=mapping.coverage;
if(!Array.isArray(rows)||rows.length!==16){console.error("traceability: expected exactly 16 coverage rows, got",rows&&rows.length);process.exit(1)}
const want=Array.from({length:16},(_,i)=>"R-"+String(i+1).padStart(3,"0"));
const got=rows.map((r)=>r.requirement);
if(got.join(",")!==want.join(",")){console.error("traceability: coverage ids are not exactly R-001…R-016 in order:",got.join(","));process.exit(1)}
const specIds=new Set([...spec.matchAll(/\|\s*(T-[UIS]-\d{2})\s*\|/g)].map((m)=>m[1]));
for(const r of rows){
  if(typeof r.implementing!=="string"||r.implementing.trim()===""){console.error("traceability: "+r.requirement+" has no implementing file/section");process.exit(1)}
  if(!Array.isArray(r.tests)||r.tests.length===0){console.error("traceability: "+r.requirement+" lists no tests");process.exit(1)}
  if(typeof r.source!=="string"||!/^(INT|DEC|INS)-/.test(r.source)){console.error("traceability: "+r.requirement+" has no INT/DEC/INS source");process.exit(1)}
  for(const t of r.tests){if(!specIds.has(t)){console.error("traceability: "+r.requirement+" lists "+t+", which is not in the spec test plan");process.exit(1)}}
}
const r15=rows.find((r)=>r.requirement==="R-015");
if(!r15.tests.includes("T-U-13")){console.error("traceability: R-015 must list the INS-001 boundary test T-U-13");process.exit(1)}
console.log("traceability mapping OK: 16 requirements; every listed test id exists in the spec test plan");
' "$RUN/traceability.json" spec.md 2>&1 | tee "$RUN/traceability-check.txt"
sha256sum "$RUN/traceability.json" | tee "$RUN/traceability.sha256"
test -s "$RUN/TRACEABILITY.md"
grep -q "Escalations: none" "$RUN/TRACEABILITY.md"
grep -q "INS-001" "$RUN/TRACEABILITY.md"
gate_ok

# 10) G-6 cleanup and residue allowlist
GATE=G-6
node integration/cleanup.mjs --run-dir "$RUN" | tee "$RUN/cleanup.json"
grep -v -E '^( M \.hai/state\.yaml| M devlogs\.md|\?\? spec\.md|\?\? logs/.*|\?\? (package\.json|index\.js|cordis\.patch\.yml|client\.js|tests/|integration/))$' "$RUN/git-status.txt" > "$RUN/git-status-unexpected.txt" || true
test ! -s "$RUN/git-status-unexpected.txt"
gate_ok

# 11) G-10 scope guard
GATE=G-10
git status --porcelain -- .hai ':(exclude).hai/state.yaml' | tee "$RUN/scope-hai-status.txt"
test ! -s "$RUN/scope-hai-status.txt"
git status --porcelain | grep -v -E '^( M \.hai/state\.yaml| M devlogs\.md|\?\? spec\.md|\?\? logs/.*|\?\? (package\.json|index\.js|cordis\.patch\.yml|client\.js|tests/|integration/))$' > "$RUN/scope-status-unexpected.txt" || true
test ! -s "$RUN/scope-status-unexpected.txt"
test "$(node -e 'const p=require("./package.json");process.stdout.write(String(Object.keys(p.dependencies??{}).length+Object.keys(p.devDependencies??{}).length))')" = "0"
grep -q "no HTTP" "$RUN/static.txt"
gate_ok

printf 'ALL GATES OK\n'
```

Runner notes: `gates.exit-codes.txt` is the per-gate exit-code evidence — a line
`G-n OK` for each successful gate, or one `G-n FAIL exit=<code> line=<n> cmd=<…>`
line written by the trap; the preamble's `EXIT` finalizer adds
`finalize.txt`/`finalize.json` on both the success and failure paths. `G-2` and
`G-0` share the single `unit_tap_ok` acceptance criteria defined in the preamble,
so a skipped or empty suite cannot pass the unit gate. `G-9` checks the
machine-readable `traceability.json` (exactly R-001…R-016, every listed test ID
present in §10) and `G-10` is a file/state assertion on the scope checks. The
independent build reviewer re-computes `sha256sum "$RUN/traceability.json"`,
requires equality with `traceability.sha256`, spot-checks the mapping against the
real files and test results, and records `traceability_sha256: <hash>` plus
`verdict: PASS` in its review evidence; the build handoff carries that line. No
`dsh` command may run with `DSH_HOME=$HOME/.dsh`: `--dump-config` rewrites
`cordis.yml`, so the live profile is read only with `sha256sum`, `ls`, `find`, and
existence tests; every installer command in this list runs with
`DSH_HOME="$RUN/dsh-home"` against the isolated `files-tab-installer` profile.
Never copy `web-url.txt` (one-shot token) into a commit; the run directory stays
untracked.

---

## Appendix A — Evidence basis at spec time (non-normative)

Authority: `.hai/state.yaml` (sha256 `fd260550…`, 341 lines) read in full;
`./node_modules/.bin/tsx scripts/validate-state.ts state.yaml` →
`valid: 3 intents, 10 decisions, 1 instructions, 7 research, 5 assumptions, 4 observations, 0 unapproved actions, 5 evidence, 0 open questions`.
The checkpoint delta (H4, amended DEC-006, INS-001) is present in the worktree and
uncommitted; the build treats it as input authority.

Verified from installed 0.2.0-rc.2 packages (paths under
`/home/rohan/.local/share/mise/installs/node/24.21.0/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/`):

- `conversation.view` list contract, owner props, `SlotLabel`, order projection,
  tab strip DOM (`[data-conversation-tabs]`, `role="tab"`), only-active-view mount,
  trajectory dev-tools filter, chat/trajectory registrations: read in
  `dsh-client-ui-conversation/lib/{client.js,types/client/contract/{slots,views}.d.ts}`,
  `dsh-client-ui-chat/lib/client.js`, `dsh-client-ui-trajectory/lib/client.js`,
  `dsh-client-ui-slots/lib/types/index.d.ts`.
- Inject `hooks` → `use<Name>` selector conversion: `dsh-client-ui-renderer/lib/client.js`
  (`bindInjectSources`), `standardHookPropName`.
- Session window, `loadOlder()` behavior and page bounds, `SessionBinding`,
  `SessionSnapshot` (`openState`/`hasMore`/`loadingOlder`), `SessionListState.byId[].cwd`:
  `dsh-api-session-controller/lib/{client.js,types/client/**}`.
- `present` event payload and emit condition: `dsh-tool-present/lib/index.js`,
  `lib/types/types.d.ts`; durable event registry:
  `dsh-session/lib/types/known-event-types.d.ts`.
- Deliverables folding (per turn only), the delivery card's mount-time
  `GET /api/present.host` (`readHost`, `PRESENT_HOST_PATH`, triggered by the
  `host === null` effect), and its per-file menu as the only consumer of
  `api/present.open` (`PRESENT_OPEN_PATH`; no other consumer found in 0.2.0-rc.2):
  `dsh-client-ui-deliverables/lib/{client.js,index.js,types/**}`.
- Preview address + shipped `openFile`: `dsh-client-ui-chat/lib/client.js`
  (`fileAddressFor`, `sessionFileAddress`, `openFile`),
  `dsh-util-workspace-path/lib/index.js`,
  `dsh-client-ui-sidebar-documentpreview/lib/client.js` (`canOpen` session scope),
  `dsh-client-ui-sidebar-right/lib/{client.js,types/client/service.d.ts}`;
  `placeResource` throws for an unclaimed address.
- Client-module loader contract/baseline modules:
  `dsh-client-modules/lib/types/{index.d.ts,client/manifest.d.ts}`.
- Conversation view preference and session selection keys:
  `dsh-client-ui-conversation/lib/client.js` (`CONVERSATION_STORE_KEY =
  "dsh.conversation"`, `readConversationViewPreference` reads
  `dsh.conversation.<sessionId>` `.view`), `dsh-client-store/lib/index.js`
  (`attachPersistence`, `dsh.sessions.current`).
- Sidebar hides subagent sessions:
  `dsh-client-ui-workspace/lib/client.js` (`sessionVisible`, `origin === "subagent"`).
- Workspace storage v2: `dsh-workspace/lib/types/spec.d.ts`
  (`workspaceDomainSpec` name `workspace`, version `2`, `workspaceRecord`,
  `workspaceDomainState`); on-disk shape confirmed in
  `~/.dsh/storages/workspace.json` (`{ unit, global, tables: { workspaces } }`,
  ISO-8601 timestamps).
- Plugin-manager installer surface: `dsh-plugin-manager/lib/index.js`
  (`diskState` reads `package.json`, `cordis.patch.yml`, `pnpm-workspace.yaml`,
  compatibility file; install save/restore covers `package.json` and
  `pnpm-lock.yaml`; `removeBundle` runs pnpm `remove`);
  `dsh-plugin-manager/lib/types/operations.js` (`runPluginCommand` → pnpm in the
  profile, then `reconcile` appends/removes `dsh.profile.bundles`).
- Profile dump shape: `dsh --profile web --dump-config` exits 0 and emits
  `# == <bundle>` section comments plus `- id:` / `  name:` / `  disabled:` rows
  (observed 1611 lines, 402 fingerprint lines, 53 section headers at spec time; the
  gate compares row fingerprints, not counts). It is **not read-only**: shipped
  `prepareProfile` rewrites `<profile>/cordis.yml` with `PROFILE_ROOT_CONFIG`
  (`dsh/lib/profile-boot-BZ2ZjNWi.js:185-190`), so v4 runs it only on the isolated
  `files-tab-installer` profile inside the disposable `$RUN/dsh-home` (G-7).
- Live profile at spec time (read-only: `sha256sum`, `ls`, `find`, file reads): five
  installer-managed files present; `package.json` is the normalized
  `JSON.stringify(parsed, undefined, 2) + "\n"` form with no `workspaces` field;
  `pnpm-lock.yaml` exists; `cordis.yml` is 223 bytes, sha256
  `c300dcf2ebc5f02062d6591268d29d3db6fe45e0cb138f5467276fe2ba06076e`, exactly the
  shipped `PROFILE_ROOT_CONFIG`; `node_modules/@local` holds the profile's local
  `link:` bundles as relative symlinks (recorded by G-7's before/after listing
  diff, which is what proves the live profile untouched). No `dsh` command is run
  against it.
- Web auth gate (why live-3080 automation is blocked):
  `dsh-client-connection/lib/index.js` (`BrowserAuth`, 401 body, cookie authority,
  token only printed at startup); `dsh web --help` has no token-reprint option;
  `curl http://127.0.0.1:3080/` → 401; the my-webbridge Chrome has no cookie for
  `127.0.0.1:3080`/`localhost:3080`, and `https://dsh.rohanawhad.com/` resolves to
  Cloudflare Access login.
- Toolchain: Node 24.21.0 (`--test-reporter=tap`; the quoted glob form
  `node --test --test-reporter=tap "tests/**/*.test.mjs"` was verified at spec time —
  exit 0 with `# fail 0` for a passing test, exit 1 with `# fail 1` for a failing
  one, nested `tests/**` matched, non-test `.mjs` files not picked up, and an empty
  match exits 0 so G-2 also asserts the planned test IDs; the `tests/` directory
  form fails with `Cannot find module`; `node --check` exits 1 on invalid syntax),
  pnpm 12.8.1, `dsh` 0.2.0-rc.2, Playwright 1.62.1 at
  `<worktree_root>/.hai/node_modules/playwright`; `.hai`'s `tsx`/`tsc`/`vite`/`vitest`
  present locally.
- Local-plugin pattern: `/home/rohan/1_Projects/dsh_plugins/dsh-turn-rewind/{package.json,cordis.patch.yml,index.js,client.js}`
  and the shipped templates under
  `dsh-agent-preset/skills/cordis-plugin-development/{references/ui-plugin.md,templates/decoration/*}`.
- Fixtures read directly from `~/.dsh/sessions` (hashes/sizes in §10.2): FIX-1,
  FIX-2, FIX-3a, FIX-3b (seeded fork of FIX-3a), FIX-3c (true subagent child of
  FIX-3b: header `origin: "subagent"`, `parentSession` = FIX-3b,
  `delegationDepth: 1`), FIX-4; every referenced declared file exists with the
  recorded hash (including `/tmp/lw/two-sink-decomposition.md`).
- Orchestrator-verified (relayed, not re-run by the writer): an isolated
  `DSH_HOME` + `--from-default-profile web` profile + `dsh plugin add <local dir>`
  boots offline, serves the token URL, renders a copied real session, and executes
  a local hand-written client bundle (`dsh-turn-rewind`) in the page.

Not verified by the writer: a rendered page of the live 3080 instance (auth gate);
the isolated installer round-trip with the **real plugin bundle** (the block was
executed at v5 spec time with the gate's absolute `RUN` — from a disposable
worktree-shaped root under `/tmp`, so the run directory and its isolated
`DSH_HOME` stay under `/tmp`; the `RUN` definition and every G-7 line are as
shipped — against the real 0.2.0-rc.2 CLI with a
`@local/dsh-files-tab` stub package: link,
one-row delta, remove, prune, repair, dump equality, residue and live-profile
before/after checks all passed; it is a build gate that must run against the
worktree bundle); the real OS-level behavior of the shipped viewer for every
file type; and end-to-end append of a new presented event (requires a model turn).
One live control `dsh --profile web --dump-config` was executed at spec-review round
2, before v3 prohibited it; its disclosed effect is in Appendix B.8.

## Appendix B — Disclosed residual risks (non-normative; expected WARNs)

1. Rendered evidence comes from a disposable isolated instance, not the live 3080
   page (ASM-006, SD-08). Live-page behavior is manual (M-01) and optional.
2. The live profile is **never written and never passed to `dsh`**; the run proves
   (i) its five managed files, `ls` listing, and `node_modules/@local` listing are
   unchanged (recorded before/after and diffed) and (ii) installer mechanics plus
   one-row composition on a fresh isolated profile created from the same shipped
   web template in the disposable `$RUN/dsh-home`. It deliberately does **not**
   copy the live profile and does **not** claim composition inside the live
   profile's local-bundle stack: the earlier copy design was not loader-equivalent
   (a copied relative `@local` link graph dangles) and `dsh plugin add`/`remove`
   re-link the whole graph and leave the bundle link behind (reviewers `F-3-01`,
   `F-3-02`). **No `dsh` command is ever run with `DSH_HOME=$HOME/.dsh`**:
   `--dump-config` rewrites `<profile>/cordis.yml` with the shipped constant
   (shipped `prepareProfile`), so the baseline dump runs only on the isolated
   profile and its write is recorded. A `package.json` delta after remove is
   repaired from the recorded pre-add snapshot with its `diff -u` disclosed, the
   installer-created `pnpm-lock.yaml` (absent in the template) is removed, and the
   gate passes only if the re-verification succeeds (reviewer `F-2-07`). Not
   proven: a *running* live page with the bundle mounted, and installing the plugin
   into the live profile itself — that is a post-merge/user action (M-01). This is a
   deliberate reduction of shared-profile risk (reviewers `F-1-04`, `F-2-02`,
   `F-3-01`, `F-3-02`).
3. Fixtures FIX-2/FIX-3 depend on files under `/tmp` and a repository research doc;
   if any disappears the integration script fails with a precise message (ASM-007)
   and another pinned session must be substituted.
4. FIX-3c (subagent child) cannot be opened through the shipped sidebar
   (`origin === "subagent"` is filtered); its own-row behavior is proven by the
   unit fold T-U-14, and the parent-exclusion proof only needs its log staged.
5. Live-append (UC-07) is unit-covered only; a model turn is not authorized.
6. The isolated round-trip depends on pnpm running locally in the isolated profile
   (a `link:` add of a local directory; verified offline at spec time, ~20 ms, no
   network). If pnpm cannot run, G-7 records its log and fails; the live profile is
   unaffected and still never receives a `dsh` command.
7. The uncommitted `.hai/state.yaml` checkpoint delta is authority input; committing
   it (or `spec.md`) is outside this spec's authority and is not required by any gate.
8. Review-time incident (disclosed, content unchanged): one live control
   `DSH_HOME="$HOME/.dsh" dsh --profile web --dump-config` was executed during
   spec-review round 2, before v3 forbade it. It rewrote
   `~/.dsh/profiles/web/cordis.yml` with the shipped `PROFILE_ROOT_CONFIG`; the file
   already held exactly that constant, so its content sha256 is unchanged
   (`c300dcf2ebc5f02062d6591268d29d3db6fe45e0cb138f5467276fe2ba06076e`) and only its
   mtime changed. No other live-profile file was written. v4's G-7 and SD-08 exist so
   the build cannot repeat this write; the incident is disclosed here rather than
   hidden (reviewer `F-2-02`).
