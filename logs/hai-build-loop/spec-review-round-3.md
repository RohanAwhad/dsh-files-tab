# SPEC_REVIEWER — round 3 evidence

- Date: 2026-10-22 (America/New_York)
- Workspace (verified before and after): source_root
  `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab`; worktree_root
  `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab`;
  branch `hai/INT-001-files-tab`; base_commit
  `f2f983823fba5eee575a675ff29c756bf6fc4238`.
- session_id: `session-dade5d78-7944-450b-83c7-fad5f95fc37e`
- Verdict: **FAIL** (`F-3-01`, `F-3-02` are SPEC_BLOCKERs; no HUMAN_ESCALATION).

## Artifacts under review

| Artifact | sha256 | Lines / bytes | Notes |
| --- | --- | --- | --- |
| `spec.md` | `1acc8f80a61fe327e470977a598d2ad66fe4494d0d515e13c70c04a3a42b76dd` | 2268 lines / 156146 bytes | spec version `v3` |
| `.hai/state.yaml` | `fd260550420f5f04b2ae29fe72ddec49107b1119f5e60f40eab7d3796225f0c2` | 341 lines | `captured_through` `tool-result:session-dade5d78-7944-450b-83c7-fad5f95fc37e:seq-853` |

Re-hashed at the end of the review: both hashes and line counts are unchanged.
I wrote only this file; I did not modify `spec.md`, `.hai/state.yaml`, `.hai/`
tooling, project source, fixture logs, or the live profile, and I did not commit.
No `dsh` command was run with `DSH_HOME=$HOME/.dsh`; the live profile was read
only with `sha256sum`, `ls`, `stat`, `readlink`, and existence tests.

## State validation

```bash
cd /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab/.hai
./node_modules/.bin/tsx scripts/validate-state.ts state.yaml
# valid: 3 intents, 10 decisions, 1 instructions, 7 research, 5 assumptions,
# 4 observations, 0 unapproved actions, 5 evidence, 0 open questions
# EXIT=0
```

The output matches the spec header and G-3's exact grep string. H4
(`.hai/state.yaml:64-72`), the overwritten DEC-006 (`:114-121`), and INS-001
(`:140-146`) are present. DEC-010 belongs to the completed INT-003
(`:157-169`) and is correctly out of scope.

## Sources read (independently; no writer summary used)

- `/home/rohan/.claude/skills/hai-spec-loop/SKILL.md` (contract, authority
  model, reviewer checks, verdict taxonomy, stop conditions, anti-patterns).
- `.hai/state.yaml` in full (341 lines), plus the validator.
- `spec.md` in full (2268 lines), including all appendices.
- `logs/hai-build-loop/spec-review-round-2.md` (all findings F-2-01…F-2-14 and
  the round-2 evidence), `spec-review-round-1.md` (v1 hash / round-1 context),
  `01-integration-harness-spike.md`, `02-human-escalation-resolution.md`.
- Installed 0.2.0-rc.2 packages under
  `/home/rohan/.local/share/mise/installs/node/24.21.0/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/`
  (specific files cited below).
- The six pinned session logs under `~/.dsh/sessions/` (zstd + JSONL), the six
  referenced declared files, `~/.dsh/storages/workspace.json`.
- The live profile `~/.dsh/profiles/web` (read-only: `sha256sum`, `ls`, `stat`,
  `readlink`, file reads) and disposable `/tmp` copies of it.
- The proven local bundle `/home/rohan/1_Projects/dsh_plugins/dsh-turn-rewind/`
  and `~/.dsh` checkpoint answers for H4 context.

## Exact commands run (key reproducible set)

