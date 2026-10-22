# SPEC_REVIEWER — round 1 evidence

- Date: 2026-10-22 (America/New_York)
- Workspace (verified):
  - source_root: `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab`
  - worktree_root: `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab`
  - branch: `hai/INT-001-files-tab`
  - base_commit: `f2f983823fba5eee575a675ff29c756bf6fc4238`
- session_id: `session-dade5d78-7944-450b-83c7-fad5f95fc37e`
- Verdict: **FAIL**

## Artifacts under review

| Artifact | sha256 | Lines / bytes | Notes |
| --- | --- | --- | --- |
| `spec.md` | `fff8c3132add703848d86614224aae247a196b20472ed6e8c97b3e4205d5a787` | 1383 lines / 88611 bytes | spec version `v1`; mtime 2026-10-22 15:37:16 -0400 |
| `.hai/state.yaml` | `4bb5fdb6f630aee3601ef51d618e84c7d86f346060f3064c99c2fd5cefc9b75a` | 320 lines | `captured_through` `56f8a731-4250-410c-8057-2448bad897d1` |

Re-hashed at the end of the review: both hashes unchanged. I wrote only this file;
I did not modify `spec.md`, `.hai/state.yaml`, `.hai/` tooling, or project source,
and I did not commit.

## State validation

```bash
cd /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab/.hai
./node_modules/.bin/tsx scripts/validate-state.ts state.yaml
# valid: 3 intents, 10 decisions, 0 instructions, 7 research, 5 assumptions,
# 4 observations, 0 unapproved actions, 4 evidence, 0 open questions
```

The state is valid; `captured_through` matches the spec's authority table.

## Sources read (independently; no writer summary used)

- `/home/rohan/.claude/skills/hai-spec-loop/SKILL.md` (all 397 lines), especially
  Authority Model (lines 42–60), Reviewer checks (141–176), Workflow (198–225),
  Stop Conditions (348–362), Anti-Patterns (364–379).
- `.hai/state.yaml` in full (all 320 lines), including, for INT-001:
  - H2 `selections.actions` (line 39),
  - DEC-001 … DEC-009 (lines 76–125), especially DEC-006 (104–109),
  - INT-002 / INT-003 and DEC-010 (127–148),
  - RES-001 … RES-007 (151–227), ASM-001 … ASM-005 (229–281), OBS-001 … OBS-004.
- `spec.md` in full (all 1383 lines).
- Checkpoint evidence:
  - `logs/hai-checkpoint/session-76b698ce-88df-4d44-9267-5af6cb9b09a9/2026-10-22T15-07-08/session.json`
    (H1, the recon brief A1, H2, the checkpoint summary, H3),
  - same run's `draft.yaml` (H2 selections and DEC-006 text),
  - `logs/hai-checkpoint/.../2026-10-22T15-01-51/`.
- Build-loop evidence: `logs/hai-build-loop/00-readiness.md`,
  `logs/hai-build-loop/01-integration-harness-spike.md`.
- Installed 0.2.0-rc.2 packages under
  `/home/rohan/.local/share/mise/installs/node/24.21.0/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/`
  (contracts and source cited in the spot-check table below).
- Pinned session logs under `/home/rohan/.dsh/sessions/` and declared files
  (hashes and folds below).
- Live checks: `node -v` (24.21.0), `pnpm -v` (12.8.1), `dsh --version`
  (0.2.0-rc.2), `dsh web --help`, `dsh --help`, `dsh plugin --profile web --help`,
  `.hai/node_modules/playwright` (1.62.1), `curl http://127.0.0.1:3080/` → 401.
- `cordis_inspect_list`; `Slots.listSubTree` query timed out (no client page
  attached). This is the condition G-7 anticipates; it is not a feature failure.

## Exact commands run (read-only)

