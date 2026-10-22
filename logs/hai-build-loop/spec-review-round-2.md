# SPEC_REVIEWER — round 2 evidence

- Date: 2026-10-22 (America/New_York)
- Workspace (verified): source_root `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab`;
  worktree_root `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab`;
  branch `hai/INT-001-files-tab`; base_commit `f2f983823fba5eee575a675ff29c756bf6fc4238`.
- session_id: `session-dade5d78-7944-450b-83c7-fad5f95fc37e`
- Verdict: **FAIL**

## Artifacts under review

| Artifact | sha256 | Lines / bytes | Notes |
| --- | --- | --- | --- |
| `spec.md` | `28bc6c4ddfa2a66c05ab4a74e50c374c56134a67e038b10170c831c6aaecbb43` | 1883 lines / 124829 bytes | spec version `v2` |
| `.hai/state.yaml` | `fd260550420f5f04b2ae29fe72ddec49107b1119f5e60f40eab7d3796225f0c2` | 341 lines | `captured_through` `tool-result:session-dade5d78-7944-450b-83c7-fad5f95fc37e:seq-853` |

Re-hashed at the end of the review: both hashes unchanged. I wrote only this file.
I did not modify `spec.md`, `.hai/state.yaml`, `.hai/` tooling, project source, or commit.
Live-profile disclosure: I ran the spec's own G-7 control-dump command once
(`DSH_HOME="$HOME/.dsh" dsh --profile web --dump-config`). It rewrote
`~/.dsh/profiles/web/cordis.yml` with the shipped constant; the content hash is
unchanged (`c300dcf2…`; the file already held exactly that constant) and its
mtime changed. This is finding F-2-02. No package.json, lockfile, patch file, or
node_modules entry of the live profile was written. My installer experiments ran
in disposable `/tmp/dsh-test-home*` profiles, not in `~/.dsh/profiles/web`.

## State validation

```bash
cd /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab/.hai
./node_modules/.bin/tsx scripts/validate-state.ts state.yaml
# valid: 3 intents, 10 decisions, 1 instructions, 7 research, 5 assumptions,
# 4 observations, 0 unapproved actions, 5 evidence, 0 open questions
```

The validator output matches the spec header exactly (including `1 instructions`),
and H4 / overwritten DEC-006 / INS-001 are present:

- H4: `.hai/state.yaml:64-72` (verbatim answer + `error_handling` and
  `row_actions` selections, source_ref seq-837,seq-853).
- DEC-006: `.hai/state.yaml:114-121` — viewer-only row interaction, no menu,
  native open, reveal, or copy path; evidence `[H2, H4]`.
- INS-001: `.hai/state.yaml:140-146` — narrow exception handling at exactly the
  preview command and the history-backfill paging step; evidence `[H4]`.
- `snapshot.captured_through`: `.hai/state.yaml:9`.

## Sources read (independently; no writer summary used)

- `/home/rohan/.claude/skills/hai-spec-loop/SKILL.md` (contract, authority model,
  reviewer checks, verdict taxonomy, stop conditions, anti-patterns).
- `.hai/state.yaml` in full (341 lines).
- `spec.md` in full (1883 lines).
- `logs/hai-build-loop/spec-review-round-1.md` (all 663 lines).
- `logs/hai-build-loop/02-human-escalation-resolution.md` and
  `logs/hai-checkpoint/session-dade5d78-7944-450b-83c7-fad5f95fc37e/2026-10-22T20-21-51/human-answers.json`
  (tool-result seqs 837/853).
- `logs/hai-build-loop/01-integration-harness-spike.md` (the corrected FIX-1 line).
- Installed 0.2.0-rc.2 packages under
  `/home/rohan/.local/share/mise/installs/node/24.21.0/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/`
  (contracts and source cited below).
- Six pinned session logs under `~/.dsh/sessions/` and every declared file.
- `~/.dsh/storages/workspace.json`; live profile `~/.dsh/profiles/web` (read-only
  except the disclosed dump write).
- Local pattern `/home/rohan/1_Projects/dsh_plugins/dsh-turn-rewind/{package.json,index.js,cordis.patch.yml,client.js}`;
  `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai/node_modules/playwright`.

## Exact commands run (read-only unless noted)

