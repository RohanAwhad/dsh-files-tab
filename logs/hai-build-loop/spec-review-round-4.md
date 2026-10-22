# SPEC_REVIEWER — round 4 evidence

- Date: 2026-10-22 (America/New_York)
- Workspace (verified before and after): source_root
  `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab`; worktree_root
  `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab`
  (`git rev-parse --show-toplevel` = worktree_root; gitdir
  `.git/worktrees/INT-001-files-tab`); branch `hai/INT-001-files-tab`; base_commit
  `f2f983823fba5eee575a675ff29c756bf6fc4238` (= `git rev-parse HEAD`).
- session_id: `session-dade5d78-7944-450b-83c7-fad5f95fc37e`
- Verdict: **FAIL**. Two SPEC_BLOCKERs (`F-4-01`, `F-4-02`), no
  HUMAN_ESCALATION. All eight round-3 findings are genuinely fixed; the two new
  blockers are executable-gate defects introduced by the v4 reshuffle, not
  authority problems.

## Artifacts under review

| Artifact | sha256 | Lines / bytes | Notes |
| --- | --- | --- | --- |
| `spec.md` | `e61c757196c87fadec0bbe5182ed8510becee2db7ecf6e04e6c7a2d6bf9ed562` | 2522 lines / 176539 bytes | spec version `v4` (matches the claimed hash/length) |
| `.hai/state.yaml` | `fd260550420f5f04b2ae29fe72ddec49107b1119f5e60f40eab7d3796225f0c2` | 341 lines | `captured_through` `tool-result:session-dade5d78-7944-450b-83c7-fad5f95fc37e:seq-853` |

Re-hashed at the end of the review: both hashes and line counts unchanged.
I wrote only this evidence file outside `/tmp`; I did not modify `spec.md`,
`.hai/state.yaml`, `.hai/` tooling, project source, fixture logs, or the live
profile, and I did not commit. No `dsh` command was run with
`DSH_HOME=$HOME/.dsh`; the live profile was accessed only with `sha256sum`, `ls`,
`find`, and existence tests.

## State validation

```bash
cd /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab/.hai
./node_modules/.bin/tsx scripts/validate-state.ts state.yaml
# valid: 3 intents, 10 decisions, 1 instructions, 7 research, 5 assumptions, 4 observations, 0 unapproved actions, 5 evidence, 0 open questions
# EXIT=0
```

Matches the spec header and G-3's exact grep string. H4 (`state.yaml:64-72`),
the in-place DEC-006 (`:114-121`), and INS-001 (`:140-146`) are present; DEC-010
belongs to the completed INT-003 and is out of scope.

## Sources read (independently; no writer summary used)

- `/home/rohan/.dsh/skills/hai-spec-loop/SKILL.md` (the contract path resolved
  from the loaded skill).
- `.hai/state.yaml` in full (341 lines) plus `scripts/validate-state.ts`.
- `spec.md` in full (2522 lines), including all appendices.
- `logs/hai-build-loop/spec-review-round-3.md` (F-3-01…F-3-08),
  `spec-review-round-2.md` (F-2-01…F-2-14), `spec-review-round-1.md`,
  `01-integration-harness-spike.md`, `02-human-escalation-resolution.md`.
- Installed 0.2.0-rc.2 packages under
  `/home/rohan/.local/share/mise/installs/node/24.21.0/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/`
  (specific files cited below).
- The six pinned logs under `~/.dsh/sessions/` (zstd-decompressed and parsed),
  the six referenced declared files, `~/.dsh/storages/workspace.json`.
- The live profile `~/.dsh/profiles/web` (read-only) and the proven local bundle
  `/home/rohan/1_Projects/dsh_plugins/dsh-turn-rewind/`.
- The real 0.2.0-rc.2 CLI (`dsh --help`, `dsh web --help`, `dsh plugin add/remove`,
  `--dump-config`) against disposable `/tmp` homes only.

## Exact commands run (key reproducible set)