```bash
cd /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab
sha256sum spec.md .hai/state.yaml
wc -l spec.md .hai/state.yaml
stat -c '%n %s %y' spec.md .hai/state.yaml
date -Iseconds
git branch --show-current
git rev-parse HEAD
git ls-tree --name-only f2f983823fba5eee575a675ff29c756bf6fc4238
git ls-tree -r --name-only f2f983823fba5eee575a675ff29c756bf6fc4238 | head -20
git status --porcelain

cd .hai && ./node_modules/.bin/tsx scripts/validate-state.ts state.yaml

# fixture hashes/sizes
cd /home/rohan/.dsh/sessions
sha256sum ./--home-rohan-1_Projects-dsh_ios_app--/session-f027af7b-ffb0-44d2-bde6-b407af1893ad/session.v4.jsonl.zstd
sha256sum ./--home-rohan-1_Projects-lightwell--/session-d1225ddc-6cef-49da-a690-91539bb351fa/session.v4.jsonl.zstd
sha256sum ./--home-rohan-1_Projects-lightwell--/session-157218c4-2366-40b3-8398-e6520e1df759/session.v4.jsonl.zstd
sha256sum ./--home-rohan-1_Projects-lightwell--/session-b072e824-afbf-49e3-b7cc-ddda6aa36924/session.v4.jsonl.zstd
sha256sum ./--home-rohan-1_Projects-lightwell--/session-89eaa811-f448-480e-a221-7d78c7c00567/session.v4.jsonl.zstd
# + stat sizes (963736, 2254590, 437614, 1405612, 49574)

# zstd: each fixture log is a concatenated-frame container. A Node script
# implemented the shipped scanZstdFrames() walk (magic 0xFD2FB528, frame header,
# block walk, checksum) and zstdDecompressSync each complete frame, then parsed
# the JSONL. It printed: header/id/cwd, event counts, turn/start counts,
# session/title sequences, every deliverables/presented payload, and the fold
# (exact path; max (seq,index); latest description including absence; sort desc).
# A second script simulated the shipped paginate() tail page:
#   maxMessages=500, turnWindow={minMessages:50,minTurns:2}
# and reported the cut seq and hasMore.

# fixture referenced files
sha256sum /home/rohan/1_Projects/dsh_ios_app/docs/research/RESEARCH_deepseek_harness.md
sha256sum /tmp/term_evidence.png /tmp/slack_preview.png
sha256sum /tmp/lw/ef-bakeoff-waterfall.html /tmp/lw/shiv_sheet.xlsx
stat -c '%n %s' <the same files>

# toolchain / contracts
node -v; pnpm -v; dsh --version
dsh --help; dsh web --help; dsh plugin --profile web --help
dsh --profile web --dump-config | head -5
node -e 'const z=require("zlib"); console.log(typeof z.zstdDecompressSync)'
node -e 'const {chromium}=require("playwright"); console.log(chromium.executablePath())'
curl -sS -o /dev/null -w '%{http_code}\n' --max-time 5 http://127.0.0.1:3080/

# installed-package spot checks (grep/sed/read; no writes)
#   dsh-client-ui-conversation/lib/{client.js,types/client/contract/{slots,views}.d.ts}
#   dsh-client-ui-slots/lib/{index.js,types/index.d.ts}
#   dsh-api-session-controller/lib/{client.js,index.js,types/client/**}
#   dsh-tool-present/lib/{index.js,types/types.d.ts}
#   dsh-session/lib/{index.js,types/known-event-types.d.ts}
#   dsh-client-ui-deliverables/lib/{client.js,index.js,types/**}
#   dsh-client-ui-chat/lib/client.js
#   dsh-util-workspace-path/lib/index.js
#   dsh-client-ui-sidebar-right/lib/{client.js,types/client/service.d.ts}
#   dsh-client-ui-sidebar-documentpreview/lib/client.js
#   dsh-client-ui-sidebar-files/lib/client.js
#   dsh-client-modules/lib/{index.js,client.js,types/client/manifest.d.ts}
#   dsh-client-locale/lib/{client.js,types/client/index.d.ts}
#   dsh-client-ui-renderer/lib/client.js
#   dsh-client-hmr/lib/index.js
#   dsh-plugin-manager/lib/index.js
#   dsh-web-app/lib/index.js
#   dsh-client-connection/lib/index.js
#   dsh-workspace/lib/{index.js,types/spec.js,types/index.js}
#   dsh-client-store/lib/index.js
#   dsh-client-ui-workspace/lib/client.js
#   dsh-package-manifest/lib/types/types.d.ts
```

## Checked items and results

### 1. Authority coverage

- INT-001 and DEC-001 … DEC-009 all appear in the spec's §2.1/§2.2 and are
  implemented by R-001 … R-016. There are no `INS-*` records (validator: 0
  instructions). DEC-010 belongs to INT-003 and is correctly excluded.
- H1/H2/H3, A1, RES-*, OBS-*, ASM-* are not treated as requirements in the
  requirement table; the spec labels them evidence/context. However, the spec's
  statement that H1–H3 are “supporting evidence only” and that H* is not
  normative (§2.1 line 78; §8.1 lines 815–819) is not the Authority Model in
  `SKILL.md` lines 47–60 (“human_approved records and their H<n> … references are
  normative”). This misclassification is material for H2's “copy path” selection
  (finding F-1-01).
- All 46 `MUST` occurrences in `spec.md` are inside R-001 … R-016 (lines
  116–267); no untraced `MUST`/`SHALL` outside the R block. R-007's “exactly two”
  is an untraced strengthening of DEC-006 (finding F-1-01).

### 2. Trace authenticity

Every R has a nominal INT/DEC source (see trace table). The following traces are
broad rather than exact: R-010/R-011/R-012/R-014/R-015 encode shipped-contract or
agent design that is not in the cited DEC text; their exact basis is RES-004/
RES-005/RES-007 and shipped source (finding F-1-05). R-007's “exactly two
actions” is not supported by DEC-006's “offers … and …” text and conflicts with
H2/the approved recon brief (F-1-01). No requirement is traced *only* to H/RES/
OBS/ASM, and no fake DEC/INT ID was found.

### 3. Agent choices and assumptions

SD-01 … SD-09, SD-11 are scoped and reversible. SD-10 is not trace-safe: it
resolves the H2/DEC-006 copy-path conflict unilaterally and the spec's §8.1 says
there is no conflict (F-1-01). ASM-001 … ASM-010 remain visibly soft with
consequences; ASM-006/007/008/009/010 are environment/shipped-contract risks and
are disclosed. No assumption is silently hardened into an R.

### 4. Internal consistency (major findings)

- **Backfill deferral:** §4.2 (spec.md:453–459) says the loop starts only once
  `openState === 'open'` and `hasMore === true`, “deferred, not skipped, if the
  view mounts while the session is still opening”. §6.8 (spec.md:737–747) says
  `state = (openState === 'open' && !hasMore) ? 'complete' : 'running'` and then
  starts the loop; with `openState` loading and `hasMore` false, the first
  `loadOlder()` is a no-op (shipped behavior) and the loop can stop `complete`
  without ever paging. F-02 (spec.md:522–524) repeats the same omission. This
  contradicts R-008 and is a SPEC_BLOCKER (F-1-02).
- **R-006 vs O-2:** R-006 (spec.md:165–172) says “absolute address otherwise”;
  the shipped `fileAddressFor` and O-2 (spec.md:469–480) always produce a
  session-scoped `dsh-resource://file/session/<id>/…` address, carrying the
  absolute path when it is outside `cwd`. Clarification NIT (F-1-11).