```bash
cd /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab
sha256sum spec.md .hai/state.yaml; wc -l spec.md .hai/state.yaml
git status --porcelain; git ls-tree -r --name-only f2f983823fba5eee575a675ff29c756bf6fc4238
cd .hai && ./node_modules/.bin/tsx scripts/validate-state.ts state.yaml

# fixture re-derivation: zstd -dc each log + JSONL parse in a Node script;
# header, event/turn counts, every deliverables/presented payload, and the
# exact-path / max-(seq,index) / latest-description-including-absence fold.
zstd -dc ~/.dsh/sessions/--home-rohan-1_Projects-dsh_ios_app--/session-f027af7b-.../session.v4.jsonl.zstd
zstd -dc ~/.dsh/sessions/--home-rohan-1_Projects-lightwell--/{session-d1225ddc,session-157218c4,session-b072e824,37f5a024,session-89eaa811}-.../session.v4.jsonl.zstd
sha256sum <the six logs>; stat -c '%s' <the six logs>
sha256sum /home/rohan/1_Projects/dsh_ios_app/docs/research/RESEARCH_deepseek_harness.md \
  /tmp/term_evidence.png /tmp/slack_preview.png /tmp/lw/ef-bakeoff-waterfall.html \
  /tmp/lw/shiv_sheet.xlsx /tmp/lw/two-sink-decomposition.md
for p in /tmp/lw/report_site/index.html /tmp/lw/sankey.svg /tmp/lw/remediation-rootcause-draft.md /tmp/lw/known_repos_additions.yaml /tmp/lw/sankey_qa.png; do test -e "$p" || echo "MISSING $p"; done
node -e '<parse ~/.dsh/storages/workspace.json; print unit/global/record keys>'

# shipped-contract spot checks (grep/sed/read only)
dsh --version; node -v; pnpm --version
dsh --profile web --dump-config > /tmp/dumpconfig.out   # DISCLOSED live write, F-2-02
grep -E '^(- id: |  name: )' /tmp/dumpconfig.out
DSH_HOME=/tmp/dsh-test-home dsh --profile hai-files-tab-fixture --from-default-profile web --dump-config
# disposable installer experiment (fake local bundle, not the worktree bundle):
DSH_HOME=/tmp/dsh-test-home2 dsh plugin --profile fb add /tmp/fakeplugin; ... remove ...
# gate-command probes (in /tmp/spectest, Node 24.21.0, type:module):
node --check index.js; node --check client.js; node -e 'require("./package.json")'
node --test --test-reporter=tap tests/            # FAILS: Cannot find module .../tests
node --test --test-reporter=tap 'tests/*.test.mjs'  # # fail 0, exit 0
node --test --test-reporter=tap bad.test.mjs      # # fail 1, exit 1
```

## 1. Authority coverage

- INT-001 and DEC-001…DEC-009 are covered by R-001…R-016; DEC-010 belongs to the
  completed INT-003 and is correctly excluded (`.hai/state.yaml:157-169`).
- H1–H4 are treated as human evidence for the DEC/INS text, not as a second
  requirement set (spec §2.1). H4 is the only later human record and it
  unambiguously selects viewer-only rows; the H2 `actions` line remains historical
  evidence and is superseded by H4/DEC-006 (residual authority note in F-2-03).
- INS-001 is cited exactly where the two catches are specified (R-015, §6.4,
  §4.2, T-U-13) and nowhere else. T-U-13's exactly-two-catch scan enforces that.
- DEC-006 (as overwritten) is implemented without a row menu, native open,
  reveal, copy path, or `api/present.*` call: §1.2, R-006/R-007, F-04,
  §6.6, §6.7, UC-05, T-I-05, T-I-10, M-07. No residual implementation path for
  the withdrawn actions exists; remaining mentions are explicit withdrawals
  (F-04, SD-10, ASM-003) and are not normative.
- No untraced normative language: 50 uppercase `MUST`/`MUST NOT` occurrences, all
  inside §2.3 R-001…R-016 (the only occurrence outside that range is the header
  sentence at `spec.md:22` describing the rule itself).
- ASM-001…ASM-011 remain visibly soft with consequences; ASM-003 and SD-10 are
  retired for ID stability; no ASM/OBS/RES is used as the sole source of an R.

## 2. Internal consistency

- §2.3 R-003/R-004/R-016 match §4.1 I-1/I-2, §4.2 fold rules, §4.3 O-1/O-2,
  §5 F-02/F-05/F-06/F-07, §6.6 DOM, §9 UC-01…UC-10, §10.3/§10.4, and §10.6.
- R-006/O-2 match the shipped `fileAddressFor`/`sessionFileAddress` exactly:
  backslash normalization, `./` stripping, absolute-inside-cwd, absolute-equal-cwd
  (empty path), absolute-outside-cwd (inside the session address), per-segment
  encoding with `:` kept literal, no absolute-address form.
- R-008 / §4.2 / §6.8 / F-02 / F-06 / UC-04 / UC-10 / T-U-08 / T-I-11 all agree on
  the pre-open gate: `openState === 'open'` is required before start or completion;
  a pre-open `hasMore: false` is ignored; the status stays `running` while
  cold/loading; error maps to `incomplete`; no timers or retries.
- R-005's blank-session caveat is a shipped strip rule, disclosed and non-normative;
  the entry itself is registered unconditionally.
- R-015's preview/backfill/malformed branches map to F-07a/b/c, §6.4, §6.6 and
  T-U-13; the only two catches are the INS-001 boundaries.
- The withdrawn v1 concepts are consistently removed: F-04, SD-10, ASM-003,
  T-U-06, T-I-05/10/11 replacements, and the §6.7 locale-key table.
- Residual consistency gaps are F-2-04 (§6.8 re-entry guard), F-2-03 (DEC-004
  residue), and F-2-06 (§3.3 present.host claim). No contradictory flow, dead R,
  or test mapping to a nonexistent ID was found.

## 3. Fixture ground truth (re-derived from the real logs)

All six logs exist, are byte-identical to the recorded sha256, and match the
recorded sizes and headers:

| Fixture | id | sha256 | bytes | events / turns | re-derived fold |
| --- | --- | --- | --- | --- | --- |
| FIX-1 | `session-f027af7b-ffb0-44d2-bde6-b407af1893ad` | `1887bf15…ecc` | 963736 | 699 / 1 | one row `docs/research/RESEARCH_deepseek_harness.md`, seq 689 index 1, latest description — matches |
| FIX-2 | `session-d1225ddc-6cef-49da-a690-91539bb351fa` | `cfcbde61…bfe` | 2254590 | 1519 / 26 | `/tmp/term_evidence.png` (902,0) then `/tmp/slack_preview.png` (863,0); last turn starts 1482/1510 — matches |
| FIX-3a | `session-157218c4-2366-40b3-8398-e6520e1df759` | `0981f54f…aad` | 437614 | 330 / 2 | `/tmp/lw/shiv_sheet.xlsx` (323,1) then `/tmp/lw/ef-bakeoff-waterfall.html` (323,0) — matches |
| FIX-3b | `session-b072e824-afbf-49e3-b7cc-ddda6aa36924` | `725fdf12…6c2` | 1405612 | 1123 / 23 | 9 presented events / 12 entries / 7 unique paths; the seven rows and coordinates in §10.2 match exactly |
| FIX-3c | `37f5a024-6fba-48a6-abab-82389aa1dae7` | `472b9bc1…8a8` | 216281 | 143 / 1 | one row `/tmp/lw/two-sink-decomposition.md` (136,0) — matches |
| FIX-4 | `session-89eaa811-f448-480e-a221-7d78c7c00567` | `cac31e5e…bf8` | 49574 | 49 / 1 | no presented events — empty |

Headers: FIX-3c has `origin: "subagent"`, `parentSession` = FIX-3b, and
`delegationDepth: 1`; FIX-3b has `isSeeded: true`, `parentSession` = FIX-3a,
`delegationDepth: 0`; FIX-3b's log carries the child catalog at seq 737
(`childId: 37f5a024…`, `mode: continuable`). Session titles match §10.2,
including FIX-3b's `(1)` suffix and FIX-3c's `READ-ONLY recon. Do not modify`.

Referenced files: all six pinned files exist with the exact recorded sha256 and
bytes (`RESEARCH_deepseek_harness.md` 110268; `term_evidence.png` 286642;
`slack_preview.png` 194955; `ef-bakeoff-waterfall.html` 32069;
`shiv_sheet.xlsx` 71801; `two-sink-decomposition.md` 9548). The other five
FIX-3b-only declared paths also exist on disk (not hash-pinned in §10.2; no
preview test depends on them).

`workspace.json`: the live file is the shipped v2 domain
(`unit {name:"workspace",version:2}`, `global` with initialized/workspaceIds/
archivedSessionIds/pinnedSessionIds, `tables.workspaces` records with
path/title/sessionIds/createdAt/updatedAt). The pinned JSON in §10.2 matches the
`workspaceDomainState`/`workspaceRecord` shapes; `defaultWorkspaceId` is optional
(absent in the live file); `sessionIds` order is display order
(`dsh-workspace/lib/types/spec.d.ts:12-13, 34-68`). FIX-3c is staged on disk and
correctly absent from `sessionIds` because the sidebar filters `origin:"subagent"`
(`dsh-client-ui-workspace/lib/client.js:357-358`).

## 4. Shipped-contract spot checks

| Claim (spec) | Verified source | Result |
| --- | --- | --- |
| `conversation.view` list/session; owner props; ascending order; only-active mount; `[data-conversation-tabs]` `role="tab"`; strip `!hideChrome && tabs.length > 1`; chat 0 / trajectory 10; trajectory filtered by dev-tools | `dsh-client-ui-conversation/lib/{client.js,types/client/contract/slots.d.ts}`; `dsh-client-ui-slots/lib/{index.js,types/index.d.ts}`; `dsh-client-ui-chat`, `dsh-client-ui-trajectory` registrations | PASS |
| List entries accept `{id, order, label}`; label string or thunk | `dsh-client-ui-slots/lib/index.js:221,263`; `resolveSlotLabel` | PASS |
| `SessionBinding {sessionId, session, eventSource, ctx}`; event window `{entries, hasMore, revision, change}`; `SessionSnapshot.openState/hasMore/loadingOlder`; `SessionFace.loadOlder()/getSnapshot()` | `dsh-api-session-controller/lib/types/client/contract/{events,snapshot,session}.d.ts`, `.../sessions/service.d.ts`; `SessionFace = ISession & ObservableSnapshot` | PASS |
| `HISTORY_PAGE_OPTIONS {maxMessages:500, turnWindow:{minMessages:50, minTurns:2}}`; `loadOlder()` no-op on not-open/!hasMore/loading; never throws | `.../sessions/session.js:20-21, 313-332` (`PAGE_MESSAGES = 50`, catch console.error) | PASS |
| present emits `deliverables/presented {turn, callId, files}` only after a non-error tools/result; validates regular files | `dsh-tool-present/lib/index.js:81-120`, `lib/types/types.d.ts`; `dsh-session/lib/types/known-event-types.js:35` | PASS |
| `isPresentedData`/`isPresentedFile` validation matches I-2 | `dsh-client-ui-deliverables/lib/client.js:299-333` | PASS |
| per-turn deliverables fold; no session-wide list | `dsh-client-ui-deliverables/lib/client.js:1153-1197` | PASS |
| `present.open`/`present.host` only through the delivery-card per-file menu | `dsh-client-ui-deliverables/lib/client.js:1655-1656, 397-433` | **FAIL (F-2-06): the card auto-loads `api/present.host` on mount** |
| `fileAddressFor`/`sessionFileAddress` behavior and `openFile` via `ctx.sidebarRight.openResource` | `dsh-util-workspace-path/lib/index.js:28-31,169-176`; `dsh-client-ui-chat/lib/client.js:12423-12430` | PASS |
| `openResource` throws for an unclaimed address | `dsh-client-ui-sidebar-right/lib/client.js:6443-6446, 8812-8824` | PASS |
| document/text preview `patterns:["dsh-resource://file/**"]`, session-scope `canOpen`, preview DOM attrs | `dsh-client-ui-sidebar-documentpreview/lib/client.js:1082-1086, 839, 1585, 4743, 988` | PASS |
| loader `window.__ModuleLoader__.load({id,factory})`, sync `require`, baseline `react`, `dsh.client` manifest fields | `dsh-client-modules/lib/types/client/manifest.d.ts:44-70`; `dsh-client-modules/lib/index.js`; turn-rewind pattern | PASS |
| locale `ctx.locale.register(ns,{en,zh})`, entry `locale` synthesizes `t` | `dsh-client-locale/lib/client.js:922,1387-1414`; renderer locale seat | PASS |
| per-session conversation store key `dsh.conversation.<sessionId>` and `dsh.sessions.current` `{sessionId}` | `dsh-client-store/lib/index.js:147-152`; `dsh-client-ui-conversation/lib/client.js:3166-3220`; `dsh-client-ui-workspace/lib/client.js:761,982` | PASS |
| sidebar hides `origin:"subagent"` | `dsh-client-ui-workspace/lib/client.js:357-358` | PASS |
| workspace v2 domain shape | `dsh-workspace/lib/index.js:255-257`; `lib/types/spec.d.ts`; live `workspace.json` | PASS |
| plugin-manager: `runPluginCommand` → pnpm → `reconcile`; saved files package.json + pnpm-lock.yaml; `.plugin-manager/logs/operation-*`; `DSH_HOME` honored | `dsh-plugin-manager/lib/index.js:238-267, 446-461, 1096`; `dsh/lib/plugin-BGnVfe_D.js`; `dsh-home-paths/lib/index.js:73-75` | PASS |
| `dsh --dump-config` is read-only | `dsh/lib/profile-boot-BZ2ZjNWi.js:185-190` | **FAIL (F-2-02): writes `<profile>/cordis.yml` on every call** |
| local installer add/remove on a disposable profile | `/tmp/dsh-test-home2` with a fake `@local/dsh-files-tab` | PASS offline; dump row exactly `- id: files-tab` / `  name: '@local/dsh-files-tab'`; remove restores package.json+lock on a second cycle |

