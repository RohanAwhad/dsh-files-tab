# M3 final independent build review — INT-004

Final integrated BUILD_REVIEWER review for INT-004 (accepted spec v6, INT-001 +
INT-004). Fresh, adversarial re-run of the accepted-spec gate gauntlet, audit of
the harness/gates for weakening, and comparison against the builder's official
run. Nothing was fixed by this review; it judges only.

- Date: 2026-11-03 (America/New_York), session `session-82ba3226-40de-490f-907b-ad28fd4ed013`
- Reviewer run: `logs/hai-build-loop/INT-004-download/20261103T225908Z-review`
- Builder run compared: `logs/hai-build-loop/INT-004-download/20261103T225047Z`
- Result: **PASS** (no BLOCKER; three NITs, all pre-existing/documentation-only)

---

## 1. Identity, scope, and hash audit

| Fact | Expected | Observed |
| --- | --- | --- |
| source_root (read-only) | `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab` | same |
| worktree_root | `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download` | same |
| branch | `hai/INT-004-download` | same |
| base_commit | `7aec6aebaeebbf8c84b0b44cc63cc2175647c8bb` | ancestor of HEAD |
| HEAD (before and after) | `b472c8be9c0742688bc3711e28feae6a5852228e` (M2 commit) | `b472c8be9c0742688bc3711e28feae6a5852228e`; no new commit |
| `spec.md` | sha256 `b3f4d112…98d467`, 3792 lines, ACCEPTED v6 | exactly that hash, 3792 lines, tracked and clean (`git show HEAD:spec.md` = same hash) |
| `.hai/state.yaml` | sha256 `a1b0f0c2…e22969`, dirty by design | exactly that hash before and after |
| committed code | unmodified since M2 | `git diff --stat -- client.js package.json index.js cordis.patch.yml tests integration` empty |
| status before my run | `M .hai/state.yaml`, `M devlogs.md`, `?? <builder run>/`, `?? M3-builder.md` | exactly that |

`worktree.py verify` (before and after the run), exit 0, `source_changes: []`:

```
source_root: /home/rohan/1_Projects/dsh_plugins/dsh-files-tab
worktree_root: …/.hai-worktrees/INT-004-download
branch: hai/INT-004-download
base_commit: 7aec6aebaeebbf8c84b0b44cc63cc2175647c8bb
source_changes: []
```

Tracked diff over the whole worktree is only the two allowed files: `.hai/state.yaml`
(+227/−4, the recorded authority checkpoint delta, never edited by this review) and
`devlogs.md` (+14: the builder's M3 entry, intact, plus this review's appended entry).
No hidden code change and no commit. Bundle hashes are byte-identical to the
builder's measured set: `package.json` `95f9ddf0…`, `client.js` `5404eb82…`,
`index.js` `4e694d2d…`, `cordis.patch.yml` `49d64b56…` (`artifacts.sha256` in both
runs match line for line).

**Identity nuance (not a finding).** `worktree.py verify` records the *source root's*
`spec.md` as sha256 `1ba3be3d…`; the worktree's accepted v6 `spec.md` is `b3f4d112…`
(committed on the branch at `9377c59`, the spec-acceptance commit). The two are
different trees by design: the accepted v6 has not been merged into `source_root`,
and the checkpoint's recorded source inputs are unchanged (`source_changes: []`).
The review target is the worktree spec, whose hash equals the contract hash.

## 2. Driver extraction verification (independent)

I did not reuse the builder's driver. I extracted the driver myself from
`spec.md`:

1. parsed every fenced `bash` block under the §12 preamble prose and the
   `### G-n — …` headings (G-0…G-10), and
2. parsed §12.1's single ordered block, split at its `# n) …` section comments,
3. compared, byte for byte, each §12 block with its §12.1 section (trailing
   separator blank lines normalized, since §12.1 concatenates the blocks).

Result — **12/12 IDENTICAL**:

```
IDENTICAL  preamble   <- # 0) enter the execution tree, create the evidence run directory, arm the traps
IDENTICAL  G-0        <- # 1) G-0 gate instrumentation negative control
IDENTICAL  G-1        <- # 2) G-1 static contract
IDENTICAL  G-2        <- # 3) G-2 unit tests (skip-proof criteria)
IDENTICAL  G-3        <- # 4) G-3 .hai integrity and authority snapshot
IDENTICAL  G-4        <- # 5) G-4 isolated fixture provision + boot
IDENTICAL  G-5        <- # 6) G-5 rendered UI checks
IDENTICAL  G-7        <- # 7) G-7 live-profile evidence + isolated installer round-trip
IDENTICAL  G-8        <- # 8) G-8 evidence index, content assertions, artifacts (writes git-status.txt)
IDENTICAL  G-9        <- # 9) G-9 traceability audit
IDENTICAL  G-6        <- # 10) G-6 cleanup and residue allowlist
IDENTICAL  G-10       <- # 11) G-10 scope guard
```

The assembled driver is therefore verbatim spec text, in §12.1's order
(preamble, G-0…G-5, G-7, report generation, G-8, G-9, G-6, G-10), under the
spec's own `set -Eeuo pipefail` + `ERR` trap, `gate_ok`, verbatim `unit_tap_ok`,
and `EXIT` finalizer. Extraction differences I had to make, all documented and
none touching a gate assertion:

- **RUN basename suffix** — the preamble's `RUN` line is byte-identical except
  `-review` is appended to the directory name, so the reviewer run cannot
  collide with the builder's; the evidence dir is
  `logs/hai-build-loop/INT-004-download/20261103T225908Z-review`.
- **report-generation step** — §12.1 has no report step, yet G-8 consumes
  `SUMMARY.md`/`TRACEABILITY.md`/`traceability.json` and greps `devlogs.md`;
  `GATE=report; python3 …/report.py "$RUN"` is inserted between G-7 and G-8, as
  the task and G-8's design require. It is not a gate and changes no assertion.
- **section-banner comments** — the 12 `# n) …` comments live outside each
  gate's fence in §12 and are not reproduced in my assembly. A normalized diff
  of my driver against §12.1 shows exactly those 12 removed comment lines, no
  added or altered gate text, and nothing else.

Driver: `bash -n` clean, sha256
`a557b812a08427bec0b726e4d660713b6a89df95ce09e1eab7d982c957212c7e`
(320 lines). The run's only environment hygiene measure was `env -u DSH_HOME`
for the driver process; every `dsh` invocation still supplies its own isolated
`DSH_HOME` explicitly, and the harness asserts it is never the live home.

**Builder's driver audited too.** `/tmp/m3-driver.sh` still exists with sha256
`948a8480c7f785bdd0e315792f677119afa3fcb631df277f52008a62e40a123b`, matching the
builder's report. Diffed against §12.1 it differs by exactly the four-line
report-generation insertion and nothing else (no RUN suffix, no gate edit).
`/tmp/m3-reports.mjs` `d085e3b3…` and `/tmp/m3-artifacts/{traceability.json,TRACEABILITY.md}`
`9a008228…`/`d0a8a46d…` also match the builder's stated hashes.

## 3. Independent full gate run

```
$ env -u DSH_HOME bash /tmp/m3review/driver.sh
…/logs/hai-build-loop/INT-004-download/20261103T225908Z-review
ALL GATES OK          # driver exit 0, first attempt, no retries
```

`gates.exit-codes.txt` (written by the gates themselves, verbatim):

```
G-0 OK
G-1 OK
G-2 OK
G-3 OK
G-4 OK
G-5 OK
G-7 OK
G-8 OK
G-9 OK
G-6 OK
G-10 OK
```

Eleven `OK` lines in §12.1 order (G-8 before G-6; G-9 between them); zero `FAIL`
lines, so the `ERR` trap was never taken.

`finalize.json` / `finalize.txt` (preamble `EXIT` finalizer, after G-10):

```
{"exit":0,"web_pid_file":true,"dsh_home_absent":true}
web.pid=1677687 already gone
removed dsh-home
```

### Per-gate measured results (my run)