- **F-06** (spec.md:552–556) has a garbled parenthetical about when the empty
  state's backfill value is complete; rewrite (F-1-15).
- **§2.2** (spec.md:108–112) claims “no requirement is derived from research”;
  R-012 is literally RES-007's consequence, R-011/R-010 are the RES-005 pattern,
  R-015 is the shipped route behavior, and R-014 is a project-root guard. This is
  a trace-source overclaim, not a missing human behavior (F-1-05).
- **§6.5** `FilesViewProps extends FilesInjectedFace` includes `hooks`, but §6.4
  explains that `bindInjectSources` replaces `hooks` with `useEventWindow`; the
  sketch type is inconsistent (F-1-14).
- **FIX-3b** is described as “related child/fork” (spec.md:886–893, 980) but is
  a sibling fork: both FIX-3a and FIX-3b contain the same first user message id
  `f2f71dce-47bf-495c-b525-d9a80d65d96d`, both have `delegationDepth: 0`, and
  FIX-3b has the `(1)` title. It is not a child/subagent session; the DEC-008
  child/subagent path is not exercised (WARN F-1-07).
- **Live-profile restore:** SD-08 (spec.md:802) says the profile is restored
  “byte-for-byte”, but G-7/T-S-05 snapshot only `package.json` and
  `cordis.patch.yml` (spec.md:1080, 1205–1224). The plugin-manager install path
  runs `pnpm add` and writes/removes `package.json`, `pnpm-lock.yaml`, and
  (where applicable) `pnpm-workspace.yaml`; `remove_bundle` runs `pnpm remove`.
  The two-file check cannot prove the stronger claim (SPEC_BLOCKER/WARN F-1-04).
- **G-6** (spec.md:1196–1203) requires `git status --porcelain` to show only the
  run directory and intended scaffold files, but the canonical `spec.md` is
  untracked (`?? spec.md` at review time) and is neither; the gate would either
  fail or be ignored (WARN F-1-09).
- **Gates:** every shell gate in §12/§12.1 pipes the tool's output to `tee`
  (spec.md:1150–1198, 1265–1305) without `set -o pipefail` or a
  `${PIPESTATUS[0]}` check, so a failing syntax check/test/provisioner/UI check
  exits 0. §12.1's second static line truncates `static.txt` (line 1266 lacks
  `-a` while G-1 line 1151 has `-a`), and §12.1 omits G-3's
  `grep -q "valid: 3 intents, 10 decisions"` (spec.md:1169 vs 1274–1276). These
  are gate/testability defects (SPEC_BLOCKER F-1-03).

### 5. Explicitness

Inputs, outputs, persisted/transient state, validation, and failure behavior are
explicit (I-1 … I-5, O-1 … O-4, §4.4, R-015). The spec requires narrow handling
at the `openResource`, `loadNative`, host-metadata, and `loadOlder` boundaries
(R-015a–d; §4.2 line 460) rather than blanket error handling; no broad
`try/catch` mandate was found. Two narrow catches are still unrequested relative
to the repo's “no try/catch unless asked” policy (NIT F-1-12). No live AI/external
calls, network installs, writes to `~/.dsh/sessions`, or irreversible profile
changes are required; the live-profile install is reversible and disclosed, but
the restore proof is incomplete (F-1-04).

### 6. Fixtures / ground truth (independently re-derived)

All five source logs exist at the pinned paths, are byte-identical to the
recorded sha256, and match the recorded sizes. Titles and declared files match.
The fold was recomputed from the raw events with the exact DEC-004 rules.

| Fixture | Session id | sha256 (verified) | Bytes | Turns / events | Re-derived rows / result |
| --- | --- | --- | --- | --- | --- |
| FIX-1 | `session-f027af7b-ffb0-44d2-bde6-b407af1893ad` | `1887bf…ecc` | 963736 | 1 / 699 | one row `docs/research/RESEARCH_deepseek_harness.md`, seq 689 index 1, description “Same file (structure verified: … Appendices A–E …)” — matches |
| FIX-2 | `session-d1225ddc-6cef-49da-a690-91539bb351fa` | `cfcbde…bfe` | 2254590 | 26 / 1519 | `/tmp/term_evidence.png` 902/0 then `/tmp/slack_preview.png` 863/0 — matches; shipped `paginate()` tail page cut at seq 1293 (`hasMore: true`), so both declarations are outside the first page — matches §10.2 |
| FIX-3a | `session-157218c4-2366-40b3-8398-e6520e1df759` | `0981f5…aad` | 437614 | 2 / 330 | `/tmp/lw/shiv_sheet.xlsx` 323/1 then `/tmp/lw/ef-bakeoff-waterfall.html` 323/0 — matches |
| FIX-3b | `session-b072e824-afbf-49e3-b7cc-ddda6aa36924` | `725fdf…6c2` | 1405612 | 23 / 1123 | 9 `deliverables/presented` events (12 file entries, 7 unique paths); exactly the five child-only paths listed in §10.2 — matches; relationship is a sibling fork (same first user-message id), not a child/subagent session |
| FIX-4 | `session-89eaa811-f448-480e-a221-7d78c7c00567` | `cac31e…bf8` | 49574 | 1 / 49 | no presented events; empty — matches |

Declared/referenced files (all exist and match):