## 5. Gates / testability

- Exit-code discipline (F-1-03) is implemented: `set -Eeuo pipefail` + `ERR` trap
  writing `gates.exit-codes.txt`; G-0 proves `node --check`, `node --test`, and a
  failing `tee` pipeline are detected. I reproduced the three probes on Node
  24.21.0: invalid syntax exits 1, a failing test exits 1 with `# fail 1`, and
  `false | tee` under `pipefail` exits 1.
- G-1/G-3 in §12 and §12.1 are semantically identical (only formatting/comment
  differences); G-3 carries both the exact state hash and the validator-count
  assertion; G-1 uses `tee` then `tee -a` consistently.
- **G-2 is not executable as written**: `node --test --test-reporter=tap tests/`
  treats `tests/` as a module path on Node 24.21.0 and exits 1 with
  `Cannot find module '<...>/tests'` before running any test. The same command
  appears in §10.1 and §12.1. This is F-2-01.
- G-4/G-5 are script gates; the CLI facts they rely on are real (`--from-default-profile`
  creates a profile and `--dump-config` exits 0; `--port 0`/`--no-open` exist;
  isolated profile install works offline; Playwright 1.62.1 is present).
- G-6's allowlist matches the current untracked/modified set (`spec.md`, `logs/`,
  `state.yaml`, `devlogs.md`, scaffold/tests/integration). G-7's copy/row-delta/
  residue logic works in a disposable experiment; the live-profile claim is
  undermined by F-2-02 and the round-trip precondition in F-2-07.
- G-9 only checks that `TRACEABILITY.md` exists and contains `Escalations: none`;
  it does not verify the required R→test mapping (F-2-09).
- No gate depends on the human-authenticated live 3080 page, makes live model
  calls, installs from the network, writes `~/.dsh/sessions`, or mutates the live
  profile's content. Failure-path cleanup is missing (F-2-08).

## 6. Scope and anti-patterns

- One canonical spec; no duplicate/parallel contract; stable R/F/UC/SD/ASM IDs;
  removed items are explicitly marked (F-04, SD-10, ASM-003, T-U-06).
- No shipped-package edit, no Host API/route/session-format change, no product
  behavior beyond INT-001; the viewer-only surface matches H4/DEC-006.
- No scope creep found: `tests/`, `integration/`, locale dictionaries, and the
  isolated profile are verification/support, not new product behavior.

## Round-1 finding dispositions

