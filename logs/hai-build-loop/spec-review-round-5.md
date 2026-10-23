# SPEC_REVIEWER — round 5 evidence

- Date: 2026-10-22 (America/New_York), review start `2026-10-22T22:23:46Z`.
- Workspace (verified before and after): source_root
  `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab`; worktree_root
  `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab`
  (`git rev-parse --show-toplevel`; `git rev-parse HEAD` =
  `f2f983823fba5eee575a675ff29c756bf6fc4238` = base_commit); branch
  `hai/INT-001-files-tab`.
- session_id: `session-dade5d78-7944-450b-83c7-fad5f95fc37e`
- Verdict: **PASS**. No `HUMAN_ESCALATION`, no `SPEC_BLOCKER`. All five round-4
  findings (`F-4-01`…`F-4-05`) are fixed and re-executed where executable. One
  inherited, non-blocking `NIT` (`F-5-01`, §10.6 mapping completeness).

## Artifacts under review

| Artifact | sha256 | Lines / bytes | Notes |
| --- | --- | --- | --- |
| `spec.md` | `1ba3be3dfc63dd1ede3106e4309fd65d46de9e71cdc2685caea86f6581d4f081` | 2551 lines / 179036 bytes | version `v5` (claimed hash/length match exactly) |
| `.hai/state.yaml` | `fd260550420f5f04b2ae29fe72ddec49107b1119f5e60f40eab7d3796225f0c2` | 341 lines | `captured_through` `tool-result:session-dade5d78-7944-450b-83c7-fad5f95fc37e:seq-853` |

Re-hashed after all checks: both hashes and line counts unchanged. I wrote only
this evidence file outside `/tmp`; I did not modify `spec.md`, `.hai/state.yaml`,
`.hai/` tooling, project source, fixture logs, or the live profile, and I did not
commit.

## State validation

```bash
cd /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab/.hai
./node_modules/.bin/tsx scripts/validate-state.ts state.yaml
# valid: 3 intents, 10 decisions, 1 instructions, 7 research, 5 assumptions, 4 observations, 0 unapproved actions, 5 evidence, 0 open questions
# EXIT=0
```

Matches the spec header, G-3's exact grep string, and Appendix A.

## Sources read (independently; no writer summary used)

- `/home/rohan/.claude/skills/hai-spec-loop/SKILL.md` (resolved skill base
  `/home/rohan/.dsh/skills/hai-spec-loop`) — SPEC_REVIEWER contract.
- `spec.md` v5 in full (2551 lines including appendices), `.hai/state.yaml` in
  full (341 lines), round-4/3/2/1 evidence, `02-human-escalation-resolution.md`,
  `00-readiness.md`, `01-integration-harness-spike.md`.
- Installed 0.2.0-rc.2 packages under
  `/home/rohan/.local/share/mise/installs/node/24.21.0/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/`
  for the critical shipped-contract spot checks (§6 below).
- The six pinned fixture logs under `~/.dsh/sessions` and the six referenced files
  (re-hashed; §5 below).