| Path | sha256 (verified) | Bytes |
| --- | --- | --- |
| `/home/rohan/1_Projects/dsh_ios_app/docs/research/RESEARCH_deepseek_harness.md` | `9901f9…db0` | 110268 |
| `/tmp/term_evidence.png` | `7cbcc3…3a1` | 286642 |
| `/tmp/slack_preview.png` | `18cee3…fa7` | 194955 |
| `/tmp/lw/ef-bakeoff-waterfall.html` | `53b9e5…739` | 32069 |
| `/tmp/lw/shiv_sheet.xlsx` | `83ad47…372f` | 71801 |

Session titles (latest `session/title`) also match §10.2:
FIX-1 “DeepSeek harness features and use cases”, FIX-2 “Reading recent Telegram
voice notes”, FIX-3a “Pulling meeting minutes for information sources”, FIX-3b
“… (1)”, FIX-4 “Locating lightwell-meeting-minutes.com codebase”.

`workspace.json` staging: the real store is a v2 `unit`/`global`/`tables` JSON
domain (`workspaceDomainSpec`, `packages/dsh-workspace`), not just a flat
`{workspaceIds, defaultWorkspaceId}` map. The spec gives only W1/W2 ids, the
session membership, and `defaultWorkspaceId = W1` (spec.md:1030–1037); the
provisioner's runtime discovery assertion covers the risk, but the exact storage
shape is under-specified (WARN F-1-08).

The build-loop spike (`logs/hai-build-loop/01-integration-harness-spike.md:29`)
describes the FIX-1 fixture as “597 KB, many turns”; the actual pinned log is
963736 bytes / 1 turn. The spec's pinned table is correct; the spike note is stale
(WARN F-1-10).

### 7. Shipped-contract spot checks (all cited claims hold unless noted)

- `conversation.view`: declared as `{kind:'list', scope:'session', owner:
  ConvViewOwnerProps}` with `inspectCall`, `viewRequest`, `openView`,
  `completeViewRequest` — `dsh-client-ui-conversation/lib/types/client/contract/slots.d.ts:184–188`,
  `:384–393`.
- List entries `{id, order?, label?}`; `label` is `string | (() => string)`;
  ascending sort by priority then order — `dsh-client-ui-slots/lib/types/index.d.ts:555,566–567`;
  `dsh-client-ui-slots/lib/index.js:221`.
- `viewTabs()` ascending projection, trajectory dev-tools filter, strip
  `!hideChrome && tabs.length > 1`, `role=tab` inside `[data-conversation-tabs]`,
  only active view via `renderSlot(..., { only })`, chat fallback — 
  `dsh-client-ui-conversation/lib/client.js:17972–17984`, `:16460`,
  `:16512–16523`, `:16415`, `:16384–16386`.
- `hideChrome` is the session's blank state — `dsh-client-ui-conversation/lib/client.js:16365–16375`.
- chat/trajectory registrations: `id: chat`, `order: 0`; `id: trajectory`,
  `order: 10` — `dsh-client-ui-chat/lib/client.js:12390–12396`,
  `dsh-client-ui-trajectory/lib/client.js:8736–8741`.
- `SessionBinding {sessionId, session, eventSource, ctx}` — 
  `dsh-api-session-controller/lib/types/client/sessions/service.d.ts:76–86`;
  `SessionSnapshot.openState/hasMore/loadingOlder` — `.../contract/snapshot.d.ts:58–80`;
  event window entries `{type:'event'|'transient'}` — `.../contract/events.d.ts:20–63`.
- `HISTORY_PAGE_OPTIONS {maxMessages:500, turnWindow:{minMessages:50,minTurns:2}}`
  — `dsh-api-session-controller/lib/client.js:1552–1558`; `loadOlder()` no-op on
  not-open/!hasMore/loading and catches/logs — `:1867–1883`; server `paginate()`
  cut logic — `:1652–1682`.
- `present` validates regular files and emits one durable
  `deliverables/presented {turn, callId, files}` only when `result.isError` is
  false — `dsh-tool-present/lib/index.js:63–120` (event at 107–118); durable
  registry `dsh-session/lib/types/known-event-types.js:35`.
- Shipped deliverables folds the same events per turn only
  (`deliverablesDefinition`) — `dsh-client-ui-deliverables/lib/client.js:1153–1177`;
  no session-wide list was found.
- `fileAddressFor`/`sessionFileAddress` behavior, `openFile` via
  `ctx.sidebarRight.openResource(fileAddressFor(...))` — `dsh-client-ui-chat/lib/client.js:58–113`,
  `:12423–12430`; `dsh-util-workspace-path/lib/index.js:28–31`; sidebar API
  `openResource(address, options?)` — `dsh-client-ui-sidebar-right/lib/types/client/service.d.ts:161`;
  throw for unclaimed address — `dsh-client-ui-sidebar-right/lib/client.js:6445`.
- Preview canOpen: `patterns: ["dsh-resource://file/**"]`,
  `canOpen: (address) => parseFileAddress(address)?.scope === "session"` —
  `dsh-client-ui-sidebar-documentpreview/lib/client.js:1083–1085`; sidebar DOM
  attributes `data-sidebar-right-session/open/tab` exist —
  `dsh-client-ui-sidebar-right/lib/client.js:5680,5682,5557`; preview DOM attrs
  `data-document-preview/markdown/image-preview/textpreview-failed` exist.
- `api/present.open` GET/POST, query `sessionId/seq/index/action`, 204/400/404/409/422/500;
  `presentedFileUrl` is document-relative `api/present.open?…`; `api/present.host`
  returns `{name, available, fileManager}`; `isPresentedData`/`isPresentedFile`/
  `isPresentedHost` match I-2 — `dsh-client-ui-deliverables/lib/client.js:274–322`,
  `:423`; `dsh-client-ui-deliverables/lib/index.js:13–18`, `:48–100`,
  `:130–160`, `:3016–3022`.
