# INT-001 + INT-004 — "Files" tab for presented files, with download

Canonical specification for the human-approved intents **INT-001** (the delivered
`Files` tab) and **INT-004** (downloading the files it lists) in `dsh-files-tab`.
This is the only canonical spec for both intents; it is the input to `hai-build-loop`.
INT-001 behavior is already delivered and merged at the base commit; INT-004 extends
that shipped plugin in place (DEC-011) and is the only new behavior this revision adds.

| Field | Value |
| --- | --- |
| Spec version | `v6` |
| Authority file | `<worktree_root>/.hai/state.yaml` |
| Authority sha256 | `a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969` |
| Authority lines | 560 |
| Authority captured_through | `tool-result:session-c3686f91-6504-40c4-8b96-e8acdea0448b:seq-567` |
| Authority snapshot source session (checkpoint capture provenance) | `session-c3686f91-6504-40c4-8b96-e8acdea0448b` — this is the *capture* session that produced the INT-004 checkpoint delta; it is retained for provenance and is not the human channel of this run |
| Authority validator | `valid: 4 intents, 13 decisions, 2 instructions, 15 research, 8 assumptions, 6 observations, 0 unapproved actions, 10 evidence, 0 open questions` |
| Source root (read-only, never edited by this run) | `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab` |
| Execution worktree root (project root) | `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download` |
| Branch | `hai/INT-004-download` |
| Base commit | `7aec6aebaeebbf8c84b0b44cc63cc2175647c8bb` |
| Human session id (this run) | `session-82ba3226-40de-490f-907b-ad28fd4ed013` |
| Harness under test | DSH 0.2.0-rc.2 (installed at `/home/rohan/.local/share/mise/installs/node/24.21.0/lib/node_modules/@deepseek-ai/dsh`; `require('<…>/dsh/package.json').version` → `0.2.0-rc.2`) |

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
`v5` (2026-10-22T22:15Z) resolves spec-review round 4 with no change
to any human requirement, test ID, or the authority file: `F-4-01` the run
directory is defined as an absolute path at the preamble
(`RUN="$(pwd -P)/logs/hai-build-loop/INT-001-files-tab/$(date -u +%Y%m%dT%H%M%SZ)"`
— the v5 run directory, historical; v6 remaps it to `INT-004-download`, §12),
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

`v6` (this revision, 2026-11-03) adds the human-approved **INT-004** delta to the
same canonical spec and re-points its operational paths at this run; it does not
re-open any INT-001 decision. Authority is now the 560-line `state.yaml`
(sha256 `a1b0f0c2…`) carrying `INT-004` with `DEC-011` (extend this package),
`DEC-012` (same-origin anchor to the shipped `api/file` route, anchor name =
basename, no new Host route/endpoint/patch), `DEC-013` (both surfaces, the preview
one through `sidebar.right.tab.document.actions`), `INS-002`, the overwritten
`DEC-006` ("each row may additionally carry exactly one download control"), and
the supporting `H5`–`H7`/`A2`/`A3`/`RES-008`…`RES-015`/`ASM-006@hai`…`ASM-008@hai`/
`OBS-005`/`OBS-006` records. Changes, in order: (a) §1/§2 state the intent and add
**R-017 … R-024** (row control, preview-header control, media URL and anchor name,
absolute-path resolution, the anchor-only network surface, download not changing
app state, bounded failure disclosure, and PDF-as-generic-mechanism) while
amending exactly the INT-001 requirements the human's words touch — `R-001`
(second slot entry), `R-007` (one download control beside the still viewer-only
row), `R-010` (the added `dsh.client.inject` row) and `R-013` (the single
user-initiated `api/file` GET carved out); `R-015`/`INS-001` is deliberately
**unchanged** and no new `try`/`catch` is introduced; (b) §3.3 gains the verified
shipped contracts for `api/file`, `fileMediaUrl`, the document-actions slot and
its owner/inject requirements, the open-in-app precedent, the shipped PDF body
and the page base URI; (c) §4–§6 add the download model, helpers, two surfaces,
DOM attributes (`[data-dsh-files-download]`, `[data-dsh-files-preview-download]`),
locale keys and CSS scope; (d) §7 resolves the `ASM-*` number collision between
`.hai` and this spec explicitly (`ASM-006@hai`/`007@hai`/`008@hai` for the
authority records, unchanged spec-local `ASM-001…ASM-011`, new `ASM-012`/`ASM-013`)
and adds `SD-12`…`SD-16`; (e) §10 amends `T-U-09`, `T-U-11`, `T-U-12`, `T-U-16`
(signature note), `T-I-01`, `T-I-05`, `T-I-10`, `T-S-02`, `T-S-03`, `T-S-04`,
`T-S-06`, adds unit tests
`T-U-18`…`T-U-21`, integration tests `T-I-12`…`T-I-15` and fixture **FIX-5**
(real presented PDFs, pinned by hash), and moves the mechanical gates to 20 unit
tests and 24 requirements; (f) §11 adds the real-browser download checklist
`M-09`/`M-10`; (g) every operational path and run-directory reference moves from
`INT-001-files-tab` to `INT-004-download`, the `.hai` hash/counts and the
worktree allowlist are re-pinned, and no stable ID is renumbered or removed.

**Within the unreleased `v6`** (round-1 review fixes, 2026-11-03; no requirement,
trace, or authority changes): `F-1-01` the page-level probe now records *every*
`fetch`/XHR call and asserts no `/api/file` call plus no `api/file` request for a
*presented file* before its download activation (named `T-I-15a`; `T-I-15b` is the
route-bound probe), and every "zero calls" claim is gone; `F-1-02` §4.2 rule 1 is
the single normative trailing-separator policy (`docs/` → `<cwd>/docs`, `ready`,
name `docs`), so the table, T-U-18's two `unresolved` rows and UC-14 agree;
`F-1-03` T-U-13 passes the required `downloadOf`; `F-1-04` six listed fixture
sessions; `F-1-05` G-1 asserts the five-entry `dsh.client.inject`; `F-1-06` the two
expected FIX-1 transcript-image `404`s are named and classified, never blanket
ignored; `F-1-07` the reactive-`cwd` transition is DOM-free (T-U-19) and UC-14
claims no unowned UI behavior (Appendix B.10); `F-1-08` authority ASM citations use
`@hai` in the delta summaries; `F-1-09` the inert control's accessible name is
`Download <basename>` and is asserted. Also corrected: the
`dsh-client-ui-slots` option citation (`KindOptions` vs `BaseOptions`/`register()`)
and G-7's live-profile window (baseline re-taken immediately before the assertions;
any managed-file drift fails with exact file names).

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
registers one `conversation.view` entry and — for INT-004 — one
`sidebar.right.tab.document.actions` entry, and derives everything both surfaces
show from the viewed session's durable `deliverables/presented` events and the
shipped session list.

Observable success: with the bundle installed in a web profile, opening a session
that presented files shows `Chat · Files · Trajectory`; selecting `Files` shows
one row per declared path, newest first, with the latest description; clicking a
row (or pressing Enter/Space on it) opens the file in the right-sidebar viewer; a
session with no declarations shows a clear empty state; and no row exposes any
other action.

INT-004 adds one thing to that surface and one to the preview: **download**. The
human's words are "currently i cannot download files which are presented … i
cannot download them. I would like a new feature and a way to download these
pdfs" (H5), resolved into three human decisions — extend *this* plugin (DEC-011),
point a same-origin anchor at the shipped authenticated `api/file?path=<absolute
path>` GET route with the anchor's `download` name equal to the file's basename
and no new Host route/endpoint/patch (DEC-012), and offer the control on **both**
surfaces: one per Files-tab row and one in the right-sidebar preview header
through the `sidebar.right.tab.document.actions` slot (DEC-013, H7).

Observable INT-004 success: every Files row carries exactly one download control
beside its activation button, the preview header carries exactly one for the file
on screen, activating either saves the file under its own basename with the
file's exact bytes, and no other network interaction, app-state change, or
per-row action appears.

### 1.2 Non-goals

- No change to any shipped package, Host API, session format, session event
  vocabulary, or RPC surface (DEC-001). INT-004 adds exactly one *consumer* of an
  already-shipped Host route (`GET/HEAD api/file`) and adds no route, endpoint,
  service, RPC or session-format change of its own (DEC-012).
- No replacement or restyling of the shipped per-turn delivery cards, and no
  change to the `present` tool.
- No aggregation across sessions, workspaces, child sessions, subagent sessions,
  or forks (DEC-008).
- No new persistent client or Host state, no new endpoints, no settings page, no
  feature toggle (DEC-001).
- No row action menu and no row action other than opening the viewer and the one
  download control: no "open in default application", no "reveal in file
  manager", no "copy path", and no call to any `api/present.*` route from the
  plugin (DEC-006 as amended by H4 and H7). The shipped delivery card's own
  `api/present.host` read on mount is shipped page behavior, not a plugin action
  (§3.3 item 6). See §8.
- No second download mechanism: no `fetch`/XHR/`Blob` re-read, no
  `dsh-resource:`/`dsh-app:` download, no `blob:`/`data:` URL, no chunked
  transfer, no Host streaming route, and no `Content-Disposition` change — the
  shipped route sends none, and none may be added (DEC-012, §3.3 item 13).
- No PDF-specific code path: PDFs download through the same generic mechanism as
  every other declared file (R-024).
- No search, filter, sort, group, pin, delete, or in-place file action.
- No file mutation, upload, or editing; files are opened read-only and downloaded
  read-only.
- No build step, bundler, transpiler, or new runtime dependency for the plugin.
- No modification of `.hai/` tooling, state, or dependencies (DEC-009).

---

## 2. Traceability summary and normative requirements

### 2.1 Authority records used

Normative, under `human_approved`: **INT-001** with **DEC-001 … DEC-009** and
**INS-001**, and **INT-004** with **DEC-011 … DEC-013** and **INS-002**. The human
records `H1` … `H7` are the human's own words; they are normative *evidence* for
the `DEC-*`/`INS-*` text that cites them, not a second requirement set. `A1`, `A2`,
`A3` (agent proposals), `RES-001 … RES-015`, and `OBS-001 … OBS-006` are context;
the soft assumptions are the authority file's `ASM-001 … ASM-005` plus the
authority-file `ASM-006 … ASM-008` (cited in this spec as `ASM-006@hai`,
`ASM-007@hai`, `ASM-008@hai`, see the collision note below) and this spec's own
`ASM-001 … ASM-013`.

- **INT-004 scope.** "Let the DSH Web GUI download presented files, especially
  PDFs, instead of only previewing them: each Files-tab row and the right-sidebar
  preview header offer a download that saves the file under its own basename."
  Its three decisions are the whole behavior delta: `DEC-011` (extend *this*
  package, root and name unchanged from `DEC-009`), `DEC-012` (same-origin anchor
  to the shipped authenticated `api/file?path=<absolute-path>` GET route, anchor
  download name = file basename, no new Host route/endpoint/core-package patch),
  `DEC-013` (both surfaces — one control per Files row, one in the preview header
  via `sidebar.right.tab.document.actions`). `INS-002` is a **process**
  instruction ("recon and an approach proposal come before implementation"); it
  is already satisfied by the checkpoint (H5 → A2/A3 → H6/H7) and therefore
  authorizes no runtime behavior — no requirement below is traced to it.
- **`DEC-006` was overwritten in place twice.** The H4 checkpoint first made the
  row viewer-only (no menu, no native open, no reveal, no copy path); the INT-004
  checkpoint then added exactly one sentence: "Each row may additionally carry
  exactly one download control." The current text is the only authority; the v1
  row-menu text and the intermediate "row's only action" reading are superseded.
  `R-007` is amended to that exact wording and keeps every prohibition.
- **`DEC-004`'s "for native open" residue** (unchanged from v5) is still
  superseded by H4 — no native-open action exists, and the retained
  `(seq, index)` are used only for row ordering and the declared
  `data-dsh-files-seq` / `data-dsh-files-index` attributes (R-004).
- **`ASM-*` number collision (resolved, disclosed).** The authority file now
  defines `ASM-006` (presented PDFs stay under the 20 MiB cap), `ASM-007` (the
  browser honors the anchor `download` attribute) and `ASM-008` (revising DEC-006
  keeps the viewer-only intent) for INT-004, while this spec has used
  `ASM-006 … ASM-011` for its own INT-001-era claims since v1. Neither set is
  renumbered — the authority file is not edited and the spec-local IDs stay
  stable — so this spec cites the authority records with an explicit source
  suffix: **`ASM-006@hai`, `ASM-007@hai`, `ASM-008@hai`**. Bare `ASM-0NN` always
  means the spec-local record in §7.1. Mapping:

  | Authority (`.hai`) | Statement (verbatim sense) | Spec-local record with the same number | Resolution |
  | --- | --- | --- | --- |
  | `ASM-006@hai` | Presented PDFs stay at or under the 20 MiB `api/file` cap | `ASM-006` (live-3080 automation cannot authenticate) | distinct statements; authority one cited with `@hai`, and its consequence is disclosed in R-023(a)/§8 |
  | `ASM-007@hai` | The browser honors the anchor `download` attribute for a same-origin `api/file` response, saving instead of navigating | `ASM-007` (pinned fixture logs/files stay byte-identical) | distinct statements; `@hai` cites the behavior claim, whose proof is T-I-12/T-I-14 and M-09 |
  | `ASM-008@hai` | Revising DEC-006 to admit one download control keeps the earlier viewer-only intent intact | `ASM-008` (shipped `conversation.view` contract) | distinct statements; `@hai` records the human-side reading, this spec's §8 carries the reasoning |
- `INS-001` (authority `[H4]`) authorizes narrow exception handling at exactly two
  command boundaries — the preview command and the history-backfill paging step —
  and no other try/catch. **INT-004 adds no boundary and no handler**: an anchor
  download has no plugin-side call that can throw, so `INS-001`'s scope is
  unchanged and T-U-13's "exactly two `catch` clauses" assertion is unchanged.
- `DEC-010` belongs to the completed, unrelated INT-003 (publish the repository)
  and is out of scope. `INT-002` (recon) and `INT-003` (publish) are completed
  `one_shot_operation` intents; they impose no behavior on this feature. INT-004's
  own recon is `OBS-005`/`OBS-006` (no project code was written during the
  download recon).
- The INT-004 checkpoint delta (H5–H7, A2/A3, DEC-006 second amendment,
  DEC-011…DEC-013, INS-002, RES-008…RES-015, ASM-006@hai…ASM-008@hai, OBS-005/OBS-006,
  `captured_through`) lives in the worktree's `.hai/state.yaml` at the hash in the
  header and is deliberately **uncommitted**. It is input authority for the build,
  not a build change: the build does not modify or commit it (`G-3`).

### 2.2 Requirement → source table

| R | Statement (short) | Source |
| --- | --- | --- |
| R-001 | Local client-only bundle; one inert Host row; exactly one `conversation.view` entry **and exactly one `sidebar.right.tab.document.actions` entry**; no shipped-package patches; no Host API, route, or session-format change | DEC-001, DEC-011, DEC-012, DEC-013, INT-001, INT-004 |
| R-002 | Entry id `files`, label exactly `Files`, order `5`; strip reads Chat, Files, Trajectory | DEC-002, INT-001 |
| R-003 | Rows derive only from durable `deliverables/presented` events read through the viewed session's client event window, folded across all loaded turns and pages | DEC-003, INT-001 |
| R-004 | One row per declared path (exact string), newest first, latest description wins, latest `(seq,index)` retained for ordering and row attributes only | DEC-004, INT-001 |
| R-005 | Entry registered for every session; emptiness never hides it; visible empty state | DEC-005, INT-001 |
| R-006 | Row activation opens the shipped right-sidebar viewer via the session file address | DEC-006, INT-001 |
| R-007 | Row activation (click / Enter / Space) is the row's only *activation* action, and the row carries exactly one download control beside it; no menu, no native open, no reveal, no copy path, no `api/present.*` call | DEC-006 (as amended: "each row may additionally carry exactly one download control"), DEC-013, INT-001, INT-004 |
| R-008 | First activation pages older history to whole-session coverage, but never starts or completes before `openState === 'open'` | DEC-007, INT-001 |
| R-009 | Scope is the viewed session's own declarations only; child/subagent/forked sessions excluded | DEC-008, INT-001 |
| R-010 | Plugin is the repository root, npm name `@local/dsh-files-tab`, private, ESM, `exports` `.` + `./client`, `dsh` bundle+client manifest whose `client.inject` also names the shipped document-preview row | DEC-009, DEC-011, DEC-013, INT-001, INT-004 (design constraint; shipped manifest + slot contracts §3.3 items 14, 16) |
| R-011 | Browser half registers through the shipped client-module contract; no build step | DEC-001, DEC-009, INT-001 (design constraint; shipped loader contract §3.3) |
| R-012 | No cross-plugin value imports; baseline modules only (e.g. `react`); small browser-safe helpers are copied in | DEC-001, INT-001 (design constraint; RES-007) |
| R-013 | Session/Host data is read-only; no new endpoints, no new persistent storage, no `.hai` writes, no HTTP request issued by the plugin — the one new interaction is the browser's own user-activated `api/file` GET | DEC-001, DEC-012, INT-001, INT-004 (read-only extension of DEC-001) |
| R-014 | `.hai/` stays a nested independent project; root scaffold coexists without touching it; no runtime dependencies; no npm workspaces | DEC-009, DEC-001 (design constraint; project-root guard) |
| R-015 | Bounded, explicit failure behavior for preview, backfill, and malformed data; the only two exception boundaries are authorized by INS-001 | DEC-006, DEC-007, INS-001, INT-001 |
| R-016 | Rows follow the live event window without a reload (append/prepend) | DEC-003, INT-001 |
| R-017 | Exactly one download control per row, sibling of the activation button, never nested; native anchor when resolved, inert unavailable form when not; accessible name `Download <basename>`; keyboard operable | DEC-006 (as amended), DEC-013, INT-004 |
| R-018 | Exactly one download control in the preview header, registered into `sidebar.right.tab.document.actions`; present whenever the preview's owner `absolutePath` is known; nothing rendered otherwise | DEC-013, DEC-012, INT-004 |
| R-019 | Download URL = same-origin shipped `api/file?path=<absolute path>` built with the shipped `fileMediaUrl` semantics; anchor `download` = file basename; no other route/scheme, no new Host route | DEC-012, DEC-013, INT-004 |
| R-020 | Relative declared paths resolve against the viewed session's `cwd` by the §4.2 rule; absolute paths pass through; unknown `cwd` or any unresolvable/declined path yields the inert form and no request | DEC-012, DEC-013, INT-004 |
| R-021 | The only network interaction this feature adds is the user-activated anchor GET; no fetch/XHR/beacon/WebSocket/EventSource, no prefetch, no new Host route/service/RPC/session format, no shipped-package patch | DEC-001, DEC-012, INT-001, INT-004 |
| R-022 | Downloading changes no app state: no view switch, no row re-fold/reorder, no sidebar open/close/re-target, no preview change, no storage write | DEC-006, DEC-013, INT-004 |
| R-023 | No plugin-side recovery or error UI for a failed download (no retry, no fallback, no state change); 413/404/403/400 and the missing `Content-Disposition` are disclosed residuals of the shipped route | DEC-012, INS-001 (scope unchanged), INT-004 |
| R-024 | PDFs use exactly the generic mechanism: no extension branch, no renderer choice, no PDF-specific code | DEC-012, DEC-013, INT-004 |

**Coverage:** DEC-001 → R-001, R-011, R-012, R-013, R-014, R-021; DEC-002 → R-002;
DEC-003 → R-003, R-016; DEC-004 → R-004; DEC-005 → R-005; DEC-006 → R-006, R-007,
R-015, R-017, R-022; DEC-007 → R-008, R-015; DEC-008 → R-009; DEC-009 → R-010,
R-014; DEC-011 → R-001, R-010; DEC-012 → R-001, R-013, R-018, R-019, R-020,
R-021, R-023, R-024; DEC-013 → R-001, R-007, R-010, R-017, R-018, R-019, R-020,
R-022, R-024; INS-001 → R-015, R-023 (scope unchanged, no new boundary);
INS-002 → process only, no requirement (§2.1); INT-001 → R-001…R-016;
INT-004 → R-017…R-024 (and the amended clauses of R-001, R-007, R-010, R-013).

**Trace honesty (reviewers F-1-05, v6).** Every requirement has a human-approved
source. For R-010, R-011, R-012, R-013 and R-014, and for the *mechanism*
paragraphs of R-015, the human decision authorizes the bundle form, location,
read-only posture, and bounded behavior, while the precise field set, loader
usage, copy-in rule, no-write surface, and failure surface are **agent design
constraints derived from the verified shipped contracts in §3.3** (`RES-004`,
`RES-005`, `RES-007`, installed 0.2.0-rc.2 source). They are labelled as such in
the table and are not claimed to be verbatim human text. For INT-004 the same
split applies: `DEC-012`/`DEC-013` authorize *that* a control exists on both
surfaces, *that* it points a same-origin anchor at the shipped `api/file` route
with the basename as its name, and *that* no new Host route or shipped patch is
added; the exact DOM shape, normalization rule, inert-failure form, and CSS are
**agent design constraints** derived from the verified shipped contracts in §3.3
items 13–17 (`RES-009`, `RES-010`, `RES-011`, `RES-014`). `INS-002` is a process
record and authorizes no requirement (§2.1). No requirement is derived from
research, observations, or assumptions alone; those records never authorize
behavior. `ASM-006@hai` … `ASM-008@hai` and the spec-local `ASM-*` are soft
dependencies disclosed in §7.1 and §8, never sources.

### 2.3 Normative requirements

**R-001 — Delivery form.**
The feature MUST be delivered as a local DSH plugin bundle whose Host half is one
inserted Host row that performs no work, and whose Client half registers exactly
one `conversation.view` entry and exactly one
`sidebar.right.tab.document.actions` entry (the INT-004 surface of DEC-013; both
entries come from the same single client factory, R-011). The implementation MUST
NOT patch, fork, shim, or modify any shipped package, and MUST NOT add or change
any Host API, Host route, Host service, session format, or session event type. The
download itself is a browser anchor to an already-shipped route (DEC-012) and adds
no Host-side artifact of any kind.
*Trace: DEC-001, DEC-011, DEC-012, DEC-013, INT-001, INT-004.*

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

**R-007 — Viewer-only activation, plus exactly one download control.**
A row MUST be activated by a primary click on its activation button (which fills
the row apart from the download control), or by `Enter` or `Space` while that
button is focused; activation MUST do exactly what R-006 requires and nothing
else. Beyond that activation and the single download control required by R-017,
the row MUST NOT expose a menu, a chevron, a secondary control, or any other
action, and the plugin MUST NOT open the file in the host's default application,
reveal it in a file manager, copy its path, or call any `api/present.*` route.
Activating the download control MUST NOT activate the row, and activating the row
MUST NOT start a download. The activation button's accessible name MUST be the
displayed basename, extended by the newest description when one exists.
*Trace: DEC-006 as amended ("Each row may additionally carry exactly one download
control"), DEC-013, INT-001, INT-004; evidence H4, H7; soft reading
`ASM-008@hai` (§8).*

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

**R-010 — Package identity, location, and manifest.**
The plugin package MUST be the repository root (source:
`/home/rohan/1_Projects/dsh_plugins/dsh-files-tab`; execution:
`<worktree_root>`), with npm `name` `@local/dsh-files-tab`, `private: true`,
`type: "module"`, an `exports` map exposing `.` and `./client`, and a `dsh`
manifest declaring `bundle.patch` and `client` (`platform`, `immediately`,
`inject`). DEC-011 keeps this package and name rather than adding a second bundle;
DEC-013 requires the preview-header registration, so `dsh.client.inject` MUST also
name the shipped document-preview client row
(`@deepseek-ai/dsh-client-ui-sidebar-documentpreview`) — the row that declares
`sidebar.right.tab.document.actions` — following the shipped
`dsh-client-ui-open-in-app` precedent (§3.3 item 16). The exact field set follows
the shipped bundle/app-boot manifest contract (§3.3 item 8); DEC-009 fixes the
location and the name.
*Trace: DEC-009, DEC-011, DEC-013, INT-001, INT-004.*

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
runtime; MUST NOT add a Host endpoint; and MUST NOT introduce new persistent
browser storage (localStorage, sessionStorage, IndexedDB, cookies). The plugin
itself MUST NOT issue any HTTP request (no `fetch`, no `XMLHttpRequest`, no
`sendBeacon`, no WebSocket, no EventSource) and MUST NOT prefetch or probe the
file route. **Single carve-out (INT-004, DEC-012):** a user activation of a
download control may cause the *browser's own* GET of the shipped `api/file`
route, exactly as a user-visited link does; the plugin does not observe, wrap, or
retry it (§R-021, §R-023). The only persisted state involved is the shipped
per-session conversation view preference, written by the shipped conversation
store when a tab is selected, not by this plugin.
*Trace: DEC-001, DEC-012, INT-001, INT-004.*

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

**R-017 — Exactly one download control per row.**
Each rendered row MUST carry exactly one download control, and that control MUST
be a sibling of the row's activation button — never a descendant of it, never an
ancestor of it, and never a second activation target. When the row's download
resolves (R-019, R-020) the control MUST be a native `<a data-dsh-files-download="ready">`
whose `href` is the media URL of R-019 and whose `download` attribute is the
file's basename; when it
does not resolve the control MUST render in its inert unavailable form: no `href`,
`aria-disabled="true"`, the declared `data-dsh-files-download="unresolved"` state,
a `title` equal to the `download.unavailable` copy, and activating it MUST do
nothing observable (no navigation, no request, no state change). **Both** forms
MUST carry the same accessible name, `Download <basename>`, produced from the
plugin's locale namespace (`download.label`, with the basename as its `{name}`
variable) — the inert form keeps the file's name in its name and signals
unavailability through `aria-disabled` and the `title` copy, so the accessible
name does not change when a row later becomes `ready`. When ready, the control
MUST be reachable by keyboard and operable with `Enter` through native anchor
semantics. The row MUST
NOT gain any other interactive element, and the control MUST NOT be styled or
positioned as part of the activation button's hit area.
*Trace: DEC-006 as amended, DEC-013, INT-004; evidence H5, H7; `ASM-008@hai` (§8).*