| ID | Round-1 category | v2 disposition | Evidence |
| --- | --- | --- | --- |
| F-1-01 | HUMAN_ESCALATION | **Fixed by human answer**: H4, overwritten DEC-006, INS-001; spec is viewer-only; §8 "None" is now correct. Residual authority-residue note F-2-03. | state.yaml:64-72,114-121,140-146; spec.md:83-85,104-121,223-232,929-937 |
| F-1-02 | SPEC_BLOCKER | **Fixed**: R-008, §4.2 start/next decisions, §6.8, F-02, T-U-08, T-I-06, T-I-11 all gate on `openState === 'open'`; pre-open `!hasMore` cannot complete. Residual re-entry ambiguity F-2-04. | spec.md:234-248,538-566,835-861,615-625,1260,1283,1288 |
| F-1-03 | SPEC_BLOCKER | **Fixed for masking** (pipefail, ERR trap, G-0, §12.1/G-1/G-3 alignment, G-3 count), **but the unit gate remains broken** → F-2-01. | spec.md:1368-1375,1392-1415,1417-1429,1443-1453,1595-1605,1629-1766 |
| F-1-04 | SPEC_BLOCKER | **Fixed in design** (copy, five managed files, link absence, residue, live hashes, honest scope), **but the live claim "never written" is false** → F-2-02; pnpm round-trip precondition → F-2-07. | spec.md:922,1502-1573,1862-1871 |
| F-1-05 | WARN | **Fixed**: §2.2 trace-honesty paragraph labels shipped-contract/design constraints; R-010..R-015 are not claimed as verbatim human text. | spec.md:146-155 |
| F-1-06 | WARN | **Partially fixed**: T-U-13 tests `attemptPreview`/`rowModels`, but no rendered-DOM assertion for the visible status → F-2-05. | spec.md:1265 |
| F-1-07 | WARN | **Fixed**: FIX-3c is a true subagent child (verified header/catalog); T-U-14 + T-I-07 prove parent exclusion with the child log staged; sidebar filter disclosed. | spec.md:1135,1146,1266,1284; Appendix B.4 |
| F-1-08 | WARN | **Fixed**: pinned v2 `workspace.json` shape in §10.2; verified against the shipped schema and live file. | spec.md:1200-1248 |
| F-1-09 | WARN | **Fixed**: G-6 allowlist includes `spec.md` and `logs/`. | spec.md:1488,1753 |
| F-1-10 | WARN | **Fixed**: spike now reads 963736 bytes / 1 turn / 699 events. | 01-integration-harness-spike.md:29 |
| F-1-11 | NIT | **Fixed**: INS-001 explicitly authorizes the two boundaries; R-015 and T-U-13 enforce exactly two catches. | state.yaml:140-146; spec.md:303-321,1265 |
| F-1-12 | NIT | **Fixed**: R-006/O-2 always session-scoped; verified `fileAddressFor`/`sessionFileAddress`. | spec.md:210-221,573-585 |
| F-1-13 | NIT | **N/A**: no row menu/metadata fetch remains; T-I-10 scopes the network assertion to `api/present.open`. | spec.md:1287 |
| F-1-14 | NIT | **Fixed**: `--url` is diagnostic; fixture-missing checks record `skipped` and cannot pass. | spec.md:1089-1092 |
| F-1-15 | NIT | **Fixed**: `FilesViewProps extends Omit<FilesInjectedFace,'hooks'>` + `useEventWindow`. | spec.md:777-786 |
| F-1-16 | NIT | **Fixed**: F-06 rewritten with the correct complete/incomplete wording. | spec.md:647-652 |
| F-1-17 | NIT | **Fixed**: T-I-09 asserts scoped model-completion endpoints from the recorded network log. | spec.md:1286 |

## Findings

### HUMAN_ESCALATION

None. The H4 answer is recorded and checkpointed; no unresolved human-owned
decision blocks a trustworthy spec.

### SPEC_BLOCKER

**F-2-01 — The unit-test gate command cannot run on the pinned Node version.**

- Spec: §10.1 `spec.md:1074-1077`, G-2 `spec.md:1433-1441`, §12.1 step 3
  `spec.md:1666-1670`.
- Evidence: on Node 24.21.0 (the pinned runtime, spec.md:20), in a disposable
  `type:module` package containing `tests/a.test.mjs`,
  `node --test --test-reporter=tap tests/` exits 1 with
  `Error: Cannot find module '<dir>/tests'` / `not ok 1 - tests` / `# fail 1`;
  it never runs the test file. `node --test --test-reporter=tap 'tests/*.test.mjs'`
  exits 0 with `# fail 0`; the same holds for no-argument auto-discovery.
- Impact: G-2 can never pass as written, so the T-U-01…T-U-14 suite (and the
  F-1-02/F-1-06 regression coverage) is never executed; every later gate is
  unreachable in the ordered list. This is a gate executability defect, not a
  style issue.
- Correction: use a file/glob form, e.g.
  `node --test --test-reporter=tap "tests/**/*.test.mjs"` (or
  `node --test --test-reporter=tap` with test-file naming that cannot pick up
  `integration/*.mjs`), and update §10.1, G-2, and §12.1 step 3 consistently.

**F-2-02 — G-7 writes to the live profile although the spec promises it is never written.**