- Client loader: `window.__ModuleLoader__.load({id, factory})`, `require` over the
  module table, baseline modules including `react`, `dsh.client` manifest
  (`platform`, `immediately`, `inject`, `external`) — 
  `dsh-client-modules/lib/types/client/manifest.d.ts:10,176–186,221`;
  `dsh-web-frontend/dist/assets/index-5SrrfWpU.js` static modules include
  `react`; `dsh-client-modules/lib/index.js:56–70,714`.
- Locale: `LOCALE_IDS = ["zh","en"]`; `ctx.locale.register(ns, {en, zh})`;
  entry `locale` synthesizes `t` — `dsh-client-locale/lib/client.js:922`;
  `dsh-client-locale/lib/types/client/index.d.ts:197–199`;
  `dsh-client-ui-renderer/lib/client.js:721–724`.
- Inject `hooks` → `use<Name>` via `bindInjectSources` —
  `dsh-client-ui-renderer/lib/client.js:421–437`;
  `standardHookPropName` — `dsh-client-ui-slots/lib/index.js:7–9`.
- Local plugin pattern `@local/dsh-turn-rewind` exists as cited and uses
  `window.__ModuleLoader__.load`, `require('react')`, inert `apply()`, one patch
  row — `/home/rohan/1_Projects/dsh_plugins/dsh-turn-rewind/{package.json,index.js,cordis.patch.yml,client.js}`.
- Toolchain: Node 24.21.0, pnpm 12.8.1, dsh 0.2.0-rc.2, Playwright 1.62.1 at
  `.hai/node_modules/playwright`; browsers present in `~/.cache/ms-playwright`;
  `.hai` tsx 4.23.13 / tsc 7.0.2 / vite 8.2.2 / vitest 4.1.11.
- Fresh-profile harness: `--from-default-profile` and `--port 0` are real CLI
  flags; `dsh web --help` has no token-reprint; `dsh web` prints
  `dsh web: <authenticated URL with ?token=…>`; live `3080` returns 401. The
  build spike independently records the isolated-home boot and Playwright link
  proof; I did not re-run it (it is a build gate, not a spec audit gate).

### 8. Gates / testability

- All G-1 … G-10 name evidence files; G-4/G-5/G-6 name the integration scripts
  with a CLI contract; G-7 names tool calls and the live/isolated split.
- Gate exit-code masking and the G-3/G-1 vs §12.1 command drift are F-1-03.
- G-7's live-profile restore proof is F-1-04.
- G-6's untracked `spec.md` is F-1-09.
- R-015a's preview-throw branch has no automated test in §10.3–§10.4 or §10.6
  (F-1-06). R-015c's host-metadata failure and R-015b's rejected-fetch branch are
  also not directly tested, though the latter is close to the 404/409/422 stubs.
- The live-profile gate is a temporary shared-profile mutation; SD-08 discloses
  it and the spike says it is reversible; the human should be told, but no gate
  depends on the authenticated live page (G-5 is isolated; G-7 is best-effort).

## Findings

### HUMAN_ESCALATION

**F-1-01 — “Copy path” is a human-selected action that the spec excludes and
declares non-conflicting.**

- Spec: §1.2 (spec.md:64–66), R-007 (spec.md:174–182, “exactly two actions”),
  SD-10 (spec.md:804), §8.1 (spec.md:815–819), M-07 (spec.md:1127–1128),
  Appendix B.4 (spec.md:1380).
- Authority: H2 is a human `explicit_selection` approving A1; its recorded
  selections say `actions: click opens the right-sidebar preview; row menu offers
  open in default app, reveal, and copy path` (`.hai/state.yaml:33–40`). The
  human's approved recon brief (A1, message `5fecbb08-…`, the “Actions” table
  row) says `Click = preview; chevron = Open in app / Reveal / Copy path`. DEC-006
  (`.hai/state.yaml:104–109`) says “a row action menu offers open in the default
  application and file-manager reveal”; it does not say “only” or “exactly”. The
  checkpoint summary the human saw (message `1688dfd5-…`) listed “sidebar preview
  + native open/reveal” without copy path; the human's H3 “thats fine” answered
  the open question about root/name, not this omission.
- Impact: the spec silently upgrades the omission into a normative “exactly two”
  and states “not a conflict between human-approved records” (§8.1). That
  weakens a human-selected action and misstates the authority model: H2 is a
  human-approved reference, not merely “supporting evidence” (spec.md:78).
  M-07 is a post-build manual check, not a substitute for the human decision.
- Correction/question: pause and route this through `hai-escalation-router` /
  `hai-checkpoint-intent`. Ask the human: “Should the Files row menu include
  Copy path, as approved in the recon brief/H2, or exactly the two DEC-006
  actions?” If include, add it to R-007, §6.6/§6.7, and tests (and update
  M-07). If exclude, amend H2/DEC-006 so the exclusion is human-approved. Do not
  leave SD-10 as an agent resolution.

### SPEC_BLOCKER

**F-1-02 — Backfill can be skipped/complete-marked when the view mounts while the
session is still opening, contradicting R-008.**

- Spec: R-008 (spec.md:184–193), §4.2 start rules (spec.md:453–459), §6.8
  (spec.md:737–747), F-02 (spec.md:520–527).