**R-018 — Download control in the preview header.**
The client half MUST register exactly one entry in the shipped
`sidebar.right.tab.document.actions` list slot (session scope) with the list `id`
`download` and the plugin's locale namespace, and MUST NOT register a second
entry there. The registered component MUST render exactly one download control
whenever its slot owner prop `absolutePath` is a non-empty string, and MUST render
nothing when it is absent. The slot exists only when the shipped preview renders
its header: the preview has a transient loading branch that renders no header
(`[data-textpreview-state="loading"]`) and the header's owner props require the
file's Host path (§3.3 item 15), so the control MUST appear with the header and
MUST NOT be simulated or moved outside it. The control uses the same ready/inert
forms, the same `Download <basename>` accessible name, and the same media URL as
R-017/R-019, and it MUST NOT alter the preview body, the preview tab, the sidebar
selection, or any shipped state.
*Trace: DEC-013, DEC-012, INT-004; evidence H7, `RES-011`; §3.3 items 15–16.*

**R-019 — Media URL and anchor download name.**
The download URL MUST be the shipped same-origin file route, built exactly as the
shipped `fileMediaUrl` does — `new URL("api/file?path=" + encodeURIComponent(absolutePath), document.baseURI).href`
— i.e. the *relative* specifier `api/file` resolved against the page base URI
(§3.3 items 13–14, 17). The anchor's `download` attribute MUST be the file's
basename: the final non-empty segment of the resolved absolute path, with trailing
`/` or `\` separators ignored, using only the plugin's copied basename helper (no
`node:path`). The implementation MUST NOT use any other route or scheme for the
download (no `api/present.*`, no `dsh-resource:`, no `dsh-app:`, no `blob:`, no
`data:`), MUST NOT construct an absolute `/api/file` URL, and MUST NOT add a
server-side `Content-Disposition`.
*Trace: DEC-012, DEC-013, INT-004; evidence H6, H7.*

**R-020 — Absolute-path resolution.**
A declared path that is not absolute MUST be resolved to an absolute Host path
from the viewed session's workspace root, read through the shipped session list
(`ctx.sessions.list` → `byId[sessionId].cwd`) as a reactive source, by the rule in
§4.2: normalize `\` → `/`, strip leading `./` runs, strip trailing separators from
the declared path and from `cwd` (that trailing-separator strip is stated normatively
only in §4.2 rule 1), and join with exactly one `/`. A declared path that is already
absolute MUST be used unchanged, whether it lies inside or outside `cwd` (the route
needs the native absolute path; de-relativization is neither needed nor allowed). When
`cwd` is unknown or empty, when the normalized join cannot produce an absolute
path, or when the shipped URL helper declines the path (e.g. a UNC
`\\server\share` path, which `fileMediaUrl` rejects), the control MUST take the
inert form of R-017 and NO request may be attempted. The plugin MUST NOT stat,
open, fetch, or otherwise probe a path to learn whether it resolves.
*Trace: DEC-012, DEC-013, INT-004; evidence H5, H6, `RES-014`; §3.3 item 14.*

**R-021 — The only added network interaction is the user-activated anchor GET.**
The single network interaction this feature can cause is the browser's own GET of
the shipped `api/file` route, and only when the user activates a download control.
The plugin MUST NOT call `fetch`, `XMLHttpRequest`, `navigator.sendBeacon`,
`WebSocket`, or `EventSource`, MUST NOT prefetch, preload, probe, or warm the
route, MUST NOT issue a request when no control is activated, MUST NOT add a Host
route, endpoint, service, RPC method, or session format, and MUST NOT patch a
shipped package. With no download activated the plugin MUST produce no request at
all; the shipped page's own traffic (unary RPC through `globalThis.fetch`, the
delivery card's `api/present.host`, the chat's `api/file` image loads) is not this
feature's and is classified rather than forbidden in §10.1.
*Trace: DEC-001, DEC-012, INT-001, INT-004; evidence H6, `RES-009`, `RES-015`.*

**R-022 — Downloading changes no application state.**
Activating a download MUST NOT switch conversation views, re-fold re-order or
remove rows, open/close/re-target the right sidebar, change the previewed file,
write client storage, or set plugin state. The control MUST have no click handler
that mutates state — the browser's native anchor navigation is the whole effect —
and the row set, order, `(seq,index)` coordinates, `data-dsh-files-backfill`
value, and the open preview tab MUST be identical before and after a download.
*Trace: DEC-006, DEC-013, INT-004.*

**R-023 — Bounded failure disclosure; no plugin-side recovery.**
The plugin MUST NOT attempt any automatic recovery when a download fails: no
retry, no fallback route, no `Blob` re-read, no error banner, no state change —
the anchor hands the response to the browser and the plugin cannot observe it.
The disclosed residuals of the shipped route (§3.3 item 13) are: (a) a file larger
than `attachments.imageLimits.maxImageBytes` (default `20971520` bytes) answers
`413` and nothing is saved; (b) a moved or deleted file answers `404`; (c) a
permission-denied or non-regular file answers `403`; (d) a path the Host cannot
regard as absolute (e.g. a Windows-spelled path on a POSIX Host) answers `400`;
(e) the response carries **no** `Content-Disposition`, so the saved name depends
on the browser honoring `download` (`ASM-007@hai`). None of (a)–(e) is a plugin
error path and none may be handled with `try`/`catch`: `R-015`/`INS-001`'s two
authorized boundaries remain the only exception boundaries in the plugin.
*Trace: DEC-012, INS-001 (scope unchanged), INT-004; evidence H5, H6; `ASM-006@hai`
(§8).*

**R-024 — PDF behavior is exactly the generic mechanism.**
PDFs MUST download through the R-017/R-018/R-019 mechanism with no extension
branch: the plugin MUST NOT inspect the file suffix, choose a viewer or renderer,
special-case PDFs (or any other extension), or change the anchor for them. The
only PDF-specific facts in the system are shipped ones: the document preview
renders PDFs with its own builtin PDF body (§3.3 item 15) and the Host route types
the response from the extension (§3.3 item 13). A PDF therefore downloads exactly
when the generic mechanism works, with the file's exact bytes.
*Trace: DEC-012, DEC-013, INT-004; evidence H5.*

---

## 3. Architecture and component boundaries

### 3.1 Repository layout (execution worktree)

```text
<worktree_root>/
  package.json          # @local/dsh-files-tab, private, type module, exports ., ./client, dsh bundle+client
  index.js              # Host half: export function apply() {}   (inert)
  cordis.patch.yml      # - insert: [{ id: files-tab, name: '@local/dsh-files-tab' }]
  client.js             # hand-written client module (classic script, no ESM syntax);
                        #   registers the Files view AND the preview-header download control
  tests/                # node --test unit tests (offline, no dependencies) + small event fixtures
  integration/          # offline fixture provisioner, Playwright UI checks (incl. downloads), cleanup
  .hai/                 # existing mission-control project — nested, independent, untouched
  devlogs.md            # project devlog (existing)
  logs/hai-build-loop/  # run evidence (untracked output)
```

Non-normative: the base commit already contains this whole scaffold — INT-001 is
delivered and merged — so INT-004 changes only `client.js`, `package.json`,
`tests/**` and `integration/**` (plus the canonical `spec.md`, `devlogs.md` and
`logs/` evidence; G-6/G-10 pin exactly that allowlist). `.hai/` already contains
its own `package.json`, `node_modules`, `scripts/`, `scripts/validate-state.ts`,
and `state.yaml`; the root package is a separate npm project.

### 3.2 Runtime boundaries

| Layer | Owner | Contract used | Direction |
| --- | --- | --- | --- |
| Host (Node) | this bundle's `index.js` + `cordis.patch.yml` | one inert Loader row; the row's existence puts the package's `dsh.client` half into the browser graph | contributes nothing at runtime |
| Browser boot | shipped `dsh-client-modules` | `window.__DSH_BOOT__` graph row; `window.__ModuleLoader__.load`; baseline `react` | loads this one script |
| Slot system | shipped `dsh-client-ui-renderer` / `dsh-client-ui-slots` | `ctx.slots.inject` + `ctx.slots.register` into `conversation.view` and `sidebar.right.tab.document.actions` (both list kind, session scope) | registration only |
| Conversation shell | shipped `dsh-client-ui-conversation` | projects list entries (ascending `order`) into the tab strip; mounts only the active view via `renderSlot(..., { only })`; persists the per-session view choice | renders this view when selected |
| Session data | shipped `dsh-api-session-controller` | `ctx.sessions.binding(sessionId).eventSource` (contiguous window), `SessionFace.loadOlder()`, `useSession` snapshot (`hasMore`, `loadingOlder`, `openState`), `ctx.sessions.list` (`cwd`) | read-only |
| Right sidebar | shipped `dsh-client-ui-sidebar-right` | `ctx.sidebarRight.openResource(address)`; shipped file preview types claim `dsh-resource://file/**` for session scope | outbound command, no HTTP |
| Preview header slot | shipped `dsh-client-ui-sidebar-documentpreview` | `sidebar.right.tab.document.actions` (list, session scope) with owner `{ absolutePath }`; the plugin registers one entry | registration only |
| File bytes (download) | shipped `dsh-api-session-controller` (`GET/HEAD /api/file`) | one same-origin anchor URL built with the shipped `fileMediaUrl` semantics; the browser performs the GET under the shipped cookie auth | browser-initiated GET, only on user activation |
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
13. **Shipped file route (INT-004's mechanism).** `GET`/`HEAD /api/file?path=<absolute path>`
    is registered by `SessionMediaReferences` on the authenticated connection
    (`ctx.connection.fetch.register({ path: "/api/file", methods: ["GET","HEAD"] })`,
    `dsh-api-session-controller/lib/index.js:2388–2401`, mounted at `:2870`), so the
    browser-cookie session authenticates it. `serveFile` (`:2344–2387`) requires a
    non-empty, NUL-free `path` that passes `node:path.isAbsolute` (`:2351`; the
    import is `:2`), so on this POSIX Host only `/`-rooted paths pass. Response
    headers: `BASE_HEADERS` = `Cache-Control: private, no-store`,
    `X-Content-Type-Options: nosniff`,
    `Content-Security-Policy: sandbox; default-src 'none'` (`:2339–2343`);
    `Content-Type` from the extension via `mime.lookup(target.displayPath)` else
    `application/octet-stream` (`:2357`); `Content-Length` set from the bytes/stat.
    **No `Content-Disposition` is ever sent.** The byte cap is
    `maxBytes = ctx.attachments.imageLimits.maxImageBytes` (`:2395`), default
    `20 * 1024 * 1024 = 20971520` (`dsh-attachment-local/lib/index.js:896`, schema
    default `:973`, runtime fallback `:999`). `HEAD` stats first and answers `413`
    above the cap (`:2364–2366`); `GET` reads with the same cap and
    `dsh-fs-local` raises `FS_TOO_LARGE` when the size exceeds it
    (`dsh-fs-local/lib/index.js:389`). The `FsError` map is `FS_NOT_FOUND → 404`,
    `FS_NOT_REGULAR_FILE → 403`, `FS_PERMISSION_DENIED → 403`,
    `FS_SANDBOX_DENIED → 403`, `FS_TOO_LARGE → 413`, `FS_ABORTED → 499`
    (`dsh-api-session-controller/lib/index.js:2374–2386`); a missing or relative
    path is `400`. Reads are not mode-restricted: the sandbox backend fences only
    mutations ("Reads pass through untouched: every mode permits reading",
    `dsh-fs-sandbox/lib/index.js:66–95`).
14. **`fileMediaUrl` (the exact URL construction to copy).** `fileMediaUrl(base, path)`
    returns `undefined` unless the base is `http(s)` (or `dsh-app://app/`), the path
    is absolute in the workspace spelling, is not UNC (`/^[/\\]{2}/`), and carries
    no control characters; otherwise it returns
    `new URL('api/file?path=' + encodeURIComponent(path), base).href`
    (`dsh-util-workspace-path/lib/index.js:195–198`, copied verbatim inside the
    shipped clients at `dsh-client-ui-sidebar-documentpreview/lib/client.js:139–143`
    and `dsh-client-ui-chat/lib/client.js:114–118`). Shipped consumers pass
    `document.baseURI` as the base
    (`dsh-client-ui-sidebar-documentpreview/lib/client.js:1556`;
    `dsh-client-ui-chat/lib/client.js:5149` —
    `fileMediaUrl(document.baseURI, resolveWorkspacePath(cwd, path))`).
    `resolveWorkspacePath(cwd, path)` (`dsh-util-workspace-path/lib/index.js:106–112`)
    returns absolute paths unchanged, returns the path unchanged when `cwd` is
    absent/empty, and otherwise joins `cwd` (trailing separators stripped) with one
    separator — this spec's `absolutePathFor` copies that rule and adds the
    `./`-prefix strip and `\` → `/` normalization the address helper already
    applies (§4.3), plus the trailing-separator strip and the empty-string guard
    stated normatively in §4.2 rules 1–2.
15. **`sidebar.right.tab.document.actions`.** Declared by the document-preview pane
    tab as `{ kind: "list", scope: "session" }` with owner
    `{ absolutePath: string }`
    (`dsh-client-ui-sidebar-documentpreview/lib/client.js:6828–6846`; typed in
    `lib/types/client/document/contract.d.ts:66–74`: "Header toolbar contributions
    acting on the previewed file, rendered after the preview's own controls once
    the file's Host path is known"). It is rendered at **two** sites, each guarded
    by `fileOwner !== undefined`: the ordinary preview header beside the preview's
    own tools (`:953`) and the unsupported-binary header of the
    `unviewableBinaryPath` branch (`:786–798`, e.g. `xlsx`/`docx`). A third,
    transient branch renders the tab with **no** header — `if (state === void 0 ||
    selected === void 0) return <div data-textpreview-state="loading">…`
    (`:821–829`) — so the slot (and this plugin's control) does not exist until the
    preview's store state and renderer selection exist; the UI checks wait for the
    control instead of assuming it on first paint. `absolutePath`
    comes from the file resource metadata,
    `absolutePath = meta.value?.absolutePath ?? current?.complete?.absolutePath`
    (`:598`, `:641–643`). PDFs are **not** in `UNVIEWABLE_BINARY_EXTENSIONS`
    (`:363–440`) and a builtin PDF renderer exists (`PDF_BODY_ID =
    "@deepseek-ai/dsh-client-ui-sidebar-documentpreview/pdf"`, `extensions:
    ["pdf"]`, `binaryExtensions: ["pdf"]`, `:4964–4986`; its body DOM carries
    `data-pdf-preview`, `lib/client.pdf.js`), so opening a PDF renders the ordinary
    header (`:953`) with the actions slot: the PDF *is* previewed, and the download
    control sits beside its controls.
16. **Slot registration contract (precedent: open-in-app).** A list entry registers
    with `id` (mandatory) and optional `order`, `label` (the list arm of
    `KindOptions`, `dsh-client-ui-slots/lib/types/index.d.ts:564–569`), plus optional
    `locale` (the common options share `BaseOptions`, `:597–613`, `locale` at
    `:610`) and optional `inject` (the inject-bearing `register()` overload,
    `:802–804`; the other overload forbids it with `inject?: undefined`,
    `:789–790`) — `locale`/`inject` are **not** in the `KindOptions` range
    (`:560–583`), which carries only the kind-shape fields (reviewer note 11, v6);
    declaring `locale` puts
    the framework `t` seat on the props; the component's props are the owner share
    (`{ absolutePath }`) + the entry's own inject face + the session standard props
    (`PropsRuntime`, `.../index.d.ts:225–229`). `ctx.slots.inject(key, cb)` runs `cb`
    synchronously when the slot is already declared and otherwise right after the
    declaring `register()` commits, and its disposer is fiber-owned
    (`dsh-client-ui-renderer/lib/types/client/registry.d.ts:100–111`). The shipped
    registration precedent is
    `ctx.slots.inject("sidebar.right.tab.document.actions", () =>
    ctx.slots.register({ name: "sidebar.right.tab.document.actions", id:
    "open-in-app", locale: NS, inject: pathInjected }, OpenPathAction))`
    (`dsh-client-ui-open-in-app/lib/client.js:866–871`), and that package declares
    `@deepseek-ai/dsh-client-ui-sidebar-documentpreview` in its `dsh.client.inject`
    list (`dsh-client-ui-open-in-app/package.json`). `dsh.client.inject` "names
    package rows whose factories must arrive before this row materializes, while
    Cordis separately uses the same package edges to compose entries"
    (`dsh-client-modules/lib/types/client/manifest.d.ts:41–49`). **What this plugin
    must therefore add:** the fifth `dsh.client.inject` entry naming the
    document-preview package, and one `ctx.slots.inject` + `ctx.slots.register`
    pair for `sidebar.right.tab.document.actions` with `id: "download"` and
    `locale: "filesTab"` (§6.3).
17. **Page base URI.** The plugin reads `document.baseURI` at render time, as
    shipped code does. In the isolated instance the page URL is
    `http://127.0.0.1:<port>/?token=<token>`, so
    `new URL("api/file?path=...", document.baseURI)` resolves to
    `http://127.0.0.1:<port>/api/file?path=...` — the token is *not* part of the
    resolved URL; authentication for that GET is the cookie the token URL
    established on first load (the same mechanism the shipped image consumers rely
    on).

### 3.4 Component boundaries (single plugin)

| Component | Responsibility | May depend on |
| --- | --- | --- |
| Bundle manifest | identity, patch, client row metadata | nothing |
| Host row (`index.js`) | inert; exists only to publish the client half | nothing |
| `client.js` factory | register locale dictionaries, one scoped style tag, one `conversation.view` entry, one `sidebar.right.tab.document.actions` entry | `react` (require), client services (`slots`, `sessions`, `sidebarRight`, `locale`) |
| Fold/validation/decision helpers (inside `client.js`) | pure event-data → rows; pure backfill decisions; pure failure mapping | nothing |
| Address helper (inside `client.js`) | pure path → session file address | nothing |
| Download helpers (inside `client.js`) | pure path → absolute path (R-020); pure absolute path → media URL and basename (R-019); pure model → `ready`/`unresolved` | nothing (copied browser-safe code; no `node:path`) |
| `FilesView` / `FilesViewBody` component | stateful half: hooks, commands, one backfill start; presentational half: emit the §6.6 DOM from a pure row/status/download model | injected face + standard session props |
| `PreviewDownloadAction` component | the preview-header control: from its slot owner `absolutePath` emit exactly one §6.6 download anchor, or nothing | `react` (require), locale `t` seat, `document.baseURI` |
| Integration scripts | offline fixture + browser checks | Playwright from `.hai/node_modules` |

There is exactly one plugin and one client module: INT-004 adds neither a second
package nor a second client module (DEC-011). No component other than those above
may read or write the view's DOM; the preview control owns only its own anchor
inside the shipped header, and no shipped file is edited.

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
`ctx.sessions.list` → `byId[sessionId]?.cwd` (`SessionListState.byId[…].cwd`,
`dsh-api-session-controller/lib/types/client/sessions/service.d.ts:18-48`), the same
source the shipped chat uses. It feeds two consumers: the preview **address**
(R-006), read inside the `preview` command at action time; and the download
**absolute-path resolution** (R-020), read through the injected `hooks.sessionList`
source so a late-arriving `cwd` re-renders the row's download control without
another user action (SD-15).

**I-5. Preview-header slot owner props (read-only, INT-004).**
`{ absolutePath: string }` supplied by the shipped document preview at its
`renderSlot("sidebar.right.tab.document.actions", fileOwner)` call site (§3.3 item
15), plus the framework `t` seat from the plugin's declared locale namespace. No
other input reaches the preview control: it does not read the session store, the
event window, or the sidebar service.

### 4.2 Derived model

```ts
interface FilesRow {
  path: string;          // exact declared string (identity)
  description?: string;  // description of the newest declaration, if any
  seq: number;           // seq of the newest declaration
  index: number;         // index within that event's files[]
}
// rows sorted by (seq, index) descending; seq/index also exposed as row attributes

type DownloadState = 'ready' | 'unresolved';
interface DownloadModel {                 // R-017/R-019/R-020, INT-004
  state: DownloadState;
  href?: string;                          // present exactly when state === 'ready'
  name?: string;                          // basename, present exactly when 'ready'
}
interface RowModel extends FilesRow {
  status: 'ok' | 'error';                 // R-015a
  download: DownloadModel;                // one per row, computed by the caller
}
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

**Row render model (R-015a, R-017).** `rowModels(rows, previewErrorPath, downloadOf)`
returns `RowModel[]`: the rows in order, with `status: 'error'` on the row whose
`path` equals `previewErrorPath` and `'ok'` otherwise, and `download` equal to
`downloadOf(row)` (a required third argument — `FilesView` passes
`(row) => downloadModel(document.baseURI, cwd, row.path)`; the DOM-free tests pass a
deterministic function), plus `empty: rows.length === 0`. The component renders
from this model only; neither a preview failure nor an unresolved download edits
the fold.

**Download model (R-017…R-020, INT-004).** Three pure helpers, copied browser-safe
semantics only (no `node:path`, no cross-plugin import):

```ts
// 1) declared path -> absolute Host path, or undefined when it cannot be resolved (R-020)
absolutePathFor(cwd: string | undefined, path: string): string | undefined
// 2) absolute path -> same-origin media URL, or undefined when the shipped helper declines (R-019)
fileMediaUrl(base: string, absolutePath: string): string | undefined
// 3) model assembly; the ONLY place the two states are decided
downloadModel(base: string, cwd: string | undefined, path: string): DownloadModel
downloadName(absolutePath: string): string | undefined   // basename, trailing separators ignored
```

`absolutePathFor` rules, in order:
1. `normalized = path.replace(/\\/g, '/').replace(/^(?:\.\/)+/, '').replace(/\/+$/, '')`
   — the address helper's normalization (leading `./` runs stripped) **plus a
   trailing-separator strip**. This is the one normative trailing-separator policy:
   separators at the end of the declared string are not part of the resolved path,
   so `docs/` and `docs\` resolve like `docs` (T-U-18 pins both spellings).
2. If `normalized === ''` → `undefined`: the declared string names no file (`''`,
   `'/'`, `'./'`, `'///'`). It never joins with `cwd`.
3. If `normalized` is absolute in either spelling the Host accepts (leading `/`,
   Windows drive `C:/…`, or UNC `\\host\share`), return it **unchanged** — inside
   or outside `cwd` alike.
4. Otherwise, if `cwd` is `undefined` or `''` → `undefined`.
5. Otherwise `root = cwd.replace(/\\/g, '/').replace(/\/+$/, '')` and return
   `` `${root}/${normalized}` `` (one `/`; `cwd === '/'` therefore yields `/p`).

Because of rule 1 the resolved path never ends with a separator, so
`downloadName` (final non-empty segment, trailing separators ignored) always sees a
file-shaped path: the `docs/` row below is **`ready`** with name `docs`. A declared
string that names a directory is therefore not detectable offline — the plugin
never stats (R-020) — and the shipped route answers `403` (non-regular file) or
`404`, disclosed by R-023(b)/(c); nothing is saved, exactly as for any other
unreadable path.

`downloadModel` returns `{ state: 'unresolved' }` as soon as any step yields
`undefined`, and `{ state: 'ready', href, name }` only when all three succeed. There
is no third state, no error object, and no retry: the inert form is the whole
failure surface (R-023), which is why INT-004 needs no exception boundary.

Examples pinned by T-U-18:

| `cwd` | declared `path` | `absolutePathFor` | state |
| --- | --- | --- | --- |
| `/home/rohan/1_Projects` | `w8_forms/W-8BEN_RohanAwhad.pdf` | `/home/rohan/1_Projects/w8_forms/W-8BEN_RohanAwhad.pdf` | `ready` |
| `/a/b` | `./docs/x.pdf` | `/a/b/docs/x.pdf` | `ready` |
| `/a/b` | `/a/b/docs/x.pdf` (inside cwd) | `/a/b/docs/x.pdf` (unchanged) | `ready` |
| `/a/b` | `/tmp/other/x.pdf` (outside cwd) | `/tmp/other/x.pdf` (unchanged) | `ready` |
| `/a/b` | `docs\x.pdf` (backslash) | `/a/b/docs/x.pdf` | `ready` |
| `undefined` or `''` | `docs/x.pdf` | — | `unresolved`, no request |
| `/a/b` | `\\srv\share\x.pdf` (UNC; literal declared string, same notation as the row above) | `//srv/share/x.pdf` | `unresolved` (`fileMediaUrl` declines UNC) |
| `/a/b` | `docs/` (trailing separator) | `/a/b/docs` (rule 1 strips it) | `ready` (name `docs`) |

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
`dsh-client-ui-chat`), adapted per R-012.

**O-3. Download links (INT-004).** Two rendered anchors, one model
(`DownloadModel`), no command and no request from the plugin:
- **Row control** — `<a data-dsh-files-download="ready|unresolved" download="<basename>" href="<api/file?path=…>">` as a sibling of the row's activation button (§6.6); `href`/`download` present only when `ready`.
- **Preview-header control** — `<a data-dsh-files-preview-download="ready|unresolved" download="<basename>" href="<api/file?path=…>">` rendered from the slot owner `absolutePath` (§6.6); `href`/`download` present only when `ready`, nothing rendered when `absolutePath` is absent.
- The URL is exactly `fileMediaUrl(document.baseURI, absolutePath)` (R-019); the name exactly `downloadName(absolutePath)` (R-019/R-020). Both anchors carry no event handler, so activating one performs the browser's own GET and nothing else (R-021/R-022).
- The **literal `/api/` must not appear in `client.js`, comments included** (R-019): the URL is built from the relative specifier `api/file`, resolved against `document.baseURI`. T-U-11 and G-1 enforce the absence of the leading-slash form, so a comment written as "/api/file" would fail the static gate.

### 4.4 State ownership

| State | Owner | Persistence | Notes |
| --- | --- | --- | --- |
| Session events, turns, seq, callId, cwd | Host / session log | durable, owned by DSH | read-only here |
| Folded rows | this view | derived per render (memoized on the window snapshot) | no copy stored |
| Backfill state (`running/complete/incomplete`) | this view | transient (React state) | resets per mount |
| Per-activation `started` flag (`StartedRef`) | `FilesView` wrapper | transient (`useRef`, one per mount) | passed to the injected `backfill`; never stored in the cached face; resets on remount |
| Preview error path (one row) | this view | transient | cleared on the next activation or unmount |
| Download models (`ready`/`unresolved` + URL + name) | this view / the preview control | derived per render | no copy stored; recomputed from `cwd` + declared path + `document.baseURI` |
| Selected conversation view | shipped conversation store | `localStorage`, per session | written by shipped code when a tab is clicked; this plugin writes nothing |

Explicit non-writes: no session append, no Host state mutation, no settings
change, no profile change at runtime, no `.hai/` file change, no new
localStorage/sessionStorage/IndexedDB/cookie keys, no new Host route, and no HTTP
request issued by the plugin. The one network interaction this feature can cause
is the browser's own GET of `api/file` after a user activates a download anchor;
it writes no client state and is not observed by the plugin (R-021, R-022).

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
1. User activates a row (click on its activation button — which fills the row
   except for the download control — or Enter/Space while that button is focused).
2. View computes the session address for the row's path and calls
   `ctx.sidebarRight.openResource(address)` through the single preview command
   boundary (INS-001).
3. Right sidebar opens/expands, shows a file tab titled with the file's basename,
   bound to the viewed session; unsupported types fall back to the shipped text
   preview, PDFs render the shipped PDF body (§3.3 item 15).
4. List state is unchanged. If the command throws, F-07a applies.
5. Activating the row's download control instead of its button must not reach
   this flow (R-017, R-022; F-08).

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

**F-08 — Row download (INT-004).**
1. The row renders one download control beside its activation button; its href and
   `download` name come from `downloadModel(document.baseURI, cwd, row.path)`
   (R-017, R-019, R-020). `cwd` arrives through `hooks.sessionList`, so a late
   session-list load resolves the control on the next render without a reload.
2. The user activates the control (pointer click, or `Enter` while it is focused).
   The browser performs a same-origin GET of the shipped `api/file?path=<absolute
   path>` route, authenticated by the existing cookie (§3.3 items 13, 17).
3. The browser saves the response under the anchor's `download` name (the file's
   basename) because it honors `download` (`ASM-007@hai`).
4. Nothing else happens: no view switch, no re-fold, no sidebar change, no plugin
   request, no state write (R-021, R-022). The plugin never observes the outcome
   (R-023).
5. When the row's path cannot be resolved (unknown `cwd`, UNC, empty basename) step
   1 renders the inert form and steps 2–3 cannot happen (R-020).

**F-09 — Preview-header download (INT-004).**
1. A preview is open for a file whose Host path is known; the shipped preview
   renders `sidebar.right.tab.document.actions` with owner `{ absolutePath }`
   (§3.3 item 15) — for the ordinary body and the unsupported-binary body alike,
   including the builtin PDF body.
2. This plugin's single registration renders one control from `absolutePath`
   (R-018) using the same `downloadModel`/`downloadName` path as F-08.
3. Activating it performs the same browser GET and save as F-08 step 2–3, for the
   file currently previewed.
4. The preview, its tab, the sidebar selection, and the Files list are unchanged
   (R-022).

**F-10 — Download failure (disclosed residuals, INT-004).**
1. If the route answers `413` (over the shipped cap), `404` (moved/deleted), `403`
   (permission/not a regular file), or `400` (path not absolute for the Host), the
   browser shows or saves whatever that response is; **the plugin does nothing**:
   no retry, no fallback route, no error row, no state change (R-023).
2. Nothing in the Files list or the preview changes, so the user can try again by
   activating the control again — a user action, never an automatic retry.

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
        "@deepseek-ai/dsh-client-locale",
        "@deepseek-ai/dsh-client-ui-sidebar-documentpreview"
      ]
    }
  }
}
```
No `dependencies`, no `devDependencies`, no `scripts` that need installation.
`immediately` matches the proven local pattern; the inject list names the client
rows this bundle composes after (all five are shipped client rows — verified
`dsh.client` metadata in their `package.json`). The fifth entry is the INT-004
addition required by R-010/DEC-013: the shipped document-preview package declares
`sidebar.right.tab.document.actions`, the slot this bundle registers into, and the
shipped `dsh-client-ui-open-in-app` precedent lists the same package for the same
reason (§3.3 item 16). Adding it also makes the composition edge explicit to the
loader, which is why the registration never races the slot declaration. The
deliverables client package is deliberately absent (R-003 reads durable events, not
its services).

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
    // + INT-004 helpers (absolutePathFor/downloadName/fileMediaUrl/downloadModel)
    return {
      inject: ['slots', 'sessions', 'sidebarRight', 'locale'],
      apply(ctx) { /* style effect, locale effect, two slots.inject(...) registrations */ },
      testing: { /* pure helpers + FilesView/FilesViewBody/PreviewDownloadAction (SD-05) */ },
    };
  },
});
```

Registration options (exact values required by R-002, R-018):

```ts
// 1) the Files tab (INT-001, unchanged)
ctx.slots.inject('conversation.view', () =>
  ctx.slots.register({
    name: 'conversation.view',
    id: 'files',
    order: 5,
    label: 'Files',            // literal string; not localized (SD-07)
    locale: 'filesTab',        // synthesizes the `t` prop for component copy
    inject: (sessionId) => FilesFace,
  }, FilesView)
)