- Spec: SD-08 `spec.md:922` ("the live profile itself is only hashed before and
  after (never written)"), G-7 `spec.md:880, 1514, 1571-1573` ("copy only; the
  live profile is never written"; "the only live reads are sha256sum, ls, and a
  read-only --dump-config"), Appendix B.2 `spec.md:1866-1871`.
- Evidence: the G-7 command
  `DSH_HOME="$HOME/.dsh" dsh --profile web --dump-config > "$RUN/live-control-dump.txt"`
  calls `prepareProfile`, which unconditionally executes
  `writeFileSync(join(profile.dir, PROFILE_ROOT_FILENAME), PROFILE_ROOT_CONFIG)`
  (`dsh/lib/profile-boot-BZ2ZjNWi.js:185-190`; `PROFILE_ROOT_FILENAME = "cordis.yml"`).
  I ran that exact command at review time: `~/.dsh/profiles/web/cordis.yml` had
  its mtime changed to 2026-10-22 16:45:48; its content is the shipped constant
  (sha256 `c300dcf2ebc5f02062d6591268d29d3db6fe45e0cb138f5467276fe2ba06076e`,
  identical before/after and identical to the fresh-profile constant). The
  content hash assertions therefore pass today, but the spec's categorical
  "never written/read-only" claim is false.
- Impact: a build gate writes a file in the shared live profile. It is harmless
  only while the file equals the shipped constant; a user-edited `cordis.yml`
  would be overwritten by the dump and only afterwards detected by
  `sha256sum -c` (data loss before the failure). The claimed read-only proof is
  not what the gate does.
- Correction: either (a) run the live control dump against a second disposable
  copy (and describe the copy-fidelity proof accordingly), or (b) keep the live
  dump but snapshot/restore `cordis.yml` around it and assert it equals the
  shipped constant before/after, and (c) update SD-08, G-7, and Appendix B.2 to
  state that `--dump-config` rewrites `cordis.yml` with the shipped constant.

### WARN

**F-2-03 — DEC-004 still says seq/index are "for native open"; the spec silently reinterprets it.**

- Spec: R-004 `spec.md:184-194` ("latest `(seq,index)` retained for ordering and
  row attributes only"; "MUST NOT be sent to any server (no native-open request
  exists)"), §2.1 `spec.md:104-106`, §4.2 `spec.md:518-527`.
- Authority: DEC-004 `.hai/state.yaml:104-108` says "using the latest description
  and the latest event seq/index **for native open**." DEC-006 was overwritten
  for viewer-only; DEC-004 was not annotated. H4 is later and unambiguous, so the
  behavior is correct, but the authority file now contains a normative clause
  that the spec cannot satisfy.
- Impact: an auditor sees a human-approved clause silently dropped; the spec's
  statement that it resolves no conflicts is slightly overstated.
- Correction: add one line in §2.1 (and/or SD-11/§8) that H4/DEC-006 supersede
  DEC-004's "for native open" purpose, and that seq/index are retained only for
  ordering and the declared DOM attributes; optionally amend DEC-004 in a future
  checkpoint. No behavior change required.

**F-2-04 — §6.8 can start overlapping backfill loops; the once-per-activation rule is not shown.**

- Spec: §4.2 `spec.md:560-563` ("The loop is started at most once per
  activation"), SD-04 `spec.md:918`, §6.8 `spec.md:835-861`.
- Evidence: §6.8 re-enters on "every snapshot change while mounted" and guards
  only `if state is terminal: return`; while the first loop is running the state
  is `running` (not terminal), and `startBackfill` returns `'page'`, so a literal
  implementation can start a second loop. `loadOlder()` is a no-op while another
  page is loading (§3.3 item 4), so the second loop's `nextBackfill` can see no
  progress and set `incomplete` while the first loop is still successful.
- Impact: a spurious "Some older files may be missing" status and duplicate
  paging, undermining R-008's whole-session completion.
- Correction: add an explicit `started` guard to the §6.8 pseudocode (start the
  loop once; re-evaluate only while `wait`), and add a unit/component test that
  snapshot churn during paging does not start a second loop or mark `incomplete`.

**F-2-05 — R-015's visible failure statuses have no rendered test.**

- Spec: R-015a/b `spec.md:303-321`, §6.6 `spec.md:795-800`, T-U-13
  `spec.md:1265`, mapping `spec.md:1324`.
- Evidence: T-U-13 tests `attemptPreview`, `rowModels`, `attemptPage`, and
  `nextBackfill` (pure helpers). No test asserts
  `[data-dsh-files-status="error"]` on the failed row, that the rendered row set
  is unchanged after a throw, or that `[data-dsh-files-backfill-label]` appears
  for `incomplete`. T-I-06/T-I-11 only observe the successful complete path.
- Impact: the observable half of R-015a/b can regress while every gate passes;
  the round-1 F-1-06 correction asked for the DOM/component assertion.
- Correction: add a DOM-free component test (or a T-I check with an injected
  throwing opener and a forced page failure) asserting the error attribute, the
  unchanged row order, one console error, and the visible incomplete status.

**F-2-06 — "present.open/present.host only through the per-file menu" is false; UC-05's no-request assertion is overbroad.**

- Spec: §3.3 item 6 `spec.md:409-414`, UC-05 `spec.md:1008-1012`, T-I-10
  `spec.md:1287`.
- Evidence: the shipped `Deliverables` card calls `reloadPresentedHost()` on
  mount when `host === null` (`dsh-client-ui-deliverables/lib/client.js:1655-1656`)
  and `readHost` fetches `api/present.host` (`...:397-431`). The card is in the
  Chat transcript, which the FIX-1 run mounts. Only `api/present.open` is
  menu-only. T-I-10 correctly asserts no `api/present.open`; UC-05 says "no
  `api/present.*` request is made", which a page-level checker would fail.
- Impact: the verified-contract note is inaccurate; a manual check of UC-05 can
  report a false failure; no automated gate currently fails because T-I-10 is
  scoped to `present.open`.
- Correction: state that the shipped delivery card auto-GETs `api/present.host`
  on mount and only its per-file menu uses `api/present.open`; scope UC-05 and
  T-I-10 to plugin-originated requests / `api/present.open`, or add the host GET
  to the expected-request list.

**F-2-07 — G-7's five-file byte-identical restore relies on pnpm behavior not executed at spec time.**

- Spec: G-7 `spec.md:1502-1573`, T-S-05 `spec.md:1302`, Appendix A
  `spec.md:1856-1858` ("the live-profile copy round-trip (designed, not
  executed)").
- Evidence: in a disposable `DSH_HOME` profile, the first `dsh plugin add` /
  `remove` cycle left `package.json` different from the fresh-init file
  (`"dependencies": {}` was dropped by `reconcile`'s `saveManifest`) and created
  `pnpm-lock.yaml` where none existed; a second cycle with a normalized
  package.json and an existing lock was byte-identical for both files. The live
  profile's package.json is exactly `JSON.stringify(parsed,undefined,2)+"\n"`
  (verified) and it has a lock, so the gate is plausible — but not proven.
- Impact: G-7 can fail for an environmental/lockfile reason and block the build,
  or the spec's "byte-identical" pass condition may need a documented repair.
- Correction: state the preconditions explicitly (normalized package.json,
  existing lockfile) and add a `diff -u`/restore path if `sha256sum -c` reports
  a package.json or pnpm-lock.yaml difference, or narrow the pass condition to
  the files the installer actually writes and report the lock delta honestly.

**F-2-08 — Failure-path cleanup is absent: a failed gate can leave the detached server or the 321 MB copy.**

- Spec: exit discipline `spec.md:1368-1375`, G-6 `spec.md:1484-1500`, G-7
  `spec.md:1502-1554`.
- Evidence: the preamble installs only an `ERR` trap that writes and exits;
  G-4 starts a detached server, G-7 creates `$RUN/live-profile-home` (~321 MB),
  and G-6/G-7 remove them only when reached on the success path. A failure in
  G-4, G-5, or G-7 leaves the server and/or the copy behind.
- Impact: orphaned process/disk state after a failed run; "cleanup and no
  residue" is proven only on success.
- Correction: add an `EXIT` trap (or a finalizer step) that kills `$RUN/web.pid`
  when present, removes the isolated `dsh-home`, and removes
  `$RUN/live-profile-home`; make G-6/G-7 cleanup idempotent.

**F-2-09 — G-9 does not verify the traceability mapping it claims.**

- Spec: G-9 `spec.md:1595-1605`.
- Evidence: the gate only runs `test -s "$RUN/TRACEABILITY.md"` and
  `grep -q "Escalations: none"`. A one-line stub passes, even though the pass
  text requires each R with its implementing file/section and passing test IDs.
- Impact: the traceability evidence is self-asserted paperwork, not a check.
- Correction: require a machine-readable mapping (JSON/TSV rows for R-001…R-016
  with test IDs) and assert its row count/ids, or have the independent build
  reviewer sign the mapping with its own evidence.

**F-2-10 — R-014's "no npm workspaces" is untested.**

- Spec: R-014 `spec.md:294-301`, T-U-11 `spec.md:1263`, G-1 `spec.md:1417-1429`,
  G-10 `spec.md:1607-1621`.
- Evidence: the package checks cover name/private/type/exports/dsh fields,
  dependencies/devDependencies, `.hai` references, and file types; none asserts
  `package.json.workspaces === undefined`. A root `workspaces` field could pass
  every gate while violating R-014's nested-independent-project rule.
- Impact: a small but real scope/coexistence regression is unverified.
- Correction: add `p.workspaces === undefined` (and no `.hai` glob) to the G-1
  package assertion and T-U-11.

**F-2-11 — UC-10's unmount-during-paging case has no automated test.**

- Spec: R-008 "stop silently on unmount" `spec.md:246`, UC-10 `spec.md:1056-1066`,
  T-I-08 `spec.md:1285`, T-I-11 `spec.md:1288`.
- Evidence: T-I-08 exercises view switching on the empty FIX-4 session (no
  paging); T-I-11 mounts during opening; T-U-08 tests pure decisions. No test
  switches away while FIX-2 paging is in flight and verifies that no further
  page/state write occurs.
- Impact: an unmount leak or a late `setState`/page could go undetected.
- Correction: add a T-I (or component) case that mounts FIX-2, starts paging,
  switches to Chat/Trajectory, and asserts no further `loadOlder` call or
  backfill transition; return to Files and assert normal re-activation.

### NIT

**F-2-12 — T-U-05 omits the absolute-path-equal-to-cwd address case.** R-006 and
O-2 specify `sessionFileAddress(sessionId, "")` for that case, but T-U-05 lists
relative/`./`/inside/outside/spaces/unicode/`:`/backslashes only. Add the
empty-path case (and ideally the `cwd === undefined` fallback).

**F-2-13 — Row-coordinate attributes are asserted only for FIX-1.** T-I-03 checks
`seq=689,index=1`; T-I-07 asserts FIX-3a/3b rows and order but not the
`data-dsh-files-seq`/`index` values (e.g. 323/1 and 323/0), which §6.6 declares as
the machine-readable contract. Add the coordinates to T-I-07.

**F-2-14 — UC-04's "status line disappears" and the `[data-dsh-files-backfill-label]` selector are not asserted.**
§6.6 declares the label for `running`/`incomplete`; T-I-06/T-I-11 assert the
`data-dsh-files-backfill` attribute only. Add the label presence/absence
assertions to the backfill checks.

## Independently verified trace coverage

| R | Source | Result (tests) |
| --- | --- | --- |
| R-001 | DEC-001, INT-001 | Covered; local bundle/inert row/no patches/no Host or format change (T-U-09, T-U-10, T-I-01, T-I-02, T-S-02, T-S-03, G-10). |
| R-002 | DEC-002, INT-001 | Covered; id `files`, literal label `Files`, order 5; ascending projection (T-U-09, T-I-02, T-I-08). |
| R-003 | DEC-003, INT-001 | Covered; durable event window only; fold across pages/turns (T-U-01…03, T-I-03, T-I-06). |
| R-004 | DEC-004, INT-001 | Covered behaviorally: identity, newest first, latest description incl. absence, coordinates, validation (T-U-01, T-U-07, T-I-03, T-I-06, T-I-07). DEC-004's "for native open" residue → F-2-03. |
| R-005 | DEC-005, INT-001 | Covered; unconditional registration, empty state; blank-session strip boundary disclosed (T-U-04, T-I-08). |
| R-006 | DEC-006, INT-001 | Covered; exact shipped session-scoped address construction (T-U-05, T-I-04). |
| R-007 | DEC-006 (amended), INT-001, H4 | Covered; click/Enter/Space viewer only; no menu/native/reveal/copy/api present (T-U-09, T-I-04, T-I-05, T-I-10). |
| R-008 | DEC-007, INT-001 | Covered textually and by T-U-08/T-I-06/T-I-11; residual §6.8 re-entry ambiguity F-2-04; unmount test gap F-2-11. |
| R-009 | DEC-008, INT-001 | Covered; true subagent child fixture FIX-3c staged; parent exclusion in UI, child fold (T-U-14, T-I-07). |
| R-010 | DEC-009, INT-001 (design constraint) | Covered; root/name plus shipped manifest contract; §2.2 labels the design-constraint portion honestly (T-U-11, T-S-02, T-I-01). |
| R-011 | DEC-001, DEC-009, INT-001 (design constraint) | Covered; loader/no-build/RES-005 basis labeled (T-U-09, T-U-10, T-U-11, T-S-01, T-S-03, T-I-01, T-I-02). |
| R-012 | DEC-001, INT-001 (design constraint) | Covered; no cross-plugin values, baseline `react`, copied helper (T-U-11, T-S-03). |
| R-013 | DEC-001, INT-001 (design constraint) | Covered; read-only/no-HTTP/no new storage (T-U-12, T-I-09, T-I-10, T-S-03, T-S-04). |
| R-014 | DEC-009, DEC-001 (project guard) | Covered; `.hai` untouched/no runtime deps; no-workspaces assertion gap F-2-10 (T-U-11, T-S-04). |
| R-015 | DEC-006, DEC-007, INS-001, INT-001 | Covered; two authorized catches only; rendered failure status test gap F-2-05 (T-U-03, T-U-08, T-U-13, T-I-06, T-I-11). |
| R-016 | DEC-003, INT-001 | Covered; append/prepend fold behavior; end-to-end append residual disclosed (T-U-01, T-U-02, T-I-03, T-I-06). |
| INS-001 | H4 | Covered; exactly the preview and backfill boundaries; two-catch assertion (T-U-08, T-U-13, T-I-10). |

Coverage result: INT-001 → R-001…R-016; DEC-001…DEC-009 → at least one R each;
INS-001 → R-015; DEC-010/INT-002/INT-003 out of scope by the completed intents.
No H/ASM/OBS/RES is the sole source of a requirement; no fake DEC/INT/INS id was
found. All 50 uppercase `MUST`/`MUST NOT` statements are inside §2.3.

## FAIL evidence

- **F-2-01** is a SPEC_BLOCKER: the exact G-2/§10.1/§12.1 unit command
  `node --test --test-reporter=tap tests/` fails on Node 24.21.0 before running
  any test. G-2 cannot pass and the whole T-U suite is skipped.
- **F-2-02** is a SPEC_BLOCKER: G-7's live control dump writes
  `~/.dsh/profiles/web/cordis.yml` via the shipped `prepareProfile`
  (`dsh/lib/profile-boot-BZ2ZjNWi.js:189`), contradicting SD-08/G-7's "never
  written / read-only" guarantee. I reproduced the write; the content is the
  shipped constant and its hash is unchanged, but the guarantee and the
  read-only proof are false, and a user-edited file would be overwritten before
  the gate detects it.
- Every other audit area passed independently: state validity and counts; H4 /
  DEC-006 / INS-001 presence; all six fixture logs, headers, sizes, folds,
  titles, and declared files; the workspace v2 storage shape; the shipped slot,
  session, present, address, sidebar, preview, loader, locale, store, sidebar
  filter, and installer facts; the G-1/G-3/G-6/G-7/G-10 command logic (except
  the two blockers); no untraced normative requirement; no shipped-package or
  `.hai` modification; no live-page/model/network dependence.
- Reviewed `spec.md` sha256: `28bc6c4ddfa2a66c05ab4a74e50c374c56134a67e038b10170c831c6aaecbb43`
  (unchanged at review start and end).
- Reviewed `.hai/state.yaml` sha256:
  `fd260550420f5f04b2ae29fe72ddec49107b1119f5e60f40eab7d3796225f0c2`
  (unchanged at review start and end).

## Reviewer attestation

I read the canonical spec, the authority file, the round-1 evidence, the
checkpoint answers, the real fixture logs, and the installed shipped packages
directly; I did not use a writer summary, trace claim, or prior verdict as
evidence. I did not modify `spec.md`, `.hai/state.yaml`, project source, the
fixture logs, or the live profile content, and I did not commit. I wrote only
this evidence file outside `/tmp`. The live `cordis.yml` mtime change is the
disclosed shipped `--dump-config` write described in F-2-02; its content hash is
unchanged (`c300dcf2…`). My installer add/remove experiments ran only in
disposable `/tmp/dsh-test-home*` profiles with a fake local bundle.