```bash
# workspace + hashes
cd /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab
git status --porcelain; git rev-parse --abbrev-ref HEAD; git rev-parse HEAD
sha256sum spec.md .hai/state.yaml; wc -l spec.md .hai/state.yaml
cd .hai && ./node_modules/.bin/tsx scripts/validate-state.ts state.yaml

# F-2-01: Node 24.21.0 test-runner forms (disposable /tmp/sr3-node, /tmp/sr3-empty)
node --test --test-reporter=tap "tests/**/*.test.mjs"          # exit 0, # fail 0, nested matched
node --test --test-reporter=tap tests/                          # exit 1, Cannot find module
node --test --test-reporter=tap "tests/**/*.test.mjs"           # empty dir: exit 0, # fail 0, 0 ok
# G-2 skip probe (/tmp/sr3-skip): 16 tests with { skip: true }
node --test --test-reporter=tap "tests/**/*.test.mjs"          # exit 0, # pass 0, # skipped 16
grep -q "^# fail 0$" out.txt; grep -c '^ok ' out.txt; for id in ...; grep -E "^ok [0-9]+ - $id( |$)"
# => all G-2 criteria pass with zero executed tests (F-3-03)

# F-2-02: no dsh command with DSH_HOME=$HOME/.dsh
grep -n "DSH_HOME" spec.md; grep -n -E '(^|[^a-zA-Z_-])dsh (--|plugin|web)' spec.md
# all gate invocations are DSH_HOME="$RUN/live-profile-home" or the isolated <run>/dsh-home

# G-0 controls
printf 'const x = ;\n' > /tmp/sr3-g0/bad.js && node --check /tmp/sr3-g0/bad.js   # exit 1
node --test --test-reporter=tap /tmp/sr3-g0/failing.test.mjs                     # exit 1, # fail 1
bash -c 'set -euo pipefail; false 2>&1 | tee /dev/null'                          # exit 1

# preamble/finalizer simulation in /tmp/sr3-final (fail before G-4)
# => gate file "G-4 FAIL exit=1 ..."; finalize.txt/json written; dsh-home and
#    live-profile-home removed; subshell exit 1

# G-3 / G-6 / G-10 git logic
git status --porcelain -- .hai ':(exclude).hai/state.yaml'      # empty -> G-3/G-10 pass
grep -v -E '<G-6 allowlist>' <(git status --porcelain)           # empty; simulated post-build status also empty

# F-2-02/G-7: disposable live-profile copy (never the live profile)
cp -a "$HOME/.dsh/profiles/web" /tmp/sr3-lp/profiles/web
readlink /tmp/sr3-lp/profiles/web/node_modules/@local/dsh-turn-rewind   # ../../../../../1_Projects/...
readlink -f .../dsh-turn-rewind                                         # missing -> DANGLING
DSH_HOME=/tmp/sr3-lp dsh --profile web --dump-config                    # exit 0; 10 "skipping profile bundle" + 1 patch warning
# fake valid local bundle @local/dsh-files-tab in /tmp/sr3-fakeplugin
DSH_HOME=/tmp/sr3-lp dsh plugin --profile web add /tmp/sr3-fakeplugin   # exit 0; re-links all @local deps
DSH_HOME=/tmp/sr3-lp dsh --profile web --dump-config                    # installed dump
norm_rows() { grep -E '^(- id: |  name: )' "$1"; }
diff -u rows-before.txt rows-installed.txt                              # 11 added "- id:" lines (gate requires 1)
DSH_HOME=/tmp/sr3-lp dsh plugin --profile web remove @local/dsh-files-tab
test ! -e /tmp/sr3-lp/profiles/web/node_modules/@local/dsh-files-tab    # FAILS: link still present
DSH_HOME=/tmp/sr3-lp dsh --profile web --dump-config                    # after-remove dump
diff -u dump-before.txt dump-after-remove.txt                           # DIFFERENT (baseline skips 10 bundles)
# residue diff from find node_modules -maxdepth 3 -printf '%y %p -> %l\n'
# => 20 changed @local lines not matched by the G-7 allowlist
# fresh-profile control (/tmp/sr3-fresh): add+remove also leaves the files-tab link
# G-7 managed-file repair: package.json OK, pnpm-lock.yaml FAILED -> repair path exists

# G-9 traceability script (disposable /tmp/sr3-g9)
node -e '<exact G-9 script>' traceability.json spec.md   # valid => exit 0
# extracted spec IDs: T-I-01..11, T-S-01..06, T-U-01..05, T-U-07..17; T-U-06 absent
# wrong row count / T-U-06 in a row / R-015 without T-U-13 are rejected by the script

# shipped-contract spot checks (grep/read only)
node --input-type=module -e 'import {fileAddressFor,parseFileAddress} from ".../dsh-util-workspace-path/lib/index.js"; ...'
grep/read in dsh-client-ui-slots, -renderer, -conversation, -session, -api-session-controller,
  dsh-tool-present, dsh-client-ui-deliverables, dsh-client-ui-sidebar-right,
  -sidebar-documentpreview, dsh-client-locale, dsh-client-modules, dsh-client-store,
  dsh-workspace, dsh-client-ui-workspace, dsh-plugin-manager, dsh-app-boot

# fixture re-derivation (zstd -dc + JSONL parse)
node /tmp/sr3-fixtures.mjs
for f in <six logs>; do sha256sum "$f"; stat -c %s "$f"; done
for f in <six referenced files>; do sha256sum "$f"; stat -c %s "$f"; done
```

## 1. Round-2 dispositions (F-2-01 … F-2-14)