// 2) the preview-header download control (INT-004, DEC-013)
ctx.slots.inject('sidebar.right.tab.document.actions', () =>
  ctx.slots.register({
    name: 'sidebar.right.tab.document.actions',
    id: 'download',            // one entry; list `id` is mandatory
    order: 10,                 // after the shipped preview controls (SD-13)
    locale: 'filesTab',        // same namespace; the `t` seat carries the copy
    // no `inject` face: the component needs only the owner prop + `t`
  }, PreviewDownloadAction)
)
```

The slot owner supplies `{ absolutePath }` and the framework supplies the `t`
seat, so `PreviewDownloadAction` receives exactly
`{ absolutePath, t }` (+ unused session standard props). Nothing else is
registered, and the plugin registers nothing in
`sidebar.right.tab.document.unpreviewable` or `sidebar.right.tab.files.actions`
(§3.3 items 15–16).

The `testing` object exposes, at minimum: `foldRows`, the I-2 validators,
`fileAddressFor`, `basename`, `startBackfill`, `nextBackfill`, `attemptPreview`,
`attemptPage`, `rowModels`, `FilesView`, `FilesViewBody`, and the INT-004 helpers
`absolutePathFor`, `downloadName`, `fileMediaUrl`, `downloadModel`,
`PreviewDownloadAction`. Nothing at runtime reads `testing`.

### 6.4 Injected face (per session binding)

```ts
type StartedRef = { current: boolean };  // created by FilesView, one per mount