```bash
# workspace + hashes
cd /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab
git rev-parse --show-toplevel; git rev-parse --abbrev-ref HEAD; git rev-parse HEAD
sha256sum spec.md .hai/state.yaml; wc -l spec.md .hai/state.yaml
cd .hai && ./node_modules/.bin/tsx scripts/validate-state.ts state.yaml   # EXIT=0

# F-3-03 / G-2: exact unit_tap_ok extracted from spec.md:1611-1627
node --test --test-reporter=tap "*.test.mjs"                              # 16 pass -> accepted
node --test --test-reporter=tap "skip.test.mjs"                           # skipped 16 -> rejected
node --test --test-reporter=tap "empty.test.mjs"                          # file-level ok -> rejected
# duplicate/missing-ID TAP -> rejected; multi-file glob stays top-level (no file wrapper)

# F-3-01/F-3-02: G-7 round-trip, real CLI, stub @local bundle, absolute /tmp RUN
#   baseline dump exit 0; 4 template files; no node_modules/pnpm-lock
#   live cordis.yml hash == isolated baseline cordis.yml hash (c300dcf2...)
#   add exit 0; link -> ../../../../../../sr4-g7/bundle; installed dump; delta:
#     +- id: files-tab / +  name: '@local/dsh-files-tab'; count of '^+- id: ' = 1
#   remove exit 0; dependencies reverted; shipped remove left the symlink; pruned;
#     package.json: FAILED only -> restored from pre-add snapshot; lock removed;
#     second sha256sum -c all OK; post-remove dump diff 0 bytes; final -c all OK
#   residue: 4 allowed node_modules lines, 0 unexpected; top: 6 allowed, 0 unexpected;
#     .plugin-manager: 2 operation dirs + pnpm.log, 0 unexpected
#   live before/after: 5 hashes OK, ls diff 0 bytes, @local diff 0 bytes
# The whole G-7 block re-run as one script with absolute RUN: EXIT=0, "G-7 OK".

# F-4-01: the same G-7 body (spec.md:2181-2274) verbatim with the spec's relative RUN
sed -n '2181,2274p' spec.md > g7-block.sh   # + preamble gate_ok
bash run.sh                                  # EXIT=1
# cp: target 'logs/run2/installer-profile-pre-add/': No such file or directory
# ERR line=30 cmd=cp -a "${managed[@]}" "$RUN/installer-profile-pre-add/"

# F-4-02: G-8 simulated in a disposable git repo with gates G-0..G-5 + G-7 OK
sed -n '2277,2297p' spec.md > g8-block.sh ; bash run.sh   # EXIT=1 at
#   grep -qx "G-6 OK" "$RUN/gates.exit-codes.txt"
# removing G-6 from that one loop (matching the prose) -> EXIT=0, "G-8 OK"

# G-0 exact block (spec.md:2110-2140) with disposable RUN: EXIT=0, "G-0 OK"
# G-1 exact block (2143-2152) on a conforming stub scaffold: 7/7 markers, EXIT=0
# G-2 exact block (2155-2158): 16-test suite accepted, "G-2 OK"
# G-3 exact block (2161-2168) in the worktree: EXIT=0, "G-3 OK"
# G-9 exact script: valid mapping EXIT=0; R-015 without T-U-13 EXIT=1;
#   T-U-06 listed EXIT=1; restored EXIT=0
# preamble finalizer: failure before G-4 -> "G-4 FAIL exit=1 line=8 cmd=false";
#   finalize.txt/json written; dsh-home removed; server pid killed; EXIT=1

# fixture re-derivation
node /tmp/sr4-fixtures/derive.mjs     # 6 logs: zstd -dc + JSONL parse
for f in <six logs>; do sha256sum -- "$f"; stat -c %s -- "$f"; done
for f in <six referenced files>; do sha256sum "$f"; stat -c %s "$f"; done
node -e '<read workspace.json shape>'

# shipped-contract spot checks (read-only)
grep/sed/node --input-type=module on dsh-client-ui-conversation, -slots,
  -renderer, -session, dsh-api-session-controller, dsh-tool-present,
  dsh-client-ui-deliverables, dsh-client-ui-sidebar-right,
  -sidebar-documentpreview, dsh-client-modules, dsh-client-locale,
  dsh-client-store, dsh-client-ui-workspace, dsh-workspace, dsh-plugin-manager,
  dsh-util-workspace-path, dsh/lib/profile-boot-*.js
node --input-type=module -e '<fileAddressFor/sessionFileAddress cases>'
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:3080/    # 401
DSH_HOME=/tmp/... dsh --profile files-tab-installer web --help     # --port 0/--no-open
```

## 1. Round-3 dispositions (F-3-01 … F-3-08)