| ID | v3 disposition | Independent evidence |
| --- | --- | --- |
| F-2-01 | **FIXED** | The quoted glob `node --test --test-reporter=tap "tests/**/*.test.mjs"` exits 0 with `# fail 0`, runs a nested `tests/nested/*.test.mjs`, does not pick up `integration/*.mjs`, and an empty glob exits 0 but yields 0 `ok` lines, so G-2's `>=16` + per-ID assertions fail. `tests/` still exits 1 (`Cannot find module`). §10.1/G-2/§12.1 all use the glob. Residual skip hole → F-3-03. |
| F-2-02 | **FIXED** (with a new copy-fidelity defect → F-3-01) | Every `dsh` invocation in §6.9, G-7, and §12.1 uses `DSH_HOME="$RUN/live-profile-home"` or the isolated `<run>/dsh-home`; no `DSH_HOME=$HOME/.dsh` command remains. Live access is `sha256sum`/`ls`/`stat`/`readlink`/tests only. The copy baseline dump and the expected `cordis.yml` rewrite are recorded (`live-profile-copy-cordis-after-baseline-dump.sha256`, `...-cordis-baseline-rewrite.diff`). Appendix B.8 discloses the round-2 live write. ASM-011's "composes the same loader rows" conclusion is false → F-3-01. |
| F-2-03 | **FIXED** | §2.1 (`spec.md:129-137`) and §8 item 5 disclose that DEC-004's "for native open" purpose is superseded by H4/DEC-006; seq/index are retained only for ordering and `data-dsh-files-*`. R-004's trace says the same (`spec.md:221`). No authority edit is claimed. |
| F-2-04 | **FIXED** (residual ownership ambiguity → F-3-04) | §4.2 (`spec.md:580-606`) adds the `started` parameter and the once-per-activation rule; §6.8 (`spec.md:894-926`) adds `if started: return` and sets `started = true` before the loop; T-U-15 (`spec.md:1372`) tests three snapshot republications during an unresolved page and exactly one `loadOlder`. |
| F-2-05 | **FIXED** | T-U-16 (`spec.md:1373`) materializes `FilesViewBody` through the React stub from `rowModels(rows, failedPath)` and asserts the unchanged row set/order, the error attribute on exactly the failed row, one console error, and the backfill label presence/absence. |
| F-2-06 | **FIXED** | §3.3 item 6 (`spec.md:437-446`) discloses the card's mount-time `reloadPresentedHost()`/`GET /api/present.host`; UC-05 (`spec.md:1092-1095`), T-I-10 (`:1402`), and §10.1 (`:1183-1189`) scope the assertions to `api/present.open` / plugin-originated requests. Verified in `dsh-client-ui-deliverables/lib/client.js:397-431,1632-1656` and `PRESENT_HOST_PATH`/`PRESENT_OPEN_PATH`. |
| F-2-07 | **FIXED** | G-7 asserts the normalized `package.json`, no `workspaces`, an existing `pnpm-lock.yaml` (`spec.md:1685,1677`), and a recorded repair path for only `package.json`/`pnpm-lock.yaml` (`:1708-1722`). On the copy, post-remove `package.json` was OK and `pnpm-lock.yaml` FAILED, exactly the repairable case; the pre-add snapshot + `diff -u` + re-check logic is executable. G-7 overall still fails for F-3-01/F-3-02. |
| F-2-08 | **FIXED** | §12 preamble (`spec.md:1498-1543`) arms an idempotent `EXIT` finalizer that kills `web.pid`, removes `dsh-home` and `live-profile-home`, and writes `finalize.txt`/`finalize.json`. Simulated failure before G-4: `G-4 FAIL exit=1`, both dirs removed, `{"exit":1,...}` written, exit 1. |
| F-2-09 | **FIXED** | G-9 (`spec.md:1816-1857`) parses `$RUN/traceability.json`, requires exactly 16 rows in R-001…R-016 order, non-empty implementing/source, a non-empty test list, every test ID present in the spec's §10 tables, and R-015 → T-U-13. I ran the exact script on a valid mapping (exit 0) and confirmed the row-count, T-U-06, and R-015 negatives. `traceability.sha256` + reviewer sign-off are required. |
| F-2-10 | **FIXED**, with a stale reference → F-3-05 | T-U-11 (`spec.md:1368`) asserts `package.json.workspaces === undefined` and no workspace glob/entry naming `.hai`. G-1's package assertion (`spec.md:1575`) does **not** contain a `workspaces` check, yet G-10 (`:1871`) claims "G-1's `workspaces` assertion". R-014 is still covered by T-U-11 (executed by G-2). |
| F-2-11 | **FIXED** | T-U-17 (`spec.md:1374`) drives the injected `backfill`, cancels after starting a deferred page, resolves the page, asserts no further `loadOlder`/`onState`, then proves a fresh activation starts a new loop and completes. UC-10 (`:1145-1152`) states the same. |
| F-2-12 | **FIXED** | T-U-05 (`spec.md:1363`) adds absolute-equal-to-`cwd` → `sessionFileAddress(sessionId, "")` and the `cwd === undefined` fallback; I verified the shipped `fileAddressFor`/`sessionFileAddress` produce exactly those strings. |
| F-2-13 | **FIXED** | T-I-07 (`spec.md:1399`) asserts FIX-3a's `323`/`1` and `323`/`0` and FIX-3b's seven pinned coordinate pairs, in addition to FIX-1's 689/1. |
| F-2-14 | **FIXED** | T-I-06 (`:1398`), T-I-11 (`:1403`), and T-U-16 (`:1373`) assert `[data-dsh-files-backfill-label]` presence for `running`/`incomplete` and absence for `complete`. |

## 2. Findings

### HUMAN_ESCALATION

None. H4/DEC-006/INS-001 are recorded and the spec implements them; DEC-004's
stale "for native open" phrase is disclosed, not silently resolved; the live-3080
and subagent-sidebar limits are disclosed residuals, not human product choices.

### SPEC_BLOCKER

**F-3-01 — G-7's live-profile copy is not loader-equivalent, so its row-delta and
dump-equality assertions cannot pass.**

- Spec: §6.9 (`spec.md:945-960`), ASM-011 (`spec.md:980`), T-S-05
  (`spec.md:1417`), G-7 (`spec.md:1664-1791`, especially `:1701-1704` and
  `:1725`), §12.1 step 7 (`spec.md:1970-2046`, especially `:2006-2009` and
  `:2029-2030`), Appendix B.2 (`spec.md:2233-2247`).