| Gate | Result | Measured evidence |
| --- | --- | --- |
| G-0 | OK | Four negative controls detected non-zero (invalid syntax, failing test, failing left side of a `tee` pipeline) in `negative-control/*.log`; `unit_tap_ok` **accepted** the complete 20-test fixture and **rejected** the fully skipped one (`negative-control/summary.txt`). |
| G-1 | OK | `static.txt`: 11 success markers (`syntax OK`, `package.json OK`, five-row inject `OK`, `client.js contract OK`, `hooks OK`, `no present routes`, `no HTTP`, `viewer-only DOM`, `download DOM`, relative `api/file?path=` route, second slot registration). |
| G-2 | OK | `unit.txt`: `# tests 20`, `# pass 20`, `# fail 0`, `# cancelled 0`, `# skipped 0`, `# todo 0`; 20 top-level T-U ids (T-U-01…05, 07…21); `unit_tap_ok` accepted (skip-proof). |
| G-3 | OK | `hai-git-status.txt` empty; `hai-state.sha256` = `a1b0f0c2…  .hai/state.yaml`; validator `valid: 4 intents, 13 decisions, 2 instructions, 15 research, 8 assumptions, 6 observations, 0 unapproved actions, 10 evidence, 0 open questions`. |
| G-4 | OK | `provision.json status: pass`: **7** fixture logs staged and hash-matched, **3/3** mandatory referenced files match (FIX-1 markdown, two FIX-5 PDFs), **5** transcript-referenced `/tmp` paths recorded verbatim (`exists:false`), `oversize.pdf` **20971521** bytes sparse, `workspace.json` validated (3 workspaces, FIX-3c not listed), all six sidebar-listed fixtures discovered/opened. |
| G-5 | OK | `ui-checks.json status: pass`: **20/20** checks pass; **7** downloads; **15/15** screenshots; **0** uncaught page errors; **0** unexpected failed requests; **10** tolerated expected failures (7 `/open-in-app/icon/cursor` + 3 `/api/changes.summary`, all shipped classes); fetch/XHR probe **178** calls with **0** `/api/file`; only **2** observed `api/file` requests (FIX-5 chat images, 200, attributed); route probes `missing-path-get=404`, `oversize-head=413`; `unclaimedPresentedFileRequests: []`. |
| G-7 | OK | Installer: add → `@local/dsh-files-tab` link + exactly **1** composed row (`+ - id: files-tab`); remove → manifest reverted; dead link pruned (recorded); `package.json` restored from the pre-add snapshot (`diff -u` in `installer-profile-repair.txt`) and installer-created `pnpm-lock.yaml` removed: all four files then `OK`, and again after the post-remove `--dump-config`; post-remove dump byte-identical to baseline; residue/top/`.plugin-manager` unexpected lists empty. Live profile: five installer-managed files identical (`live-profile-drift.diff` empty), `node_modules/@local` listing identical, link resolves to `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab`; no `dsh` command received `$HOME/.dsh`. |
| G-8 | OK | `evidence-index.txt` (214 lines), `artifacts.sha256`, `git-status.txt`; `SUMMARY.md` names G-0…G-10 and carries the exact line `Escalations: none`; `TRACEABILITY.md` 24 rows + exact line + `INS-001`; `traceability.json` non-empty; `gates.exit-codes.txt` already had G-0…G-5 + G-7; `devlogs.md` contains `20261103T225908Z-review`. |
| G-9 | OK | `traceability-check.txt`: `traceability mapping OK: 24 requirements; every listed test id exists in the spec test plan`; `traceability.sha256` = `59152c01f7fc348f0a16ef660f33e21591063332d9d446e4d7907ec42081dd75  …/traceability.json`; every row has implementing/tests/source; R-015→T-U-13, R-019→T-U-18, R-018→T-I-13. |
| G-6 | OK | `cleanup.json status: pass`: server pid 1677687 `processGone: true`; port 35339 `closed: true`; isolated `dsh-home` `absentAfter: true`; all 7 fixture sources and all 7 pinned live fixture dirs unchanged, `fixturePathChanges: []` (4 external changes elsewhere in the human's live sessions recorded as external activity, with a sample); `git-status-unexpected.txt` empty. |
| G-10 | OK | `scope-hai-status.txt` empty (only the excluded `M .hai/state.yaml` exists); `scope-status-unexpected.txt` empty for status `M .hai/state.yaml`, `M devlogs.md`, `?? logs/…/20261103T225047Z/`, `?? logs/…/20261103T225908Z-review/`, `?? logs/…/M3-builder.md`; root `dependencies`+`devDependencies` count 0; `static.txt` contains `no HTTP`. |

Post-run hygiene (independent checks): the isolated server pid and warm-up pid are
gone; port 35339 not listening; `$RUN/dsh-home` absent; `web-url.txt` mode `600`;
`~/.dsh/sessions` top-level unchanged; live-profile hashes identical to the
reviewer's pre-run baseline; the human's pre-existing `dsh --profile web`
(pid 282631, started Nov 1, port 3080) is alive and untouched — it is the only
`dsh` process on the host after my run; `worktree.py verify` exit 0 with
`source_changes: []`; HEAD unchanged.

## 4. Builder vs reviewer comparison

| Surface | Builder `20261103T225047Z` | Reviewer `20261103T225908Z-review` | Same outcome |
| --- | --- | --- | --- |
| gate order / exit codes | 11 `OK`, §12.1 order | 11 `OK`, §12.1 order | yes (byte-identical file) |
| `finalize.json` | `{"exit":0,"web_pid_file":true,"dsh_home_absent":true}` | identical | yes |
| unit | 20 tests / 20 pass / 0 fail / 0 skipped; same 20 T-U ids | identical | yes |
| UI checks | 20/20 pass; same 20 check ids | 20/20 pass; same ids | yes |
| downloads | 7 records, 7 events, 5 unique blobs, all pinned | identical records (byte-for-byte) | yes |
| screenshots | 15/15 named, non-empty | 15/15 named, non-empty | yes |
| page errors | 0 | 0 | yes |
| unexpected failed requests | 0 | 0 | yes |
| tolerated expected failures | 10 (7 cursor + 3 changes.summary) | 10 (same classes) | yes |
| `api/file` observed | 2 (FIX-5 images, 200, attributed) | identical | yes |
| fetch/XHR probe | 178 calls, 0 `/api/file` | identical | yes |
| route limits | `404` / `413` | `404` / `413` | yes |
| G-4 fixtures | 7 logs / 3 refs / 5 transcript / 20971521 B / 3 workspaces | identical (same fixture and ref hashes) | yes |
| G-7 installer row delta | 1 row (`files-tab`), dump equality, repair path used | identical | yes |
| G-7 live profile | unchanged, pinned to source checkout | unchanged, pinned; baseline/recheck hashes identical to builder's | yes |
| G-6 cleanup | pass; fixturePathChanges 0 | pass; fixturePathChanges 0 | yes |
| G-10 scope | clean | clean | yes |
| report contracts | `traceability.json` sha `9a008228…` = its record | `traceability.json` sha `59152c01…` = its record | each self-consistent |

**Discrepancies in assertion outcomes: none.** The only differences are run
variance and independently authored prose (§7).

I also verified the builder's report claims against the builder's raw evidence:
`gates.exit-codes.txt` `306fe016…`, `unit.txt` `fd2a9886…`, `ui-checks.json`
`40780592…`, `SUMMARY.md` `23999d8c…`, `TRACEABILITY.md` `d0a8a46d…` — all match
`M3-builder.md`; all builder empty-diff assertion files are 0 bytes on disk.

## 5. Download re-hash evidence (both runs)

Three pinned source files; every saved blob re-hashed by this review:

| Pinned source | Expected filename | Bytes | sha256 (required) |
| --- | --- | --- | --- |
| `/home/rohan/1_Projects/dsh_ios_app/docs/research/RESEARCH_deepseek_harness.md` | `RESEARCH_deepseek_harness.md` | 110268 | `9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0` |
| `/home/rohan/1_Projects/w8_forms/W-8BEN_RohanAwhad.pdf` | `W-8BEN_RohanAwhad.pdf` | 70995 | `f7a588ad2f5d4147c8f0be7e7089e79082f28be06968c57aca5528065bd92f38` |
| `/home/rohan/1_Projects/w8_forms/Reasonable-Explanation-Checklist_RohanAwhad.pdf` | `Reasonable-Explanation-Checklist_RohanAwhad.pdf` | 523999 | `b24601db83f1013d55068793ced7aa70070df031933d9b636e3bd17e7083ac6a` |

- Builder run: 7 records / 7 download events / 5 blobs; `sha256sum` of every blob
  equals the pins; suggested filenames equal the pins; sizes 110268/70995/523999.
- Reviewer run: identical records and blobs, identical hashes/sizes/filenames.
- `downloads/downloads.json` records match in both runs check-by-check
  (T-I-13, T-I-12 ×2, T-I-10 markdown; T-I-14 ×2 W-8BEN; T-I-14 checklist),
  with `urlPath: /api/file` and decoded absolute paths for each.
- `G5-DOWNLOADS` independently re-hashes each saved blob against its record and
  requires ≥3 pinned oracles; `G5-SCREENSHOTS` and `T-I-15` guard the rest.

## 6. Traceability audit

- Builder `traceability.sha256` = `9a008228d97ca66595d2bbc1964f70f4a571b424e93dc7e1480abc94555cb5c5`;
  recomputed `sha256sum` of the builder's `traceability.json` is exactly that.
- My `traceability.sha256` = `59152c01f7fc348f0a16ef660f33e21591063332d9d446e4d7907ec42081dd75`;
  recomputed hash of my `traceability.json` matches.
- `traceability_sha256: 59152c01f7fc348f0a16ef660f33e21591063332d9d446e4d7907ec42081dd75`
  (this run's artifact; G-9 reviewer sign-off). `verdict: PASS`.
- I re-derived both `traceability.json` files against §10.6: all 24 rows
  R-001…R-024 in order, every row's test list exactly equal to §10.6 (0
  mismatches), every source matching `^(INT|DEC|INS)-`, every test id present in
  the spec test plan; R-015 lists T-U-13, R-019 lists T-U-18, R-018 lists T-I-13.
  Both `TRACEABILITY.md` tables parse to 24 rows whose test columns also equal
  §10.6, with the exact `Escalations: none` line and an `INS-001` paragraph.
- Spot-checks against real code/tests (R-017…R-024 are real, not decorative):
  R-017 `downloadAnchor` at `client.js:295-312` and the row sibling rendered at
  `:429-486`, exercised by T-U-18/19 and T-I-05/12/14 (real download events with
  pinned bytes); R-018 `PreviewDownloadAction` at `:487-497` + the
  `sidebar.right.tab.document.actions` registration at `:595-605`, exercised by
  T-U-20 and T-I-13 (preview-header download, pinned bytes, no state change);
  R-019 `fileMediaUrl`/`downloadName` at `:258-262`/`:244-249`, exercised by
  T-U-18 (URL/name matrix, full `encodeURIComponent`) and T-I-12/13/14;
  R-020 `absolutePathFor`/`downloadModel` at `:229-241`/`:271-279`, exercised by
  T-U-18's resolution table and T-U-19's late-`cwd` re-model; R-021 no-fetch
  native anchor, exercised by T-U-12 (static scan) and T-I-15a (probe has no
  `/api/file`); R-022 statelessness, exercised by T-I-12/13's before/after
  snapshots and T-I-15; R-023 inert form / no recovery, exercised by T-U-18's
  unresolved matrix and T-I-15b's 404/413 probes; R-024 generic PDF path,
  exercised by T-I-14 (relative→cwd resolution, row and preview-header bytes).
Reviewer sign-off for this run's artifact:

```
traceability_sha256: 59152c01f7fc348f0a16ef660f33e21591063332d9d446e4d7907ec42081dd75
verdict: PASS
```

- The builder's `SUMMARY.md`/`TRACEABILITY.md` satisfy G-8's pass text beyond the
  greps: SUMMARY names every gate with status/evidence and measured results plus
  the exact `Escalations: none`; TRACEABILITY is the 24-row mapping with
  implementing file/section and §10.6 test ids plus the INS-001 note and exact
  escalation line. G-6/G-9/G-10 being "planned" in the builder's SUMMARY is
  explicitly allowed by G-8 (they run after it).

## 7. Weakening audit

- **Driver verbatim: yes** (both runs). My driver is §12 gate text assembled in
  §12.1 order; normalized diff shows only removed section-banner comments (the
  RUN `-review` suffix and report step were reverted for that diff). The
  builder's `/tmp/m3-driver.sh` differs from §12.1 by only its report step.
- **No code/test/integration change in M3: yes.** Git tracked diff is only
  `.hai/state.yaml` + `devlogs.md`; bundle and harness hashes are identical in
  both runs and equal the M2-committed files. Nothing was edited to pass.
- **No tolerance widened/removed: yes.** `integration/ui-checks.mjs` is unchanged
  from M2 (`5404…`-era tree, git-clean): the shipped `EXPECTED_FAILURES`
  (`/open-in-app/icon/cursor`, `/api/changes.summary`, `/favicon.ico`), the two
  generic aborted classes, and the one INT-004 path-scoped transcript-image class
  are exactly the disclosed set; my run produced the same 10 expected failures as
  the builder (7 cursor + 3 changes.summary), all in delivered classes, and
  `imageToleranceExercised` is `recorded:false` for both FIX-1 paths in both runs.
- **No check deleted/skipped/proxied: yes.** 20/20 unit ids and 20/20 UI check ids
  are identical in both runs; `unit_tap_ok` is skip-proof and G-0 proves it (and
  proves a fully skipped 20-test suite is rejected); no `# SKIP`/`# TODO` markers
  in either unit log; downloads are real Playwright `download` events with saved
  blobs (not proxied assertions); the two tolerated image paths are conditional,
  path-scoped and never blanket "404/image" ignores.
- **G-7's repair path use is the spec-authorized one:** shipped `remove` left
  `node_modules/@local/dsh-files-tab` and an empty `"dependencies": {}` in the
  isolated profile; the gate pruned the dead link (recorded in
  `installer-profile-prune.txt`) and restored `package.json` from the recorded
  pre-add snapshot with its `diff -u` (`installer-profile-repair.txt`), removed
  the installer-created `pnpm-lock.yaml`, then re-verified all four files (and
  again after the post-remove dump). Identical behaviour in both runs.
- **Residual audit nuance (pre-existing, not introduced by M3, M3-02 below):**
  `expectedFailureReason` has a status-agnostic attribution branch for the four
  recorded transcript-image paths (`ui-checks.mjs:347-359`) that would classify a
  non-404 failure on those paths as expected, slightly wider than the disclosed
  "two expected 404s"; it is shadowed by the 404-scoped `EXPECTED_FAILURES` entry
  for real 404s and was not exercised in either run (all 10 expected failures are
  404s of the shipped classes).

## 8. Disclosure carry-forward (all still present and unchanged)

- **M1-03 (NIT, degenerate empty-path accessible name):** `downloadLabelName`
  (`client.js:281-285`) still falls back to the whole declared string for
  `/`, `./`, `///`; behaviour is correct (inert control, no request); unchanged,
  untested by design, disclosed in `M1-review.md:225`.
- **M2-01 (WARN, headless `DISPLAY` pin):** `SERVER_ENV_SCRUB =
  ['DISPLAY','WAYLAND_DISPLAY']` (`integration/lib/common.mjs:122,289`) still
  pins the isolated server to no desktop session; my `provision.json`
  `runtime.serverEnv.removedEnvKeys` records the same pin and rationale. The
  rendered gate still does not exercise shipped desktop-only surfaces; carried to
  live M-01/M-09. Unchanged by M3.
- **M2-02 (NIT, unexercised FIX-1 image tolerance):** both runs record
  `recorded:false` for `providers-models-page.png` and
  `providers-custom-form.png`; the conditional path is intact and no false claim
  of occurrence is made.
- **M2-05 (NIT, no cardinality assertions):** `provision-fixture.mjs` still
  records `fixtureCount`/`referencedFileCount`/`transcriptReferencedFileCount`
  (`:971-975`) without asserting 7/3/5; both runs measured exactly 7/3/5.
- **Spec NITs F-3-01…F-3-04** (documentation-only: §10.2 seq parenthetical; G-4
  prose `matchesPin` omission; Appendix B.8(d) Windows-path wording vs R-023(d);
  no revision-history note) — unchanged, since `spec.md` is byte-identical to the
  accepted hash; none affects a gate or a measured outcome.
- **Appendix B residuals:** isolated-instance rendered evidence (not the live
  3080 page); live profile never written/passed to `dsh`; transcript-referenced
  `/tmp` paths expected absent; FIX-3c not openable via sidebar; UC-07
  unit-covered only; pnpm dependence; uncommitted authority delta; INT-004
  download residuals (download-attribute naming, 413 cap, 404 invisibility,
  Windows/UNC inert on POSIX, browser-dependent download visibility, byte
  comparison not HTTP re-read); PDF preview lazy chunk; R-020 reactive-`cwd`
  unit-only; round-2 review incident. All still true and untouched.
- **M3 builder report gap (M3-03, NIT):** `M3-builder.md` §9 does not restate
  M2-01 or M2-05; both are carried in the unchanged M1/M2 review evidence and are
  carried here for delivery.

## 9. Run-to-run variance (no assertion outcome changed)

- Duration: reviewer 22:59:08→23:00:20Z (~72 s) vs builder 22:50:47→22:51:58Z
  (~71 s); both single attempts — **no retries, no failed attempt history** (the
  only other run dir, `20261103T202310Z/`, contains just a readiness note from
  before M1; neither contains a failed gate line).
- Isolated port 35339 vs 37837; pids 1677687 vs 1671079; pnpm add/remove 17/14 ms
  vs 21/16 ms (text differs only in those timings).
- Human's live sessions: `externalChangeCount` 4 vs 3 and count 2904 vs 2900 —
  the human's live `dsh web` writes its own sessions concurrently; in both runs
  all 7 pinned fixture dirs are unchanged, `fixturePathChanges: []`, and the
  changes are listed as external.
- 4 of 15 screenshots differ by 1–31 bytes (rendering nondeterminism; all
  non-empty and named identically; total 1 905 802 vs 1 905 832 bytes).
- `unit.txt` differs only in test and suite timing values; `ui-checks.json`/
  `downloads/downloads.json` differ only in run-specific paths/ports/timestamps
  and pnpm wording; download records are otherwise identical.
- Independently authored artifacts differ by design: `SUMMARY.md`
  `266ebc2e…` vs `23999d8c…`; `traceability.json` `59152c01…` vs `9a008228…`
  (different implementing-ref wording, same §10.6 test mapping).

## 10. Findings

### M3-01 — NIT (builder traceability line ranges are approximate)

- Location: `logs/hai-build-loop/INT-004-download/20261103T225047Z/traceability.json`,
  implementing column.
- Issue: named functions are correct and present, but some cited ranges start
  a few lines before the function: R-019 cites `:238-262` while `downloadName`
  begins at `client.js:244` (`fileMediaUrl` ends `:262`); R-020 cites `:220-279`
  while `absolutePathFor` begins `:229`; R-001/R-011 cite `apply (:571-612)`
  while `apply` ends `:607`; R-024 cites `:220-262`.
- Impact: none on any gate — G-9 only requires non-empty implementing text, and
  the referenced code is real. My independent mapping uses corrected ranges.
- Required fix: none for PASS; correct the citations opportunistically at
  delivery.

### M3-02 — NIT (status-agnostic transcript-image attribution branch; pre-existing)

- Location: `integration/ui-checks.mjs:343-366` (`expectedFailureReason`), with
  `transcriptImagePaths` at `:325-331`.
- Issue: the four recorded transcript-image paths (2 absent FIX-1, 2 present
  FIX-5) are attributed as expected traffic without a status check, so a
  non-404 failure on one of those paths would be excluded from
  `unexpectedFailures`. The disclosed INT-004 tolerance is the two absent
  FIX-1 paths' 404s (the 404-scoped `EXPECTED_FAILURES` entry).
- Impact: not exercised in either run (all 10 expected failures are the shipped
  cursor/changes.summary 404s; the two FIX-1 images were never requested), and
  unchanged from the M2-accepted harness — M3 introduced or widened nothing.
- Required fix: none for PASS; optional tightening to require 404/abort for those
  paths in a future harness change.

### M3-03 — NIT (M3 builder report does not restate two earlier residuals)

- Location: `logs/hai-build-loop/INT-004-download/M3-builder.md` §9.
- Issue: the M2-01 `DISPLAY` pin (with its rationale) and the M2-05
  no-cardinality-assertions NIT are not restated there, though both are unchanged
  and present in `M2-review.md` and re-verified by this review.
- Impact: documentation only; the delivery summary must carry them (this file
  does).
- Required fix: none for PASS.

No BLOCKER, WARN, `CODE_BLOCKER`, `SPEC_CHANGE_REQUESTED` or `HAI_CHANGE_REQUESTED`
finding exists. The three findings are documentation/residual NITs, all
pre-existing or non-blocking; none changes a gate outcome.

## 11. Verdict

Independent re-run green (11/11 `G-n OK`, exit 0, `finalize.json` exit 0 and
`dsh_home_absent: true`), driver verbatim, harness/tests unweakened and unchanged
since M2, traceability hashes self-consistent and mapping equal to §10.6,
builder and reviewer runs consistent on every assertion outcome, workspace and
live profile untouched, no commit. **PASS.**

```
M3_REVIEW_RESULT
verdict: PASS
head: b472c8be9c0742688bc3711e28feae6a5852228e
worktree_verify: exit 0, source_changes []
review_run_dir: logs/hai-build-loop/INT-004-download/20261103T225908Z-review
gates: { order: [preamble, G-0, G-1, G-2, G-3, G-4, G-5, G-7, report-generation, G-8, G-9, G-6, G-10], all_ok: true, exit_codes: "G-0 OK\nG-1 OK\nG-2 OK\nG-3 OK\nG-4 OK\nG-5 OK\nG-7 OK\nG-8 OK\nG-9 OK\nG-6 OK\nG-10 OK" }
finalize: { exit: 0, dsh_home_absent: true }
comparison:
  builder_vs_reviewer: { discrepancies: [], unit: "20/20 both", ui_checks: "20/20 both", downloads: "7/7 both", screenshots: "15/15", page_errors: 0, unexpected_failures: 0, route_limits: "404/413 both", installer_delta_rows: 1, live_profile: "unchanged both", cleanup: "ok both", scope_clean: true }
  traceability_builder_sha256: 9a008228d97ca66595d2bbc1964f70f4a571b424e93dc7e1480abc94555cb5c5
  traceability_sha256_matches_record: true
weakening_audit: { driver_verbatim: true, code_changes_since_m1_m2: [], tolerances_widened: false, checks_deleted_or_skipped: false }
carried_disclosures: [M1-03, M2-01, M2-02, M2-05, F-3-01, F-3-02, F-3-03, F-3-04]
findings:
  - id: M3-01
    severity: NIT
  - id: M3-02
    severity: NIT
  - id: M3-03
    severity: NIT
evidence_file: logs/hai-build-loop/INT-004-download/M3-review.md
notes: Independent re-run of the §12.1 ordered gauntlet from gate text I extracted myself (12/12 blocks byte-identical to §12.1; only the documented RUN -review suffix, the report step and banner comments differ). All 11 gates OK, exit 0, finalize dsh_home_absent true, no retries. Builder run matches on every assertion outcome (gates, unit ids, 20/20 UI checks, 7 pinned downloads, 15 screenshots, 0 page errors/unexpected failures, 404/413, 1 installer row, live profile unchanged, clean scope). Builder traceability sha equals its record and its mapping equals §10.6; my independently authored mapping does too. No code/test/integration change since M2; no tolerance widened, check skipped or proxy used. Three NITs only (approximate line ranges in the builder's implementing refs; a pre-existing status-agnostic transcript-image attribution branch, never exercised; M3-builder §9 omits two carried residuals the delivery summary must carry). Live profile byte-identical before/after; human pid 282631/port 3080 untouched; no server, port or dsh-home residue.
```