| ID | v4 disposition | Independent evidence |
| --- | --- | --- |
| F-3-01 | **FIXED** | The copy design is gone: G-7 (`spec.md:1783-1952`, `:2180-2274`) reads the live profile only (`sha256sum`, `ls`, `find`, tests) and runs the installer round-trip on a fresh `files-tab-installer` profile created with `--from-default-profile web` inside `$RUN/dsh-home`. I executed that round-trip with the real 0.2.0-rc.2 CLI and a stub `@local/dsh-files-tab` bundle: baseline dump exit 0, template has exactly 4 files and no `node_modules`/lock, live cordis.yml hash equals the isolated baseline hash (`c300dcf2…`), add produces exactly one new composed row (`files-tab` / `@local/dsh-files-tab`, `grep -c '^+- id: '` = 1), remove reverts the manifest, the dead link is pruned, `package.json` is the only restore delta and is repaired from the recorded pre-add snapshot, the installer-created lock is removed, the post-remove dump diff is 0 bytes, and all residue allowlists are empty. ASM-011 (`:1049`) and Appendix B.2 (`:2481-2500`) now state the template/non-copy scope honestly. No stale copy gate remains (only revision-history prose at `:41`, `:62`). **New executable defect introduced by the same rewrite → F-4-01.** |
| F-3-02 | **FIXED** | The gate no longer asserts symlink absence from `remove`; it records the observed leftover, prunes `node_modules/@local/dsh-files-tab`, verifies it absent, and records the prune (`spec.md:1826-1835`, `:2222-2231`). I reproduced the shipped behavior (link still present after `remove` exit 0) and the prune path; residue after prune is only `node_modules/.pnpm`, `.modules.yaml`, `.pnpm-workspace-state-v1.json`, `.plugin-manager/logs/operation-*/pnpm.log`, all covered by the two allowlists (0 unexpected bytes each). |
| F-3-03 | **FIXED** | `unit_tap_ok` (`spec.md:1611-1627`, `:2071-2087`) is the single criteria function. Extracted verbatim and run on synthetic TAP: a complete 16-test run is accepted; a fully skipped 16-test run (`# pass 0`, `# skipped 16`, per-line `# SKIP`) is rejected; an empty suite is rejected; a missing/duplicated planned ID is rejected. G-0 (`:1669-1687`) now exercises both the accept and skip-reject controls; T-S-06 (`:1500`) states both. |
| F-3-04 | **FIXED** | Ownership is now consistent: §4.2 (`:611-628`) puts `started` in the stateful `FilesView` as a per-mount `StartedRef` and passes it to the injected `backfill`; §4.4 (`:662`) adds the state row; §6.4 (`:818-849`) makes the cached face stateless per call; §6.8 (`:936-987`) owns the ref/cancel in the wrapper and effect B cancels only on unmount; SD-04 (`:1058`) matches; T-U-15 (`:1454`) and T-U-17 (`:1456`) pin the observable once-per-loop/unmount behavior. No implementation-cancelling pattern remains. |
| F-3-05 | **FIXED** | G-1's `node -e` now asserts `p.workspaces === undefined` and no `.hai` reference (`spec.md:1694`, `:2146`); G-10 (`:2049`) and T-S-02 (`:1496`) cite that assertion. I ran G-1's exact block against a conforming stub scaffold: `package.json OK`, exit 0. |
| F-3-06 | **FIXED** | §10.2 (`:1337-1342`) now cites the `subagent/catalog` event at seq 737. Re-derived from FIX-3b: `{"type":"subagent/catalog","seq":737,"data":{"childId":"37f5a024-…","mode":"continuable",…}}`; no event type is exactly `subagent` (the child log has `subagent/descriptor`). |
| F-3-07 | **FIXED** | G-7 records `snapshot_local "$LIVE/node_modules/@local"` before/after and diffs it (`spec.md:1797`, `:1873-1875`, `:2193`, `:2269-2271`); T-S-05 (`:1499`) claims only that. My run produced a 0-byte `live-profile-local.diff` against the real live listing (13 relative links). |
| F-3-08 | **FIXED**, with one prose leftover | G-8 (`:1953-1992`, `:2276-2297`) now asserts `SUMMARY.md` names every gate plus `Escalations: none`, `TRACEABILITY.md` has exactly 16 `| R-0NN |` rows plus `INS-001`, `gates.exit-codes.txt` already has G-0…G-7 OK, and `devlogs.md` names the run. The content assertions are satisfiable (my simulated G-8 passed once the G-6 line was corrected) but **G-8 cannot pass as written → F-4-02**; the pass text also lists `cleanup.json`, which is produced by G-6 later (`:1978`). |

## 2. Findings

### HUMAN_ESCALATION

None. H4/DEC-006/INS-001 are recorded and implemented; DEC-004's stale "for
native open" clause is disclosed rather than silently resolved; the live-page and
subagent-sidebar limits are disclosed residuals. Both blockers below are
agent-fixable path/ordering defects with no human decision needed.

### SPEC_BLOCKER

**F-4-01 — G-7 is not executable as written: `$RUN` is relative and is
dereferenced after `cd` in subshells, so the round-trip fails at its first
snapshot copy.**

- Spec: preamble `export RUN="logs/hai-build-loop/INT-001-files-tab/$(date …)"`
  (`spec.md:1605`, `:2065`); G-7 `spec.md:1814` / §12.1 `:2210`
  (`( cd "$IPD" && cp -a "${managed[@]}" "$RUN/installer-profile-pre-add/" )`),
  and the same pattern at `:1837`, `:1844`, `:1857`, `:1869` and `:2233`,
  `:2240`, `:2253`, `:2265` (`sha256sum -c "$RUN/…"`). Redirect-only uses
  (`) > "$RUN/…"`) are fine; argument uses after `cd` are not.
- Evidence: I extracted the §12.1 G-7 body verbatim (lines 2181–2274), sourced it
  under `set -Eeuo pipefail` with the spec's own relative `RUN`, and ran it from
  a disposable worktree-shaped directory:
  `cp: target 'logs/run2/installer-profile-pre-add/': No such file or directory`,
  `ERR line=30 cmd=cp -a "${managed[@]}" "$RUN/installer-profile-pre-add/"`,
  exit **1**. Bash resolves `$RUN` for command arguments after the subshell's
  `cd "$IPD"`, so the path becomes
  `<profile>/logs/hai-build-loop/.../installer-profile-pre-add/`; the pre-add
  directory created moments earlier in the parent is never reached. With `RUN`
  made absolute (the minimal correction), the identical block runs end to end:
  exit **0**, `G-7 OK`, all row/link/restore/dump/residue/live assertions pass
  (see §1 F-3-01 and §5 below). The parent shell's `ERR` trap does still record
  a failure line even when the failing command ran in the subshell, so this is
  an executability defect, not evidence loss.