- Evidence: §4.2 says start only once `openState === 'open'` and `hasMore ===
  true`, explicitly “deferred, not skipped”. §6.8 computes
  `state = (openState === 'open' && !hasMore) ? 'complete' : 'running'` and starts
  the loop whenever `state === 'running'`; with `openState` loading/`cold` and
  `hasMore` false, the first `loadOlder()` is a no-op (shipped behavior) and the
  loop's `stop 'complete' when !hasMore` fires without paging. F-02 says the
  attribute is set “from hasMore”, also capable of showing `complete` before the
  session opens. T-I-06 covers only an already-open FIX-2 session.
- Impact: a restored Files view or an early click can leave the list empty or
  partial after the session opens; R-008's first-activation whole-session
  coverage is not met. This is a material internal contradiction, not just a
  wording issue.
- Correction: define the start/state gate explicitly, e.g. do not start or stop
  until `openState === 'open'`; keep `data-dsh-files-backfill="running"` while
  opening; after open, start if `hasMore`, otherwise complete; add a test that
  mounts the Files view while the session is loading (or restores the Files
  preference) and asserts paging runs. Align §6.8 and F-02 with §4.2.

**F-1-03 — Done-gate pipelines mask failures; §12.1 diverges from G-1/G-3.**

- Spec: §12 preamble (spec.md:1139–1146), G-1 (1148–1155), G-2 (1157–1161),
  G-3 (1163–1172), G-4 (1174–1183), G-5 (1185–1194), G-6 (1196–1203), §12.1
  (1257–1308, especially 1265–1268 and 1274–1276).
- Evidence: the node-based gates (`node --check`, `node --test`, the fixture
  provisioner, the UI checker, the cleanup checker) and the state validator all
  pipe their output to `tee` without `set -o pipefail` or a `${PIPESTATUS[0]}`
  check. In bash the pipeline status is `tee`'s 0, so a failing `node --check`,
  `node --test`, provisioner, or UI checker still exits 0. The spec's own pass
  condition is “the command exits 0”; that condition is not testable as written. §12.1 line 1266 uses `tee "$RUN/static.txt"` (no `-a`)
  after G-1 line 1151 uses `-a`, so the syntax-check line is truncated from the
  exact-command evidence. §12.1's step 3 omits G-3's
  `grep -q "valid: 3 intents, 10 decisions"` (G-3 line 1169), so the exact
  command list does not check the stated state counts.
- Impact: a false PASS is possible on the primary gates; the evidence files can
  be incomplete while the gate command succeeds. This is inadequate verification.
- Correction: add `set -euo pipefail` to the preamble (or check
  `"${PIPESTATUS[0]}"` after each `tee`), make G-1 and §12.1 use the same `-a`
  redirection, add the G-3 count/state-hash assertions to the exact list, and
  include a negative check that a failing unit/integration command fails the
  gate.

**F-1-04 — The live-profile “byte-for-byte restore” gate checks only two files.**

- Spec: SD-08 (spec.md:802), T-S-05 (spec.md:1080), G-7 (spec.md:1205–1224),
  §12.1 (1287–1301).
- Evidence: G-7 snapshots only `/home/rohan/.dsh/profiles/web/package.json` and
  `cordis.patch.yml`; `plugin_manager.installBundle` runs `pnpm add` and
  `selectBundle`, and `removeBundle` runs `pnpm remove`; the plugin-manager
  `diskState()` covers `package.json`, `cordis.patch.yml`,
  `pnpm-workspace.yaml`, and the compatibility file, and its install restore set
  includes `package.json` and `pnpm-lock.yaml` (see
  `dsh-plugin-manager/lib/index.js:1096`, `:2036–2069`, `:1844–1870`). The live
  profile also has `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `cordis.yml`, and
  `node_modules`. A change to the lockfile/workspace/node_modules would not be
  seen by `sha256sum -c` on the two files, so “byte-for-byte” is unproven.
- Impact: the shared live profile could be left changed while G-7 reports PASS.
  This is a destructive-ish shared-resource gate; the restore claim must match
  the evidence.
- Correction: snapshot/verify all profile files the installer can write
  (`package.json`, `cordis.patch.yml`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`,
  `cordis.yml`) and record a before/after directory diff (or narrow the claim to
  “the two managed files restored” and disclose the rest). If `install_bundle`
  cannot be used, use the CLI fallback consistently for both add and remove.

### WARN

**F-1-05 — Several requirements are shipped-contract/agent design with only
nominal human traces; §2.2 overclaims “no requirement is derived from research”.**

- Spec: R-010 (spec.md:203–210), R-011 (212–218), R-012 (220–226), R-014
  (238–243), R-015 (245–261), §2.2 (108–112).
- Evidence: R-012's “no cross-plugin value imports; helpers copied in” is RES-007;
  R-011's loader/no-build specifics are RES-005/RES-007; R-010's exports/dsh
  fields are RES-005; R-015's failure statuses are RES-004; R-014's “no npm
  workspaces / no `.hai` dependency” is a project-root guard, not DEC-009's text
  (DEC-009 only fixes the root and package name). These are sensible build
  constraints, but they are not exact human decisions, and the spec says they
  are not research-derived.
- Impact: the traceability audit (G-9) will overstate human coverage; a future
  reader may treat a shipped-contract constraint as a human requirement.
- Correction: label these as shipped-contract/design constraints or move their
  agent-owned specifics into SD entries with the RES basis, and reword §2.2 to
  distinguish human-authorized behavior from verified-contract constraints.

**F-1-06 — R-015a (preview throw) has no automated test.**

- Spec: R-015a (spec.md:246–249), §10.3–§10.4, §10.6 (R-015 → T-U-03, T-U-08,
  T-I-05, T-I-06, T-I-11).
- Evidence: T-I-04 covers a successful preview; T-I-11 covers native 404/409/422;
  no test injects a throwing `openResource` or an unclaimable address, and R-015a
  is not in the §10.6 mapping.