- **Recorded writer tool calls** (not the writer's summary) from the v5 writer
  session log
  `/home/rohan/.dsh/sessions/--home-rohan-1_Projects-dsh_plugins--/7757cceb-1584-4acb-9388-352bfcc829a4/session.v4.jsonl.zstd`
  (read-only zstd decode to `/tmp`) to audit the exact v5 delta (§3); the
  authoritative check remains the resulting file content, hashes, and executions.
- The real 0.2.0-rc.2 CLI (`dsh --version` → `0.2.0-rc.2`) with disposable `/tmp`
  homes only.

## Exact commands run (key reproducible set)

```bash
# workspace + hashes + status
cd /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab
pwd; git rev-parse HEAD; git status --porcelain
wc -l spec.md .hai/state.yaml; sha256sum spec.md .hai/state.yaml      # matches claimed
( cd .hai && ./node_modules/.bin/tsx scripts/validate-state.ts state.yaml )   # EXIT=0

# syntax of every fenced bash block (13 blocks extracted from spec.md)
python3 <extract ```bash fences>; for f in /tmp/sr5-blocks/b*.sh; do bash -n "$f"; done
# all 13 OK, EXIT=0 each; loop failure flag 0

# F-4-01: §12 G-7 block (spec.md:1800-1894) verbatim body, absolute /tmp RUN,
#   stub @local/dsh-files-tab bundle, real CLI, disposable DSH_HOME=$RUN/dsh-home
bash /tmp/sr5-g7-work/run-g7.sh                                       # EXIT=0, G-7 OK
# F-4-01: §12.1 G-7 segment (spec.md:2204-2299) verbatim, second /tmp root
bash /tmp/sr5-g7b-work/run.sh                                         # EXIT=0, G-7 OK

# F-4-02: G-8 block (spec.md:1970-1991) in a disposable git repo
bash /tmp/sr5-g8-run.sh   # G-0..G-5 + G-7 OK in gates.exit-codes.txt  EXIT=0, G-8 OK
#   negative: missing "G-5 OK"                -> EXIT=1 line=12 grep -qx "$g OK"
#   negative: SUMMARY missing G-9             -> EXIT=1 line=9  grep -qE ... SUMMARY.md
#   negative: TRACEABILITY 15 rows            -> EXIT=1 line=13 R-0[0-9]{2} count
#   negative: traceability.json absent        -> EXIT=1 line=7  test -s
#   restore/positive                          -> EXIT=0, G-8 OK

# G-9 block (spec.md:2012-2038) against the REAL spec.md + mapping from §10.6
bash /tmp/sr5-g9/run.sh                                               # EXIT=0, G-9 OK
#   negative: R-015 without T-U-13            -> EXIT=1
#   negative: 15 coverage rows                -> EXIT=1
#   negative: listed id T-U-99 not in §10.3–§10.5 -> EXIT=1

# G-3 block (spec.md:1739-1747) verbatim in the worktree, /tmp RUN
bash /tmp/sr5-g3.sh                                                   # EXIT=0, G-3 OK

# fixture ground truth: six logs + six referenced files
sha256sum <six session.v4.jsonl.zstd>; stat -c %s <six logs>
sha256sum <six referenced files>; stat -c %s <six files>              # §10.2 exact

# v5 delta audit: writer-session edit tool calls (read-only)
python3 <parse tool/call name=edit file_path=spec.md>                 # 12 edits, no write

# non-mutation
sha256sum ~/.dsh/profiles/web/{package.json,cordis.patch.yml,cordis.yml,pnpm-workspace.yaml,pnpm-lock.yaml}
ls -la ~/.dsh/profiles/web; ls -1 ~/.dsh/profiles/web/node_modules/@local
find ~/.dsh -xdev -newermt '2026-10-22 22:23:00' -type f              # none outside sessions
```

## 1. Round-4 dispositions (F-4-01 … F-4-05)

| ID | v5 disposition | Independent evidence |
| --- | --- | --- |
| F-4-01 (SPEC_BLOCKER) | **FIXED** | `RUN` is absolute at both definitions: `export RUN="$(pwd -P)/logs/hai-build-loop/INT-001-files-tab/$(date -u +%Y%m%dT%H%M%SZ)"` at `spec.md:1621` (§12 preamble; prose `:1614-1616`, rationale comment `:1620`) and `spec.md:2089` (§12.1; comment `:2088`). Both preambles are byte-identical bodies (`sed -n '1621,1663p'` vs `'2089,2131p'`: `diff` empty). Every argument dereference of `$RUN` inside a `cd` subshell now resolves: `spec.md:1830/1853/1860/1873/1885` and `:2234/2257/2264/2277/2289` (the `cp -a` into `$RUN/installer-profile-pre-add/`, four `sha256sum -c "$RUN/…"` in the `$IPD` branch, and `sha256sum -c "$RUN/live-profile-before.sha256"` in `$LIVE`). Redirect-only uses (`) > "$RUN/…"`) are outside the subshell and were always fine. No other gate both `cd`s and dereferences `$RUN` (G-3's `( cd .hai && … )` uses only relative paths; `snapshot_local`'s `( cd "$1" … )` uses `$1`). **Executed both copies end to end** with the real CLI and a stub bundle: exit 0, `G-7 OK`; exactly one added composed row (`+- id: files-tab`, `grep -c '^+- id: '` = 1, plus `+  name: '@local/dsh-files-tab'`); the shipped `remove` left the link and it was pruned/verified absent (`installer-profile-prune.txt`); the pre-add set restored (`package.json: FAILED` only, repaired from the pre-add snapshot with its `diff -u` recorded); installer-created `pnpm-lock.yaml` removed; post-remove dump diff 0 bytes; `installer-profile-cordis-rewrite.diff`, `live-profile-ls.diff`, `live-profile-local.diff`, and all three residue-unexpected files 0 bytes; live five files `sha256sum -c` OK. |
| F-4-02 (SPEC_BLOCKER) | **FIXED** | G-8 does not require `G-6 OK`: the loop is `for g in G-0 G-1 G-2 G-3 G-4 G-5 G-7` at `spec.md:1982` and `spec.md:2312`; G-8's pass text (`:1993-2010`, esp. `:2000-2003`) now says the file "already contains `G-0 OK` through `G-5 OK` plus `G-7 OK` at this point" and that the `G-6`/`G-9`/`G-10` lines and G-6's `cleanup.json` "are produced later and are only required to be planned in `SUMMARY.md`". `cleanup.json` was removed from G-8's required-evidence list (only `cleanup.json` mentions remaining are G-6's own commands at `:1782`/`:2353`, the explanatory pass-text sentence, and the revision-history note at `:84`). Order still makes sense: step #8 G-8 (`:2300`) writes `git-status.txt` (`:2304`), step #10 G-6 (`:2351`) consumes it at `:2354` (its own copy of the block at `:1783`); G-6's pass text (`:1794`) and §12.1's header (`:2081-2082`) document "G-8 runs before G-6". **Simulated**: positive (exactly G-0…G-5 + G-7 OK) → exit 0, `G-8 OK`; each negative → non-zero at the expected assertion (missing gate OK, missing SUMMARY gate id, 15 traceability rows, absent `traceability.json`). |
| F-4-03 (NIT) | **FIXED** | Appendix A (`spec.md:2492-2504`) no longer says "executed verbatim at v4 spec time" against the worktree form; it states the round-trip "was executed at v5 spec time with the gate's absolute `RUN` — from a disposable worktree-shaped root under `/tmp`, so the run directory and its isolated `DSH_HOME` stay under `/tmp`; the `RUN` definition and every G-7 line are as shipped", and still discloses "Not verified by the writer … the isolated installer round-trip with the **real plugin bundle**". This matches the artifacts: both G-7 copies are identical bodies, `RUN` is absolute, and the §12.1 segment passes when executed. The G-7 `BUNDLE`/dry-run paragraph (`:1953-1957`) already authorized a stub dry-run. No overclaim remains. |
| F-4-04 (NIT) | **FIXED** | G-10 gained a concrete read-only check: `git status --porcelain -- .hai ':(exclude).hai/state.yaml'` (empty) and the worktree allowlist into `scope-status-unexpected.txt` (`spec.md:2056-2060`), plus the existing dependency-count and `static.txt` `no HTTP` assertions. The unverified "no shipped package was modified" sentence is gone from the pass text; the rewritten pass text (`spec.md:2065-2075`) claims only (a) the allowlisted worktree paths (`scope-status-unexpected.txt` empty — exactly what the command checks) and (b) properties attributed to the gates/tests that verify them (G-1 `hooks OK`, T-U-11, T-S-02, T-S-03, T-U-12). No claim is left without a named check. |
| F-4-05 (NIT) | **FIXED** | T-I-10 (`spec.md:1499`) now reads "no menu/action element exists at any point **within `[data-dsh-files-tab]` (the Files view)**", matching T-I-05 (`:1494`) and §6.6 (`:919-925`), so a runner scanning shipped transcript affordances before the Files view mounts cannot produce a false failure. |

## 2. Findings

### HUMAN_ESCALATION

None. H4 / amended DEC-006 / INS-001 remain the recorded authority; DEC-004's
stale "for native open" clause is disclosed in §2.1/§8 item 5, not silently
resolved. No human decision is pending.

### SPEC_BLOCKER

None.

### WARN

None.

### NIT

**F-5-01 — §10.6's mapping summary omits `T-S-06`, the gate-instrumentation
negative control, although every other T-S test is referenced there.**
Category: NIT (documentation completeness; no gate or traceability mechanism is
affected).

- Spec: `T-S-06` is defined at `spec.md:1515` and assigned to G-0 at
  `spec.md:1517-1518`; §10.6 (`:1520-1549`) mentions T-S-01…T-S-05 but never
  T-S-06. §10.6 is unchanged by v5 (the recorded v5 edit set — 12 `edit` calls,
  §3 — contains no edit in §10.6).
- Source/impact: `T-S-06` is a cross-cutting process control for all gates rather
  than a per-requirement behavior test, and G-9 only requires that *listed* test
  IDs exist in §10.3–§10.5 (which they all do: 32 mapped IDs, all defined). So
  this cannot make G-9 pass or fail incorrectly and needs no v5 change. It was
  also overstated in round 4's prose ("§10.6 … covers all T-I/T-S IDs"), not
  introduced by v5.
- Correction (optional, editorial): either add `T-S-06` to a mapping line, or add
  one sentence to §10.6 noting that T-S-06 is the cross-cutting G-0 control.
  No action required for PASS.

## 3. v5 delta audit (change scoped to the five findings)

The writer session log records exactly twelve `edit` calls on `spec.md` and no
`write`/other file mutation (read-only parse of the session JSONL; the log's own
summary was not used as evidence):

| # | seq | Location touched | Finding |
| --- | --- | --- | --- |
| 1 | 91 | header `Spec version` v4→v5 | revision bookkeeping |
| 2 | 97 | revision history: "`v4` (this revision)" → "`v4`" | v5 bookkeeping |
| 3 | 103 | revision history: new `v5` paragraph | F-4-01…F-4-05 |
| 4 | 109 | `export RUN=` + rationale comments **both copies** (`replace_all: true`) | F-4-01 |
| 5 | 115 | preamble prose ("`RUN` is an absolute path …") | F-4-01 |
| 6 | 121 | G-8 gate loop | F-4-02 |
| 7 | 127 | G-8 pass text / evidence list | F-4-02 |
| 8 | 133 | G-10 commands (worktree allowlist) | F-4-04 |
| 9 | 139 | G-10 pass text (drops shipped-package claim) | F-4-04 |
| 10 | 145 | T-I-10 view scoping | F-4-05 |
| 11 | 157 | Appendix A execution wording | F-4-03 |
| 12 | 191 | G-10 pass-text re-wrap (cosmetic follow-up to #9) | F-4-04 |

No edit touches §2.1–§2.3, §3, §4, §5, §6, §7, §8, §9, §10.1–§10.6, the other
gate blocks (G-0…G-7, G-9), or Appendix B. The resulting line count
2522 → 2551 (+29) is consistent with the new revision paragraph, the two
rationale comments, and the two added G-10 lines. Stable IDs re-enumerated in the
final text: R-001…R-016; F-01…F-07; UC-01…UC-10; SD-01…SD-11; ASM-001…ASM-011;
T-U-01…T-U-05, T-U-07…T-U-17 (`T-U-06` appears only as the explicit removal note
at `:1481`); T-I-01…T-I-11; T-S-01…T-S-06; H1…H4; INT-001…INT-003;
DEC-001…DEC-010; INS-001 — the same published sets, no additions/renumbers.
Header/authority table matches the re-validated state (§State validation).
Viewer-only enforcement is intact (R-007 at `:283-290`; §1.2 `:129-131`; §6.6
`:919-925`; T-I-05/T-I-10; every remaining "menu/native/reveal/copy" mention is a
withdrawal, a negative assertion, or the shipped delivery card's disclosed
behavior). Normative-language placement unchanged: 51 lines contain
MUST/SHALL/SHOULD, 50 in §2.3, the single exception the header rule sentence at
`:22`.

## 4. Independently verified trace coverage

All 16 `R-*` blocks contain exactly one `*Trace:` line (16 trace lines parsed);
every `INT-*`/`DEC-*`/`INS-*` ID referenced anywhere in the spec exists in
`.hai/state.yaml` (14 distinct source IDs, 0 missing); H1–H4 are present. §10.6
maps every R-001…R-016 to defined test IDs; G-9's `traceability.json` schema
checks (16 rows in order, non-empty implementing, source `INT|DEC|INS`, test IDs
in the spec plan, R-015 includes T-U-13) execute as specified.

| R | Source (`.hai`) | Tests / gate (spec) | Result |
| --- | --- | --- | --- |
| R-001 | DEC-001, INT-001 | T-U-09, T-U-10, T-I-01, T-I-02, T-S-02, T-S-03, T-S-05 | Covered; G-7 now executable and executed (F-4-01 fixed) |
| R-002 | DEC-002, INT-001 | T-U-09, T-I-02, T-I-08 | Covered |
| R-003 | DEC-003, INT-001 | T-U-01, T-U-02, T-U-03, T-I-03, T-I-06 | Covered |
| R-004 | DEC-004, INT-001 | T-U-01, T-U-07, T-I-03, T-I-06, T-I-07 | Covered (DEC-004 stale clause disclosed) |
| R-005 | DEC-005, INT-001 | T-U-04, T-I-08 | Covered |
| R-006 | DEC-006, INT-001 | T-U-05, T-I-04 | Covered; `fileAddressFor`/`sessionFileAddress` re-checked |
| R-007 | DEC-006 (amended), INT-001, H4 | T-U-09, T-I-04, T-I-05, T-I-10 | Covered; viewer-only text and T-I-10 scoping verified |
| R-008 | DEC-007, INT-001 | T-U-08, T-U-15, T-U-17, T-I-06, T-I-08, T-I-11 | Covered; `openState`/`hasMore`/`loadingOlder`/`loadOlder` re-checked |
| R-009 | DEC-008, INT-001 | T-U-14, T-I-07 | Covered |
| R-010 | DEC-009, INT-001 (design constraint) | T-U-11, T-S-02, T-I-01 | Covered |
| R-011 | DEC-001, DEC-009, INT-001 | T-U-09, T-U-10, T-U-11, T-S-01, T-S-03, T-I-01, T-I-02 | Covered |
| R-012 | DEC-001, INT-001 (design constraint) | T-U-11, T-S-03 | Covered |
| R-013 | DEC-001, INT-001 (design constraint) | T-U-12, T-I-09, T-I-10, T-S-03, T-S-04 | Covered |
| R-014 | DEC-009, DEC-001 (design constraint) | T-U-11, T-S-04 | Covered |
| R-015 | DEC-006, DEC-007, INS-001, INT-001 | T-U-03, T-U-08, T-U-13, T-U-16, T-I-06, T-I-11 | Covered; G-9 enforces T-U-13 (verified accept/reject) |
| R-016 | DEC-003, INT-001 | T-U-01, T-U-02, T-I-03, T-I-06 | Covered; live-append residual disclosed (Appendix B.5) |

Coverage result: INT-001 → R-001…R-016; DEC-001…DEC-009 → at least one R each
(DEC-001→001/011/012/013/014; 002→002; 003→003/016; 004→004; 005→005;
006→006/007/015; 007→008/015; 008→009; 009→010/014); INS-001→R-015. DEC-010 /
INT-002 / INT-003 are completed and unrelated. ASM-001…ASM-011 remain soft
(ASM-003 retired, consequences stated); SD-01…SD-11 are scoped/reversible
(SD-10 retired). No fake trace, no dead test ID, no normative MUST outside §2.3.

## 5. Fixture spot-check (re-hashed, not trusted from prior rounds)

All six pinned logs exist and are byte-identical to §10.2
(`~/.dsh/sessions/…/session.v4.jsonl.zstd`):

| Fixture | sha256 | bytes |
| --- | --- | --- |
| FIX-1 | `1887bf15b1e0bb1818cbfc1fa5175240d6d58263d415f08bd762c6a4eefd6ecc` | 963736 |
| FIX-2 | `cfcbde61acd7a44e9b509e78d5672ddc7301a171272edd26fbe6f7c9c45bcbfe` | 2254590 |
| FIX-3a | `0981f54faf1df3435f36d1c52604b285e5ec3d3fec4749a50542eb9214230aad` | 437614 |
| FIX-3b | `725fdf120d743808bd18f2a3b7fde80dd231b56470d6dbdb9495788efb0f16c2` | 1405612 |
| FIX-3c | `472b9bc1e4a4578b3f8f56920979ea86daa5ed6302b5c7d64d030115db7628a8` | 216281 |
| FIX-4 | `cac31e5ec109ff7cfc6328abd3b0b2bc8fb03b71eeeb5bf7b552ed670780cbf8` | 49574 |

Referenced files match §10.2 exactly: `RESEARCH_deepseek_harness.md`
`9901f993…416db0` 110268; `term_evidence.png` `7cbcc3de…3e939a1` 286642;
`slack_preview.png` `18cee3da…d626fa7` 194955; `ef-bakeoff-waterfall.html`
`53b9e536…80e1ba739` 32069; `shiv_sheet.xlsx` `83ad47c3…7d459372f` 71801;
`two-sink-decomposition.md` `dfeca642…a548b9c043` 9548. This round did not
re-derive the event folds (scoping instruction; unchanged by v5); the pinned
ids/hashes/sizes are correct and consistent with rounds 1–4.

## 6. Shipped-contract spot checks (read-only; critical contracts only)

| Claim (spec) | Verified source | Result |
| --- | --- | --- |
| `conversation.view` slot list/session; owner props; entries with order/label; only-active mount | `dsh-client-ui-conversation/lib/types/client/contract/slots.d.ts:184, 395, 530` | PASS |
| `SessionSnapshot.openState/hasMore/loadingOlder`; `loadOlder()` | `dsh-api-session-controller/lib/types/client/contract/snapshot.d.ts:69,71,72`; `lib/client.js:1867` | PASS |
| `fileAddressFor`/`sessionFileAddress` normalization/encoding | `dsh-client-ui-chat/lib/client.js:58,100-105` | PASS |
| `ctx.sidebarRight.openResource(address)` service exists | `dsh-client-ui-sidebar-right/lib/client.js:6162,6385,6406` | PASS |
| Viewer-only (R-007): no menu/native/reveal/copy/`api/present.*` from the plugin; shipped delivery card's own `present.host` read disclosed | `spec.md:283-290`, `:129-131`, `:919-925`, `:1465`, `:1499`; no plugin-route requirement remains | PASS |

## 7. Gate verification detail

- **`bash -n`**: 13/13 fenced bash blocks parse (G-0, G-1, G-2, G-3, G-4, G-5,
  G-6, G-7, G-8, G-9, G-10, §12 preamble, §12.1 full list). Exit 0 each.
- **G-7 (both copies)**: the block is executable as written and passes end to
  end with an absolute `/tmp` `RUN`, a stub `@local/dsh-files-tab` bundle, real
  `dsh` 0.2.0-rc.2, and `DSH_HOME="$RUN/dsh-home"`: `G-7 OK`; one-row delta;
  prune/absence; restore (`package.json` only, recorded) and lock removal;
  post-remove dump byte-identical; all diffs/residue files 0 bytes; live profile
  re-verified and unchanged. The two copies are identical bodies (variables
  included after the `GATE`/`LIVE`/`IPHOME`/`IPROFILE` lines).
- **G-8**: positive and four negative simulations as in §1; gate order G-8 →
  G-9 → G-6 → G-10 is coherent, and G-6 consumes the `git-status.txt` G-8 writes.
- **G-9**: exact script accepts a valid 16-row mapping built from the real §10.6
  and rejects missing rows, unknown test IDs, and R-015 without T-U-13.
- **G-3**: exact block in the worktree passes (`G-3 OK`); validator counts match.
- Not executed (out of scope or requires the build scaffold): G-0, G-1, G-2, G-4,
  G-5, G-6, G-10. v5 did not modify G-0/G-1/G-2/G-4/G-5/G-6 blocks (edit audit
  §3), and G-10's altered commands were reviewed line by line. Their inputs exist
  (Node 24.21.0, `.hai/node_modules` Playwright/tsx, six fixtures, CLI).

## 8. Scope / anti-patterns

One canonical spec (`spec.md` v5; no other `spec*.md` in the worktree). Stable
R/F/UC/SD/ASM/test IDs; withdrawn items explicitly marked (F-04, SD-10, ASM-003,
T-U-06, replaced T-I-05/10/11). No shipped-package modification, no Host
API/route/session-format change, no product behavior beyond INT-001; the
viewer-only surface matches H4/DEC-006 throughout. The root scaffold, `tests/`,
`integration/`, locale dictionaries, and the isolated instance are verification
support, not new product behavior. No new scope creep detected in the v5 delta.

## 9. Live-profile non-mutation statement

No `dsh` command was run with `DSH_HOME=$HOME/.dsh` or against the live profile.
Both G-7 executions used `DSH_HOME="$RUN/dsh-home"` with `RUN` under
`/tmp/sr5-g7-work` and `/tmp/sr5-g7b-work`. Live-profile access was limited to
`sha256sum`, `ls`, `find`, and existence tests. Before/after state is identical:

```text
48f6dcdbfe7e74683b5863290854c295312b2546125c67e07f4edb1a174ea0a4  package.json
4aacef214242fe677406b07c0423c7cae95dc978a799f977ae7c7df7e389c2bc  cordis.patch.yml
c300dcf2ebc5f02062d6591268d29d3db6fe45e0cb138f5467276fe2ba06076e  cordis.yml
ae7c5b68e2f157528e62885804e69e88583897b775e03c86fcbe52feaf498aba  pnpm-workspace.yaml
66cfe3906deb0ac234683237ea5fd2bbe2d3e072f552abef582fc45c026fa99d  pnpm-lock.yaml
```

`node_modules/@local` had 13 relative links before and after
(`live-profile-local.diff` 0 bytes in both runs); `live-profile-ls.diff` 0 bytes;
`~/.dsh/sessions` directory mtime unchanged (`2026-10-21 14:21:55`); no file under
`~/.dsh` has an mtime after review start. `spec.md` and `.hai/state.yaml` hashes
and line counts are unchanged at review end. My only persistent write is this
evidence file; every other write is under `/tmp` (`/tmp/sr5-*`). No commit.
`git status` after the review is the pre-review set: ` M .hai/state.yaml`,
`?? spec.md`, `?? logs/hai-build-loop/`, `?? logs/hai-checkpoint/session-…/`.

## 10. PASS evidence (summary)

- `spec.md` v5 sha256 `1ba3be3d…d4f081`, 2551 lines — matches the claim; unchanged
  start→end. `.hai/state.yaml` sha256 `fd260550…f0c2`, 341 lines, validator exit 0
  with the exact counts in the header/G-3/Appendix A — unchanged start→end.
- F-4-01 fixed and executed: absolute `RUN` at both definitions; all `cd`-subshell
  `$RUN` argument uses resolve; both G-7 copies exit 0 with `G-7 OK`, one-row
  delta, prune, repair, byte-identical dump, 0-byte residue/dump/live diffs.
- F-4-02 fixed and simulated: G-8 passes with G-0…G-5 + G-7 only and fails on
  each of four negative mutations; `cleanup.json` no longer required by G-8;
  G-6 still consumes G-8's `git-status.txt`.
- F-4-03/04/05 fixed: Appendix A wording matches what was executed; G-10 has a
  concrete read-only scope check and no unverified shipped-package claim; T-I-10
  is scoped to `[data-dsh-files-tab]`.
- v5 delta is exactly the 12 targeted edits (no requirement/test/gate drift, IDs
  stable); §10.6 untouched; viewer-only enforcement intact.
- All 13 bash blocks parse; trace sources all exist; §10.6 maps all 16 R rows to
  defined tests; G-9 accepts/rejects correctly; six fixture logs and six
  referenced files match §10.2; critical shipped contracts re-verified.
- Only residual: `F-5-01` (NIT, inherited, no gate impact).

## 11. Build-loop handoff packet (reviewer PASS)

```text
SPEC_APPROVED
workspace: source_root /home/rohan/1_Projects/dsh_plugins/dsh-files-tab
           worktree_root /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab
           branch hai/INT-001-files-tab
           base_commit f2f983823fba5eee575a675ff29c756bf6fc4238