- Impact: G-7, the sole installer/composition and live-profile non-mutation
  proof (T-S-05, R-001/R-010 coverage), aborts before the add on every run. The
  build loop cannot reach PASS. Appendix A's claim that the block "was executed
  verbatim at v4 spec time … all passed" (`:2466-2472`) cannot be literally true
  for the shipped §12.1 form; the block only passes with an absolute `RUN`.
- Correction: make `RUN` absolute at definition
  (`export RUN="$(pwd)/logs/hai-build-loop/INT-001-files-tab/$(date -u +%Y%m%dT%H%M%SZ)"`)
  or introduce `RUN_ABS="$(cd "$(dirname "$RUN")" && pwd)/$(basename "$RUN")"`
  and use it for every argument inside the `cd "$IPD"`/`cd "$LIVE"` subshells.
  Then re-run the block on this host (it passes with the absolute-RUN change),
  and correct Appendix A's "verbatim" wording accordingly.

**F-4-02 — G-8 requires `G-6 OK`, but G-6 is deliberately executed after G-8.**

- Spec: G-8 `spec.md:1966` and §12.1 `:2288`:
  `for g in G-0 G-1 G-2 G-3 G-4 G-5 G-6 G-7; do grep -qx "$g OK" "$RUN/gates.exit-codes.txt"; done`;
  the gate order comments at `:2057-2059` and step order #8 G-8 / #10 G-6
  (`:2276`, `:2327`); G-8's own pass text says G-8 runs before G-9/G-6/G-10 and
  their `OK` lines are "only required to be planned in `SUMMARY.md`"
  (`:1983-1986`). The pass text also lists `cleanup.json` (`:1978`), which G-6
  produces later.
- Evidence: simulated G-8 in a disposable git repo with `gates.exit-codes.txt`
  containing exactly the OK lines available at that point (`G-0`…`G-5`, `G-7`),
  plus valid SUMMARY.md/TRACEABILITY.md/traceability.json/devlogs.md/scaffold.
  The exact block exits **1** at `grep -qx "$g OK"` with `g=G-6`; deleting only
  `G-6` from that loop (to match the prose) makes the same block exit **0** with
  `G-8 OK`, so no other G-8 assertion is implicated.
- Impact: G-8 aborts on every run, so the evidence-completeness gate can never
  pass even though the evidence is complete; G-9/G-6/G-10 are never reached in
  the ordered list.
- Correction: drop `G-6` from that loop (`G-0 G-1 G-2 G-3 G-4 G-5 G-7`), matching
  the surrounding prose and the step order; remove `cleanup.json` from G-8's
  pass-text evidence list (it is G-6 evidence) or move G-8 after G-6 and write
  `git-status.txt` before G-6 (today G-6 consumes G-8's file, so keeping the
  order and fixing the loop is the smaller change).

### NIT