- Impact: one of five failure branches is unverified; a regression could throw
  into the view/header.
- Correction: add a DOM-free or component test with an injected preview command
  that throws, asserting no row removal and `[data-dsh-files-status="error"]`,
  or drop R-015a's normative requirement and disclose the residual.

**F-1-07 — FIX-3b is a sibling fork, not a child/subagent session; UC-06/T-I-07
do not exercise DEC-008's child/subagent path.**

- Spec: R-009 (spec.md:195–201), UC-06 (885–894), fixture table (980),
  T-I-07 (1066).
- Evidence: FIX-3a and FIX-3b share first user-message id
  `f2f71dce-47bf-495c-b525-d9a80d65d96d`, both have `delegationDepth: 0`, and
  FIX-3b's title is FIX-3a's with `(1)`; FIX-3b's log has its own
  `subagent/catalog` children but no parent link to FIX-3a. It is a fork/copy.
  The table's “nine declarations” is also imprecise: 9 presented events, 12 file
  entries, 7 unique paths.
- Impact: the scope test still proves no cross-session merge, but it does not
  exercise the DEC-008 child/subagent case that the requirement names.
- Correction: relabel FIX-3b as a fork and add a true child/subagent fixture (or
  state that the child/subagent path is structurally identical and unit-covered),
  and fix the “nine declarations” wording.

**F-1-08 — The fixture `workspace.json` storage schema is under-specified.**

- Spec: §6.9 (spec.md:753–758), §10.2 (1022–1037), SD-09 (803).
- Evidence: the shipped workspace storage is the v2 domain
  `workspaceDomainSpec` (`unit` header, `global.initialized/workspaceIds/
  defaultWorkspaceId/archivedSessionIds/pinnedSessionIds`, and a `workspaces`
  table with `path/title/sessionIds/createdAt/updatedAt`), not a flat map. The
  spec gives only W1/W2 ids, membership, and `defaultWorkspaceId = W1`, and
  relies on the provisioner's runtime discovery assertion.
- Impact: the provisioner author must reverse-engineer the domain file; a shape
  change silently invalidates the fixture. The risk is disclosed but the contract
  is not explicit.
- Correction: pin the exact `workspace.json` schema/version and record it (or
  reference the shipped `workspaceDomainSpec` and assert the discovered records),
  keeping the runtime discovery assertion.

**F-1-09 — G-6's “no other stray files” does not allow the canonical
untracked `spec.md`.**

- Spec: G-6 (spec.md:1196–1203), G-8 (1233–1243), §3.1 (273–286).
- Evidence: at review time `git status --porcelain` is
  `?? logs/hai-build-loop/` and `?? spec.md`; the base commit has no `spec.md`.
  Unless the build loop commits the spec (not authorized in the spec), G-6's
  pass condition would flag `spec.md` as a stray file.
- Impact: a correct build can fail G-6, or the runner may ignore a real stray.
- Correction: allow the canonical spec path (and the run directory) explicitly
  in G-6, or have G-6 use a baseline-diff allowlist.

**F-1-10 — The pre-build spike's FIX-1 description contradicts the pinned
fixture.**

- Evidence: `logs/hai-build-loop/01-integration-harness-spike.md:29` says
  “(597 KB, many turns; one deliverables/presented event at seq 689 …)”; the
  pinned FIX-1 log is 963736 bytes / 1 turn (699 events). The spec's own fixture
  table is correct.
- Impact: the build loop may use the spike's stale fixture assumption (e.g.,
  “many turns” for the Chat regression test) instead of the verified fixture.
- Correction: correct the spike or add a note that the spec's fixture table is
  authoritative; re-run the isolated fixture discovery for FIX-1 before relying
  on it.

**F-1-11 — R-015's narrow catches are unrequested relative to the repo policy
(but are bounded, not blanket).**

- Spec: R-015a–d (spec.md:245–261), §4.2 line 460, §6.4 non-normative fallback.
- Evidence: R-015a requires catching `openResource`; R-015b requires handling a
  rejected POST; §4.2 requires treating a thrown `loadOlder` as no-progress;
  §6.4 suggests an empty face when the binding is absent. The repo's AGENTS.md
  says “Do NOT add try/catch unless explicitly asked”; the spec's handling is
  narrow and its purpose is explicit, but the human has not asked for it.
- Impact: the build would add narrow catches and a fallback the human did not
  request; this is a policy risk, not a product contradiction.
- Correction: confirm the failure behavior with the human, or implement the
  observable failure states without broad catches (validation before the call;
  a single command-boundary catch) and keep §6.4's fallback non-normative/disclosed.

### NIT

**F-1-12 — R-006 “absolute address otherwise” conflicts with O-2's
session-scoped address wording.** R-006 (spec.md:165–172) says “absolute address
otherwise”; O-2 (469–480) and the shipped `fileAddressFor` always produce a
`dsh-resource://file/session/<id>/…` address carrying the absolute path.
Clarify to “session-scoped address whose path is the absolute path”; otherwise a
builder may use `absoluteFileAddress`.

**F-1-13 — T-I-05's “metadata GET observed once” may count the shipped delivery
card's own `api/present.host` fetch.** Scope the count to requests after the menu
click and before the action, or clear the request log; otherwise the test can
see a second request from the transcript card.

**F-1-14 — §10.1's `--url` mode says “the same checks apply”.** The fixture
checks depend on the staged fixture sessions; a live page without those sessions
cannot run the same checks. Limit `--url` to a target containing the fixtures or
list the subset that applies.