session_id: session-dade5d78-7944-450b-83c7-fad5f95fc37e
spec_path: /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab/spec.md
spec_version: v5
spec_sha256: 1ba3be3dfc63dd1ede3106e4309fd65d46de9e71cdc2685caea86f6581d4f081
hai_state_path: /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab/.hai/state.yaml
hai_state_sha256: fd260550420f5f04b2ae29fe72ddec49107b1119f5e60f40eab7d3796225f0c2
hai_captured_through: tool-result:session-dade5d78-7944-450b-83c7-fad5f95fc37e:seq-853
hai_version_or_commit: working-tree state (uncommitted checkpoint delta on base commit f2f9838; no .hai or spec commit)
evidence_file: logs/hai-build-loop/spec-review-round-5.md
exact_command_list: spec.md §12.1 (heading :2078; single runnable block :2084-2369; runner notes :2371-2388), reviewed verbatim
trace_coverage: R-001…R-016 each → INT/DEC/INS (see §4); all source IDs exist; G-9 maps 16 rows
automated_tests: §10.3 T-U-01…T-U-05, T-U-07…T-U-17 (16, T-U-06 removed); §10.4 T-I-01…T-I-11; §10.5 T-S-01…T-S-06 (T-S-06 executed by G-0)
done_gates (G-0…G-10): G-0 instrumentation negative control; G-1 static contract; G-2 unit tests (skip-proof);
  G-3 .hai integrity/authority snapshot; G-4 isolated fixture provision + boot; G-5 rendered UI checks;
  G-6 cleanup/no residue; G-7 live-profile evidence + isolated installer round-trip; G-8 evidence completeness/report;
  G-9 traceability audit; G-10 scope guard. Execution order: G-0,G-1,G-2,G-3,G-4,G-5,G-7,G-8,G-9,G-6,G-10.