interface FilesFace {
  hooks: {
    eventWindow: ObservableSnapshot<SessionEventWindow>;  // → prop useEventWindow
    sessionList: ObservableSnapshot<SessionListState>;    // → prop useSessionList (R-020, SD-15)
  };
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

`hooks.sessionList` is the shipped `ctx.sessions.list` snapshot store itself
(`getSnapshot` + `subscribe`, the `ObservableSnapshot` shape the renderer binds);
`FilesView` consumes it as `useSessionList((state) => state.byId[sessionId]?.cwd)`
and passes the value to `downloadModel`. That keeps R-020's resolution reactive —
a `cwd` that arrives after first paint resolves the row controls without a reload —
and it keeps the cached inject face stateless (no cwd copy is stored on it).

Non-normative robustness: if `ctx.sessions.binding(sessionId)` is absent when the
face is built, the face exposes a stable empty window source, the same
`sessionList` source, and a no-op `backfill` so the view renders its empty state
instead of throwing into the header. This is a guard, not an exception handler,
and is not covered by INS-001. The session-scoped slot normally guarantees a
binding (the shipped `chat` entry throws in that case); rendering an empty tab is
the smaller failure.

### 6.5 Component props

```ts
interface FilesViewProps extends Omit<FilesFace, 'hooks'> {
  useEventWindow: <T>(select: (w: SessionEventWindow) => T) => T; // from hooks.eventWindow
  useSessionList: <T>(select: (s: SessionListState) => T) => T;   // from hooks.sessionList (R-020)
  sessionId: SessionId;                       // standard session prop
  useSession: <T>(select: (s: SessionSnapshot) => T) => T; // standard session prop
  t: (key: FilesCopyKey, vars?: Record<string, string | number>) => string; // from `locale`
  // shipped owner props are accepted and unused: inspectCall, viewRequest, openView, completeViewRequest
}

interface FilesViewBodyProps {                // pure presentational half (SD-05)
  models: RowModel[];                         // rowModels(rows, previewErrorPath, downloadOf)
  empty: boolean;
  backfill: BackfillState;
  onActivate: (row: FilesRow) => void;
  t: (key: FilesCopyKey, vars?: Record<string, string | number>) => string;
}

interface PreviewDownloadActionProps {        // INT-004, registered into document.actions
  absolutePath?: string;                      // slot owner prop (§3.3 item 15); absent → render null
  t: (key: FilesCopyKey, vars?: Record<string, string | number>) => string; // `locale` seat
  // shipped session standard props arrive and are unused
}
```

`FilesView` is the stateful half (hook props, backfill, preview command, local
state); it returns `React.createElement(FilesViewBody, props)` and nothing else.
`FilesViewBody` is the only component that emits the view's §6.6 DOM, so a DOM-free
test can materialize it with a React stub, walk the returned element tree, and
assert the rendered failure/status/download attributes without a browser (T-U-16,
T-U-19). `PreviewDownloadAction` is a second, independent leaf: it reads only its
owner prop, `t`, and `document.baseURI`, and a DOM-free test materializes it the
same way (T-U-20).

### 6.6 DOM contract (agent-owned testability surface, SD-05)

| Selector | Meaning |
| --- | --- |
| `[data-plugin="@local/dsh-files-tab"]` on a `<style>` element | CSS installed by this plugin |
| `[data-dsh-files-tab]` | view root (present for empty and non-empty lists) |
| `[data-dsh-files-backfill]` | value `running` \| `complete` \| `incomplete`; always present on the root |
| `[data-dsh-files-row][data-dsh-files-path][data-dsh-files-seq][data-dsh-files-index]` | one row per path, in render order, on the row's `<li>` |
| `[data-dsh-files-row] button` | the row's single activation control (opens the viewer) |
| `[data-dsh-files-download="ready"\|"unresolved"]` | the row's single download control (an `<a>`; INT-004). `ready` carries `href` + `download`; `unresolved` carries neither, sets `aria-disabled="true"` and `title` = `download.unavailable`; **both** states carry `aria-label` = `Download <basename>` |
| `[data-dsh-files-empty]` | empty-state container |
| `[data-dsh-files-status="error"]` | row error status for a preview failure, on the failed row |
| `[data-dsh-files-backfill-label]` | visible status text for `running`/`incomplete` |
| `[data-dsh-files-preview-download="ready"\|"unresolved"]` | the preview header's single download control (an `<a>`; INT-004). Same ready/unresolved contract (including the `Download <basename>` accessible name in both states), rendered inside the shipped preview header, not inside `[data-dsh-files-tab]` |

Accessible names (literal English, localized copy may differ): the row's
activation button is named by the displayed basename plus the newest description
when present; the row and preview-header download controls are named
`Download <basename>` (from `download.label`) in **both** states — `ready` and
`unresolved` — and the inert
form additionally carries `title` = `download.unavailable`; the view root has
`aria-label` equal to the literal `Files`.

Structure: a `<ul>` of `<li data-dsh-files-row …>` items, each containing exactly
one `<button type="button">` that performs the activation on click, `Enter`, and
`Space` (native button semantics) **and exactly one `<a data-dsh-files-download>`
that is its sibling** — the two are separate children of the `<li>`, neither
nested in the other, and the `<li>` contains no other interactive element. The
activation button keeps the row's flexible width (`flex: 1 1 auto`) and the anchor
takes its own width, so a click on the anchor cannot reach the button's handler and
vice versa (R-017). There are **no** menu/action elements:
`[data-dsh-files-menu]`, `[data-dsh-files-action]`, `[role="menu"]`,
`[role="menuitem"]`, and any chevron control are absent (R-007); no nested
interactive elements exist inside the row.

The preview header control (INT-004) is a single `<a data-dsh-files-preview-download>`
inserted by the shipped preview next to its own tools (§3.3 item 15). It lives
outside `[data-dsh-files-tab]`, so view-scoped selectors must not be used for it;
tests locate it by its own attribute. Its class namespace is `dsh-files-download*`
(not `.dsh-files-tab*`) because it renders in a different DOM subtree (SD-06).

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
| `download.label` | Download {name} |
| `download.text` | Download |
| `download.unavailable` | This file's location is unknown, so it cannot be downloaded. |

No action, menu, native-open, reveal, or copy-path keys exist (DEC-006 as
amended). The three `download.*` keys are INT-004's only new copy: `download.label`
is the anchors' accessible name (`{name}` = basename), `download.text` is the
visible label on both controls, and `download.unavailable` is the inert form's
`title`. Tab label stays the literal `Files` (R-002); it is not routed through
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
- Downloads (INT-004): the Playwright context is created with
  `acceptDownloads: true`, every download is captured with
  `page.waitForEvent('download')`, saved under `<run>/downloads/<check>/<suggested
  filename>`, hashed, and recorded in `<run>/downloads/downloads.json`
  (`{ check, urlPath, suggestedFilename, bytes, sha256 }`). The blobs are run
  evidence only and are never committed.
- Route-limit probes (INT-004): the UI runner performs two explicit same-origin
  requests with the page's cookie (`context.request.get`) against
  `api/file?path=…` — one for a path that does not exist (expect `404`) and a
  `HEAD` for `<run>/oversize.pdf`, a sparse `20971521`-byte file the provisioner
  creates (expect `413`) — and records both in `<run>/route-limits.json`. These
  probe the *shipped* route; they are not plugin traffic and no plugin code path
  performs them.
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
  installer-managed files is recorded at the start of G-7 and re-taken immediately
  before G-7's assertions, and the normalized listing of
  `"$LIVE/node_modules/@local"` is recorded before and after; both are asserted
  identical, and any change to one of the five files inside the G-7 window fails the
  gate with the exact file name (G-7; reviewer note 7). `ls -la "$LIVE"` is recorded
  as evidence only. Live access is limited to `sha256sum`, `ls`, `find`, and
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

### 7.1 Assumptions (soft; spec-local `ASM-*`, plus `.hai` `ASM-*@hai`)

**ID convention (INT-004).** Bare `ASM-0NN` in this spec is a **spec-local**
assumption defined in the table below (IDs `ASM-001 … ASM-013`, stable since v1
except the two new v6 rows). The authority file's own INT-004 assumptions are cited
only with the `@hai` suffix: `ASM-006@hai`, `ASM-007@hai`, `ASM-008@hai` (§2.1 has
the mapping table). The numbers collide by accident of history, not by reference;
nothing in the authority file is renumbered and no ID is reused silently.

| ID | Assumption | If false |
| --- | --- | --- |
| `ASM-006@hai` | (authority) Presented PDFs stay at or under the shipped `api/file` 20 MiB cap. Verified for the FIX-5 PDFs at spec time (70 995 and 523 999 bytes, Appendix A). | A larger presented file answers `413` and cannot be downloaded by this mechanism; the human would have to choose a fallback (chunked `readBytes` into a `Blob`, or a new Host streaming route with `Content-Disposition`) — out of scope here (R-023(a), §8). |
| `ASM-007@hai` | (authority) The browser honors the anchor `download` attribute for a same-origin `api/file` response and saves under that name instead of navigating or opening the PDF inline. | The PDF opens in the browser's own viewer instead of saving. Proof attempts: T-I-12/T-I-14 (Playwright Chromium) and M-09 (the human's real browser). No plugin-side workaround exists without a new Host route or a `Blob` re-read, both excluded by DEC-012. |
| `ASM-008@hai` | (authority) Revising DEC-006 to admit exactly one download control keeps the earlier viewer-only intent intact (the row still has no menu and no other action). | If this reading is rejected, the row control is dropped and only the preview-header control ships (DEC-013's other half); the spec would need a new human answer. §8 records why this is not escalated now. |
| ASM-001 | The client-hmr transport stat-polls each graph row's client bundle, so editing `client.js` rebuilds the plugin in an open page without a refresh. | Iteration needs a plugin re-registration toggle or page reload; no product behavior changes. |
| ASM-002 | Installing one more local bundle into a web profile stays stable despite the profile being rewritten historically by refactory-dsh healing. | The plugin disappears until reinstalled or the profile entry is made durable; the isolated installer round-trip (G-7) still proves the mechanism without touching the live profile. |
| ASM-003 | **No longer applicable in v2.** It assumed the shipped `api/present.open` / `api/present.host` routes were an acceptable integration point. The amended DEC-006 removes native actions, so the plugin uses no route at all. | — (no consequence; retained for ID stability). |
| ASM-004 | Auto-loading the session's older history pages on first activation is acceptable for typical session sizes. | Very long sessions make the first open slower; the fallback is lazy paging or a Host query (out of scope here). `SD-04` caps the loop with progress checks, and `R-015b` makes an early stop visible. |
| ASM-005 | Files declared by `present` remain present and accessible when the tab is used later. | A moved/deleted file: the shipped preview still opens and shows its own failed-body state, or `openResource` throws and R-015a applies; the list itself is unaffected. For a download it means the route answers `404` and nothing is saved (R-023(b)). |
| ASM-006 | The live UI at `http://127.0.0.1:3080` cannot be authenticated by automation: every request is 401 unless it carries a signed, authority-bound cookie; the launch token is printed once at process start and is not recoverable from the running server; the `my-webbridge` Chrome holds no such cookie and the tunnel authority is behind Cloudflare Access. Verified at spec time (Appendix A). | If an authenticated page becomes available, the same Playwright script can be pointed at it via the URL environment variable (diagnostic mode, §10.1); no product change. Rendered evidence currently comes from a disposable isolated instance (`SD-08`). |
| ASM-007 | The pinned fixture session logs stay byte-identical and on disk (FIX-1…FIX-4 since v1, FIX-5 `session-dccf40c9-…` since v6), and so do the **three mandatory referenced files** (FIX-1's markdown download oracle and FIX-5's two PDFs). The five `/tmp` paths the FIX-2/FIX-3 transcripts reference are *transcript-referenced, expected absent*: row-list-only entries that are never opened or downloaded, recorded by the provisioner and never a precondition. Verified at spec time with sha256 + existence (Appendix A). | The integration script fails with a precise message naming the missing/changed mandatory fixture or path (`fixture-changed`/`fixture-missing`) before any check runs; replace the fixture with another pinned session (the readiness scan lists an alternative PDF session, §10.2). An absent transcript-referenced `/tmp` path is recorded, never failed and never substituted. |
| ASM-008 | The shipped `conversation.view` contract (list options, ascending order, only-active-view mounted, strip rules), the per-session view-preference key, and the shipped `deliverables/presented` payload remain as verified for 0.2.0-rc.2. | A shipped change to the slot, store, or event contract requires a plugin update; the plugin never patches the shipped code. |
| ASM-009 | The isolated fixture instance runs the same shipped `web` profile template and the same installed 0.2.0-rc.2 packages as the live profile, so its rendered evidence is representative. | Re-run the UI checks against a human-authenticated live page; no product change. |
| ASM-010 | A hand-written plain-script `client.js` served from `exports["./client"]` is accepted by the shipped client-module loader without a build artifact. | The bundle would need the deployment's client build tooling; the plugin contract (R-011) would change. Verified for `@local/dsh-turn-rewind` in an isolated instance (Appendix A). |
| ASM-011 | The shipped web template is a faithful composition base: a profile created with `--from-default-profile web` in the disposable `$RUN/dsh-home` composes the same shipped loader rows as the live profile's shipped portion, and a local `link:` bundle installed there composes exactly one additional row. This is a **template** assumption, not a claim that the live profile's own local-bundle stack is reproduced: the live profile's local bundles, their relative `node_modules/@local` links, and its `dsh.profile.bundles` order are neither copied nor claimed. | If the shipped template's composition differs, G-7's baseline dump records it and the one-row delta and post-remove dump equality fail loudly; installer mechanics would then need re-verification. The live profile is unaffected either way: it is only read (`sha256sum`, `ls`, `find`), never written and never passed to `dsh`. |
| ASM-012 | FIX-5 is a **live** session (`~/.dsh/sessions/--home-rohan-1_Projects--/session-dccf40c9-…`, last written 2026-11-03T14:50 local). Its log and its two PDFs stay byte-identical to the pinned hashes for the duration of the build run, and the session is not continued before provisioning. | The provisioner fails loudly with the expected/observed sha256 and does not silently substitute or skip; the PDF checks move to the alternative pinned session `session-ca818ebd-…` once its own hashes are pinned by a human/spec revision, or FIX-5 is re-pinned. Nothing else in the run depends on FIX-5. |
| ASM-013 | Playwright's Chromium (1.62.1, headless) emits a `download` event for a same-origin `<a download>` activation against the shipped route, so the bytes can be captured and hashed offline. | T-I-12/T-I-13/T-I-14 fail with the observed event/navigation recorded; the download behavior then rests on the shipped route contract plus the human check M-09, and the spec's rendered-download claim narrows to the route-level probe (`route-limits.json` + `context.request` byte comparison). No plugin change is implied. |

### 7.2 Agent decisions (`SD-*`, reversible)

| ID | Decision | Rationale / affected IDs |
| --- | --- | --- |
| SD-01 | Identifiers: slot entry id `files`; bundle/entry display `@local/dsh-files-tab`; DOM namespace `data-dsh-files-*`; style tag `data-plugin="@local/dsh-files-tab"`. | Avoids the shipped `data-files-*` namespace of the right-sidebar files tab; keeps test selectors unambiguous. R-002, R-005. |
| SD-02 | Row layout: basename as the primary label, latest description as secondary text when present, full path in the `title` attribute; no icons, no count header, no grouping. | Minimal, scannable list; the strip already labels the view. R-004, R-005, R-007. |
| SD-03 | Row activation and preview failure surface: one `<li>` row with one full-width `<button>`; the click/Enter/Space handler calls the `preview` command; a thrown command sets that row's error status (cleared on the next activation or unmount); the failure is logged once with `console.error`; no menu, portal, or secondary control. | Smallest viewer-only interaction that satisfies R-006/R-007 and keeps R-015a observable; no clipping or nesting issues; the single catch is authorized by INS-001. |
| SD-04 | Backfill loop: the stateful `FilesView` wrapper owns the per-activation `started` ref (`useRef(false)`, one per mount) and a `cancelRef`; its decision effect (keyed on `openState`/`hasMore`) evaluates the pure `startBackfill({ openState, hasMore, started })` and only a `'page'` decision calls the stateless injected `backfill({ started, onState })`, at most once per mount — that call is the single async loop; the returned cancel is held in `cancelRef` and invoked only by a mount-scoped effect cleanup (unmount), so a snapshot change neither restarts nor cancels the loop; stops on `!hasMore`, no progress, a thrown page, or a non-open session; status surfaced through `data-dsh-files-backfill` + one status line. | Satisfies R-008/R-015b without timers or retries; the flag's owner and the cancel's owner are explicit, so the cached inject face holds no cross-activation state and a second activation can page again while snapshot churn during paging cannot start a second loop, a duplicate page, or a cancellation (T-U-15), and unmount leaves no late write (T-U-17). The decisions are pure and unit-tested. |
| SD-05 | Testability seams: the `data-dsh-files-*` attributes and aria names in §6.6; the factory additionally returns a `testing` object exposing `foldRows`, validators, `fileAddressFor`, `basename`, `startBackfill`, `nextBackfill`, `attemptPreview`, `attemptPage`, `rowModels`, `absolutePathFor`, `downloadName`, `fileMediaUrl`, `downloadModel`, and the `FilesView` / `FilesViewBody` / `PreviewDownloadAction` components. Nothing at runtime reads `testing`. | Enables DOM-free `node --test` coverage of the exact shipped file without a build step or duplicate logic, including the INS-001 boundaries, the child-session scope fold, the rendered failure/status attributes (T-U-16), the once-per-activation guard (T-U-15), unmount cancellation (T-U-17), and the INT-004 helpers plus both download controls (T-U-18…T-U-21). R-003, R-004, R-006, R-008, R-009, R-015, R-017…R-020. |
| SD-06 | Styling: one `<style data-plugin="@local/dsh-files-tab">` injected through `ctx.effect`, using shipped theme tokens (e.g. `--dsw-alias-label-primary`, `--dsw-alias-label-secondary`, `--dsw-alias-bg-layer-2`, `--dsw-radius-sm`, `--dsw-alias-brand-primary`); view rules stay scoped under `.dsh-files-tab`, and the download controls use their own classes (`.dsh-files-download`, `.dsh-files-download--row`, `.dsh-files-download--preview`) because the preview-header control renders outside that root; no global element selectors and no reading other plugins' DOM/CSS. | Matches the proven local pattern and the shipped theme; avoids collisions, and keeps the header control styleable without a global rule. R-001, R-012, R-013, R-017, R-018. |
| SD-07 | Copy: `dsh-client-locale` namespace `filesTab` with `en` + `zh` and identical key sets for all component copy; the tab label stays the literal `Files` per DEC-002. | Satisfies DEC-002 literally while following the plugin guidance for visible text. R-002, R-005. |
| SD-08 | Verification split: rendered UI evidence on a disposable isolated `DSH_HOME` instance driven by Playwright; installer *mechanics* are proven by a round-trip on a **fresh isolated profile from the shipped web template** inside the disposable `$RUN/dsh-home` (never a copy of the live profile). Every `dsh` invocation (`--dump-config`, `plugin add`, `plugin remove`) uses `DSH_HOME="$RUN/dsh-home"` for that isolated profile; the live profile is only read with `sha256sum`, `ls`, `find`, and existence tests and is **never passed to a `dsh` command**, because `--dump-config` rewrites `<profile>/cordis.yml` with the shipped constant. The profile's pre-add baseline is recorded before the add; the dump's write of the same shipped constant is recorded and the pre-add file set is re-verified after the post-remove dump. | The live page cannot be authenticated by automation (ASM-006); the isolated instance exercises the same captured packages and the same shipped app. The isolated round-trip verifies the shipped installer's add/remove behavior (one composed row, manifest reversion, dump equality) and the live profile's non-mutation; it deliberately does **not** claim composition inside the live profile's local-bundle stack, whose relative `@local` links and bundle list are neither copied nor exercised. The live profile already installs the bundle from the delivered source checkout (a post-merge/user action recorded in `devlogs.md`); this run only *reads* that install, pins the link's target, and states the running-live-page claim as unproven in Appendix B. R-001, R-010. |
| SD-09 | Fixtures: byte-identical copies of seven real session logs (five INT-001 scenarios, one true subagent child, and FIX-5 with two presented PDFs) staged into the isolated home with a fixed v2 `workspace.json`; no writes to `~/.dsh/sessions`; expectations pinned by sha256, ids, and the exact expected row sets, and every declared file's bytes are pinned for the download checks. | Deterministic, offline, includes duplicate paths, cross-event ordering, a pre-window declaration, an empty session, a fork pair, a parent → subagent-child scope case, and relative-path PDFs whose bytes are compared end-to-end. R-003, R-004, R-005, R-008, R-009, R-019, R-020, R-024. |
| SD-10 | **Withdrawn in v2.** v1 used SD-10 to exclude "copy path" as an agent decision. DEC-006 as amended by H4 now decides the viewer-only row interaction (no menu, no native open, no reveal, no copy path), so no agent decision remains here. | Retained only for ID stability; no requirement depends on it. R-007. |
| SD-11 | Path identity for row collapse is the exact declared string; normalization happens only when building the preview address; display uses the declared string and its basename. The retained `(seq, index)` are ordering keys and declared row attributes, not a native-open request; `DEC-004`'s "for native open" purpose is superseded by H4/DEC-006 (§2.1). | Literal reading of DEC-004 ("one row per path"); no surprising merges of distinct spellings, and no stale authority phrase silently becomes behavior. R-004, R-006. |
| SD-12 | Row download composition: the control is a plain `<a>` **sibling** of the activation button inside the same `<li>`, always rendered (one per row) in one of two states — `ready` (`href` + `download` + `aria-label`) or `unresolved` (no `href`, `aria-disabled="true"`, `aria-label` = `Download <basename>`, `title` copy) — with no `onClick`, no `stopPropagation`, no portal, and no second target; the `<li>` uses `display:flex` with the button `flex:1 1 auto` and the anchor auto-width. | Gives R-017/R-022 the smallest possible structure: no nesting, no event-handler coupling, no hit-area ambiguity (a download can never trigger the preview or vice versa), and a uniform row shape the gates can count (exactly one button + exactly one anchor per row). The state split is decided once, in `downloadModel`, and the inert form is the whole failure surface. R-007, R-017, R-019, R-020, R-022, R-023. |
| SD-13 | Preview-header composition: one `sidebar.right.tab.document.actions` registration (`id: "download"`, `order: 10`, `locale: "filesTab"`, no `inject` face) rendering `PreviewDownloadAction`, which returns `null` for an absent/empty `absolutePath` and otherwise the same two-state anchor with class `dsh-files-download--preview`. | R-018's smallest shape: the owner prop is the only input, ordering after the shipped controls keeps the header readable, and the null branch matches the shipped slot's own "only once the Host path is known" guard. R-018, R-022. |
| SD-14 | Resolution and URL helpers are copied browser-safe code — `absolutePathFor` (§4.2 rules, including the trailing-separator strip stated there), `downloadName` (final non-empty path segment, trailing separators ignored), and a verbatim `fileMediaUrl` — with no `node:path`, no cross-plugin import, and no third outcome: each returns a value or `undefined`, and `downloadModel` maps `undefined` to the inert form. | Keeps R-012's copy-in rule and makes R-023's "no plugin-side error path" structural rather than a coding promise: there is no call that can throw, so no `try`/`catch` is needed and INS-001's two-boundary scope is untouched. R-012, R-019, R-020, R-023. |
| SD-15 | `cwd` reaches the view through a second injected hook source (`hooks.sessionList` = the shipped `ctx.sessions.list` store), consumed as `useSessionList((s) => s.byId[sessionId]?.cwd)`; the `preview` command keeps reading the snapshot at action time as before. | Makes R-020 reactive without adding state: a `cwd` that arrives after first paint re-renders the controls, and the cached inject face still holds no session data. A render-time `getSnapshot()` read would leave relative rows unresolved until an unrelated re-render. The reactive transition itself is covered only by the DOM-free model/component tests (T-U-18/T-U-19), not by a browser test (Appendix B.10). R-020. |
| SD-16 | Download verification: rendered proof is a Playwright `download` event per activation, saved under `$RUN/downloads/…` and compared by sha256 with the pinned file bytes, plus a page-level `fetch`/`XMLHttpRequest` probe that must contain no call whose URL path is `/api/file` (the shipped page's own unary RPC runs through `globalThis.fetch`, so a call count is not a property this feature can have; §10.1); route limits (`404`, `413`) are proven by explicit same-origin requests with the page cookie in `route-limits.json`, never by plugin code. | Proves the user-visible outcome (name + bytes) instead of asserting a URL string, keeps the no-HTTP property independent of the download mechanism, and discloses the route's bounds with real responses. R-019, R-021, R-023, R-024; ASM-013, `ASM-007@hai`. |

---

## 8. Escalations

**None.** Two earlier escalation candidates were answered by the human and
checkpointed, and INT-004 raises no new one.

- The round-1 `HUMAN_ESCALATION` (`F-1-01`, the H2/DEC-006 "copy path" conflict)
  was answered by the human: `H4` records the verbatim answer ("not necessarily
  open in default app … like open in sidebar in the dsh ui itself. nothing
  else."), the `row_actions` selection `Viewer only — no row menu`, and the
  `error_handling` selection `Keep narrow boundary catches`. `DEC-006` was
  amended in place and `INS-001` was added.
- The INT-004 download question (H5) was likewise resolved by the human, not by an
  agent: `H6` selected "Extend dsh_plugins/dsh-files-tab" and mechanism "A: anchor
  to shipped /api/file (Recommended)", and `H7` selected "Both row + preview
  header". Those selections *are* `DEC-011`, `DEC-012` and `DEC-013`; `ASM-008@hai`
  records the human-side reading that the amended `DEC-006` ("each row may
  additionally carry exactly one download control") is consistent with the earlier
  "nothing else" instruction. §2.1 carries the mapping.
- **H4's "nothing else" vs a second row control — considered, not escalated.** The
  authority file itself resolves this: `DEC-006` is the record the human's H4/H7
  answers amended, it now contains the explicit "exactly one download control"
  sentence with evidence `[H2, H4, H7]`, and `ASM-008@hai` states the reading. A
  spec-level escalation would ask the human to re-decide a decision the checkpoint
  already records. The residual risk is disclosed instead: if a reviewer or the
  human rejects that reading, the row control is dropped and only the
  preview-header control ships (`ASM-008@hai`'s "if false", `DEC-013`'s other
  half) — a one-line design reversal, not a rewrite.
- **The 20 MiB `api/file` cap — considered, not escalated.** The cap was disclosed
  in the approved proposal (`A2`: "recommended, 20 MiB cap") at the moment the
  human chose mechanism A, and the FIX-5 PDFs are 70 995 and 523 999 bytes — three
  orders of magnitude under it (Appendix A). `ASM-006@hai` records the general
  assumption and R-023(a) discloses the `413` residual. A future over-cap file is a
  human product decision (fallback mechanism) that this spec explicitly leaves
  out of scope; nothing in this milestone blocks on it.
- **`API/file` is an internal HTTP contract — considered, not escalated.** Like
  `ASM-003`'s view of `api/present.*` in v1, `api/file` is a shipped route rather
  than a published service; the human chose it explicitly (H6) and the only
  alternative mechanisms were rejected at selection time. `RES-015` confirms the
  route is mounted and behind the cookie fence. A future shipped change would
  break the download; the plugin cannot detect it (R-023) and the preview would
  keep working, so the failure is visible but bounded.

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

### UC-11 — Row download saves the presented file (FIX-1, INT-004)
**Setup:** FIX-1 (`docs/research/RESEARCH_deepseek_harness.md`, 110 268 bytes,
sha256 `9901f993…`), Files view open with one row.
**Steps:** read the row's controls → activate the download control (`Enter` on the
focused anchor, then a pointer click in a second pass) → wait for the Playwright
`download` event → save and hash.
**Expected:** the row has exactly one `<button>` (activation) and exactly one
`<a data-dsh-files-download="ready">` as its sibling, the anchor's `href` resolves
to `/api/file?path=%2Fhome%2Frohan%2F1_Projects%2Fdsh_ios_app%2Fdocs%2Fresearch%2FRESEARCH_deepseek_harness.md`,
its `download` attribute and the suggested filename are
`RESEARCH_deepseek_harness.md`, and the saved bytes have the pinned sha256. The row
set, order, coordinates, `data-dsh-files-backfill`, and the (closed) sidebar are
unchanged; no preview opens.
**Covers:** R-017, R-019, R-020, R-021, R-022.

### UC-12 — Preview-header download (FIX-1, INT-004)
**Setup:** FIX-1; the row's preview is open (`T-I-04`).
**Steps:** locate `[data-dsh-files-preview-download]` inside the preview header →
activate it → save and hash.
**Expected:** exactly one preview-header control exists for the previewed file,
state `ready`, with the same basename as the row control and the same pinned
bytes; the preview body, its tab, the sidebar selection, the Files rows, and the
backfill value are unchanged before/after.
**Covers:** R-018, R-019, R-022.

### UC-13 — Real PDF download with relative-path resolution (FIX-5, INT-004)
**Setup:** FIX-5 `session-dccf40c9-bcfb-4b0c-9169-ff7b55a5547a`, cwd
`/home/rohan/1_Projects`, one `deliverables/presented` at seq 418 carrying two
**relative** PDF paths (`w8_forms/W-8BEN_RohanAwhad.pdf` 70 995 bytes and
`w8_forms/Reasonable-Explanation-Checklist_RohanAwhad.pdf` 523 999 bytes, hashes in
§10.2).
**Steps:** open FIX-5 → Files → wait for a terminal backfill state → assert the two
rows (index 1 first) → download the `W-8BEN…pdf` row → open that row's preview
(shipped PDF body `[data-pdf-preview]`) → download from the preview header.
**Expected:** both row anchors are `ready`; each `href` query decodes to
`/home/rohan/1_Projects/w8_forms/<name>.pdf` (the relative path resolved against
the session cwd by §4.2); each download's suggested filename equals the PDF
basename; each saved byte sequence matches the pinned PDF sha256
(`f7a588ad…`/`b24601db…`); the shipped PDF body renders; no state change.
**Covers:** R-017, R-018, R-019, R-020, R-024.

### UC-14 — Unresolvable path renders the inert control (INT-004)
**Setup:** unit-level only: `downloadModel(base, undefined, 'docs/x.pdf')` (unknown
`cwd`) and a UNC path. The trailing-separator case is **not** unresolved — §4.2
rule 1 strips the separator, so `docs/` is `ready` with name `docs` (T-U-18).
**Steps:** render the row model and the row/preview components with those inputs,
then re-render the same rows with a `downloadOf` bound to the now-known `cwd`
(the late-`cwd` shape SD-15 describes).
**Expected:** the control is present, exactly one per row, in state `unresolved`
with no `href`, `aria-disabled="true"`, the `download.unavailable` title, the same
`Download <basename>` accessible name as the ready form, and no request when
activated; the row still opens its preview; the re-render with a known `cwd` flips
that row's control to `ready` (`href` + `download`) with no change to any other
row, to the order, or to the `data-dsh-files-*` values. Both steps are DOM-free and deterministic (T-U-18,
T-U-19): the live late-publish re-render inside a browser is **not**
automation-owned and is disclosed as a residual (Appendix B.10), so this use case
makes no unowned UI claim.
**Covers:** R-017, R-020, R-023.

### UC-15 — Route bounds are disclosed, not handled (INT-004)
**Setup:** the explicit same-origin probes of §6.9 (`context.request`), plus the UI
of UC-11/UC-13.
**Steps:** request `api/file?path=<missing>` (expect `404`); `HEAD` the sparse
`$RUN/oversize.pdf` (expect `413`); read `route-limits.json`.
**Expected:** both responses are what §3.3 item 13 documents; the plugin shows no
error UI, performs no retry, changes no state, and logs nothing — the residual is
the browser's response, and the control remains usable for a later attempt.
**Covers:** R-023.

### UC-16 — No request without a user gesture; no state change with one (INT-004)
**Setup:** FIX-1 and FIX-5 scenarios with the page-level `fetch`/XHR probe and the
network recorder attached.
**Steps:** load, open the session, open Files, open a preview, and activate rows
before any download; then perform the downloads; classify every `/api/file` request
by its decoded `path` query.
**Expected:** the `fetch`/XHR probe records no call whose pathname is `/api/file`
(shipped `api/present.host` fetch and gateway RPC traffic are recorded and allowed);
no `/api/file` request exists for any presented file before that file's download
activation; after an activation the browser's own request may appear and is
recorded/attributed; the download event plus saved bytes are the proof of transfer;
no `api/present.*` and no model-completion request appears (T-I-09/T-I-10
unchanged); every recorded request is attributable to either a shipped surface or a
user-activated download.
**Covers:** R-021, R-022.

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
  at least 20 passing tests, and exactly the 20 planned `T-U-*` top-level titles
  (reviewer `F-3-03`; 16 in v5, 20 since v6).
- `client.js` is loaded by each test from its source with a stubbed
  `window.__ModuleLoader__`, a stubbed `require` returning a minimal React stub,
  and the captured factory materialized to read `testing` (SD-05). The React stub
  is `{ createElement, Fragment, useState, useMemo, useEffect, useRef }`, where
  `createElement` returns a plain `{ type, props, children }` object; `FilesViewBody`
  and `PreviewDownloadAction` are materialized as element trees and walked without
  a browser (T-U-16, T-U-19, T-U-20), and the paging loop is driven through the
  injected `backfill` face with a deferred `loadOlder` counter plus an explicit
  cancel (T-U-17). The `document` stub additionally exposes
  `baseURI: 'http://127.0.0.1:9/'` (INT-004) because both download components read
  `document.baseURI` at render time (§3.3 item 17); `createDocumentStub({ baseURI })`
  keeps that value overridable per test. The recording `ctx` stub records both slot
  injections and both registrations (T-U-09, T-U-21) and provides
  `sessions.list.getSnapshot()` with `byId` rows the tests control. The existing
  `loadRegisteredFace` helper asserts one registration; it must be widened to
  accept (and return) the two registrations while keeping its per-session face
  lookup for the `conversation.view` entry — the second entry has no inject face
  (T-U-09).
- Integration tests: Playwright 1.62.1 from `<worktree_root>/.hai/node_modules`
  (no install), an isolated `DSH_HOME` under the run dir, the isolated profile
  described in §6.9, and a local `dsh web` instance on an OS-assigned port.
  No model/AI calls, no paid services, no writes to `~/.dsh/sessions`.
- Network recording: the UI runner records every request URL+method to
  `<run>/network.json`, and a page-level `fetch`/`XMLHttpRequest` probe installed
  **before the page's first script** (`page.addInitScript`) records every fetch/XHR
  call URL+method to `<run>/fetch-probe.json`. The probe records **every** call,
  not "the plugin's calls": the shipped page sends all unary RPC through
  `globalThis.fetch` (`dsh-client-connection/lib/client.js:1210`; the browser boot
  supplies no `__DSH_TRANSPORT__`), so a working page always records many calls and
  a call count is not a property this feature can have. The assertions are:
  (i) no `api/present.open` request at any point (T-I-10); (ii) T-I-09's
  model-completion endpoint check; (iii) INT-004 — **T-I-15a**: the probe contains
  **no call whose URL path is `/api/file`** (the plugin never calls fetch/XHR, and
  the browser's own download is a document navigation, not a probe-visible call),
  and `network.json` contains no `api/file` request whose **decoded `path` query**
  is a presented file (a row path resolved per §4.2) before that file's download
  activation. Three classes of expected traffic must be attributed by decoded
  `path`/URL rather than failed, and are recorded verbatim in
  `ui-checks.json`/`downloads/downloads.json`: the shipped delivery card's own
  `GET /api/present.host` on mount (§3.3 item 6, reviewer `F-2-06`); the chat
  view's markdown images, which resolve through `fileMediaUrl`
  (`dsh-client-ui-chat/lib/client.js:5149`) — FIX-1's two referenced PNGs are
  **absent on disk**, so their `api/file?path=/home/rohan/1_Projects/dsh_ios_app/providers-models-page.png`
  and `…/providers-custom-form.png` GETs answer `404`: expected shipped traffic,
  named individually and never blanket-ignored (reviewer `F-1-06`), while FIX-5's
  two PNGs exist and answer `200` (§10.2 note); and a download activation's own
  `api/file` document/download request, recorded as observed and never counted as
  plugin traffic. The failing case is an `api/file` request for a **presented file**
  with no download activation (T-I-15a). Never assert "the run made no requests at
  all" or "the probe recorded zero calls". The two path-scoped image `404`s are the
  **only** failure tolerance INT-004 adds; the already-delivered shipped
  `EXPECTED_FAILURES` (`/open-in-app/icon/cursor`, `/api/changes.summary`,
  `/favicon.ico`) and the generic aborted-request classes are unchanged and are not
  removed or widened (G-5).
- Live-profile evidence and isolated installer round-trip: the live profile
  `$HOME/.dsh/profiles/web` is **read only** (`sha256sum`, `ls`, `readlink -f`,
  `find`, existence tests); G-7 asserts its five installer-managed files (baseline
  at the start of G-7, re-taken immediately before the assertions) and its
  normalized `node_modules/@local` listing, and fails with exact file names if one
  of them changed inside that window (no tolerance); `ls -la` is evidence only; its
  existing `node_modules/@local/dsh-files-tab` link is recorded and must resolve to
  `<source_root>` before and after (the plugin is installed there post-merge, so
  the run proves it is not repointed rather than asserting its absence). **No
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
- All evidence under `<worktree_root>/logs/hai-build-loop/INT-004-download/<run>/`.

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
attributes and the row's `button`; INT-004's controls
`[data-dsh-files-download]` (inside a row) and `[data-dsh-files-preview-download]`
(inside the preview header, outside the view root); right sidebar
`[data-sidebar-right-session="<id>"]`, `[data-sidebar-right-open]`,
`[data-sidebar-right-tab]`; preview bodies `[data-document-preview]` /
`[data-document-markdown]` / `[data-image-preview]` / `[data-textpreview-failed]` /
`[data-textpreview-state="unsupported"]` and the shipped PDF body
`[data-pdf-preview]` (`dsh-client-ui-sidebar-documentpreview`). Assertions use
roles/names and these attributes, never hashed CSS-module class names. The runner's
readers must expose the new surface: `readFileState`/`readRows` additionally return,
per row, the download control's `data-dsh-files-download` state, `href`,
`download`, `aria-label` and whether it is the button's sibling; and the sidebar
reader returns the same fields for the single
`[data-dsh-files-preview-download]` in the preview header (plus its position
outside `[data-dsh-files-tab]`). The menu observer's per-row rule is the revised one
stated in T-I-05.

### 10.2 Fixture manifest (pinned; SD-09)

| Fixture | Session id (byte-identical copy) | Source under `~/.dsh/sessions` | sha256 | Bytes | cwd (workspace) | Turns / events | Role |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FIX-1 | `session-f027af7b-ffb0-44d2-bde6-b407af1893ad` | `--home-rohan-1_Projects-dsh_ios_app--/…` | `1887bf15b1e0bb1818cbfc1fa5175240d6d58263d415f08bd762c6a4eefd6ecc` | 963736 | `/home/rohan/1_Projects/dsh_ios_app` | 1 / 699 | happy path, collapse, preview, regression |
| FIX-2 | `session-d1225ddc-6cef-49da-a690-91539bb351fa` | `--home-rohan-1_Projects-lightwell--/session-d1225ddc-…` | `cfcbde61acd7a44e9b509e78d5672ddc7301a171272edd26fbe6f7c9c45bcbfe` | 2254590 | `/home/rohan/1_Projects/lightwell` | 26 / 1519 | backfill, deferral, cross-event ordering |
| FIX-3a | `session-157218c4-2366-40b3-8398-e6520e1df759` | `--home-rohan-1_Projects-lightwell--/session-157218c4-…` | `0981f54faf1df3435f36d1c52604b285e5ec3d3fec4749a50542eb9214230aad` | 437614 | `/home/rohan/1_Projects/lightwell` | 2 / 330 | fork base, same-event ordering |
| FIX-3b | `session-b072e824-afbf-49e3-b7cc-ddda6aa36924` | `--home-rohan-1_Projects-lightwell--/session-b072e824-…` | `725fdf120d743808bd18f2a3b7fde80dd231b56470d6dbdb9495788efb0f16c2` | 1405612 | `/home/rohan/1_Projects/lightwell` | 23 / 1123 | seeded fork of FIX-3a (`isSeeded: true`, `delegationDepth: 0`); parent of FIX-3c; must NOT contribute rows to FIX-3a |
| FIX-3c | `37f5a024-6fba-48a6-abab-82389aa1dae7` | `--home-rohan-1_Projects-lightwell--/37f5a024-…` | `472b9bc1e4a4578b3f8f56920979ea86daa5ed6302b5c7d64d030115db7628a8` | 216281 | `/home/rohan/1_Projects/lightwell` | 1 / 143 | true subagent child of FIX-3b (`origin: "subagent"`, `parentSession` = FIX-3b, `delegationDepth: 1`); its path must NOT appear in FIX-3b; staged to prove the exclusion is not due to a missing log |
| FIX-4 | `session-89eaa811-f448-480e-a221-7d78c7c00567` | `--home-rohan-1_Projects-lightwell--/session-89eaa811-…` | `cac31e5ec109ff7cfc6328abd3b0b2bc8fb03b71eeeb5bf7b552ed670780cbf8` | 49574 | `/home/rohan/1_Projects/lightwell` | 1 / 49 | empty state |
| FIX-5 (INT-004) | `session-dccf40c9-bcfb-4b0c-9169-ff7b55a5547a` | `--home-rohan-1_Projects--/session-dccf40c9-…` | `11f177c296f2d659078293e1f543c66a648a6321875e657fcac9f490e8a8771b` | 410178 | `/home/rohan/1_Projects` | 10 / 426 | real presented PDFs with **relative** paths — row download, preview-header download, relative→cwd resolution, PDF end-to-end |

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
| FIX-5 | `w8_forms/Reasonable-Explanation-Checklist_RohanAwhad.pdf` — seq 418, index 1, description "Fidelity Reasonable Written Explanation — option (5) SPT 92 days ticked, India treaty claimed, name filled"; then `w8_forms/W-8BEN_RohanAwhad.pdf` — seq 418, index 0, description "IRS W-8BEN (Rev. Oct 2021) prefilled for your Fidelity account — needs SSN/PAN/DOB + signature by hand" (one event, two files; newest-first by `(seq, index)` puts index 1 first) |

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
| FIX-5 | `Fidelity recurring investment failed notice` |

Referenced files (ASM-007) split into a **three-file mandatory set** and a
**transcript-referenced, expected-absent set**. The mandatory set is the oracle for
every byte assertion in this spec; the five `/tmp` paths are only row-list entries of
the FIX-2/FIX-3 transcripts — their bytes are never opened or downloaded — so they
are recorded for evidence and are never a precondition.

Mandatory referenced files (`REFERENCED_FILES`; existence + sha256 + bytes asserted;
a missing or drifted member exits non-zero with `fixture-missing`/`fixture-changed`
before any check runs):

| Path | sha256 | Bytes |
| --- | --- | --- |
| `/home/rohan/1_Projects/dsh_ios_app/docs/research/RESEARCH_deepseek_harness.md` | `9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0` | 110268 |
| `/home/rohan/1_Projects/w8_forms/W-8BEN_RohanAwhad.pdf` (FIX-5) | `f7a588ad2f5d4147c8f0be7e7089e79082f28be06968c57aca5528065bd92f38` | 70995 |
| `/home/rohan/1_Projects/w8_forms/Reasonable-Explanation-Checklist_RohanAwhad.pdf` (FIX-5) | `b24601db83f1013d55068793ced7aa70070df031933d9b636e3bd17e7083ac6a` | 523999 |

Transcript-referenced, expected absent on this host (`TRANSCRIPT_REFERENCED_FILES`;
pinned hashes last verified 2026-10-22 in the INT-001 run — recorded, never a
precondition):

| Path | sha256 (last verified) | Bytes |
| --- | --- | --- |
| `/tmp/term_evidence.png` | `7cbcc3de7b119d427ed540c5aedd7a8db15b6a3e8d872a94d28dd088a3e939a1` | 286642 |
| `/tmp/slack_preview.png` | `18cee3da6906077fc2870493035f027a70c6ac40eb3c489be2e6b0c90d626fa7` | 194955 |
| `/tmp/lw/ef-bakeoff-waterfall.html` | `53b9e536e4ba027b83fe56ba38d1932fc8f5437c6f99cd72ddf3d4a80e1ba739` | 32069 |
| `/tmp/lw/shiv_sheet.xlsx` | `83ad47c39adff876911f05f6451d2de3ac2ab049b02587d02ed6e2c7d459372f` | 71801 |
| `/tmp/lw/two-sink-decomposition.md` | `dfeca64249dcc0b5a81be3ac925ea75408978832b0d83cc3ae48e1a548b9c043` | 9548 |

Neither set changes a requirement, a fixture id, an expected row, or a download
oracle: the five transcript-referenced paths stay in the FIX-2/FIX-3 row oracles
above exactly as pinned, and only their *bytes* are out of scope.

The FIX-5 PDFs are the download oracles for T-I-14: they are the *same bytes* the
row's relative declared path resolves to, both are real `PDF document, version 1.7`
files, and both are far under the shipped 20 MiB cap (70 995 and 523 999 bytes;
`ASM-006@hai`). The provisioner records their existence + sha256 + size, and the UI
runner compares the saved download byte-for-byte against the same pins. Together with
the FIX-1 markdown they are the complete mandatory set (three files); a missing or
drifted member of it aborts the run, whereas each of the five transcript-referenced
`/tmp` paths is only recorded (`exists`, sha256 when present, bytes) and never fails
anything, present or absent.

`integration/lib/manifest.mjs` carries the new fixture record
(`id: 'FIX-5'`, `sessionId`, `projectKey: '--home-rohan-1_Projects--'`, `sha256`,
`bytes`, `cwd: '/home/rohan/1_Projects'`, `title`, `workspaceListed: true`,
`workspaceTitle: '1_Projects'`), its `EXPECTED_ROWS['FIX-5']` entry, the two PDFs in
`REFERENCED_FILES` (so that export is exactly the three mandatory files above), the
five `/tmp` paths moved into a new `TRANSCRIPT_REFERENCED_FILES` export with the same
`{ path, sha256, bytes }` shape and no existence requirement, the third workspace in
`WORKSPACE_DOC`, the three new
`COPY` keys, the new `SCREENSHOTS` entries and FIX-5 in `UI_FIXTURES`. The UI runner's
workspace-title fallback must read that `workspaceTitle` field instead of the
current hard-coded two-name ternary, so a third workspace cannot silently break the
sidebar-click fallback. Correspondingly, `integration/provision-fixture.mjs` must keep
`verifyReferencedFiles()` failing loudly (`fixture-missing`/`fixture-changed`) on
`REFERENCED_FILES` — exactly three entries — and must additionally record every
`TRANSCRIPT_REFERENCED_FILES` entry verbatim in `provision.json` as
`transcriptReferencedFiles` (`{ path, exists, sha256, bytes, matchesPin }`, `sha256`/
`bytes`/`matchesPin` only when the file exists) without failing on any of its
outcomes.

**FIX-5 is a live session (disclosed).** Its log was last written
2026-11-03T14:50 local and it is not frozen by the checkpoint. The provisioner
therefore treats a hash mismatch or a missing PDF as a **loud precondition
failure** — `provision.json` records `status: "fail"` with
`fixture: "FIX-5"`, `expected`/`observed` sha256, and the reason
(`fixture-changed` / `fixture-missing`), and the run stops before any check
(`ASM-012`). It never skips the PDF checks silently and never substitutes another
session on its own. If the human's session is continued before the run, the
expected repair is a spec re-pin of FIX-5's hash and the two PDF hashes — the
alternative candidate found by the readiness scan
(`session-ca818ebd-f491-4a7b-af0e-98fdf434a6a1`, `--home-rohan-~007E--`, cwd
`/home/rohan/~`, two presented PDFs with **absolute** paths, log sha256
`dec1143f6114c6cf484ae05bf2ad4b35e576abb73c571f5185f25afebb6a08a8`) is recorded
here only as an option; it is not pinned by this spec and its own files were not
hash-verified.

**Fixture transcripts contain markdown image references (INT-004 note).** FIX-1's
transcript carries `![…](providers-models-page.png)` and
`![…](providers-custom-form.png)` in **tool-call/result payloads** — the
`tool/ptc-dispatch` and `tool/result` events at seq 273/274 (bash output) and seq
373/374 (a `read` result) — not in assistant prose (relative, resolved against its
cwd `/home/rohan/1_Projects/dsh_ios_app`; those two files do **not** exist on disk),
and FIX-5's messages include `![W-8BEN prefilled](w8_forms/preview/w8ben_full.png)` and
`![Reasonable explanation prefilled](w8_forms/preview/reasonable_explanation_full.png)`
(relative, resolved against `/home/rohan/1_Projects`; both files exist, 734735 and
384548 bytes). The shipped chat resolves such images through `fileMediaUrl`, so
`api/file?path=<image>` GETs are **expected shipped page traffic** while Chat is
mounted. This is exactly why T-I-15a classifies `api/file` requests by their `path`
query instead of asserting a count: the failing case is a request for a *presented
file* with no download activation, not the shipped chat's image loads. The
provisioner records the transcript image references it found (path + whether the
file exists) in `provision.json` so the attribution is evidence, not an assumption.
Concretely for G-5: FIX-1's four references resolve to
`/home/rohan/1_Projects/dsh_ios_app/providers-models-page.png` and
`/home/rohan/1_Projects/dsh_ios_app/providers-custom-form.png`; both files are
absent, so their `api/file` GETs answer `404`. `ui-checks.mjs` classifies exactly
those two decoded paths as **expected failed requests** (recorded verbatim in
`ui-checks.json` with URL, decoded path, status and attribution), and every failed
request outside the harness's already-delivered shipped tolerances
(`integration/ui-checks.mjs` `EXPECTED_FAILURES` and the aborted-request classes)
remains a gate failure — the INT-004 addition is scoped to those two decoded paths,
not a blanket `404`/image ignore (reviewer `F-1-06`; the full tolerated set is in
G-5).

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
<home>/sessions/--home-rohan-1_Projects--/session-dccf40c9-.../session.v4.jsonl.zstd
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
      "2a1c8d2f-6b3e-4f40-8c7b-1d2e3f405162",
      "3b2d9e30-7c4f-4151-9d8c-2e3f40516273"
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
      },
      "3b2d9e30-7c4f-4151-9d8c-2e3f40516273": {
        "path": "/home/rohan/1_Projects",
        "title": "1_Projects",
        "sessionIds": ["session-dccf40c9-bcfb-4b0c-9169-ff7b55a5547a"],
        "createdAt": "2026-11-03T00:00:00.000Z",
        "updatedAt": "2026-11-03T00:00:00.000Z"
      }
    }
  }
}
```

FIX-5 is listed in a third workspace whose `path` is its own cwd
(`/home/rohan/1_Projects`), because the download resolution needs the session's
`cwd` to be the directory the relative PDF paths resolve against. The provisioner
adds an `oversize.pdf` sparse file (`20971521` bytes) under `$RUN` — **inside the
worktree** — solely for the shipped route's `413` probe (§6.9); it is run evidence,
never a fixture and never committed.

FIX-3c is staged on disk with its pinned hash but is **not** listed in
`tables.workspaces[…].sessionIds`: the shipped sidebar hides `origin: "subagent"`
sessions, so listing it would add no openable row, and the exclusion proof does not
depend on it. The provisioner validates this document against the shipped
`workspaceDomainState`/`workspaceRecord` shape (unit name/version, global keys,
record fields, ISO timestamps, session ids) and asserts runtime discovery (each of
the **six** listed fixture sessions appears and opens; the pinned document lists
FIX-1, FIX-2, FIX-3a, FIX-3b, FIX-4 and FIX-5) rather than trusting the file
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
| T-U-09 | Registration contract (amended in v6): stubbed `ctx` records **exactly two** registrations and two slot injections — (a) `conversation.view` with `id 'files'`, `order 5`, `label 'Files'`, `locale 'filesTab'`, component `FilesView`, and a per-session inject face whose keys are exactly `backfill`, `hooks`, `preview` (no `loadHost`, no `openNative`), whose `hooks` keys are exactly `eventWindow`, `sessionList`, and whose `preview` calls `openResource` with the session address; (b) `sidebar.right.tab.document.actions` with `id 'download'`, `order 10`, `locale 'filesTab'`, component `PreviewDownloadAction`, no `inject` face, no `children`, no `store`; the injected slot names are exactly `['conversation.view', 'sidebar.right.tab.document.actions']`; disposers registered for style/locale and both entries can be disposed | R-001, R-002, R-007, R-011, R-018 |
| T-U-10 | Module identity: the captured loader id is `@local/dsh-files-tab`; the factory returns `inject` containing `slots`, `sessions`, `sidebarRight`, `locale` | R-001, R-011 |
| T-U-11 | Scaffold (amended in v6): `package.json` fields (R-010) **including `dsh.client.inject` exactly `['@deepseek-ai/dsh-client-ui-conversation', '@deepseek-ai/dsh-api-session-controller', '@deepseek-ai/dsh-client-ui-sidebar-right', '@deepseek-ai/dsh-client-locale', '@deepseek-ai/dsh-client-ui-sidebar-documentpreview']`** (order pinned, no duplicates, five entries), `package.json.workspaces === undefined` and no workspace glob/entry naming `.hai`, inert `index.js`, patch inserts exactly one row, `client.js` requires only `react`, `client.js` has no ESM `import`/`export`, no `.hai` references, no `api/present` strings, no app route builder, **and — INT-004 — the only route string is the relative `api/file?path=` specifier (no `/api/` literal, no other `api/` path)** | R-010, R-011, R-012, R-014, R-019, R-021 |
| T-U-12 | Read-only static scan (extended in v6): `client.js` contains no `localStorage`/`sessionStorage`/`indexedDB`/`document.cookie` writes and no `fetch(`/`XMLHttpRequest`/`sendBeacon`/`new WebSocket`/`EventSource` (the plugin performs no HTTP and no prefetch; R-021) | R-013, R-021 |
| T-U-13 | Failure boundaries (INS-001): `attemptPreview(throwingOpen, address)` → `'error'` and one `console.error`; `attemptPreview(okOpen, address)` → `'ok'`; `rowModels(rows, failedPath, downloadOf)` (call site amended in v6: the third argument is required since v6, so the test passes a deterministic `downloadOf`, e.g. `(row) => ({ state: 'unresolved' })`) returns every row in unchanged order with `status:'error'` only on the failed path and `download` equal to `downloadOf(row)` for every row and `empty` unchanged; `attemptPage(throwingLoadOlder)` → `'error'` and `nextBackfill` maps it to `incomplete`; the loaded source contains exactly two `catch` clauses (`/\bcatch\s*[({]/g`) — the two authorized boundaries, no other handler | R-015a, R-015b, INS-001, UC-05 |
| T-U-14 | Scope fold: folding FIX-3c's pinned `deliverables/presented` events yields exactly one row for `/tmp/lw/two-sink-decomposition.md` at `(136,0)`; folding FIX-3b's pinned events yields exactly its seven rows and never the child path; a fold over one session's events can never include another session's declarations | R-009, UC-06 |
| T-U-15 | Once-per-activation guard (F-2-04, F-3-04): `startBackfill` returns `wait` for every `(openState, hasMore)` input once `started` is true; a harness owns a `StartedRef` and a `cancelRef` and emulates the wrapper's decision effect — on each of three window/snapshot republications while the first `loadOlder` promise is unresolved it re-evaluates `startBackfill({ openState, hasMore, started: ref.current })` and calls `backfill({ started: ref, onState })` only on a `page` decision — then asserts exactly one `backfill` loop, exactly one `loadOlder` call, no duplicate page request, that the mount-scoped cancel was not invoked by the republications, and that the status never flips `running` → `incomplete` spuriously (only a real page error or no progress may set it) | R-008, R-015b, UC-04, UC-10 |
| T-U-16 | Rendered failure surface (DOM-free component test, F-2-05; signature note in v6): `attemptPreview(throwingOpen, address)` logs exactly one console error; `FilesViewBody` materialized through the React stub from `rowModels(rows, failedPath, downloadOf)` (the third argument is required since v6; the test passes a deterministic `downloadOf`) (a) keeps the same row set and order with the same `data-dsh-files-path`/`-seq`/`-index` values, (b) emits `[data-dsh-files-status="error"]` on exactly the failed row, (c) emits `[data-dsh-files-backfill-label]` for `running` and `incomplete`, omits it for `complete`, and keeps `[data-dsh-files-backfill]` equal to the state | R-008, R-015a, R-015b, UC-05 |
| T-U-17 | Unmount during paging (DOM-free, F-2-11, F-3-04): with a stubbed binding (`loadOlder` counter returning a deferred promise), a window, and a `StartedRef`, call `backfill({ started: ref, onState })` once (as the wrapper's decision effect does), let it start paging, invoke the returned cancel from the mount-scoped cleanup (effect B / unmount, not from a snapshot change), then resolve the deferred page — assert no further `loadOlder` call and no `onState` callback after cancel; a fresh activation afterwards (new ref, new `backfill` call) starts a new loop and completes normally (one page, `complete`) | R-008, UC-10 |
| T-U-18 | Download URL/name/resolution matrix (INT-004, DOM-free, pure): `absolutePathFor` — relative path + `cwd` → joined; `./`-prefixed relative; absolute inside `cwd` → unchanged; absolute outside `cwd` → unchanged; Windows drive path → unchanged; backslash relative → `/`-joined; `cwd === '/'` → `/p`; `cwd` undefined/`''` + relative → `undefined`; UNC → `//host/share/…`; the trailing-separator policy of §4.2 rule 1 — `docs/` and `docs\` both → `<cwd>/docs`, a trailing separator on an absolute path (`/a/b/docs/`) → `/a/b/docs`, and a string that normalizes to empty (`'/'`, `'./'`, `'///'`) → `undefined`. `downloadName` — `.pdf`, extensionless name, trailing `/` → `docs`, trailing `\` → `docs`, Windows path, separator-free. `fileMediaUrl('http://127.0.0.1:9/?token=t', abs)` → exactly `http://127.0.0.1:9/api/file?path=<encodeURIComponent(abs)>` — the query value is full `encodeURIComponent` output (`/` → `%2F`, `:` → `%3A`, space → `%20`; e.g. `%2Fa%2Fb%20c.pdf` for `/a/b c.pdf`), which is *not* the address helper's keep-`:`-literal rule; `undefined` for a relative path, a UNC path, a control character, and a base that is neither `http(s)` nor `dsh-app://app/` (e.g. `ftp://x/`; the verbatim helper accepts `dsh-app://app/`). `downloadModel` — the §4.2 example table row by row (its trailing-separator row is `ready` with name `docs`), including the two `unresolved` rows | R-019, R-020, R-023, UC-11, UC-13, UC-14 |
| T-U-19 | Row DOM (INT-004, DOM-free component test): `rowModels(rows, failedPath, downloadOf)` materialized through `FilesViewBody` with a mixed model (ready row, unresolved row) yields, per row, **exactly one** `button` and **exactly one** `a[data-dsh-files-download]`; the anchor is a **sibling** of the button inside the same `<li>` (not a descendant of the button and the button not its descendant); no other interactive element in the row; ready anchors carry `href`, `download` (basename) and `aria-label` = `Download <basename>`, and have no `onClick`/handler props; the unresolved anchor has no `href`, no `download`, `aria-disabled="true"`, the `download.unavailable` title **and the same `aria-label` = `Download <basename>`** (the name does not change with the state); re-materializing the same `rows`/`failedPath` with a `downloadOf` bound to a `cwd` that becomes known (the late-`cwd` case of UC-14) flips only that row's control from `unresolved` to `ready` — new `href`/`download`/unchanged name — with the row count, order and every `data-dsh-files-*` value identical, so the reactive re-render is proven DOM-free (§7.2 SD-15, Appendix B.10); row count, order and `data-dsh-files-*` values are unchanged from the model; there is no `[data-dsh-files-menu]`/`[data-dsh-files-action]`/`[role="menu"]`/`[role="menuitem"]` anywhere in the tree | R-017, R-019, R-020, R-022, UC-11, UC-14 |
| T-U-20 | Preview-header control (INT-004, DOM-free component test): `testing.PreviewDownloadAction` materialized with a document stub `baseURI` and `{ absolutePath: '/a/b/x.pdf', t }` emits exactly one `a[data-dsh-files-preview-download="ready"]` with `href` = the `api/file` URL for that absolute path, `download="x.pdf"`, `aria-label="Download x.pdf"`, visible `download.text` copy, and no handler props; with a UNC `absolutePath` it emits the unresolved form (no `href`, `aria-disabled`, `aria-label="Download <basename>"`, `download.unavailable` title); with `absolutePath: undefined`/`''` it emits `null`; it never emits a second control | R-018, R-019, R-020, UC-12, UC-14 |
| T-U-21 | Manifest + registration wiring (INT-004): the recorded slot registrations are exactly two and their `name` values are exactly the two slots (no third entry anywhere); the manifest inject list contains the document-preview row exactly once and every entry names a shipped client row; the recorded `ctx` shows no registration into `sidebar.right.tab.document.unpreviewable` or `sidebar.right.tab.files.actions`; `dsh.client.external` is absent and no cross-plugin `require` appears | R-001, R-010, R-018, R-021 |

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
Amended in v6: **T-U-09** (now two registrations, two slot injections, the second
inject face's key set, and the second hooks source), **T-U-11** (five-entry inject
list and the single allowed `api/file` route string), **T-U-12** (no beacon /
WebSocket / EventSource either). Added in v6: **T-U-18** (download helper matrix),
**T-U-19** (row DOM), **T-U-20** (preview-header DOM), **T-U-21** (manifest +
registration wiring). Amended within the unreleased v6 (round-1 review, before
acceptance): **T-U-13** (its `rowModels` call site gains the required third
`downloadOf` argument; assertions unchanged), **T-U-18** (the trailing-separator
policy of §4.2 rule 1 is pinned and the §4.2 table row is `ready` with name
`docs`), **T-U-19** (the unresolved control's accessible name and the deterministic
late-`cwd` `unresolved` → `ready` re-model are asserted), **T-U-20** (the unresolved
preview control's accessible name). No ID was removed or renumbered; the planned
set is exactly T-U-01…T-U-05 and T-U-07…T-U-21 (20 tests).

### 10.4 Integration tests (isolated instance, Playwright)

| ID | Assertion | Covers |
| --- | --- | --- |
| T-I-01 | Provisioning: isolated home created; profile composed from the default `web` template; `dsh plugin add` links the worktree bundle; `--dump-config` contains the `files-tab` row and `@local/dsh-files-tab`; server boots; token URL parsed; fixture hashes (**seven** logs) and hashes of the **three** mandatory referenced files (the FIX-1 markdown and the two FIX-5 PDFs) recorded, with the five transcript-referenced `/tmp` paths recorded verbatim in `transcriptReferencedFiles` (`exists`, plus sha256/bytes when present; expected absent at v6 time) and never treated as a precondition; the `$RUN/oversize.pdf` probe file created (`20971521` bytes); `workspace.json` validates against the pinned v2 shape and every listed fixture opens. A FIX-5 hash/file mismatch, or a missing/drifted member of the three-file mandatory set, fails here loudly with `fixture-changed`/`fixture-missing` and expected/observed hashes (ASM-007, ASM-012) — it is never skipped; an absent transcript-referenced `/tmp` path is recorded and fails nothing | R-010, R-011, ASM-007, ASM-012 |
| T-I-02 | FIX-1: tab strip order `Chat`, `Files`, `Trajectory`; `style[data-plugin="@local/dsh-files-tab"]` present (module executed); Files click mounts `[data-dsh-files-tab]`; no page errors | R-001, R-002, R-011, UC-01, UC-08 |
| T-I-03 | FIX-1 rows: exactly one row, `data-dsh-files-path="docs/research/RESEARCH_deepseek_harness.md"`, seq 689, index 1, basename text, latest description text visible | R-003, R-004, R-016, UC-01, UC-03 |
| T-I-04 | FIX-1 preview: clicking the row opens/expands the right sidebar for the same session (`[data-sidebar-right-session]`, `[data-sidebar-right-open]`), a tab titled with the basename exists, and the markdown preview body renders (heading text present); the row set and order are unchanged afterwards | R-006, UC-01 |
| T-I-05 | FIX-1 row DOM and activation paths (amended in v6): each row contains **exactly one** `button` (activation) and **exactly one** `a[data-dsh-files-download]`, as **siblings** with no nested interactive element, and no other interactive descendant; a mouse click on the row's button opens the viewer; focusing the button and pressing `Enter` opens it again; pressing `Space` does the same; each activation leaves exactly one row and the same order; the download controls are unchanged (`ready`, same `href`) across those activations; no `[data-dsh-files-menu]`, `[data-dsh-files-action]`, `[role="menu"]`, or `[role="menuitem"]` exists anywhere in the view (the runtime observer enforces the same row shape continuously: for each row exactly one `button`, exactly one `a[data-dsh-files-download]`, no other `button`/`a`/`input`/`select`/`textarea`/`[role="menuitem"]`, and neither the anchor inside the button nor the button inside the anchor) | R-007, R-017, R-022, UC-05, UC-11 |
| T-I-06 | FIX-2 backfill (click path): a MutationObserver installed before the click records the first paint with the seq-863 row absent, `data-dsh-files-backfill="running"`, and `[data-dsh-files-backfill-label]` present; it transitions to `complete`, at which point the label element is absent; the final list is exactly two rows in the order `term_evidence.png` (902) then `slack_preview.png` (863); `complete` is never observed while the seq-863 row is absent; no chat scrolling | R-008, R-015b, R-003, R-004, UC-04 |
| T-I-07 | FIX-3 scope, two parts: (a) FIX-3a after a terminal backfill state → exactly two rows — `shiv_sheet.xlsx` with `data-dsh-files-seq="323"`/`data-dsh-files-index="1"` then `ef-bakeoff-waterfall.html` with `323`/`0`; none of the five FIX-3b-only paths. (b) FIX-3b after a terminal backfill state → exactly its seven rows in the pinned order with the pinned coordinates 896/0, 862/0, 794/0, 696/1, 360/0, 321/1, 321/0; `/tmp/lw/two-sink-decomposition.md` absent even though FIX-3c's log is staged (hash verified) | R-004, R-009, UC-06 |
| T-I-08 | FIX-4 empty: tab present, `[data-dsh-files-empty]` visible with copy, zero rows, no error, `data-dsh-files-backfill="complete"` only once the session is open; Chat → Files → Trajectory switching works; returning to Files shows the same state | R-005, R-008, UC-02, UC-08 |
| T-I-09 | No live model activity: the staged fixture copies are byte-identical before/after (sha256), and the recorded network log contains no request whose path ends in a model-completion endpoint (`/chat/completions`, `/completions`, `/responses`, `/messages`, or `/generateContent`); the full request log is recorded, so the assertion is a scoped endpoint check, not a substring heuristic | R-013, INT-001 |
| T-I-10 | Viewer-only negative surface (amended in v6): during the whole FIX-1 run the network log contains no `api/present.open` request; the shipped delivery card's `GET /api/present.host` (if recorded) is attributed to the shipped card and listed as expected (§3.3 item 6) — the plugin itself issues no request of its own (the page-level `fetch`/XHR probe contains no call whose URL path is `/api/file` and no call attributable to the plugin; the shipped page's own RPC traffic is expected and classified by §10.1, never counted as plugin traffic); no menu/action element exists at any point within `[data-dsh-files-tab]`; activating a row twice re-opens the same preview and never changes the row set; the row's *activation* accessible name contains the basename and the description, and the row's download control's accessible name is `Download <basename>`; activating the download control does not open or change the preview, and activating the row does not trigger a download | R-007, R-013, R-017, R-021, R-022, UC-05, UC-16 |
| T-I-11 | Mount-while-loading deferral (F-1-02 regression): with the session selection and the `dsh.conversation.<FIX-2>` view preference preselected, the page mounts the Files view while the session is still opening; the recorded `data-dsh-files-backfill` transition sequence starts at `running` with `[data-dsh-files-backfill-label]` present and never shows `complete` while the seq-863 row is absent; the final state is `complete` with both pinned rows and the label absent | R-008, R-015b, UC-04, UC-10 |
| T-I-12 | FIX-1 row download (INT-004): the single row's `a[data-dsh-files-download]` is `ready` with the `api/file` href for `/home/rohan/1_Projects/dsh_ios_app/docs/research/RESEARCH_deepseek_harness.md`; activating it (keyboard `Enter`, then pointer click in a second pass) fires a Playwright `download` whose `suggestedFilename()` is `RESEARCH_deepseek_harness.md`; the saved bytes hash to `9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0` (110268 bytes); the row set/order/coordinates, `data-dsh-files-backfill`, and the sidebar state are unchanged; no preview opens and no page error occurs; both passes are recorded in `downloads/downloads.json` | R-017, R-019, R-020, R-021, R-022, UC-11 |
| T-I-13 | FIX-1 preview-header download (INT-004): after opening the row's preview (T-I-04) the runner waits (bounded timeout) for the preview-header control, then asserts the header contains exactly one `[data-dsh-files-preview-download]`, state `ready`, `download="RESEARCH_deepseek_harness.md"`, and its `href` query decodes to the same absolute path as the row control; activating it fires a `download` with that filename and the same pinned sha256; the preview body (markdown heading), its tab title, the sidebar session binding, the Files rows, and the backfill value are unchanged before/after | R-018, R-019, R-022, UC-12 |
| T-I-14 | FIX-5 real-PDF download with relative→cwd resolution (INT-004, ASM-012): after opening FIX-5 and the Files view, the two rows are exactly `w8_forms/Reasonable-Explanation-Checklist_RohanAwhad.pdf` (seq 418, index 1) then `w8_forms/W-8BEN_RohanAwhad.pdf` (seq 418, index 0), both controls `ready`; each `href` query decodes to `/home/rohan/1_Projects/w8_forms/<basename>` (the relative path resolved against the session cwd, §4.2); the row download of `W-8BEN_RohanAwhad.pdf` yields `suggestedFilename() === 'W-8BEN_RohanAwhad.pdf'` and sha256 `f7a588ad2f5d4147c8f0be7e7089e79082f28be06968c57aca5528065bd92f38` (70995 bytes); opening that row's preview renders the shipped PDF body (`[data-pdf-preview]`) and one `ready` `[data-dsh-files-preview-download]`, whose download yields the same filename and sha256; the checklist row's control also resolves to its own absolute path (`b24601db83f1013d55068793ced7aa70070df031933d9b636e3bd17e7083ac6a`, 523999 bytes) and its bytes are compared the same way; no state changes; a FIX-5 precondition failure aborts the run in T-I-01 instead of reaching this check | R-017, R-018, R-019, R-020, R-024, UC-13 |
| T-I-15 | No-request and route-bound evidence (INT-004), two named sub-checks. **(a) T-I-15a** — the page-level `fetch`/`XMLHttpRequest` probe (installed before page scripts; it records every call, §10.1) contains **no call whose URL path is `/api/file`** in either scenario, and `network.json` contains no `api/file` request whose decoded `path` query is a **presented file** (a row path resolved per §4.2) before that file's download activation; expected shipped `api/file` traffic — the chat's markdown images (FIX-1's two absent PNGs therefore `404`, named individually) and each download activation's own document/download request — is classified by decoded `path`, attributed, and recorded verbatim in `downloads/downloads.json`/`ui-checks.json`, never blanket-ignored and never counted as plugin traffic; every download activation's observed requests are recorded. **(b) T-I-15b** — two explicit same-origin probes with the page cookie — `GET api/file?path=<missing>` → `404`, `HEAD api/file?path=<run>/oversize.pdf` → `413` — are recorded in `route-limits.json`, and no plugin-visible error UI, retry, or state change follows the failed cases; the Files rows and preview are unchanged after both probes | R-021, R-022, R-023, UC-15, UC-16 |

Replaced in v2: **T-I-05** (menu/native actions), **T-I-10** (host metadata route),
**T-I-11** (native route failures) — their subject matter is withdrawn by the
amended DEC-006; the IDs now carry the viewer-only and deferral checks.
Amended in v6: **T-I-01** (seven fixture logs, three mandatory referenced files plus
five transcript-referenced expected-absent paths, the oversize probe file, the FIX-5
loud precondition), **T-I-05** (exactly one download anchor
beside exactly one activation button per row), **T-I-10** (download controls add no
request and cannot trigger activation). Added in v6: **T-I-12** (row download in
FIX-1), **T-I-13** (preview-header download in FIX-1), **T-I-14** (real PDFs in
FIX-5 with relative-path resolution), **T-I-15** (its two named sub-checks:
**T-I-15a** no `api/file` request for a presented file without a gesture, with the
expected chat-image traffic classified by decoded path, and **T-I-15b** the shipped
route's `404`/`413` bounds). Integration ids remain T-I-01…T-I-15.

### 10.5 Static/process gates

| ID | Check |
| --- | --- |
| T-S-01 | `node --check client.js` and `node --check index.js` pass |
| T-S-02 | `package.json` contract check (name/private/type/exports/`dsh` fields, the five-entry `dsh.client.inject` list including the document-preview row, plus `workspaces === undefined` and no `.hai` reference) |
| T-S-03 | `client.js` requires only `react`; no ESM syntax; `window.__ModuleLoader__.load` present; no cross-plugin import strings; no `api/present` string; no `fetch(`/`XMLHttpRequest`/`sendBeacon`/`WebSocket`/`EventSource`; the only route string is the literal relative `api/file?path=` construction (no `/api/` literal, no other `api/` path); the download DOM attributes are present (`data-dsh-files-download`, `data-dsh-files-preview-download`) and the menu selectors are absent |
| T-S-04 | `.hai/state.yaml` hash equals `a1b0f0c2…` before and after the run; no other `.hai` path is dirty; the validator reports the exact INT-004 counts in the header (`4 intents, 13 decisions, 2 instructions, 15 research, 8 assumptions, 6 observations, 0 unapproved actions, 10 evidence, 0 open questions`) |
| T-S-05 | Live-profile evidence plus isolated installer round-trip: the live profile is only read (`sha256sum` of the five installer-managed files — baseline at G-7's start, re-taken immediately before G-7's assertions and required identical, with any drift inside that window failing the gate and naming the exact file — plus a normalized `node_modules/@local` listing required identical; `ls -la` is recorded as evidence only; no `dsh` command receives `DSH_HOME=$HOME/.dsh`); the live profile already installs this bundle from the source checkout, so its `node_modules/@local/dsh-files-tab` link is recorded with `readlink -f` and must resolve to `<source_root>` before and after (never to the worktree); in a fresh `files-tab-installer` profile created from the shipped web template inside the disposable `$RUN/dsh-home`, `dsh plugin add` creates the bundle link and exactly one composed row relative to the recorded baseline dump, `remove` reverts `dsh.profile.bundles` and the dependency, the pre-add file set is restored byte-for-byte (only `package.json` may be restored from the pre-add snapshot with its `diff -u` recorded; the installer-created `pnpm-lock.yaml` is removed because the shipped template has none), the dead `node_modules/@local/dsh-files-tab` link that the shipped `remove` leaves behind is pruned and verified absent, the post-remove `--dump-config` output is byte-identical to the baseline dump, and the residue is only pnpm bookkeeping plus `.plugin-manager/logs/operation-*`. It does not claim composition inside the live profile's own local-bundle stack (ASM-011, SD-08) |
| T-S-06 | Gate instrumentation negative control: a deliberately failing `node --check`, a deliberately failing `node --test`, a failing left-hand side of a `tee` pipeline, and a fully skipped **20-test** suite (which the G-2 acceptance criteria must reject) are all detected as non-zero/rejected by the same `set -euo pipefail` convention the gates use; the same criteria must accept a complete 20-test run |

T-S-01…T-S-06 are executed by the gates: T-S-01/T-S-02/T-S-03 by G-1, T-S-04 by
G-3, T-S-05 by G-7, T-S-06 by G-0. T-S-02's inject-list clause is executable
because G-1 asserts `dsh.client.inject` (exactly the five pinned shipped rows,
document-preview exactly once, `immediately === true`, no `dsh.client.external`);
T-U-11/T-U-21 in G-2 re-assert the same manifest shape from the test side
(reviewer `F-1-05`).

### 10.6 Mapping summary

- R-001 → T-U-09, T-U-10, T-U-21, T-I-01, T-I-02, T-S-02, T-S-03, T-S-05
- R-002 → T-U-09, T-I-02, T-I-08
- R-003 → T-U-01, T-U-02, T-U-03, T-I-03, T-I-06
- R-004 → T-U-01, T-U-07, T-I-03, T-I-06, T-I-07
- R-005 → T-U-04, T-I-08
- R-006 → T-U-05, T-I-04
- R-007 → T-U-09, T-U-19, T-I-04, T-I-05, T-I-10
- R-008 → T-U-08, T-U-15, T-U-17, T-I-06, T-I-08, T-I-11
- R-009 → T-U-14, T-I-07
- R-010 → T-U-11, T-U-21, T-S-02, T-I-01
- R-011 → T-U-09, T-U-10, T-U-11, T-S-01, T-S-03, T-I-01, T-I-02
- R-012 → T-U-11, T-U-21, T-S-03
- R-013 → T-U-12, T-I-09, T-I-10, T-I-15, T-S-03, T-S-04
- R-014 → T-U-11, T-S-04
- R-015 → T-U-03, T-U-08, T-U-13, T-U-16, T-I-06, T-I-11
- R-016 → T-U-01, T-U-02, T-I-03, T-I-06
- R-017 → T-U-18, T-U-19, T-I-05, T-I-12, T-I-14
- R-018 → T-U-09, T-U-20, T-U-21, T-I-10, T-I-13, T-I-14
- R-019 → T-U-18, T-U-19, T-U-20, T-I-12, T-I-13, T-I-14, T-S-03
- R-020 → T-U-18, T-U-19, T-U-20, T-I-12, T-I-14
- R-021 → T-U-12, T-U-21, T-I-12, T-I-15, T-S-03
- R-022 → T-U-19, T-I-05, T-I-10, T-I-12, T-I-13, T-I-15
- R-023 → T-U-18, T-U-19, T-U-20, T-I-15
- R-024 → T-I-14
- INS-001 → T-U-08, T-U-13 (including the exactly-two-catch assertion), T-I-10,
  T-I-15 (scope unchanged by INT-004: no third boundary)
- INT-001 / UC-01…UC-10 are covered by the union above; UC-07's end-to-end
  append is a manual/unit residual (Appendix B). INT-004 / UC-11…UC-16 are
  covered by R-017…R-024's rows above.

Added in v3: T-U-15, T-U-16 and T-U-17 (see §10.3); no test ID was removed.
Added in v6: T-U-18…T-U-21 and T-I-12…T-I-15 (see §10.3/§10.4); no test ID was
removed or renumbered. G-9 checks this mapping mechanically from
`$RUN/traceability.json` (exactly the R-001…R-024 rows, every listed test ID
present in this test plan, R-015 still listing T-U-13, R-019 listing T-U-18, and
R-018 listing T-I-13), and the independent build reviewer recomputes
`sha256sum` of that file and records `traceability_sha256: <hash>` plus
`verdict: PASS` in its review evidence.

---

## 11. Manual verification checklist

These are the checks automation cannot own. Each is optional for the build loop's
own PASS but is listed in its final report with the residual status.

- [ ] **M-01 — Row activation and download in a real browser (human, live profile).**
  With the bundle installed in the live profile and an authenticated page open,
  click a Files row (and separately press Enter/Space on a focused row). Expected:
  the file opens in the DSH right-sidebar viewer for the same session; no menu or
  other row action appears; the row shows exactly one download control beside the
  activation button. Then activate that control with the mouse and with `Enter` and
  confirm the browser saves the file (see M-09). Record which file. Remove the
  bundle afterwards.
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
  "open in default app", "reveal", or "copy path" affordance anywhere, and that its
  only controls are the activation button and the single download control —
  matching the human's "nothing else" instruction (H4) as amended by DEC-006/H7
  (`ASM-008@hai`).
- [ ] **M-08 — Literal tab label under a non-English locale.** Confirm the label
  remains `Files` (DEC-002, SD-07), and that the download controls' visible label
  and accessible name follow the active locale (`download.text` /
  `download.label`).
- [ ] **M-09 — Real-browser PDF download on the live profile (INT-004, the
  `ASM-007@hai` claim).** With the bundle in the live profile, open a session that
  presented a PDF (FIX-5 if its session is still openable, otherwise any presented
  PDF), open the Files tab, activate the row's download control, and confirm the
  browser **saves** the file under its basename with the expected size instead of
  navigating to an inline PDF viewer. Repeat from the preview header after opening
  the PDF preview (`[data-pdf-preview]`). This is the only check that exercises the
  real browser's `download` handling; Playwright Chromium's behavior (T-I-12…T-I-14,
  `ASM-013`) is representative but not identical. Record the browser, the file
  names, the saved sizes, and whether `Enter` activated the control.
- [ ] **M-10 — Route bounds in a real browser (INT-004 residual).** Optional:
  activate a download for a presented file that has since moved (expect the
  browser's `404` response) and note what the browser shows; confirm the Files list
  and the preview are untouched and the control still works for a live file. Do
  **not** create an over-cap file outside the worktree; the `413` bound is proven
  offline in T-I-15b. No plugin error UI is expected in either case (R-023).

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
line or `# SKIP`/`# TODO` marker on a top-level `ok` line; `# pass` ≥ 20; at least
20 top-level `ok` lines; exactly 20 top-level `T-U-*` `ok` lines; and every planned
`T-U-*` ID present (20 IDs, `T-U-18`…`T-U-21` added in v6). G-2 applies it to
`$RUN/unit.txt`, and G-0 applies it to a complete fixture (must accept) and a fully
skipped fixture (must reject), so a suite that executes nothing can never pass the
unit gate.

Preamble (run once; `RUN` is an absolute path under the worktree, and every gate
block below assumes `RUN` is exported and the cwd is the worktree):

```bash
cd /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download
set -Eeuo pipefail
# Absolute by definition: G-7 dereferences "$RUN/..." from inside `cd` subshells (reviewer F-4-01).
export RUN="$(pwd -P)/logs/hai-build-loop/INT-004-download/$(date -u +%Y%m%dT%H%M%SZ)"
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
  if [ -z "$n" ] || [ "$n" -lt 20 ]; then echo "G-2 criteria: '# pass' is not >= 20 (got '${n:-none}')" >&2; return 1; fi
  if [ "$(grep -c '^ok ' "$f")" -lt 20 ]; then echo "G-2 criteria: fewer than 20 top-level ok lines" >&2; return 1; fi
  if [ "$(grep -cE '^ok [0-9]+ - T-U-[0-9]{2}( |$)' "$f")" -ne 20 ]; then echo "G-2 criteria: top-level T-U-* test count is not 20" >&2; return 1; fi
  for id in T-U-01 T-U-02 T-U-03 T-U-04 T-U-05 T-U-07 T-U-08 T-U-09 T-U-10 T-U-11 T-U-12 T-U-13 T-U-14 T-U-15 T-U-16 T-U-17 T-U-18 T-U-19 T-U-20 T-U-21; do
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
const ids = ['T-U-01','T-U-02','T-U-03','T-U-04','T-U-05','T-U-07','T-U-08','T-U-09','T-U-10','T-U-11','T-U-12','T-U-13','T-U-14','T-U-15','T-U-16','T-U-17','T-U-18','T-U-19','T-U-20','T-U-21'];
const skip = process.env.CONTROL_SKIP === '1';
for (const id of ids) test(id + ' control', { skip }, () => {});
JS
node --test --test-reporter=tap "$RUN/negative-control/unit-criteria.test.mjs" > "$RUN/negative-control/unit-criteria-pass.log" 2>&1
CONTROL_SKIP=1 node --test --test-reporter=tap "$RUN/negative-control/unit-criteria.test.mjs" > "$RUN/negative-control/unit-criteria-skip.log" 2>&1
unit_tap_ok "$RUN/negative-control/unit-criteria-pass.log" || { echo "G-0 FAIL: criteria rejected a complete 20-test run" >&2; exit 1; }
if unit_tap_ok "$RUN/negative-control/unit-criteria-skip.log"; then
  echo "G-0 FAIL: criteria accepted a fully skipped run" >&2; exit 1
fi
{ echo "node --check: detected non-zero"; echo "node --test: detected non-zero"; echo "pipefail pipeline: detected non-zero"; echo "unit criteria: complete run accepted"; echo "unit criteria: fully skipped run rejected"; } | tee "$RUN/negative-control/summary.txt"
gate_ok
```
Evidence: `negative-control/summary.txt`, `negative-control/*.log`. Each of the
four `if` branches proves its failure mode; if any probe exits 0 (or the criteria
accept the skipped log) the gate fails. The complete fixture also proves the G-2
criteria are satisfiable, not merely strict (reviewer `F-3-03`); since v6 that
fixture carries the 20 planned IDs, so a criteria change that forgets the four new
download tests fails G-0 immediately.

### G-1 — Static contract
```bash
GATE=G-1
test -s package.json; test -s index.js; test -s cordis.patch.yml; test -s client.js
{ node --check client.js && node --check index.js && echo "syntax OK"; } 2>&1 | tee "$RUN/static.txt"
node -e 'const p=require("./package.json");const a=[];if(p.name!=="@local/dsh-files-tab")a.push("name");if(p.private!==true)a.push("private");if(p.type!=="module")a.push("type");if(p.exports?.["."]!=="./index.js")a.push("exports[.]");if(p.exports?.["./client"]!=="./client.js")a.push("exports[./client]");if(p.dsh?.bundle?.patch!=="./cordis.patch.yml")a.push("dsh.bundle.patch");if(p.dsh?.client?.platform!=="web")a.push("dsh.client.platform");if(p.workspaces!==undefined)a.push("workspaces");if(JSON.stringify(p).includes(".hai"))a.push(".hai reference");if(a.length){console.error("BAD",a);process.exit(1)};console.log("package.json OK")' 2>&1 | tee -a "$RUN/static.txt"
node -e 'const p=require("./package.json");const want=["@deepseek-ai/dsh-client-ui-conversation","@deepseek-ai/dsh-api-session-controller","@deepseek-ai/dsh-client-ui-sidebar-right","@deepseek-ai/dsh-client-locale","@deepseek-ai/dsh-client-ui-sidebar-documentpreview"];const got=p.dsh?.client?.inject;const a=[];if(!Array.isArray(got)){a.push("dsh.client.inject is not an array")}else{if(JSON.stringify(got)!==JSON.stringify(want))a.push("dsh.client.inject is not exactly the pinned five shipped rows in order");if(new Set(got).size!==got.length)a.push("duplicate dsh.client.inject entry");if(got.filter((x)=>x==="@deepseek-ai/dsh-client-ui-sidebar-documentpreview").length!==1)a.push("document-preview row is not named exactly once")}if(p.dsh?.client?.immediately!==true)a.push("dsh.client.immediately");if(p.dsh?.client?.external!==undefined)a.push("dsh.client.external present");if(a.length){console.error("BAD",a);process.exit(1)};console.log("dsh.client.inject OK: five pinned shipped rows, document-preview exactly once, no dsh.client.external")' 2>&1 | tee -a "$RUN/static.txt"
node -e 'const fs=require("fs");const s=fs.readFileSync("client.js","utf8");const req=[...s.matchAll(/require\(\s*[\x27"]([^\x27"]+)[\x27"]\s*\)/g)].map(m=>m[1]);const bad=req.filter(x=>x!=="react");if(bad.length){console.error("non-baseline require:",bad);process.exit(1)};if(/^[ \t]*(?:import|export)\b/m.test(s)){console.error("ESM syntax in client.js");process.exit(1)};console.log("client.js contract OK")' 2>&1 | tee -a "$RUN/static.txt"
{ grep -q "window.__ModuleLoader__.load" client.js && grep -q "export function apply" index.js && grep -q "@local/dsh-files-tab" cordis.patch.yml && echo "hooks OK"; } 2>&1 | tee -a "$RUN/static.txt"
{ ! grep -q "api/present" client.js && echo "no present routes"; } 2>&1 | tee -a "$RUN/static.txt"
{ ! grep -qE "fetch\(|XMLHttpRequest" client.js && echo "no HTTP"; } 2>&1 | tee -a "$RUN/static.txt"
{ grep -q "data-dsh-files-row" client.js && ! grep -q "data-dsh-files-menu" client.js && ! grep -q "data-dsh-files-action" client.js && echo "viewer-only DOM"; } 2>&1 | tee -a "$RUN/static.txt"
{ grep -q "data-dsh-files-download" client.js && grep -q "data-dsh-files-preview-download" client.js && echo "download DOM"; } 2>&1 | tee -a "$RUN/static.txt"
{ grep -q "api/file?path=" client.js && ! grep -q "/api/" client.js && ! grep -q "api/present" client.js && echo "download route is the relative api/file specifier"; } 2>&1 | tee -a "$RUN/static.txt"
{ grep -q "sidebar.right.tab.document.actions" client.js && echo "second slot registration"; } 2>&1 | tee -a "$RUN/static.txt"
gate_ok
```
Evidence: `static.txt`. Pass: every line in the file is a success marker; the
block's exit code is 0 (recorded as `G-1 OK` in `gates.exit-codes.txt`). The
`dsh.client.inject OK` line is the assertion §10.5/T-S-02 attributes to this gate:
the list is exactly the five pinned shipped client rows in order (each row verified
as shipped at spec time, §3.3 item 16/T-U-11), the document-preview row is named
exactly once, `dsh.client.immediately === true`, and `dsh.client.external` is
absent (reviewer `F-1-05`; T-U-21 re-asserts the same shape in G-2).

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
on a top-level `ok` line; requires `# pass` ≥ 20; requires at least 20 top-level
`ok` lines and exactly 20 top-level `T-U-*` `ok` lines; and requires every planned
T-U ID (T-U-01…T-U-05, T-U-07…T-U-21) as a top-level test title. The ID and
`# pass` assertions make both an empty glob match and a fully skipped suite fail
instead of passing with zero executed tests (reviewers `F-2-01`, `F-3-03`).
Evidence: `unit.txt`.

### G-3 — `.hai` integrity and authority snapshot
```bash
GATE=G-3
{ git status --porcelain -- .hai ':(exclude).hai/state.yaml' || true; } | tee "$RUN/hai-git-status.txt"
test ! -s "$RUN/hai-git-status.txt"
sha256sum .hai/state.yaml | tee "$RUN/hai-state.sha256"
grep -q "^a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969  .hai/state.yaml$" "$RUN/hai-state.sha256"
( cd .hai && ./node_modules/.bin/tsx scripts/validate-state.ts state.yaml ) 2>&1 | tee "$RUN/hai-validate.txt"
grep -q "^valid: 4 intents, 13 decisions, 2 instructions, 15 research, 8 assumptions, 6 observations, 0 unapproved actions, 10 evidence, 0 open questions$" "$RUN/hai-validate.txt"
gate_ok
```
Pass: no `.hai` path other than the recorded `state.yaml` checkpoint delta is
dirty; the state hash equals the INT-004 authority hash (`a1b0f0c2…`, 560 lines);
the validator prints exactly the INT-004 counts above (`4 intents, 13 decisions,
2 instructions, 15 research, 8 assumptions, 6 observations, 0 unapproved actions,
10 evidence, 0 open questions`). `hai-state.sha256` is the evidence line proving
the hash; the `grep -q` line above it is the assertion.

### G-4 — Isolated fixture provision + boot
```bash
GATE=G-4
node integration/provision-fixture.mjs --run-dir "$RUN" | tee "$RUN/provision.json"
gate_ok
```
Pass: exit 0; `provision.json` records the isolated home, profile name, port, the
token-URL file, `web.pid`, **seven** fixture copy hashes (all match §10.2), the
**three** mandatory referenced-file hashes (the FIX-1 markdown and the two FIX-5
PDFs), the five `transcriptReferencedFiles` entries for the `/tmp` paths recorded
verbatim (`exists`, plus sha256/bytes when present; expected absent at v6 time;
evidence only, never a precondition), the `$RUN/oversize.pdf` probe file
(`20971521` bytes), the pinned `workspace.json` validation (three workspaces), and a
runtime discovery assertion (each listed fixture session appears in the sidebar and
opens). A FIX-5 log/PDF mismatch, or a missing/drifted member of the three-file
mandatory set, exits non-zero with `fixture-changed`/`fixture-missing` and
expected/observed hashes (ASM-007, ASM-012); an absent transcript-referenced `/tmp`
path is recorded and never fails the gate.
Evidence: `provision.json`, `isolated-dump-config.txt`,
`dsh-home/**/session.v4.jsonl.zstd` hashes, `$RUN/web-url.txt` (mode 600).

### G-5 — Rendered UI checks (primary rendered gate)
```bash
GATE=G-5
node integration/ui-checks.mjs --run-dir "$RUN" | tee "$RUN/ui-checks.json"
gate_ok
```
Pass: exit 0; every T-I-02…T-I-15 check reports `pass`; screenshots exist for
FIX-1 rows (`fix1-rows.png`), preview (`fix1-preview.png`), activation paths
(`fix1-activation-{click,enter,space}.png`), row download (`fix1-row-download.png`),
preview-header download (`fix1-preview-download.png`), FIX-2 before/after backfill
and the restored-view mount (`fix2-before-backfill.png`,
`fix2-after-backfill.png`, `fix2-restored-mount.png`), FIX-4 empty
(`fix4-empty.png`), FIX-3a/FIX-3b scope (`fix3a-scope.png`, `fix3b-scope.png`),
and the FIX-5 PDF rows and PDF preview-header download (`fix5-rows.png`,
`fix5-pdf-preview-download.png`); zero uncaught
page errors; zero unexpected failed requests. INT-004 adds exactly **one** new
tolerated class (two decoded paths) to the harness's already-delivered ones: the two
expected shipped transcript-image `404`s of
`/home/rohan/1_Projects/dsh_ios_app/providers-models-page.png` and
`/home/rohan/1_Projects/dsh_ios_app/providers-custom-form.png`, each classified by
decoded path and recorded verbatim in `ui-checks.json` (path-scoped, no blanket
`404`/image ignore; reviewer `F-1-06`). The pre-existing tolerances in
`integration/ui-checks.mjs` stay exactly as delivered — the build removes or widens
none of them: the three shipped `EXPECTED_FAILURES` entries
`/open-in-app/icon/cursor` (no desktop host), `/api/changes.summary` (`404` for a
copied fixture session without a change projection) and `/favicon.ico`, plus the
generic aborted-request classes already in `expectedFailureReason` (`/plugins/events`
aborted on page/context close, and any request whose failure text matches
`ERR_ABORTED|NS_BINDING_ABORTED`). Those five classes plus the two INT-004 paths are
the complete tolerated set, and every other failed request is a gate
failure; `network.json`, `fetch-probe.json` (every page
`fetch`/XHR call URL+method, the T-I-15a probe log), `downloads/downloads.json`
(every download with its suggested filename, bytes and
sha256) and `route-limits.json` (the `404`/`413` probes) recorded. A missing or
mismatched download artifact fails the gate; the PDF checks cannot be skipped
(FIX-5 preconditions abort in T-I-01 instead). No residual native-handoff caveat
exists (no native action is implemented).

### G-6 — Cleanup and no residue
```bash
GATE=G-6
node integration/cleanup.mjs --run-dir "$RUN" | tee "$RUN/cleanup.json"
grep -v -E '^( M \.hai/state\.yaml| M devlogs\.md| M client\.js| M package\.json| M spec\.md| M tests/.*| M integration/.*|\?\? spec\.md|\?\? devlogs\.md|\?\? logs/.*|\?\? tests/.*|\?\? integration/.*)$' "$RUN/git-status.txt" > "$RUN/git-status-unexpected.txt" || true
test ! -s "$RUN/git-status-unexpected.txt"
gate_ok
```
Pass: server process gone; port not listening; isolated `dsh-home` removed (the G-7
`files-tab-installer` profile lives inside it, so removing the home removes it
too); source fixture hashes unchanged; `~/.dsh/sessions` untouched (pre/post
hashes); `git status --porcelain` contains only the allowlisted paths — the
authority delta `M .hai/state.yaml`, `M devlogs.md`, `M client.js`,
`M package.json`, `M spec.md` (the canonical spec is **tracked** at the base
commit, so editing it shows as ` M`, not `??`), `M tests/**`,
`M integration/**`, and `?? logs/**`, `?? tests/**`, `?? integration/**` (new
evidence and new test files); `?? spec.md`/`?? devlogs.md` remain in the regex for
a worktree where those files are untracked. Any other path fails the gate
(reviewer F-1-09; INT-004 narrows the allowlist to exactly the files this
milestone may change — `index.js`, `cordis.patch.yml` and every other shipped file
are now tracked and therefore must stay untouched). `git-status.txt` is produced by G-8 before this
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
#     The live profile already installs this bundle from the delivered source
#     checkout (devlogs.md); this run must not repoint it at the build worktree.
SROOT="$(cd ../.. && pwd -P)"
( cd "$LIVE" && sha256sum "${managed[@]}" pnpm-lock.yaml ) > "$RUN/live-profile-before.sha256"
ls -la "$LIVE" > "$RUN/live-profile-ls-before.txt"
snapshot_local "$LIVE/node_modules/@local" > "$RUN/live-profile-local-before.txt"
test -f "$LIVE/pnpm-lock.yaml"
LIVE_LINK="$(readlink -f "$LIVE/node_modules/@local/dsh-files-tab")"
printf '%s\n' "$LIVE_LINK" > "$RUN/live-profile-files-tab-link.txt"
if [ "$LIVE_LINK" != "$SROOT" ]; then
  echo "G-7 FAIL: live profile @local/dsh-files-tab resolves to '$LIVE_LINK', expected the source checkout '$SROOT'" >&2
  exit 1
fi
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
# 7g) live profile unchanged. The comparison baseline is re-taken HERE, immediately
#     before the assertions, so the asserted window is only this block; the G-7
#     baseline from 7a is diffed as a loud drift check. A change to one of the five
#     installer-managed files inside the G-7 window is reported with its exact file
#     name and FAILS the gate — never silently tolerated (reviewer note 7).
( cd "$LIVE" && sha256sum "${managed[@]}" pnpm-lock.yaml ) > "$RUN/live-profile-recheck.sha256"
( cd "$LIVE" && sha256sum -c "$RUN/live-profile-recheck.sha256" ) 2>&1 | tee "$RUN/live-profile-live-unchanged.txt"
diff -u "$RUN/live-profile-before.sha256" "$RUN/live-profile-recheck.sha256" > "$RUN/live-profile-drift.diff" || true
if [ -s "$RUN/live-profile-drift.diff" ]; then
  { echo "G-7 FAIL: live profile changed inside the G-7 window; exact files:";
    grep -E '^[-+][0-9a-f]{64}  ' "$RUN/live-profile-drift.diff"; } >&2
  exit 1
fi
ls -la "$LIVE" > "$RUN/live-profile-ls-after.txt"   # evidence only: mtimes and unrelated entries are not asserted
diff -u "$RUN/live-profile-ls-before.txt" "$RUN/live-profile-ls-after.txt" > "$RUN/live-profile-ls.diff" || true   # recorded, never asserted
snapshot_local "$LIVE/node_modules/@local" > "$RUN/live-profile-local-after.txt"
diff -u "$RUN/live-profile-local-before.txt" "$RUN/live-profile-local-after.txt" > "$RUN/live-profile-local.diff" || true
if [ -s "$RUN/live-profile-local.diff" ]; then
  { echo "G-7 FAIL: live profile node_modules/@local listing changed; exact rows:";
    cat "$RUN/live-profile-local.diff"; } >&2
  exit 1
fi
LIVE_LINK_AFTER="$(readlink -f "$LIVE/node_modules/@local/dsh-files-tab")"
if [ "$LIVE_LINK_AFTER" != "$SROOT" ]; then
  echo "G-7 FAIL: live profile @local/dsh-files-tab was repointed to '$LIVE_LINK_AFTER' (expected '$SROOT')" >&2
  exit 1
fi
gate_ok
```
Pass: two independent, executable claims.
(i) **Live profile unchanged, on a named and narrow window.** The asserted surface
is exactly (a) the five installer-managed files
(`package.json`, `cordis.patch.yml`, `cordis.yml`, `pnpm-workspace.yaml`,
`pnpm-lock.yaml`) and (b) the normalized `node_modules/@local` listing plus its
source pin. The baseline is taken at the start of G-7 — G-7 is the first gate that
reads the live profile, so the asserted window is G-7's own duration, not the whole
run — and it is **re-taken immediately before the assertions** (`live-profile-recheck.sha256`,
verified at once by `sha256sum -c` into `live-profile-live-unchanged.txt`). The
re-take is diffed against the G-7 baseline (`live-profile-drift.diff`); any change
to one of the five files inside that window **fails the gate and is reported with
the exact file names** — unrelated tooling rewriting the profile is never silently
tolerated and forces a re-run under human quiescence (reviewer note 7). `ls -la` is
recorded before/after as evidence only (`live-profile-ls-{before,after}.txt`,
`live-profile-ls.diff`): unrelated directory entries (e.g. editor backup files) and
mtimes are not part of this claim, and they cannot mask a managed-file change
because the managed-file hashes are asserted directly. The `@local` listing diff
(`live-profile-local.diff`) fails with its exact rows. No tolerance, filter, or
`*.bak` ignore exists anywhere in this block.
The profile already installs this bundle from the delivered source checkout
(`devlogs.md` records that post-merge install), so the gate **pins** that link
instead of asserting its absence: `readlink -f` of
`node_modules/@local/dsh-files-tab` must equal `<source_root>`
(`SROOT="$(cd ../.. && pwd -P)"`, i.e. `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab`)
before and after, and it therefore can never be repointed at the build worktree.
All live access is read-only (no `dsh` command ever receives `$HOME/.dsh`).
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
Evidence: `live-profile-before.sha256`, `live-profile-recheck.sha256`,
`live-profile-drift.diff`, `live-profile-ls-before.txt`,
`live-profile-local-before.txt`, `live-profile-files-tab-link.txt`,
`live-profile-live-unchanged.txt`,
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
test "$(grep -cE '^\| R-0[0-9]{2} \|' "$RUN/TRACEABILITY.md")" -eq 24
for i in 001 002 003 004 005 006 007 008 009 010 011 012 013 014 015 016 017 018 019 020 021 022 023 024; do
  grep -qE "^\| R-$i \|" "$RUN/TRACEABILITY.md"
done
grep -qx "Escalations: none" "$RUN/TRACEABILITY.md"
grep -q "INS-001" "$RUN/TRACEABILITY.md"
run_name="$(basename "$RUN")"
grep -qF "$run_name" devlogs.md
gate_ok
```
Pass: `static.txt`, `unit.txt`, `hai-*`, `provision.json`, `ui-checks.json`,
`network.json`, `downloads/downloads.json` and the saved download blobs,
`route-limits.json`, `oversize.pdf` (sparse probe file), screenshots,
`negative-control/`, `live-profile-*`, `installer-profile-*`,
`gates.exit-codes.txt`, `evidence-index.txt`, `artifacts.sha256`, `git-status.txt`,
`SUMMARY.md`, `TRACEABILITY.md`, and the machine-readable `traceability.json` exist. Content assertions replace the earlier
existence-only checks (reviewer `F-3-08`): `SUMMARY.md` names every gate G-0…G-10
and contains the exact line `Escalations: none`; `gates.exit-codes.txt` — written
by the gates themselves, not by the report author — already contains `G-0 OK`
through `G-5 OK` plus `G-7 OK` at this point (G-8 runs before G-9/G-6/G-10, so the
`G-6`, `G-9` and `G-10` lines — and G-6's `cleanup.json` — are produced later and
are only required to be planned in `SUMMARY.md`);
`TRACEABILITY.md` carries exactly one markdown table row per requirement, each
beginning `| R-0NN |` (**twenty-four** rows, R-001…R-024), plus the exact line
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
if(!Array.isArray(rows)||rows.length!==24){console.error("traceability: expected exactly 24 coverage rows, got",rows&&rows.length);process.exit(1)}
const want=Array.from({length:24},(_,i)=>"R-"+String(i+1).padStart(3,"0"));
const got=rows.map((r)=>r.requirement);
if(got.join(",")!==want.join(",")){console.error("traceability: coverage ids are not exactly R-001…R-024 in order:",got.join(","));process.exit(1)}
const specIds=new Set([...spec.matchAll(/\|\s*(T-[UIS]-\d{2})\s*\|/g)].map((m)=>m[1]));
for(const r of rows){
  if(typeof r.implementing!=="string"||r.implementing.trim()===""){console.error("traceability: "+r.requirement+" has no implementing file/section");process.exit(1)}
  if(!Array.isArray(r.tests)||r.tests.length===0){console.error("traceability: "+r.requirement+" lists no tests");process.exit(1)}
  if(typeof r.source!=="string"||!/^(INT|DEC|INS)-/.test(r.source)){console.error("traceability: "+r.requirement+" has no INT/DEC/INS source");process.exit(1)}
  for(const t of r.tests){if(!specIds.has(t)){console.error("traceability: "+r.requirement+" lists "+t+", which is not in the spec test plan");process.exit(1)}}
}
const r15=rows.find((r)=>r.requirement==="R-015");
if(!r15.tests.includes("T-U-13")){console.error("traceability: R-015 must list the INS-001 boundary test T-U-13");process.exit(1)}
const r19=rows.find((r)=>r.requirement==="R-019");
if(!r19.tests.includes("T-U-18")){console.error("traceability: R-019 must list the download URL/name test T-U-18");process.exit(1)}
const r18=rows.find((r)=>r.requirement==="R-018");
if(!r18.tests.includes("T-I-13")){console.error("traceability: R-018 must list the preview-header rendered test T-I-13");process.exit(1)}
console.log("traceability mapping OK: 24 requirements; every listed test id exists in the spec test plan");
' "$RUN/traceability.json" spec.md 2>&1 | tee "$RUN/traceability-check.txt"
sha256sum "$RUN/traceability.json" | tee "$RUN/traceability.sha256"
test -s "$RUN/TRACEABILITY.md"
grep -q "Escalations: none" "$RUN/TRACEABILITY.md"
grep -q "INS-001" "$RUN/TRACEABILITY.md"
gate_ok
```
Pass: `traceability.json` is checked mechanically, not asserted in prose — exactly
**twenty-four** rows in R-001…R-024 order, every row with a non-empty implementing
file/section, a `DEC-*`/`INS-*`/`INT-*` source, and a non-empty passing-test list;
every listed test ID must exist in this spec's §10 test plan; R-015 must list the
INS-001 boundary test `T-U-13`, R-019 the download URL/name test `T-U-18`, and
R-018 the preview-header rendered test `T-I-13`. The gate also records the mapping hash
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
git status --porcelain | grep -v -E '^( M \.hai/state\.yaml| M devlogs\.md| M client\.js| M package\.json| M spec\.md| M tests/.*| M integration/.*|\?\? spec\.md|\?\? devlogs\.md|\?\? logs/.*|\?\? tests/.*|\?\? integration/.*)$' > "$RUN/scope-status-unexpected.txt" || true
test ! -s "$RUN/scope-status-unexpected.txt"
test "$(node -e 'const p=require("./package.json");process.stdout.write(String(Object.keys(p.dependencies??{}).length+Object.keys(p.devDependencies??{}).length))')" = "0"
grep -q "no HTTP" "$RUN/static.txt"
gate_ok
```
Pass only if: the only changed or untracked worktree paths are the files this
milestone may change — `client.js`, `package.json`, `tests/**`, `integration/**`,
`spec.md`, `devlogs.md` and `logs/**` — plus the recorded authority delta
(`.hai/state.yaml`), and nothing else (`scope-status-unexpected.txt` is empty — the
same allowlist G-6 enforces); the bundle patches only its own one-row insert (G-1 `hooks OK` and
T-U-11); no new Host route/endpoint (G-1 `no HTTP` line and T-S-03); no new
persistent storage key (T-U-12); no root
`dependencies`/`devDependencies`; no root `workspaces` field or workspace entry
naming `.hai` (G-1's `workspaces === undefined` and no-`.hai`-reference package
assertions, T-S-02, and T-U-11); no `.hai` change other than
the recorded authority delta; no product behavior beyond the viewer-only Files tab;
the milestone touches only `client.js`, `package.json`, `tests/**`,
`integration/**`, `spec.md`, `devlogs.md` and `logs/**`; `index.js`,
`cordis.patch.yml`, `.hai/**` (other than the recorded delta) and every shipped
file are unmodified.

### 12.1 Exact ordered command list (build loop)

One shell block, in this order. `G-0` runs first because every later gate's exit
code depends on the instrumentation it proves. `G-8` runs before `G-6` because
G-6 consumes `$RUN/git-status.txt`.

```bash
# 0) enter the execution tree, create the evidence run directory, arm the traps
cd /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download
set -Eeuo pipefail
# Absolute by definition: G-7 dereferences "$RUN/..." from inside `cd` subshells (reviewer F-4-01).
export RUN="$(pwd -P)/logs/hai-build-loop/INT-004-download/$(date -u +%Y%m%dT%H%M%SZ)"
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
  if [ -z "$n" ] || [ "$n" -lt 20 ]; then echo "G-2 criteria: '# pass' is not >= 20 (got '${n:-none}')" >&2; return 1; fi
  if [ "$(grep -c '^ok ' "$f")" -lt 20 ]; then echo "G-2 criteria: fewer than 20 top-level ok lines" >&2; return 1; fi
  if [ "$(grep -cE '^ok [0-9]+ - T-U-[0-9]{2}( |$)' "$f")" -ne 20 ]; then echo "G-2 criteria: top-level T-U-* test count is not 20" >&2; return 1; fi
  for id in T-U-01 T-U-02 T-U-03 T-U-04 T-U-05 T-U-07 T-U-08 T-U-09 T-U-10 T-U-11 T-U-12 T-U-13 T-U-14 T-U-15 T-U-16 T-U-17 T-U-18 T-U-19 T-U-20 T-U-21; do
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
const ids = ['T-U-01','T-U-02','T-U-03','T-U-04','T-U-05','T-U-07','T-U-08','T-U-09','T-U-10','T-U-11','T-U-12','T-U-13','T-U-14','T-U-15','T-U-16','T-U-17','T-U-18','T-U-19','T-U-20','T-U-21'];
const skip = process.env.CONTROL_SKIP === '1';
for (const id of ids) test(id + ' control', { skip }, () => {});
JS
node --test --test-reporter=tap "$RUN/negative-control/unit-criteria.test.mjs" > "$RUN/negative-control/unit-criteria-pass.log" 2>&1
CONTROL_SKIP=1 node --test --test-reporter=tap "$RUN/negative-control/unit-criteria.test.mjs" > "$RUN/negative-control/unit-criteria-skip.log" 2>&1
unit_tap_ok "$RUN/negative-control/unit-criteria-pass.log" || { echo "G-0 FAIL: criteria rejected a complete 20-test run" >&2; exit 1; }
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
node -e 'const p=require("./package.json");const want=["@deepseek-ai/dsh-client-ui-conversation","@deepseek-ai/dsh-api-session-controller","@deepseek-ai/dsh-client-ui-sidebar-right","@deepseek-ai/dsh-client-locale","@deepseek-ai/dsh-client-ui-sidebar-documentpreview"];const got=p.dsh?.client?.inject;const a=[];if(!Array.isArray(got)){a.push("dsh.client.inject is not an array")}else{if(JSON.stringify(got)!==JSON.stringify(want))a.push("dsh.client.inject is not exactly the pinned five shipped rows in order");if(new Set(got).size!==got.length)a.push("duplicate dsh.client.inject entry");if(got.filter((x)=>x==="@deepseek-ai/dsh-client-ui-sidebar-documentpreview").length!==1)a.push("document-preview row is not named exactly once")}if(p.dsh?.client?.immediately!==true)a.push("dsh.client.immediately");if(p.dsh?.client?.external!==undefined)a.push("dsh.client.external present");if(a.length){console.error("BAD",a);process.exit(1)};console.log("dsh.client.inject OK: five pinned shipped rows, document-preview exactly once, no dsh.client.external")' 2>&1 | tee -a "$RUN/static.txt"
node -e 'const fs=require("fs");const s=fs.readFileSync("client.js","utf8");const req=[...s.matchAll(/require\(\s*[\x27"]([^\x27"]+)[\x27"]\s*\)/g)].map(m=>m[1]);const bad=req.filter(x=>x!=="react");if(bad.length){console.error("non-baseline require:",bad);process.exit(1)};if(/^[ \t]*(?:import|export)\b/m.test(s)){console.error("ESM syntax in client.js");process.exit(1)};console.log("client.js contract OK")' 2>&1 | tee -a "$RUN/static.txt"
{ grep -q "window.__ModuleLoader__.load" client.js && grep -q "export function apply" index.js && grep -q "@local/dsh-files-tab" cordis.patch.yml && echo "hooks OK"; } 2>&1 | tee -a "$RUN/static.txt"
{ ! grep -q "api/present" client.js && echo "no present routes"; } 2>&1 | tee -a "$RUN/static.txt"
{ ! grep -qE "fetch\(|XMLHttpRequest" client.js && echo "no HTTP"; } 2>&1 | tee -a "$RUN/static.txt"
{ grep -q "data-dsh-files-row" client.js && ! grep -q "data-dsh-files-menu" client.js && ! grep -q "data-dsh-files-action" client.js && echo "viewer-only DOM"; } 2>&1 | tee -a "$RUN/static.txt"
{ grep -q "data-dsh-files-download" client.js && grep -q "data-dsh-files-preview-download" client.js && echo "download DOM"; } 2>&1 | tee -a "$RUN/static.txt"
{ grep -q "api/file?path=" client.js && ! grep -q "/api/" client.js && ! grep -q "api/present" client.js && echo "download route is the relative api/file specifier"; } 2>&1 | tee -a "$RUN/static.txt"
{ grep -q "sidebar.right.tab.document.actions" client.js && echo "second slot registration"; } 2>&1 | tee -a "$RUN/static.txt"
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
grep -q "^a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969  .hai/state.yaml$" "$RUN/hai-state.sha256"
( cd .hai && ./node_modules/.bin/tsx scripts/validate-state.ts state.yaml ) 2>&1 | tee "$RUN/hai-validate.txt"
grep -q "^valid: 4 intents, 13 decisions, 2 instructions, 15 research, 8 assumptions, 6 observations, 0 unapproved actions, 10 evidence, 0 open questions$" "$RUN/hai-validate.txt"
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
#     The live profile already installs this bundle from the delivered source
#     checkout (devlogs.md); this run must not repoint it at the build worktree.
SROOT="$(cd ../.. && pwd -P)"
( cd "$LIVE" && sha256sum "${managed[@]}" pnpm-lock.yaml ) > "$RUN/live-profile-before.sha256"
ls -la "$LIVE" > "$RUN/live-profile-ls-before.txt"
snapshot_local "$LIVE/node_modules/@local" > "$RUN/live-profile-local-before.txt"
test -f "$LIVE/pnpm-lock.yaml"
LIVE_LINK="$(readlink -f "$LIVE/node_modules/@local/dsh-files-tab")"
printf '%s\n' "$LIVE_LINK" > "$RUN/live-profile-files-tab-link.txt"
if [ "$LIVE_LINK" != "$SROOT" ]; then
  echo "G-7 FAIL: live profile @local/dsh-files-tab resolves to '$LIVE_LINK', expected the source checkout '$SROOT'" >&2
  exit 1
fi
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
# 7g) live profile unchanged. The comparison baseline is re-taken HERE, immediately
#     before the assertions, so the asserted window is only this block; the G-7
#     baseline from 7a is diffed as a loud drift check. A change to one of the five
#     installer-managed files inside the G-7 window is reported with its exact file
#     name and FAILS the gate — never silently tolerated (reviewer note 7).
( cd "$LIVE" && sha256sum "${managed[@]}" pnpm-lock.yaml ) > "$RUN/live-profile-recheck.sha256"
( cd "$LIVE" && sha256sum -c "$RUN/live-profile-recheck.sha256" ) 2>&1 | tee "$RUN/live-profile-live-unchanged.txt"
diff -u "$RUN/live-profile-before.sha256" "$RUN/live-profile-recheck.sha256" > "$RUN/live-profile-drift.diff" || true
if [ -s "$RUN/live-profile-drift.diff" ]; then
  { echo "G-7 FAIL: live profile changed inside the G-7 window; exact files:";
    grep -E '^[-+][0-9a-f]{64}  ' "$RUN/live-profile-drift.diff"; } >&2
  exit 1
fi
ls -la "$LIVE" > "$RUN/live-profile-ls-after.txt"   # evidence only: mtimes and unrelated entries are not asserted
diff -u "$RUN/live-profile-ls-before.txt" "$RUN/live-profile-ls-after.txt" > "$RUN/live-profile-ls.diff" || true   # recorded, never asserted
snapshot_local "$LIVE/node_modules/@local" > "$RUN/live-profile-local-after.txt"
diff -u "$RUN/live-profile-local-before.txt" "$RUN/live-profile-local-after.txt" > "$RUN/live-profile-local.diff" || true
if [ -s "$RUN/live-profile-local.diff" ]; then
  { echo "G-7 FAIL: live profile node_modules/@local listing changed; exact rows:";
    cat "$RUN/live-profile-local.diff"; } >&2
  exit 1
fi
LIVE_LINK_AFTER="$(readlink -f "$LIVE/node_modules/@local/dsh-files-tab")"
if [ "$LIVE_LINK_AFTER" != "$SROOT" ]; then
  echo "G-7 FAIL: live profile @local/dsh-files-tab was repointed to '$LIVE_LINK_AFTER' (expected '$SROOT')" >&2
  exit 1
fi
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
test "$(grep -cE '^\| R-0[0-9]{2} \|' "$RUN/TRACEABILITY.md")" -eq 24
for i in 001 002 003 004 005 006 007 008 009 010 011 012 013 014 015 016 017 018 019 020 021 022 023 024; do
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
if(!Array.isArray(rows)||rows.length!==24){console.error("traceability: expected exactly 24 coverage rows, got",rows&&rows.length);process.exit(1)}
const want=Array.from({length:24},(_,i)=>"R-"+String(i+1).padStart(3,"0"));
const got=rows.map((r)=>r.requirement);
if(got.join(",")!==want.join(",")){console.error("traceability: coverage ids are not exactly R-001…R-024 in order:",got.join(","));process.exit(1)}
const specIds=new Set([...spec.matchAll(/\|\s*(T-[UIS]-\d{2})\s*\|/g)].map((m)=>m[1]));
for(const r of rows){
  if(typeof r.implementing!=="string"||r.implementing.trim()===""){console.error("traceability: "+r.requirement+" has no implementing file/section");process.exit(1)}
  if(!Array.isArray(r.tests)||r.tests.length===0){console.error("traceability: "+r.requirement+" lists no tests");process.exit(1)}
  if(typeof r.source!=="string"||!/^(INT|DEC|INS)-/.test(r.source)){console.error("traceability: "+r.requirement+" has no INT/DEC/INS source");process.exit(1)}
  for(const t of r.tests){if(!specIds.has(t)){console.error("traceability: "+r.requirement+" lists "+t+", which is not in the spec test plan");process.exit(1)}}
}
const r15=rows.find((r)=>r.requirement==="R-015");
if(!r15.tests.includes("T-U-13")){console.error("traceability: R-015 must list the INS-001 boundary test T-U-13");process.exit(1)}
const r19=rows.find((r)=>r.requirement==="R-019");
if(!r19.tests.includes("T-U-18")){console.error("traceability: R-019 must list the download URL/name test T-U-18");process.exit(1)}
const r18=rows.find((r)=>r.requirement==="R-018");
if(!r18.tests.includes("T-I-13")){console.error("traceability: R-018 must list the preview-header rendered test T-I-13");process.exit(1)}
console.log("traceability mapping OK: 24 requirements; every listed test id exists in the spec test plan");
' "$RUN/traceability.json" spec.md 2>&1 | tee "$RUN/traceability-check.txt"
sha256sum "$RUN/traceability.json" | tee "$RUN/traceability.sha256"
test -s "$RUN/TRACEABILITY.md"
grep -q "Escalations: none" "$RUN/TRACEABILITY.md"
grep -q "INS-001" "$RUN/TRACEABILITY.md"
gate_ok

# 10) G-6 cleanup and residue allowlist
GATE=G-6
node integration/cleanup.mjs --run-dir "$RUN" | tee "$RUN/cleanup.json"
grep -v -E '^( M \.hai/state\.yaml| M devlogs\.md| M client\.js| M package\.json| M spec\.md| M tests/.*| M integration/.*|\?\? spec\.md|\?\? devlogs\.md|\?\? logs/.*|\?\? tests/.*|\?\? integration/.*)$' "$RUN/git-status.txt" > "$RUN/git-status-unexpected.txt" || true
test ! -s "$RUN/git-status-unexpected.txt"
gate_ok

# 11) G-10 scope guard
GATE=G-10
git status --porcelain -- .hai ':(exclude).hai/state.yaml' | tee "$RUN/scope-hai-status.txt"
test ! -s "$RUN/scope-hai-status.txt"
git status --porcelain | grep -v -E '^( M \.hai/state\.yaml| M devlogs\.md| M client\.js| M package\.json| M spec\.md| M tests/.*| M integration/.*|\?\? spec\.md|\?\? devlogs\.md|\?\? logs/.*|\?\? tests/.*|\?\? integration/.*)$' > "$RUN/scope-status-unexpected.txt" || true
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
machine-readable `traceability.json` (exactly R-001…R-024, every listed test ID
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

Authority: `.hai/state.yaml` (sha256 `a1b0f0c2…`, 560 lines) read in full;
`cd <source_root>/.hai && npm run validate-state -- <worktree_root>/.hai/state.yaml`
→ `valid: 4 intents, 13 decisions, 2 instructions, 15 research, 8 assumptions, 6 observations, 0 unapproved actions, 10 evidence, 0 open questions`
(re-run by the writer at v6 time against the worktree copy). The INT-004 checkpoint
delta (H5–H7, A2/A3, the second `DEC-006` amendment, DEC-011…DEC-013, INS-002,
RES-008…RES-015, ASM-006@hai…ASM-008@hai, OBS-005/OBS-006) is present in the worktree and
uncommitted; the build treats it as input authority and does not modify it.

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
- Live profile at spec time (read-only: `sha256sum`, `ls`, `readlink -f`, `find`,
  file reads): five installer-managed files present; `package.json` is the normalized
  `JSON.stringify(parsed, undefined, 2) + "\n"` form with no `workspaces` field;
  `pnpm-lock.yaml` exists; `cordis.yml` is 223 bytes, sha256
  `c300dcf2ebc5f02062d6591268d29d3db6fe45e0cb138f5467276fe2ba06076e`, exactly the
  shipped `PROFILE_ROOT_CONFIG`; `node_modules/@local` holds the profile's local
  `link:` bundles as relative symlinks (recorded by G-7's before/after listing
  diff, which is what proves the live profile untouched). One of them is this
  plugin: `@local/dsh-files-tab` → `readlink -f` =
  `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab` (the source checkout), with
  `dsh.profile.bundles` containing `@local/dsh-files-tab` and
  `dependencies["@local/dsh-files-tab"] = "link:<source_root>"` — the post-merge
  install recorded in `devlogs.md`, verified at v6 time. G-7 pins that target
  before and after; no `dsh` command is run against the live profile.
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
  `delegationDepth: 1`), FIX-4; the **three** mandatory referenced files exist with
  the recorded hash (the FIX-1 markdown `9901f993…` and the two FIX-5 PDFs
  `f7a588ad…`/`b24601db…`), while the five `/tmp` paths the FIX-2/FIX-3 transcripts
  reference (`term_evidence.png`, `slack_preview.png`, `lw/ef-bakeoff-waterfall.html`,
  `lw/shiv_sheet.xlsx`, `lw/two-sink-decomposition.md`) were **absent** at v6 time
  (last verified 2026-10-22); they are transcript-referenced, expected-absent entries
  the provisioner records verbatim (never a precondition), and their pinned hashes
  stay in §10.2 as history only.
- Orchestrator-verified (relayed, not re-run by the writer): an isolated
  `DSH_HOME` + `--from-default-profile web` profile + `dsh plugin add <local dir>`
  boots offline, serves the token URL, renders a copied real session, and executes
  a local hand-written client bundle (`dsh-turn-rewind`) in the page.

**INT-004 facts verified by the writer at v6 time** (same installed 0.2.0-rc.2
tree; line numbers are from the files as installed):

- `GET/HEAD /api/file`: `dsh-api-session-controller/lib/index.js:2334–2405` —
  `BASE_HEADERS` (`:2339–2343`), `serveFile` (`:2344–2387`) with
  `node:path.isAbsolute` on the `path` query (`:2351`), `mime.lookup` Content-Type
  (`:2357`), no `Content-Disposition` anywhere in the handler, HEAD size check
  (`:2364-2366`), `FsError` status map (`:2374-2386`),
  `SessionMediaReferences` using `ctx.attachments.imageLimits.maxImageBytes`
  (`:2388-2401`), mounted at `:2870`. Default cap `20 * 1024 * 1024` in
  `dsh-attachment-local/lib/index.js:896` (schema `:973`, fallback `:999`).
  `FS_TOO_LARGE` raised at `dsh-fs-local/lib/index.js:389`. Reads are not
  sandbox-restricted (`dsh-fs-sandbox/lib/index.js:66–95`).
- `fileMediaUrl`: `dsh-util-workspace-path/lib/index.js:195-198`; copies at
  `dsh-client-ui-sidebar-documentpreview/lib/client.js:139-143` and
  `dsh-client-ui-chat/lib/client.js:114-118`; `document.baseURI` call sites
  `dsh-client-ui-sidebar-documentpreview/lib/client.js:1556` and
  `dsh-client-ui-chat/lib/client.js:5149`; `resolveWorkspacePath`
  `dsh-util-workspace-path/lib/index.js:106-112`.
- `sidebar.right.tab.document.actions`: declared at
  `dsh-client-ui-sidebar-documentpreview/lib/client.js:6828-6846` (list, session,
  owner `{ absolutePath }`), typed at `lib/types/client/document/contract.d.ts:66-74`,
  rendered at `:953` (ordinary header) and `:798` (unsupported-binary header),
  `absolutePath` derivation `:598`/`:641-643`; `UNVIEWABLE_BINARY_EXTENSIONS`
  `:363-440` (no `pdf`); builtin PDF body `:4964-4986` and `data-pdf-preview` in
  `lib/client.pdf.js`.
- Registration precedent and manifest edge:
  `dsh-client-ui-open-in-app/lib/client.js:866-871` and its `package.json`
  `dsh.client.inject`; slot option/`PropsRuntime`/`slots.inject` contracts in
  `dsh-client-ui-slots/lib/types/index.d.ts:560-583` (`KindOptions`: kind-shape
  fields `id`/`order`/`label`), `:597-613` (`BaseOptions`: `locale` at `:610`) and
  `:789-804` (the two `register()` overloads; `inject` in the inject-bearing one at
  `:802-804`), plus
  `dsh-client-ui-renderer/lib/types/client/registry.d.ts:100-111`;
  `dsh.client.inject` semantics in
  `dsh-client-modules/lib/types/client/manifest.d.ts:41-49`; `SessionSummary.cwd`
  in `dsh-api-session-controller/lib/types/client/sessions/service.d.ts:18-48`.
- Installed DSH version re-confirmed: `require('<dsh>/package.json').version` →
  `0.2.0-rc.2`; Node `v24.21.0`.
- **FIX-5 verified and pinned** by the writer (read-only inspection of
  `~/.dsh/sessions`, independent of the orchestrator's readiness scan recorded in
  `logs/hai-build-loop/INT-004-download/20261103T202310Z/00-readiness.md`):
  `session-dccf40c9-bcfb-4b0c-9169-ff7b55a5547a` under
  `--home-rohan-1_Projects--/`, log `session.v4.jsonl.zstd` sha256
  `11f177c296f2d659078293e1f543c66a648a6321875e657fcac9f490e8a8771b`
  (410178 bytes, mtime 2026-11-03T14:50:15 local), 427 decoded lines, header
  `{"type":"session","version":4,"id":"session-dccf40c9-…","cwd":"/home/rohan/1_Projects","isSeeded":false,"delegationDepth":0,"agentPreset":"standard"}`,
  title `Fidelity recurring investment failed notice`, 10 turns, exactly one
  `deliverables/presented` at **seq 418** with two relative files
  (`w8_forms/W-8BEN_RohanAwhad.pdf` index 0, `w8_forms/Reasonable-Explanation-Checklist_RohanAwhad.pdf`
  index 1), and last event seq 425. Referenced files verified by `stat`/`sha256sum`/
  `file`: `W-8BEN_RohanAwhad.pdf` 70995 bytes sha256 `f7a588ad…`, `PDF document,
  version 1.7`; `Reasonable-Explanation-Checklist_RohanAwhad.pdf` 523999 bytes
  sha256 `b24601db…`, `PDF document, version 1.7`. Both far under the 20 MiB cap
  (`ASM-006@hai`). The alternative candidate
  (`session-ca818ebd-…`, log sha256 `dec1143f…`, cwd `/home/rohan/~`, two absolute
  `/home/rohan/Downloads/*.pdf` presentations) was decompressed and inspected for
  metadata only; it is **not** pinned and its PDFs were not hash-verified.
- `w8_forms/` directory contents were read only (`stat`, `sha256sum`, `file`,
  `ls`) — no file in the human's workspace was created, moved, or modified.

Not verified by the writer: a rendered page of the live 3080 instance (auth gate);
a **browser download of any file** (no server was started at spec time — the
Playwright `download` behavior is `ASM-013` and the human check M-09); the shipped
route's `404`/`413` responses at runtime (documented from source, probed by
T-I-15b); that FIX-5's session is not continued before provisioning (`ASM-012`,
which fails loudly); the FIX-5 PDF *preview* rendering in the isolated instance
(depends on the shipped lazy `client.pdf.js` chunk being served — if it fails, the
preview falls back to the unsupported state and T-I-14's `[data-pdf-preview]`
assertion fails loudly rather than silently passing);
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
2, before v3 prohibited it; its disclosed effect is in Appendix B.11.

## Appendix B — Disclosed residual risks (non-normative; expected WARNs)

1. Rendered evidence comes from a disposable isolated instance, not the live 3080
   page (ASM-006, SD-08). Live-page behavior is manual (M-01) and optional.
2. The live profile is **never written and never passed to `dsh`**; the run proves
   (i) its five installer-managed files and its normalized `node_modules/@local`
   listing are unchanged (G-7's baseline and its immediately-before re-take are
   diffed; `ls -la` is evidence only) and (ii) installer mechanics plus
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
   proven: a *running* live page with the bundle mounted. The plugin **is** already
   installed in the live profile from the source checkout (post-merge, recorded in
   `devlogs.md`), so the run pins that link's target instead of asserting its
   absence and never installs, removes, or repoints anything there. This is a
   deliberate reduction of shared-profile risk (reviewers `F-1-04`, `F-2-02`,
   `F-3-01`, `F-3-02`). The asserted live-profile window is G-7's own duration:
   the baseline is taken at G-7's start (the first gate that reads the live
   profile) and re-taken immediately before the gate's assertions. If unrelated
   tooling rewrites one of the five installer-managed files inside that window, G-7
   fails and reports the exact file names from `live-profile-drift.diff`; the run
   must then be repeated under human quiescence. There is no tolerance, filter, or
   `*.bak` ignore anywhere in that block, and `ls -la` cannot hide a managed-file
   change because the five hashes are asserted directly (reviewer note 7).
3. Fixtures FIX-2/FIX-3 name files under `/tmp` in their row lists, but those paths
   are **transcript-referenced and expected absent** on this host: the provisioner
   records each one verbatim (`exists`/sha256/bytes) and never fails on it, never
   substitutes anything for it, and no assertion needs its bytes (it is never opened
   or downloaded). The mandatory on-disk dependencies are the FIX-1 markdown and
   FIX-5's **live** session log plus its two PDFs under
   `/home/rohan/1_Projects/w8_forms/`. If a *mandatory* file changes or disappears,
   the integration script fails with a precise message (ASM-007/ASM-012) and another
   pinned session must be substituted — the PDF checks are never skipped. An absent
   transcript-referenced `/tmp` path is not a failure and is not substituted.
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
8. **INT-004 download residuals (disclosed).** (a) The saved name depends on the
   browser honoring the anchor `download` attribute, because the shipped route
   sends no `Content-Disposition` (`ASM-007@hai`; proven for Playwright Chromium by
   T-I-12…T-I-14 and for the human's browser only by M-09). (b) A file above the
   shipped 20 MiB cap answers `413` and cannot be downloaded by this mechanism
   (`ASM-006@hai`, R-023(a)); no plugin-side fallback exists by design. (c) A
   moved/deleted file answers `404`, and the plugin cannot observe or report it
   (R-023(b), T-I-15b). (d) Windows-spelled and UNC paths are carried by the copied
   URL helper exactly as the shipped code does, but this POSIX Host rejects a
   non-POSIX absolute `path` with `400` and `fileMediaUrl` itself declines UNC, so
   such declared paths render the inert control on this platform (R-020; the
   preview address still opens them). (e) Whether the browser's download GET is
   *visible* in the page request log is browser-dependent; T-I-15a therefore asserts
   the absence of an `api/file` request for a **presented file** before that file's
   activation (the chat's image GETs, including FIX-1's two expected `404`s, are
   classified by decoded path) and records whatever is observed afterwards, instead
   of asserting a fixed request count. (f) The
   bytes are proven equal to the pinned files, but the HTTP response itself is not
   re-read by the plugin (no `fetch`), so the check cannot attribute a byte
   difference to the route — served bytes and file bytes are compared instead.
9. **PDF preview depends on the shipped lazy chunk.** The document preview loads
   `client.pdf.js` lazily; in the isolated instance that chunk is served by the
   shipped bundle route. If it fails to load, a PDF preview shows the unsupported
   state and T-I-14's `[data-pdf-preview]` assertion fails loudly (the download
   checks themselves are unaffected — the row control does not need the preview).
10. R-020's reactive `cwd` clause (SD-15) is covered only by the DOM-free
    model/component tests: T-U-18 pins the resolution matrix and T-U-19 pins the
    `unresolved` → `ready` re-model when a `cwd` becomes known. The pinned fixture
    workspace lists a `cwd` for every opened session, so the session list normally
    resolves `cwd` before the Files click and no browser test owns a live
    late-publish re-render; UC-14 claims only the unit-level transition
    (reviewer `F-1-07`). The behaviour itself is unchanged: R-020 still requires
    `cwd` as a reactive source.
11. Review-time incident (disclosed, content unchanged): one live control
   `DSH_HOME="$HOME/.dsh" dsh --profile web --dump-config` was executed during
   spec-review round 2, before v3 forbade it. It rewrote
   `~/.dsh/profiles/web/cordis.yml` with the shipped `PROFILE_ROOT_CONFIG`; the file
   already held exactly that constant, so its content sha256 is unchanged
   (`c300dcf2ebc5f02062d6591268d29d3db6fe45e0cb138f5467276fe2ba06076e`) and only its
   mtime changed. No other live-profile file was written. v4's G-7 and SD-08 exist so
   the build cannot repeat this write; the incident is disclosed here rather than
   hidden (reviewer `F-2-02`).