- Evidence: the live profile's local dependencies are installed as **relative**
  symlinks, e.g.
  `~/.dsh/profiles/web/node_modules/@local/dsh-turn-rewind ->
  ../../../../../1_Projects/dsh_plugins/dsh-turn-rewind`. The five
  installer-managed files are copied byte-for-byte by `cp -a`, but the copy is
  placed at `$RUN/live-profile-home/profiles/web/node_modules/@local`, five
  levels below `$RUN`; the same relative target resolves to
  `$RUN/1_Projects/dsh_plugins/dsh-turn-rewind`, which does not exist. I
  computed this for the real hypothetical run path
  `.../logs/hai-build-loop/INT-001-files-tab/20261022T120000Z`:
  `realpath -m` → `.../20261022T120000Z/1_Projects/dsh_plugins/dsh-turn-rewind`,
  `test -e` → missing. A depth-equivalent disposable copy (`/tmp/sr3-lp`) was
  read with the real CLI:
  `DSH_HOME=/tmp/sr3-lp dsh --profile web --dump-config` exits 0 but prints
  ten `dsh: skipping profile bundle "@local/..."` lines plus
  `patch: entry "telegram-notify" not found`, and its dump omits all ten local
  bundles' rows. `DSH_HOME=/tmp/sr3-lp dsh plugin --profile web add
  /tmp/sr3-fakeplugin` (a valid `@local/dsh-files-tab` local bundle) exits 0
  and pnpm re-resolves the whole dependency graph, rewriting the ten links to
  working `../../../../../../home/rohan/...` targets. Consequently the
  installed dump adds **11** `- id:` lines, not the one `files-tab` row:
  `grep -c '^+- id: '` = **11**, while G-7 line 1704/2009 requires exactly
  `1`. The after-remove `--dump-config` (links now resolved) differs from the
  pre-add baseline dump — the baseline has the ten skip warnings and lacks the
  ten bundles; `diff -u` is non-empty, while G-7 line 1725/2030 requires
  byte-identity. ASM-011's "so the copy composes the same loader rows (only
  path-valued config may differ)" is therefore false: the copy's *five files*
  are equal, but its `node_modules` link graph is not.
- Impact: G-7, the sole live-profile composition proof and the gate behind
  T-S-05/R-001/R-010 coverage, cannot pass on this host. The build loop will
  fail at gate 7; the "faithful stand-in" premise is not what the gate
  executes.
- Correction: make the copy's link graph resolve before the baseline dump —
  e.g. after `cp -a`, rewrite each `node_modules/@local/*` link target to the
  absolute `link:` path from the copied `package.json` (record the
  normalization in a `live-profile-copy-normalized.txt`), or place the copy at
  the same depth under `$HOME` that the live profile occupies and record/remove
  it. Take the baseline dump *after* normalization, then add/remove. Also
  assert the copy's five hashes equal the live hashes (currently recorded but
  never compared), and update ASM-011/SD-08/Appendix B.2 to say the copy is
  normalized, not byte-faithful in resolution. Alternatively narrow the gate
  to a fresh isolated profile and stop claiming live-profile composition.

**F-3-02 — G-7's bundle-link-absence and residue assertions cannot pass after
`dsh plugin remove`.**

- Spec: G-7 `spec.md:1707` and §12.1 `spec.md:2012`
  (`test ! -e "$COPY/node_modules/@local/dsh-files-tab"`), G-7 residue block
  `spec.md:1729-1732` and §12.1 `spec.md:2034-2037`, T-S-05
  (`spec.md:1417`).
- Evidence: on the live copy, after
  `DSH_HOME=/tmp/sr3-lp dsh plugin --profile web remove @local/dsh-files-tab`
  (exit 0, dependency removed from `package.json`, bundles list back to the
  base set), the symlink is still present:
  `node_modules/@local/dsh-files-tab -> ../../../../../sr3-fakeplugin`
  (`test ! -e` fails because the target exists; with the real bundle the target
  is the existing worktree). I reproduced the same leftover in a **fresh**
  disposable profile (`/tmp/sr3-fresh`, created with
  `--from-default-profile web`), so this is not a copy-depth artifact. The
  residue diff (`find node_modules -maxdepth 3 -printf '%y %p -> %l\n'`)
  between the pre-add copy and the post-remove copy contains 20 changed
  `@local/*` symlink lines (the ten bundles rewritten from dangling
  `../../../../../1_Projects/...` to working `../../../../../../home/...`
  targets); the allowlist only filters `@local/dsh-files-tab`,
  `node_modules/.modules.yaml`, and `node_modules/.pnpm/`, so
  `live-profile-residue-unexpected.txt` is non-empty. The un-repaired
  `pnpm-lock.yaml` delta is the expected repairable case (F-2-07), but the link
  and residue failures occur before/independently of that repair.
- Impact: G-7 cannot pass even if the link graph is normalized; the gate's
  claimed "bundle link is absent" and "only disclosed pnpm bookkeeping"
  outcomes are false for the shipped CLI behavior.
- Correction: assert the manifest state (`package.json` dependencies and
  `dsh.profile.bundles` no longer contain the bundle) instead of the symlink,
  or explicitly prune the dead link (`rm -f "$COPY/node_modules/@local/dsh-files-tab"`)
  and record that cleanup; allowlist the normalized `@local/*` link rewrites
  with a recorded justification, or take the before-snapshot after link
  normalization so only the files-tab link can change. Update T-S-05/G-7's pass
  text to match the actual assertions.

### WARN

**F-3-03 — G-2 passes when every test is skipped (test-integrity hole).**

- Spec: §10.1 (`spec.md:1161-1170`), G-2 (`spec.md:1586-1601`), §12.1
  (`spec.md:1940-1948`).
- Evidence: a disposable `tests/all.test.mjs` with the 16 planned IDs declared
  as `test('T-U-01 …', { skip: true }, …)` produces exit 0,
  `ok 1 - T-U-01 … # SKIP` … `ok 16 - T-U-17 … # SKIP`, `# pass 0`,
  `# fail 0`, `# skipped 16`. G-2's three checks (`# fail 0`, `>=16` `ok`
  lines, every ID in `ok ... - <id> ...`) all succeed, so the unit gate reports
  PASS with zero tests executed. The spec's stated anti-empty guarantee covers
  an empty glob, not skips.
- Impact: a builder could weaken the gate without changing its command; the
  T-U assertions would not run.
- Correction: add `grep -q "^# pass 16$"` (or `# skipped 0`) and/or reject
  `# SKIP`/`# TODO` in `unit.txt`; keep the per-ID assertion.

**F-3-04 — The once-per-activation `started` flag's owner is internally
ambiguous.**

- Spec: §4.2 (`spec.md:595-606`, especially "the component sets its per-mount
  `started` flag immediately before the first `loadOlder()`"), §6.4
  (`spec.md:792-805`, the injected `backfill` returns the cancel and is cached
  per binding), §6.8 (`spec.md:892-926`, the loop and `started` live inside the
  `backfill` pseudocode), SD-04 (`spec.md:989`).
- Evidence: `backfill: (onState) => () => void` has no `started` parameter,
  yet §4.2 attributes the flag to the component while §6.8/SD-04 place the
  loop (and its `started` variable) in the injected face, which the renderer
  caches per (entry × binding) (`dsh-client-ui-renderer/lib/client.js:415-424`).
  If an implementation keeps `started` in the cached face, a second activation
  would never page; T-U-15/T-U-17 pin the intended observable behavior, so the
  design is testable, but the prose does not state where the flag must live.
- Impact: a literal implementation of §4.2 cannot wire the flag through the
  §6.4 face; the tests would catch the behavioral error but the spec is
  inconsistent about the mechanism.
- Correction: state that `backfill` creates a fresh loop (and `started` guard)
  per call/activation, that `FilesView` invokes it once per mount, and that the
  cached face holds no cross-activation loop state; or add `started` to the
  face contract. Keep T-U-15/T-U-17.

### NIT

**F-3-05 — G-10 cites a G-1 `workspaces` assertion that does not exist.**

- Spec: G-1 (`spec.md:1575`) checks name/private/type/exports/`dsh.bundle.patch`/
  `dsh.client.platform` only; no `workspaces`. G-10's pass text
  (`spec.md:1871`) says "G-1's `workspaces` assertion, T-U-11". T-S-02
  (`spec.md:1414`) likewise omits it. The assertion exists only in T-U-11
  (`spec.md:1368`), which G-2 runs.
- Correction: add `p.workspaces === undefined` (and the `.hai` glob check) to
  G-1's `node -e`, or correct G-10/T-S-02 to cite T-U-11 only. No behavior
  change.

**F-3-06 — FIX-3b's child-reference event type is misnamed.**

- Spec: §10.2 (`spec.md:1256-1260`) says FIX-3b's log "references the child at
  `subagent` events (`childId: 37f5a024…`, `mode: continuable`)".
- Evidence: the actual event is type **`subagent/catalog`** at seq 737
  (`{"version":0,"childId":"37f5a024-…","childCreatedAt":…,"mode":"continuable",…}`);
  there is no event whose type is exactly `subagent`. The lineage facts
  (FIX-3c header `origin: "subagent"`, `parentSession` = FIX-3b,
  `delegationDepth: 1`) are correct and decisive.
- Correction: cite `subagent/catalog` (seq 737). No test depends on the type.

**F-3-07 — T-S-05/G-7 claims a live `node_modules/@local` listing comparison
the gate never performs.**

- Spec: T-S-05 (`spec.md:1417`) says "the live profile's five managed files
  **and `node_modules/@local` listing** are unchanged"; G-7 only runs
  `test ! -e "$LIVE/node_modules/@local/dsh-files-tab"` before/after
  (`spec.md:1676,1737`) and `ls -la "$LIVE"` on the profile directory. It never
  records or diffs the `@local` listing.
- Correction: add a before/after `ls -la "$LIVE/node_modules/@local"` (or
  `find`) diff, or narrow the claim to the single bundle path.

**F-3-08 — G-8's `SUMMARY.md`/`TRACEABILITY.md` checks are existence-only.**

- Spec: G-8 (`spec.md:1793-1814`) checks `test -s SUMMARY.md`,
  `test -s TRACEABILITY.md`, and `test -s traceability.json`; the pass text
  requires SUMMARY.md to contain commands, results, residuals, and skipped
  `--url` checks, and TRACEABILITY.md to have one line per requirement. Only
  `traceability.json` is machine-checked (G-9).
- Correction: add a minimal content assertion (e.g., `grep -c '^| R-0'`/16 in
  TRACEABILITY.md, and a `commands`/`residuals` heading in SUMMARY.md), or
  soften the pass text. NIT because the independent reviewer reads both.

## 3. Independently verified trace coverage

| R | Source (`.hai`) | Tests / gate (spec) | Independent result |
| --- | --- | --- | --- |
| R-001 | DEC-001, INT-001 | T-U-09, T-U-10, T-I-01, T-I-02, T-S-02, T-S-03, T-S-05 | Covered. Local bundle/inert row/no shipped patch; the turn-rewind pattern and `dsh.client` fields verify. G-7 issue is F-3-01/02, not trace. |
| R-002 | DEC-002, INT-001 | T-U-09, T-I-02, T-I-08 | Covered. `conversation.view` list accepts `{id, order, label}`; shipped entries are chat 0 / trajectory 10; ascending projection verified (`dsh-client-ui-conversation/lib/client.js:17972-17990`). |
| R-003 | DEC-003, INT-001 | T-U-01, T-U-02, T-U-03, T-I-03, T-I-06 | Covered. `deliverables/presented` is the only durable source in the fold; `isPresentedData`/`isPresentedFile` match I-2. |
| R-004 | DEC-004, INT-001 | T-U-01, T-U-07, T-I-03, T-I-06, T-I-07 | Covered behaviorally; DEC-004's "for native open" residue is disclosed in §2.1. Fixture fold re-derived exactly. |
| R-005 | DEC-005, INT-001 | T-U-04, T-I-08 | Covered. Entry registered unconditionally; empty state and blank-session strip caveat disclosed. |
| R-006 | DEC-006, INT-001 | T-U-05, T-I-04 | Covered. Reproduced `fileAddressFor`/`sessionFileAddress` for relative, `./`, inside-cwd, equal-cwd, outside-cwd, spaces, backslashes, and empty path. |
| R-007 | DEC-006 (amended), INT-001, H4 | T-U-09, T-I-04, T-I-05, T-I-10 | Covered. No menu/native/reveal/copy/`api/present.*`; only withdrawals remain; T-I-10 scoped correctly. |
| R-008 | DEC-007, INT-001 | T-U-08, T-U-15, T-U-17, T-I-06, T-I-08, T-I-11 | Covered; the gating/guard text is correct. Residual mechanism ambiguity → F-3-04. |
| R-009 | DEC-008, INT-001 | T-U-14, T-I-07 | Covered. FIX-3c is a true child (header verified); FIX-3b's 7 rows and FIX-3a's 2 rows re-derived; the child path absent from FIX-3b. |
| R-010 | DEC-009, INT-001 (design constraint) | T-U-11, T-S-02, T-I-01 | Covered. Root package/name/ESM/exports/`dsh` fields verified against the shipped manifest contract. |
| R-011 | DEC-001, DEC-009, INT-001 (design constraint) | T-U-09, T-U-10, T-U-11, T-S-01, T-S-03, T-I-01, T-I-02 | Covered. Loader contract and no-build pattern verified. |
| R-012 | DEC-001, INT-001 (design constraint) | T-U-11, T-S-03 | Covered. Only `react` is baseline; no cross-plugin values. |
| R-013 | DEC-001, INT-001 (design constraint) | T-U-12, T-I-09, T-I-10, T-S-03, T-S-04 | Covered. No plugin HTTP/storage; the only page traffic is the shipped card's `present.host` GET (disclosed). |
| R-014 | DEC-009, DEC-001 (design constraint) | T-U-11, T-S-04 | Covered by T-U-11; G-10's G-1 reference is stale → F-3-05. |
| R-015 | DEC-006, DEC-007, INS-001, INT-001 | T-U-03, T-U-08, T-U-13, T-U-16, T-I-06, T-I-11 | Covered. Exactly two catch boundaries; `loadOlder` never throws today (verified `dsh-api-session-controller/lib/client.js:1867-1884`); T-U-16 covers the rendered failure. |
| R-016 | DEC-003, INT-001 | T-U-01, T-U-02, T-I-03, T-I-06 | Covered; end-to-end append is a disclosed residual. |
| INS-001 | H4 | R-015 / T-U-13 | Covered exactly at the preview and backfill boundaries; T-U-13's two-catch assertion enforces it. |

Coverage result: INT-001 → R-001…R-016; DEC-001…DEC-009 → at least one R each;
INS-001 → R-015; DEC-010/INT-002/INT-003 are out of scope by their completed
intents. No H/ASM/OBS/RES is the sole source of a requirement; no fake
DEC/INT/INS ID was found. All 50 uppercase `MUST`/`MUST NOT`/`SHALL`
occurrences are inside §2.3 (the only one outside is the header sentence at
`spec.md:22` describing the rule). H1–H4 are evidence, not a second requirement
set; ASM-001…ASM-011 stay soft with consequences; SD-01…SD-11 are scoped.

## 4. Fixture ground truth (re-derived, not trusted)

All six logs exist, are byte-identical to §10.2, and match the recorded sizes:

| Fixture | id | sha256 | bytes | events / turns | re-derived fold (seq,index) |
| --- | --- | --- | --- | --- | --- |
| FIX-1 | `session-f027af7b-…` | `1887bf15…6ecc` | 963736 | 699 / 1 | `docs/research/RESEARCH_deepseek_harness.md` (689,1), latest description incl. absence |
| FIX-2 | `session-d1225ddc-…` | `cfcbde61…bfe` | 2254590 | 1519 / 26 | `/tmp/term_evidence.png` (902,0); `/tmp/slack_preview.png` (863,0); last `turn/start` 1482,1510 |
| FIX-3a | `session-157218c4-…` | `0981f54f…aad` | 437614 | 330 / 2 | `/tmp/lw/shiv_sheet.xlsx` (323,1); `/tmp/lw/ef-bakeoff-waterfall.html` (323,0) |
| FIX-3b | `session-b072e824-…` | `725fdf12…6c2` | 1405612 | 1123 / 23 | 9 presented events / 12 entries / 7 unique paths; rows (896,0), (862,0), (794,0), (696,1), (360,0), (321,1), (321,0) exactly as §10.2 |
| FIX-3c | `37f5a024-…` | `472b9bc1…8a8` | 216281 | 143 / 1 | `/tmp/lw/two-sink-decomposition.md` (136,0) |
| FIX-4 | `session-89eaa811-…` | `cac31e5e…bf8` | 49574 | 49 / 1 | none |

Headers: FIX-3c `origin: "subagent"`, `parentSession` = FIX-3b,
`delegationDepth: 1`; FIX-3b `isSeeded: true`, `parentSession` = FIX-3a,
`delegationDepth: 0`; FIX-3b's `subagent/catalog` at seq 737 carries
`childId: 37f5a024-…`, `mode: continuable` (the spec calls it a `subagent`
event — NIT F-3-06). Session titles match §10.2 (FIX-1
`DeepSeek harness features and use cases`; FIX-2 `Reading recent Telegram voice
notes`; FIX-3a `Pulling meeting minutes for information sources`; FIX-3b the
`(1)` suffix; FIX-3c `READ-ONLY recon. Do not modify`; FIX-4 `Locating
lightwell-meeting-minutes.com codebase`).

Referenced files: all six pinned files exist with the exact §10.2 sha256 and
bytes (`RESEARCH_deepseek_harness.md` 110268; `term_evidence.png` 286642;
`slack_preview.png` 194955; `ef-bakeoff-waterfall.html` 32069;
`shiv_sheet.xlsx` 71801; `two-sink-decomposition.md` 9548). The five
FIX-3b-only paths also exist.

`workspace.json`: the live file is the shipped v2 domain (`unit {name:
"workspace", version: 2}`, `global` initialized/workspaceIds/
archivedSessionIds/pinnedSessionIds, `tables.workspaces` records with
path/title/sessionIds/createdAt/updatedAt; `defaultWorkspaceId` optional and
absent). The §10.2 pinned JSON matches `workspaceDomainState`/`workspaceRecord`
(`dsh-workspace/lib/types/spec.d.ts:15-51`); FIX-3c is correctly absent from
`sessionIds` because the sidebar filters `origin: "subagent"`
(`dsh-client-ui-workspace/lib/client.js:358`).

## 5. Shipped-contract spot checks (all read-only)

| Claim (spec) | Verified source | Result |
| --- | --- | --- |
| `conversation.view` list/session, owner `{inspectCall, viewRequest, openView, completeViewRequest}`; entries `{id, order, label}`; ascending priority/order; only active mounted; strip `!hideChrome && tabs.length > 1`; trajectory dev-tools filter | `dsh-client-ui-conversation/lib/types/client/contract/slots.d.ts:184-190,384-393`; `lib/client.js:16384-16420,17972-17990`; `dsh-client-ui-slots/lib/index.js:221,263` | PASS |
| `register({inject: (sessionId) => face, locale})`; `hooks` → `use<Name>`; face cached per (entry × binding) | `dsh-client-ui-trajectory/lib/client.js` (`inject: (sessionId) => …`); `dsh-client-ui-renderer/lib/client.js:415-457`; `dsh-client-ui-slots/lib/index.js:7-9`; `dsh-client-ui-session/lib/types/client/index.d.ts:77-84` | PASS (ambiguity in F-3-04) |
| `SessionBinding {sessionId, session, eventSource, ctx}`; `SessionFace = ISession & ObservableSnapshot` (`loadOlder`, `getSnapshot`); `SessionSnapshot.openState/hasMore/loadingOlder`; window `{entries,hasMore,revision,change}` | `dsh-api-session-controller/lib/types/client/sessions/service.d.ts:76-83`; `.../contract/session.d.ts:127,156`; `.../contract/snapshot.d.ts:69-72`; `.../contract/events.d.ts:56-63` | PASS |
| `HISTORY_PAGE_OPTIONS {maxMessages:500, turnWindow:{minMessages:50,minTurns:2}}`; `loadOlder` no-op not-open/!hasMore/loading and never throws | `dsh-api-session-controller/lib/client.js:1552-1556,1867-1884` | PASS |
| present emits `deliverables/presented {turn, callId, files}` only after a non-error `tools/result`; validates regular files; `deliverables/presented` known event | `dsh-tool-present/lib/index.js:55-125`; `dsh-tool-present/lib/types/types.d.ts:13`; `dsh-session/lib/types/known-event-types.js:35` | PASS |
| `isPresentedData`/`isPresentedFile` match I-2 | `dsh-client-ui-deliverables/lib/client.js:299-327` | PASS |
| delivery card auto-GETs `api/present.host` on mount (`host === null` effect); `api/present.open` only via the card | `dsh-client-ui-deliverables/lib/client.js:274-283,397-431,1632-1656`; only `dsh-client-ui-deliverables` consumers across installed packages | PASS |
| `fileAddressFor`/`sessionFileAddress` exact normalization/encoding; `openResource` throws for unclaimed address | `dsh-util-workspace-path/lib/index.js:28-31,169-176`; `dsh-client-ui-sidebar-right/lib/client.js:6444-6448` | PASS |
| preview selectors `[data-document-preview]`, `[data-document-markdown]`, `[data-image-preview]`, `[data-textpreview-failed]`; sidebar `[data-sidebar-right-session]`, `-open`, `-tab`; `[data-conversation-tabs]` + `role="tab"` | `dsh-client-ui-sidebar-documentpreview/lib/client.js`; `dsh-client-ui-sidebar-right/lib/client.js`; `dsh-client-ui-conversation/lib/client.js:16515` | PASS |
| loader `window.__ModuleLoader__.load({id,factory})`, sync `require`, baseline `react`; `dsh.client` fields `platform`/`immediately`/`inject`/`external` | `dsh-client-modules/lib/types/client/manifest.d.ts:30-70`; `dsh-package-manifest/lib/types/types.d.ts:76-88`; four inject packages' `package.json` all have `dsh.client.platform: "web"` | PASS |
| locale `register(ns,{en,zh})`, entry `locale` synthesizes `t` | `dsh-client-locale/lib/client.js:1387-1414`; `dsh-client-ui-slots/lib/index.js:98,217` | PASS |
| per-session conversation store key `dsh.conversation.<sessionId>` (`{draft, view, viewRequest}`); `dsh.sessions.current` `{sessionId}` | `dsh-client-store/lib/index.js:151-152`; `dsh-client-ui-conversation/lib/client.js:3166-3212`; `dsh-client-ui-workspace/lib/client.js:761,982` | PASS |
| sidebar hides `origin:"subagent"` | `dsh-client-ui-workspace/lib/client.js:358` | PASS |
| workspace v2 domain shape | `dsh-workspace/lib/types/spec.d.ts:15-51`; live `~/.dsh/storages/workspace.json`; §10.2 pinned shape | PASS |
| installer-managed set/`diskState`; `runPluginCommand` → pnpm → `reconcile`; `--dump-config` writes `cordis.yml` | `dsh-plugin-manager/lib/index.js:2058-2070`; `dsh-plugin-manager/lib/types/operations.js`; `dsh-app-boot/lib/index.js:328`; `dsh/lib/profile-boot-BZ2ZjNWi.js:185-190` | PASS |

## 6. Gate / testability checks

- **Exit-code discipline / finalizer**: `set -Eeuo pipefail` + `ERR` trap + `EXIT`
  finalizer are present (§12 preamble). Simulated failure before G-4 produced
  `G-4 FAIL exit=1 …` in `gates.exit-codes.txt`, `finalize.txt`/`finalize.json`,
  removed `dsh-home`/`live-profile-home`, and exited 1. G-0's three negative
  probes each exit non-zero on this host. PASS.
- **G-2**: the glob form works; empty/missing suite cannot pass (0 `ok`, ID
  checks fail); the skip hole is F-3-03. PASS with WARN.
- **G-3**: `git status --porcelain -- .hai ':(exclude).hai/state.yaml'` is empty;
  the exact state hash and validator-count greps match. PASS.
- **G-6/G-10 git logic**: the allowlist matches the current and simulated
  post-build status; the `.hai` scope check is empty. PASS (G-10's `workspaces`
  claim is F-3-05).
- **G-9**: exact script run on a valid mapping exits 0; wrong row count,
  a listed `T-U-06`, and R-015 without `T-U-13` are rejected. PASS.
- **G-7**: the copy baseline dump is executable (exit 0) but degraded; the row
  delta, link absence, dump equality, and residue assertions fail on this host
  (F-3-01, F-3-02). FAIL.
- No gate requires the authenticated live 127.0.0.1:3080 page, live AI, a
  network install, or writes to `~/.dsh/sessions` or the live profile. The
  only live-profile access is non-mutating.

## 7. Scope / anti-patterns

One canonical spec (`spec.md` v3); no duplicate contract; stable R/F/UC/SD/ASM
IDs; withdrawn items are explicitly marked (F-04, SD-10, ASM-003, T-U-06,
replaced T-I-05/10/11). No shipped-package modification, no Host API/route/
session-format change, no product behavior beyond INT-001; the viewer-only
surface matches H4/DEC-006 everywhere (remaining "menu/native/reveal/copy"
mentions are withdrawals or negative assertions). The root scaffold, `tests/`,
`integration/`, locale dictionaries, and the isolated profile are verification
support, not new product behavior.

## 8. Live-profile non-mutation statement

I did not run any `dsh` command with `DSH_HOME=$HOME/.dsh` or against the live
profile. My only live-profile operations were `sha256sum`, `ls`, `stat`,
`readlink`, and file reads; my `dsh` experiments ran with
`DSH_HOME=/tmp/sr3-lp` (a disposable `cp -a` copy) or `/tmp/sr3-fresh`
(disposable `--from-default-profile`), plus a disposable fake bundle in
`/tmp/sr3-fakeplugin`. The live profile's five hashes at the start and end of
this review are identical:

```text
48f6dcdb…  package.json
4aacef21…  cordis.patch.yml
c300dcf2…  cordis.yml            (223 bytes; mtime 2026-10-22 16:45:48, unchanged by me)
ae7c5b68…  pnpm-workspace.yaml
66cfe390…  pnpm-lock.yaml
```

No writes to `~/.dsh/sessions`; the worktree status stayed
`M .hai/state.yaml`, `?? logs/…`, `?? spec.md` (plus this evidence file), and
`spec.md`/`.hai/state.yaml` hashes are unchanged.

## 9. FAIL evidence (summary)

- `F-3-01`: G-7's copy is not loader-equivalent (ten dangling relative `@local`
  links). The baseline dump exits 0 but reports ten skipped bundles and omits
  their rows; `plugin add` re-links them, so the row delta is 11 `- id:` lines
  (gate requires exactly 1), and the after-remove dump differs from the baseline
  (gate requires byte-identity). ASM-011's "same loader rows" claim is false.
- `F-3-02`: after `dsh plugin remove`, the `node_modules/@local/dsh-files-tab`
  link remains in both the live copy and a fresh profile (`test ! -e` fails),
  and the ten re-linked `@local/*` entries produce 20 residue-diff lines the
  allowlist does not cover (`live-profile-residue-unexpected.txt` non-empty).
- `F-3-03` (WARN), `F-3-04` (WARN), `F-3-05`…`F-3-08` (NITs) are non-blocking
  but should be corrected in the next revision.
- Everything else audited independently passed: state validity/counts; H4 /
  amended DEC-006 / INS-001; all six fixture logs, headers, sizes, titles,
  folds, and referenced files; the workspace v2 storage shape; the shipped slot,
  session, present, address, sidebar, preview, loader, locale, store, sidebar
  filter, and installer facts; G-0/G-2/G-3/G-6/G-8/G-9/G-10 logic; no untraced
  normative requirement; no shipped-package or `.hai` modification; no
  live-page/model/network dependence.

## 10. Reviewer attestation

I read the canonical spec, the authority file, the round-1/round-2 evidence,
the checkpoint resolution, the real fixture logs, and the installed shipped
packages directly; I did not use a writer summary, trace claim, or prior
verdict as evidence. I did not modify `spec.md`, `.hai/state.yaml`, project
source, fixture logs, or the live profile, and I did not commit. I wrote only
this evidence file outside `/tmp`.

- Reviewed `spec.md` sha256:
  `1acc8f80a61fe327e470977a598d2ad66fe4494d0d515e13c70c04a3a42b76dd`
  (unchanged at review start and end).
- Reviewed `.hai/state.yaml` sha256:
  `fd260550420f5f04b2ae29fe72ddec49107b1119f5e60f40eab7d3796225f0c2`
  (unchanged at review start and end).