manual_use_cases (spec §9, :1122-1240): UC-01 happy path; UC-02 empty state; UC-03 collapse/order/latest description+coords;
  UC-04 whole-session coverage + deferral; UC-05 viewer activation/keyboard/preview failure; UC-06 fork/child exclusion;
  UC-07 live updates; UC-08 Chat/Trajectory regression; UC-09 malformed data; UC-10 bounds/termination.
  Optional human checklist M-01…M-08 (§11, :1553-1579), including live-browser viewer activation (M-01).
residuals: F-5-01 NIT (§10.6 omits T-S-06; inherited, no gate impact, optional editorial fix);
  Appendix B.1–B.8 disclosed residuals (isolated-instance evidence, live-profile copy/composition not claimed,
  /tmp fixture dependence, FIX-3c UI-opacity, live-append unit-only, pnpm-local round-trip, uncommitted state,
  round-2 live --dump-config incident);
  F-4-03's disclosed "not verified: real plugin bundle" — the build's G-7 must run against the worktree bundle.
unresolved_soft_assumptions: ASM-001…ASM-011 (ASM-003 retired), each with stated consequence in §7.1/Appendix B.
reviewer_pass_evidence: this file (round 5): v5 sha256 + executions in §1/§7; state validation; trace table §4;
  non-mutation §9. PASS — round 5, no HUMAN_ESCALATION/SPEC_BLOCKER, one NIT.