**F-4-03 — Appendix A's "executed verbatim" claim is not true of the shipped
block.** `spec.md:2468-2472` says the installer round-trip "was executed
verbatim at v4 spec time … all passed". The §12.1 G-7 body fails as written with
the relative `RUN` (F-4-01); the mechanics pass only with an absolute `RUN`
override. Correction: after fixing F-4-01, re-run and restate as "executed with
`RUN` absolute (the gate's shipped form)". The substantive pass list is accurate.

**F-4-04 — G-10's pass text claims a shipped-package-modification check its
commands do not perform.** `spec.md:2046` says "Pass only if: no shipped package
was modified", but the G-10 commands (`:2039-2044`) only check `.hai` status,
root dependency counts, and `static.txt`. The plugin's no-patch posture is
otherwise covered (G-1 manifest/patch lines, T-U-11's inert `index.js` and
single-row patch, G-6's worktree allowlist), so this is wording vs evidence.
Correction: either add a read-only hash/`find -newer` check of the installed
`@deepseek-ai` tree or narrow the pass text to "the worktree contains no
shipped-package edits".

**F-4-05 — T-I-10's menu/action assertion lacks the view scoping used by
T-I-05/§6.6.** `spec.md:1484` says "no menu/action element exists at any point";
T-I-05 (`:1479`) and §6.6 (`:903-906`) scope the same assertion to "in the
view". A runner scanning the whole document before the Files view mounts could
see shipped transcript affordances. Correction: state "within
`[data-dsh-files-tab]`" in T-I-10.

## 3. Independently verified trace coverage

| R | Source (`.hai`) | Tests / gate (spec) | Independent result |
| --- | --- | --- | --- |
| R-001 | DEC-001, INT-001 | T-U-09, T-U-10, T-I-01, T-I-02, T-S-02, T-S-03, T-S-05 | Covered. Local bundle + inert Host row + no shipped patch; `dsh.client` fields and the turn-rewind pattern verified. G-7 executability is F-4-01. |
| R-002 | DEC-002, INT-001 | T-U-09, T-I-02, T-I-08 | Covered. `conversation.view` list owner props (`slots.d.ts:184-190`); chat `order: 0`, trajectory `order: 10`; ascending projection and `[data-conversation-tabs]`/`role="tab"` verified; strip rule `tabs.length > 1`. |
| R-003 | DEC-003, INT-001 | T-U-01, T-U-02, T-U-03, T-I-03, T-I-06 | Covered. `deliverables/presented` is registered in `known-event-types.js:35` and emitted only on a non-error `tools/result` (`dsh-tool-present/lib/index.js:108-124`); event-window shape verified; fixtures folded. |
| R-004 | DEC-004, INT-001 | T-U-01, T-U-07, T-I-03, T-I-06, T-I-07 | Covered behaviorally; DEC-004's "for native open" residue disclosed in §2.1. FIX-1/FIX-3a/FIX-3b folds re-derived exactly. |
| R-005 | DEC-005, INT-001 | T-U-04, T-I-08 | Covered. Entry registered unconditionally; empty state and the shipped blank-session strip caveat disclosed (§2.3 boundary note). |
| R-006 | DEC-006, INT-001 | T-U-05, T-I-04 | Covered. `fileAddressFor`/`sessionFileAddress` reproduced for relative, `./`, inside-cwd, equal-to-cwd (empty path), outside-cwd (`//abs`), undefined-cwd, spaces, unicode, `:`, backslashes. |
| R-007 | DEC-006 (amended), INT-001, H4 | T-U-09, T-I-04, T-I-05, T-I-10 | Covered. No menu/native/reveal/copy; no `api/present.*`; the only `api/present.host` GET is the shipped delivery card's mount effect. T-I-10 scoping → F-4-05. |
| R-008 | DEC-007, INT-001 | T-U-08, T-U-15, T-U-17, T-I-06, T-I-08, T-I-11 | Covered. `SessionSnapshot.openState/hasMore/loadingOlder` verified; `loadOlder` no-op/never-throw body at `client.js:1867-1884`; `started` ownership consistent (F-3-04 fixed). |
| R-009 | DEC-008, INT-001 | T-U-14, T-I-07 | Covered. FIX-3c header `origin:"subagent"`, `parentSession`=FIX-3b, `delegationDepth:1`; FIX-3b 9 presented/12 entries/7 paths re-derived; child path absent from the parent fold; sidebar hides `origin:"subagent"`. |
| R-010 | DEC-009, INT-001 (design constraint) | T-U-11, T-S-02, T-I-01 | Covered. Root package/name/ESM/exports/`dsh` fields match the shipped manifest contract and the proven local bundle. |
| R-011 | DEC-001, DEC-009, INT-001 (design constraint) | T-U-09, T-U-10, T-U-11, T-S-01, T-S-03, T-I-01, T-I-02 | Covered. `window.__ModuleLoader__.load`/`require` and `dsh.client` metadata verified in `dsh-client-modules` types and turn-rewind. |
| R-012 | DEC-001, INT-001 (design constraint) | T-U-11, T-S-03 | Covered. Only `react` is baseline; no cross-plugin value imports. |
| R-013 | DEC-001, INT-001 (design constraint) | T-U-12, T-I-09, T-I-10, T-S-03, T-S-04 | Covered. No plugin HTTP/storage; the only page traffic is the shipped card's `present.host` GET (disclosed). No shipped route ends in the T-I-09 endpoint list (`/api/*-messages.lazy` etc. do not end in `/messages`). |
| R-014 | DEC-009, DEC-001 (design constraint) | T-U-11, T-S-04 | Covered. `workspaces === undefined`/no `.hai` reference now in G-1/T-S-02 too. |
| R-015 | DEC-006, DEC-007, INS-001, INT-001 | T-U-03, T-U-08, T-U-13, T-U-16, T-I-06, T-I-11 | Covered. Exactly two catch boundaries (`attemptPreview`, `attemptPage`); T-U-13's two-catch scan and T-U-16's rendered failure; `loadOlder` never throws today (contract-change guard disclosed). |
| R-016 | DEC-003, INT-001 | T-U-01, T-U-02, T-I-03, T-I-06 | Covered; end-to-end append is a disclosed residual (Appendix B.5). |

Coverage result: INT-001 → R-001…R-016; DEC-001…DEC-009 → at least one R each
(DEC-001→001/011/012/013/014, 002→002, 003→003/016, 004→004, 005→005,
006→006/007/015, 007→008/015, 008→009, 009→010/014); INS-001→R-015. No other
`human_approved` record applies: DEC-010/INT-002/INT-003 are completed and
unrelated. H1–H4 are evidence, not a second requirement set; RES/OBS/ASM never
authorize behavior; ASM-001…ASM-011 remain soft with stated consequences (ASM-003
and SD-10 are explicitly retired); SD-01…SD-11 are scoped and reversible.
All 51 lines containing `MUST`/`SHALL`/`SHOULD` are in §2.3 except the header
sentence at `spec.md:22` that describes the rule (50 in §2.3). No fake
INT/DEC/INS ID, no dead test/requirement ID (T-U-06 appears only as the explicit
removal note at `:1466`), and §10.6's mapping covers all 16 T-U and all T-I/T-S
IDs defined in §10.3–§10.5.

## 4. Fixture ground truth (re-derived, not trusted)

All six logs exist, are byte-identical to §10.2, and match the recorded sizes:

| Fixture | id | sha256 (start) | bytes | events / turns | re-derived fold (seq,index) |
| --- | --- | --- | --- | --- | --- |
| FIX-1 | `session-f027af7b-…` | `1887bf15…6ecc` | 963736 | 699 / 1 | `docs/research/RESEARCH_deepseek_harness.md` (689,1), exact description |
| FIX-2 | `session-d1225ddc-…` | `cfcbde61…bfe` | 2254590 | 1519 / 26 | `/tmp/term_evidence.png` (902,0); `/tmp/slack_preview.png` (863,0); last `turn/start` 1482,1510 |
| FIX-3a | `session-157218c4-…` | `0981f54f…aad` | 437614 | 330 / 2 | `/tmp/lw/shiv_sheet.xlsx` (323,1); `/tmp/lw/ef-bakeoff-waterfall.html` (323,0) |
| FIX-3b | `session-b072e824-…` | `725fdf12…6c2` | 1405612 | 1123 / 23 | 9 presented events / 12 entries / 7 paths; rows (896,0), (862,0), (794,0), (696,1), (360,0), (321,1), (321,0) exactly |
| FIX-3c | `37f5a024-…` | `472b9bc1…8a8` | 216281 | 143 / 1 | `/tmp/lw/two-sink-decomposition.md` (136,0) |
| FIX-4 | `session-89eaa811-…` | `cac31e5e…bf8` | 49574 | 49 / 1 | none |

Headers: FIX-3c `origin:"subagent"`, `parentSession`=FIX-3b,
`delegationDepth:1`; FIX-3b `isSeeded:true`, `parentSession`=FIX-3a,
`delegationDepth:0`; FIX-3b's `subagent/catalog` at seq 737 carries
`childId:37f5a024-…`, `mode:"continuable"`. Titles match §10.2
(FIX-1 `DeepSeek harness features and use cases`; FIX-2 `Reading recent Telegram
voice notes`; FIX-3a `Pulling meeting minutes for information sources`; FIX-3b the
`(1)` suffix; FIX-3c `READ-ONLY recon. Do not modify`; FIX-4 `Locating
lightwell-meeting-minutes.com codebase`).

Referenced files: all six exist with the exact §10.2 sha256/bytes
(`RESEARCH_deepseek_harness.md` 110268; `term_evidence.png` 286642;
`slack_preview.png` 194955; `ef-bakeoff-waterfall.html` 32069;
`shiv_sheet.xlsx` 71801; `two-sink-decomposition.md` 9548). `workspace.json` is
the shipped v2 domain (`unit {name:"workspace",version:2}`; `global`
initialized/workspaceIds/archivedSessionIds/pinnedSessionIds; `tables.workspaces`
records with `path/title/sessionIds/createdAt/updatedAt`; `defaultWorkspaceId`
optional and absent) and FIX-3c is correctly absent from `sessionIds` because the
sidebar filters `origin:"subagent"`.

## 5. Shipped-contract spot checks (read-only)

| Claim (spec) | Verified source | Result |
| --- | --- | --- |
| `conversation.view` list/session; owner props; entries `{id,order,label}`; ascending projection; strip `!hideChrome && tabs.length > 1`; only active mounted (`only: viewId`); `role="tab"`/`[data-conversation-tabs]` | `dsh-client-ui-conversation/lib/types/client/contract/slots.d.ts:184-190`; `lib/client.js` (`viewTabs`, `only: viewId`, `tabs.length > 1`); chat `order:0`, trajectory `order:10` | PASS |
| SessionBinding `{sessionId,session,eventSource,ctx}`; window `{entries,hasMore,revision,change}`; `SessionSnapshot.openState/hasMore/loadingOlder`; `loadOlder()` | `dsh-api-session-controller/lib/types/client/contract/{events,snapshot,session}.d.ts`; `client.js:1867-1884` | PASS |
| `HISTORY_PAGE_OPTIONS {maxMessages:500, turnWindow:{minMessages:50,minTurns:2}}`; `loadOlder` no-op/never throws | `dsh-api-session-controller/lib/client.js:1552-1558,1867-1884` | PASS |
| present emits `deliverables/presented {turn,callId,files}` only after a non-error result; validates regular files | `dsh-tool-present/lib/index.js:60-124`; `lib/types/types.d.ts:11-13`; `dsh-session/lib/types/known-event-types.js:35` | PASS |
| delivery card auto-GETs `/api/present.host` on mount (`host === null` effect); only the card reaches `/api/present.open` | `dsh-client-ui-deliverables/lib/client.js` (`PRESENT_HOST_PATH`, `PRESENT_OPEN_PATH`, `host === null) reloadPresentedHost()`); only the deliverables client/index consumers | PASS |
| `fileAddressFor`/`sessionFileAddress` normalize/encode exactly as R-006 says (relative, `./`, inside-cwd strip, equal-cwd empty, outside-cwd `//abs`, undefined cwd, `:` literal, spaces/unicode) | `dsh-util-workspace-path/lib/index.js` (executed cases) | PASS |
| `ctx.sidebarRight.openResource(address)` exists; unclaimed addresses throw | `dsh-client-ui-sidebar-right/lib/client.js` (`openResource`, `placeResource`) | PASS |
| preview `canOpen` (session scope), `patterns:["dsh-resource://file/**"]`, selectors `[data-document-preview]`, `[data-document-markdown]`, `[data-image-preview]`, `[data-textpreview-failed]`; sidebar `[data-sidebar-right-session|-open|-tab]` | `dsh-client-ui-sidebar-documentpreview/lib/client.js`; `dsh-client-ui-sidebar-right/lib/client.js` | PASS |
| loader `window.__ModuleLoader__.load({id,factory})`, sync `require`, baseline `react`; `dsh.client` fields `platform/immediately/inject/external` | `dsh-client-modules/lib/types/{index.d.ts,client/manifest.d.ts}`; turn-rewind manifest | PASS |
| locale `register(ns,{en,zh})`; slot `locale` option synthesizes `t` | `dsh-client-locale/lib/client.js` (`register(ns, localeOrDicts, dict)`); `dsh-client-ui-slots/lib/types/index.d.ts:76,131` | PASS |
| store keys `dsh.conversation.<sessionId>` (`CONVERSATION_STORE_KEY`, `readConversationViewPreference`) and `dsh.sessions.current` (`createSnapshotStore(...,{persist:{name:…}})` in `dsh-client-ui-workspace/lib/client.js:761`) | `dsh-client-ui-conversation/lib/client.js`; `dsh-client-ui-workspace/lib/client.js` | PASS (the key literal lives in the workspace client; the spec cites store mechanics) |
| sidebar hides `origin:"subagent"` | `dsh-client-ui-workspace/lib/client.js` (`sessionVisible`) | PASS |
| workspace v2 domain shape | `dsh-workspace/lib/types/spec.d.ts`; live `~/.dsh/storages/workspace.json` | PASS |
| installer: `runPluginCommand`→pnpm→`reconcile`; `diskState`; managed set package.json/cordis.patch.yml/cordis.yml/pnpm-workspace.yaml/pnpm-lock.yaml (template creates first four) | `dsh-plugin-manager/lib/{index.js,types/operations.js}`; **observed** on the real CLI: template 4 files/no lock/no node_modules | PASS |
| `--dump-config` is not read-only: `prepareProfile` rewrites `<profile>/cordis.yml` with `PROFILE_ROOT_CONFIG` | `dsh/lib/profile-boot-*.js` (`writeFileSync(join(profile.dir, PROFILE_ROOT_FILENAME…PROFILE_ROOT_CONFIG)`); observed constant `c300dcf2…` | PASS |
| `--from-default-profile <name>` = "initialize a new custom profile from a shipped profile template"; `dsh web --port 0 --no-open`; token URL `dsh web: <url>` | `dsh --help`; `dsh --profile files-tab-installer web --help` (isolated home); `dsh-web-app/lib/index.js:198-206`; spike §4 | PASS |
| live 3080 cannot be automated (401, token printed once) | `curl http://127.0.0.1:3080/` → **401** | PASS |

## 6. Gate / testability checks

- **Exit-code discipline / finalizer**: the preamble's `set -Eeuo pipefail` +
  `ERR` trap + `EXIT` finalizer are present (`spec.md:1603-1647`). Simulated a
  failure after arming the traps with a live `sleep` recorded in `web.pid`:
  `gates.exit-codes.txt` = `G-4 FAIL exit=1 line=8 cmd=false`; `finalize.txt` =
  `killed web.pid=… / removed dsh-home`; `finalize.json` =
  `{"exit":1,"web_pid_file":true,"dsh_home_absent":true}`; the process was killed;
  exit 1. G-0's four controls each detect their failure; the complete 16-test
  fixture is accepted. PASS.
- **G-0** exact block: exit 0, `G-0 OK`, summary has all five markers. PASS.
- **G-1** exact block on a conforming scaffold: `syntax OK`, `package.json OK`,
  `client.js contract OK`, `hooks OK`, `no present routes`, `no HTTP`,
  `viewer-only DOM`; exit 0. PASS.
- **G-2**: the quoted glob runs multi-file trees without file-level wrappers;
  `unit_tap_ok` accepts 16 passing tests and rejects skipped/empty/missing-ID/
  duplicate-ID suites (F-3-03 fixed). PASS.
- **G-3** exact block in the worktree: no `.hai` path other than `state.yaml`
  dirty; hash and validator counts match; exit 0. PASS.
- **G-6/G-10 git logic**: the G-6 allowlist filters the current status and a
  simulated post-build status (`package.json`, `index.js`, `cordis.patch.yml`,
  `client.js`, `tests/`, `integration/`, `spec.md`, `logs/`, `devlogs.md`,
  `state.yaml`) to 0 unexpected bytes; `.hai` scope status is empty. PASS
  (G-10's shipped-package prose → F-4-04).
- **G-7**: with the spec's relative `RUN` the block aborts at the pre-add copy
  (F-4-01); with `RUN` absolute the entire block passes end to end on this host
  with the real 0.2.0-rc.2 CLI and a stub bundle (one-row delta, prune, repair,
  dump equality, residue, live before/after). FAIL as written.
- **G-8**: content assertions are satisfiable, but the block fails on `G-6 OK`
  (F-4-02); once corrected, exit 0. FAIL as written.
- **G-9** exact script: valid mapping exit 0; wrong row count, `T-U-06` listed,
  and R-015 without `T-U-13` are all rejected; restored exit 0. PASS.
- No gate requires the authenticated live 3080 page, live AI, a network install,
  a write to `~/.dsh/sessions`, or a write to the live profile. The only live
  access is read-only; the installer round-trip is offline (`link:` dependency,
  ~20 ms) and confined to `$RUN/dsh-home`. G-4/G-5 were not executed (out of
  scope for this round); their inputs exist (`playwright` 1.62.1 under
  `.hai/node_modules`, six fixtures, `dsh` CLI, isolated template).

## 7. Scope / anti-patterns

One canonical spec (`spec.md` v4); no duplicate contract; stable R/F/UC/SD/ASM
IDs; withdrawn items are explicitly marked (F-04, SD-10, ASM-003, T-U-06,
replaced T-I-05/10/11). No shipped-package modification, no Host API/route/
session-format change, no product behavior beyond INT-001; the viewer-only
surface matches H4/DEC-006 everywhere (remaining "menu/native/reveal/copy"
mentions are withdrawals, negative assertions, or the shipped card's own
behavior). The root scaffold, `tests/`, `integration/`, locale dictionaries, and
the isolated instance are verification support, not new product behavior.

## 8. Live-profile non-mutation statement

I ran no `dsh` command with `DSH_HOME=$HOME/.dsh` and never passed the live
profile to `dsh`. Every `dsh` experiment used a disposable `/tmp` home:
`/tmp/sr4-g7/logs/run1` (mechanics), `/tmp/sr4-g7-work3/logs/run3` (full G-7
with absolute `RUN`), `/tmp/sr4-g7-work2` (relative-`RUN` failure), and the
stub bundle `/tmp/sr4-g7/bundle`. Live-profile operations were limited to
`sha256sum`, `ls`, `find`, and existence tests. Its five files are unchanged
from the round-3 snapshot and from my pre/post reads:

```text
48f6dcdb…  package.json
4aacef21…  cordis.patch.yml
c300dcf2…  cordis.yml            (223 bytes; mtime 2026-10-22 16:45, unchanged)
ae7c5b68…  pnpm-workspace.yaml
66cfe390…  pnpm-lock.yaml
```

My G-7 run's `live-profile-ls.diff` and `live-profile-local.diff` are both
0 bytes (13 `@local` relative links before and after). No writes to
`~/.dsh/sessions`; the directory mtime is unchanged (2026-10-21 14:21).

One transient test directory was created by mistake and fully removed: a
preamble simulation whose own `cd` moved into this worktree created
`logs/relrun/{gates.exit-codes.txt,finalize.txt,finalize.json,sub/}`. I verified
the resolved absolute path, read the files, and removed exactly that directory
with `rm -rf`; `git status` returned to `M .hai/state.yaml`, `?? spec.md`,
`?? logs/hai-build-loop/`, `?? logs/hai-checkpoint/session-…/`. No source,
spec, state, or fixture file was touched. This evidence file is the only
persistent write outside `/tmp`.

## 9. FAIL evidence (summary)

- `F-4-01`: §12.1 G-7 executes `cp -a … "$RUN/installer-profile-pre-add/"`
  inside `( cd "$IPD" && … )` while `RUN` is relative (`spec.md:1605/2065`).
  Verbatim run: exit 1, `cp: target 'logs/run2/installer-profile-pre-add/': No
  such file or directory` at `spec.md:2210`; the same block passes end to end
  (exit 0, `G-7 OK`) with `RUN` absolute. The same defect affects the four
  `sha256sum -c "$RUN/…"` calls at `:2233/:2240/:2253/:2265` and the G-7-section
  copies at `:1814/:1837/:1844/:1857/:1869`.
- `F-4-02`: G-8's `for g in G-0 … G-6 … G-7` loop (`spec.md:1966/2288`) requires
  a `G-6 OK` line that G-6 writes only at step #10, after G-8 (step #8).
  Simulated G-8: exit 1 at `G-6`; with G-6 removed from that loop: exit 0,
  `G-8 OK`. The pass text's `cleanup.json` mention (`:1978`) is the same
  leftover.
- `F-4-03`…`F-4-05` are non-blocking editorial/scope wording issues.
- Everything else audited independently passed: state validity/counts; H4 /
  amended DEC-006 / INS-001; all six fixtures, headers, titles, folds, and
  referenced files; the workspace v2 shape; the shipped slot, session, present,
  address, sidebar, preview, loader, locale, store, sidebar-filter, installer,
  profile-dump, and auth facts; G-0/G-1/G-2/G-3/G-6/G-9/G-10 logic; the
  finalizer; no untraced normative requirement; no shipped-package or `.hai`
  modification; no live-page/model/network dependence.

## 10. Reviewer attestation

I read the canonical spec, the authority file, the round-1/2/3 evidence, the
checkpoint resolution, the real fixture logs, the installed shipped packages, and
the real CLI directly; I did not use a writer summary, trace claim, or prior
verdict as evidence. I did not modify `spec.md`, `.hai/state.yaml`, project
source, fixture logs, or the live profile, and I did not commit. I wrote only
this evidence file outside `/tmp`.

- Reviewed `spec.md` sha256:
  `e61c757196c87fadec0bbe5182ed8510becee2db7ecf6e04e6c7a2d6bf9ed562`
  (2522 lines; unchanged at review start and end).
- Reviewed `.hai/state.yaml` sha256:
  `fd260550420f5f04b2ae29fe72ddec49107b1119f5e60f40eab7d3796225f0c2`
  (341 lines; unchanged at review start and end).