**F-1-15 — §6.5's `FilesViewProps extends FilesInjectedFace` includes `hooks`,
but the renderer replaces `hooks` with `useEventWindow` (§6.4).** Adjust the
sketch type to expose `useEventWindow` and drop `hooks` from the component props.

**F-1-16 — F-06's parenthetical is garbled** (“no older pages matter for
declarations only if hasMore is false; if paging ran it still ends
complete/incomplete with zero rows”). Rewrite as: “If `hasMore` is false the
state is `complete`; if paging ran, it ends `complete`/`incomplete` with zero
rows.”

**F-1-17 — T-I-09's “no request URL contains llm/completions” is a brittle
heuristic.** The isolated app may fetch model/settings routes whose URL contains
`llm`; scope the assertion to model completion endpoints (or record the network
log and assert no completion response) instead of a substring rule.

## Verified trace coverage (independent)

| R | Claimed source | Result |
| --- | --- | --- |
| R-001 | DEC-001, INT-001 | Covered; DEC-001 supports local bundle, inert Host row, no patches, no Host/session-format change. |
| R-002 | DEC-002, INT-001 | Covered exactly (id `files`, label literal `Files`, order 5; chat 0 / trajectory 10 verified). |
| R-003 | DEC-003, INT-001 | Covered; event window and fold verified; no prose/card/delivery source. |
| R-004 | DEC-004, INT-001 | Covered; identity/order/latest/coordinates/validation verified by fixture fold. |
| R-005 | DEC-005, INT-001 | Covered; entry unconditionally registered; blank-session strip boundary is disclosed and is a shipped rule. |
| R-006 | DEC-006, INT-001 | Covered; actual helper is session-scoped `fileAddressFor`; R-006 wording NIT F-1-12. |
| R-007 | DEC-006, INT-001 | **Partial:** “exactly two actions” overreads DEC-006 and excludes H2's copy path — HUMAN_ESCALATION F-1-01. Route/availability logic otherwise verified. |
| R-008 | DEC-007, INT-001 | Covered in text; **contradicted by §6.8/F-02 start logic** — SPEC_BLOCKER F-1-02. |
| R-009 | DEC-008, INT-001 | Covered; FIX-3b is a sibling fork, so the child/subagent case is not exercised — WARN F-1-07. |
| R-010 | DEC-009, INT-001 | Root/name covered; exports/private/type/dsh manifest fields are shipped-contract/design, not exact DEC-009 — WARN F-1-05. |
| R-011 | DEC-001, DEC-009, INT-001 | Loader/no-build specifics are RES-005/RES-007, nominal human trace — WARN F-1-05. |
| R-012 | DEC-001, INT-001 | No-cross-plugin/copy-helper specifics are RES-007, nominal human trace — WARN F-1-05. |
| R-013 | DEC-001, INT-001 | Read-only/no-new-storage is an extension of the no-Host-change DEC; reasonable, nominal — WARN F-1-05. |
| R-014 | DEC-009, DEC-001, INT-001 | `.hai`-unchanged/no-workspaces is a project-root guard, not DEC-009 text — WARN F-1-05. |
| R-015 | DEC-006, DEC-007, INT-001 | Failure branches are agent design; R-015a untested; narrow catches — WARN F-1-05/F-1-06/F-1-11. |
| R-016 | DEC-003, INT-001 | Covered; live window consequence of the event source. |

Coverage result: all DEC-001 … DEC-009 have at least one R; all R have a source;
R-007 is the only R that conflicts with a human-approved record (copy path); the
broad traces above are design/contract constraints, not fake IDs.

## FAIL evidence

- F-1-01 is a HUMAN_ESCALATION: H2 (human `explicit_selection`, state.yaml:33–40)
  and the human-approved recon brief list “copy path”; DEC-006
  (state.yaml:104–109) omits it; R-007 encodes “exactly two”; SD-10 and §8.1
  declare no conflict; M-07 defers the human decision to a post-build manual
  check. The spec's §2.1/§8.1 authority-model statement contradicts the skill's
  Authority Model.
- F-1-02 is a SPEC_BLOCKER: §4.2's deferral rule is contradicted by §6.8/F-02's
  start/complete computation, so R-008 can be missed when the view mounts during
  session opening.
- F-1-03 and F-1-04 are SPEC_BLOCKERs: the done-gate pipelines mask exit codes
  and the live-profile restore claim is verified only for two of the files the
  installer can change.
- Fixture/ground-truth checks pass independently (all five logs, all declared
  files, all folds, titles, initial FIX-2 page, and the FIX-3b-only path list).
- Shipped-contract claims pass (list/order/label/only-active/tab DOM,
  event window/loadOlder/page bounds, present payload/emit condition, per-turn
  deliverables fold, preview address/sidebar API, present routes/statuses,
  client loader/baseline `react`, locale, DOM attributes).
- Toolchain checks pass (Node 24.21.0, pnpm 12.8.1, dsh 0.2.0-rc.2, Playwright
  1.62.1, `.hai` scripts).
- `spec.md` sha256 at review start and end:
  `fff8c3132add703848d86614224aae247a196b20472ed6e8c97b3e4205d5a787`;
  `.hai/state.yaml` sha256 at review start and end:
  `4bb5fdb6f630aee3601ef51d618e84c7d86f346060f3064c99c2fd5cefc9b75a`.
  Neither changed during the review.

## Reviewer attestation

I read the canonical spec and authority file directly; I did not use a writer
summary, trace table, or claimed verdict as evidence. I did not modify `spec.md`,
`.hai/state.yaml`, project source, the profile, or any session. I wrote only this
evidence file. I did not commit, install/remove bundles, or run the integration
harness.