```

**Reviewer sign-off format for `traceability.json` (required by G-9/§12.1 and the
build handoff).** The independent build reviewer must, after the build run:

1. Recompute `sha256sum "$RUN/traceability.json"` and require equality with the
   contents of `$RUN/traceability.sha256` (G-9 wrote it); and
2. Record in its own review evidence exactly these two lines, which the build
   handoff carries verbatim:

```text
traceability_sha256: <sha256 of $RUN/traceability.json>
verdict: PASS
```

(The mapping itself must be spot-checked against the real files and test results
before writing `verdict: PASS`; a mismatch or a mapping that does not reflect the
code/tests is a reviewer FAIL, not a formatting detail.)

## 12. Reviewer attestation

I read the canonical spec v5, the authority file, rounds 1–4 evidence, the
recorded v5 edit tool calls, the six fixture logs and six referenced files, the
installed 0.2.0-rc.2 packages, and the real CLI directly; I did not use the
writer's summary, trace claims, or prior verdicts as evidence. I executed the two
G-7 copies, G-8 (positive + four negatives), G-9 (positive + three negatives),
and G-3 against disposable `/tmp` state, and syntax-checked all 13 fenced bash
blocks. I did not modify `spec.md`, `.hai/state.yaml`, project source, fixture
logs, or the live profile, and I did not commit. I wrote only this evidence file
outside `/tmp`.

- Reviewed `spec.md` sha256:
  `1ba3be3dfc63dd1ede3106e4309fd65d46de9e71cdc2685caea86f6581d4f081`
  (2551 lines; unchanged at review start and end).
- Reviewed `.hai/state.yaml` sha256:
  `fd260550420f5f04b2ae29fe72ddec49107b1119f5e60f40eab7d3796225f0c2`
  (341 lines; unchanged at review start and end).
