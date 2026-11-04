# M3 builder evidence — INT-004 final integrated gate run

Builder milestone **M3** of `hai-build-loop` for INT-004 (accepted spec v6,
INT-001 + INT-004). This file is builder evidence, not proof: the independent
final BUILD_REVIEWER re-runs the gates and must not trust these summaries.

- Date: 2026-11-03 (America/New_York), session `session-82ba3226-40de-490f-907b-ad28fd4ed013`
- Run directory: `logs/hai-build-loop/INT-004-download/20261103T225047Z`
- Milestone scope: run the spec's own done gates and assemble run evidence. M3
  changed **only** `devlogs.md` and this evidence file plus the new run directory.
  No code, tests, integration, `spec.md`, `.hai/**`, `package.json`, `index.js` or
  `cordis.patch.yml` edit; **no commit** (HEAD stays `b472c8b`, the M2 commit).

## 1. Workspace identity (before and after)

| Fact | Expected | Observed |
| --- | --- | --- |
| source_root (read-only) | `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab` | same |
| worktree_root | `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download` | same |
| branch | `hai/INT-004-download` | same |
| base_commit | `7aec6aebaeebbf8c84b0b44cc63cc2175647c8bb` | ancestor of HEAD |
| expected / actual HEAD | `b472c8b` (M2) | `b472c8be9c0742688bc3711e28feae6a5852228e` |
| `spec.md` | sha256 `b3f4d112…98d467`, 3792 lines | same hash, 3792 lines, not dirty |
| `.hai/state.yaml` | sha256 `a1b0f0c2…e22969`, never edited | same hash; sole `.hai` status entry is the pre-existing ` M` |
| live profile pin | `~/.dsh/profiles/web/node_modules/@local/dsh-files-tab` → source root | `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab` before and after |
| live profile files | five installer-managed files unchanged | identical hashes before/inside/after G-7 (values in §6) |

```
$ python3 /home/rohan/.dsh/skills/hai-build-loop/scripts/worktree.py verify \
    --worktree-root /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download
{
  "branch": "hai/INT-004-download",
  "base_commit": "7aec6aebaeebbf8c84b0b44cc63cc2175647c8bb",
  "source_changes": []
}
exit 0
```

Re-run after the gate run and after this file was written: exit 0, same JSON,
`source_changes: []`.

## 2. Command and driver provenance

One shell execution, exit 0, in the worktree root:

```
$ bash /tmp/m3-driver.sh
/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download/logs/hai-build-loop/INT-004-download/20261103T225047Z
…
ALL GATES OK
```

`/tmp/m3-driver.sh` is **verbatim spec text**, extracted mechanically, with only
the report-generation step inserted between G-7 and G-8 (the report artifacts do
not exist otherwise; §12.1 has no report step but G-8 consumes them):

- preamble + G-0…G-7: `sed -n '3162,3403p' spec.md` (byte-identical; verified by
  `diff` against the spec block),
- then `GATE=report; node /tmp/m3-reports.mjs "$RUN"` (the report/devlogs step),
- then G-8…G-10: `sed -n '3405,3477p' spec.md` (byte-identical; verified by
  `diff` against the spec block).

No gate line, assertion, tolerance or ordering was changed. `bash -n` passed
before execution. The ordered gate list in the driver is the §12.1 order:
`G-0, G-1, G-2, G-3, G-4, G-5, G-7, G-8, G-9, G-6, G-10` (G-8 before G-6 because
G-6 consumes `$RUN/git-status.txt`; G-9 runs before G-6 because §12.1 puts it
there).

Tooling hashes (outside the worktree, not evidence of the product):

```
948a8480c7f785bdd0e315792f677119afa3fcb631df277f52008a62e40a123b  /tmp/m3-driver.sh
d085e3b3feb551a317847200d06100a6956cfa2315487304d341703957a8b3e7  /tmp/m3-reports.mjs
9a008228d97ca66595d2bbc1964f70f4a571b424e93dc7e1480abc94555cb5c5  /tmp/m3-artifacts/traceability.json
d0a8a46dc92c9cdd572ab765dfe9b0a5a0b0d1bcd523da9be0515611ef8ba3ac  /tmp/m3-artifacts/TRACEABILITY.md
```

Report generation (between G-7 and G-8, in the same run) wrote
`$RUN/SUMMARY.md`, `$RUN/TRACEABILITY.md` and `$RUN/traceability.json` from the
run's own measured artifacts, and appended the dated run entry to `devlogs.md`
(the entry contains the run-directory basename, which G-8 greps).

## 3. `gates.exit-codes.txt` (verbatim)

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

Eleven `OK` lines, in the §12.1 order. sha256
`306fe0164e5da25dc44d882361ca6a96584f1f97d29251dfda34defad6f9e093`.
No `FAIL` line exists; the `ERR` trap was never taken by a gate.

## 4. Per-gate results

| Gate | Result | Key measured evidence |
| --- | --- | --- |
| G-0 | OK | `negative-control/summary.txt`: `node --check`, `node --test`, failing left side of the `tee` pipeline all detected non-zero; the complete 20-test fixture **accepted** by `unit_tap_ok`; the fully skipped fixture **rejected** (rejection line: `G-2 criteria: missing '# skipped 0'`). |
| G-1 | OK | `static.txt` has 11 success markers: `syntax OK`, `package.json OK`, `dsh.client.inject OK: five pinned shipped rows, document-preview exactly once, no dsh.client.external`, `client.js contract OK`, `hooks OK`, `no present routes`, `no HTTP`, `viewer-only DOM`, `download DOM`, `download route is the relative api/file specifier`, `second slot registration`. |
| G-2 | OK | `unit.txt`: `# tests 20`, `# pass 20`, `# fail 0`, `# cancelled 0`, `# skipped 0`, `# todo 0`; 20 top-level `T-U-*` ids (T-U-01…05, 07…21); `unit_tap_ok` accepted. |
| G-3 | OK | `.hai` status empty for every path except the recorded `state.yaml` delta; `hai-state.sha256` = `a1b0f0c2…e22969  .hai/state.yaml`; validator line `valid: 4 intents, 13 decisions, 2 instructions, 15 research, 8 assumptions, 6 observations, 0 unapproved actions, 10 evidence, 0 open questions`. |
| G-4 | OK | `provision.json` `status: pass`: 7 fixture logs staged with pinned hashes/modes (`0444` for the measured run), 3/3 mandatory referenced files match, 5 transcript-referenced `/tmp` paths recorded verbatim (`exists:false`, none a precondition), `oversize.pdf` **20971521** bytes sparse, `workspace.json` validated against the shipped `workspaceDomainState`/`workspaceRecord` (3 workspaces, FIX-3c not listed), and all six sidebar-listed fixtures discovered/opened (FIX-1, FIX-2, FIX-3a, FIX-3b, FIX-4, FIX-5). |
| G-5 | OK | `ui-checks.json` `status: pass`, **20/20** checks pass (`T-I-02`…`T-I-15` incl. `T-I-15a`/`T-I-15b`, plus `G5-PAGE-ERRORS`, `G5-NETWORK`, `G5-DOWNLOADS`, `T-I-15`, `G5-SCREENSHOTS`); **7** downloads; **15/15** screenshots; **0** page errors; **0** unexpected failed requests; 10 tolerated expected failures (7 shipped `/open-in-app/icon/cursor` 404s with no desktop host, 3 `/api/changes.summary` 404s for copied fixtures); fetch/XHR probe 178 calls with **0** `/api/file`; only 2 observed `api/file` requests, both FIX-5 chat markdown images (200, attributed); route bounds `GET missing → 404`, `HEAD oversize (20971521 B) → 413`; no plugin-visible error UI or state change. |
| G-7 | OK | Installer round-trip: add created the `@local/dsh-files-tab` link and exactly **one** composed row (`+ - id: files-tab`, `+ name: '@local/dsh-files-tab'`; all other row lines unchanged); remove reverted the manifest (no `dsh-files-tab` in `package.json`); the dead `node_modules/@local/dsh-files-tab` link left by the shipped remove was pruned (recorded) and verified absent; `package.json` was restored from the recorded pre-add snapshot (its `diff -u` is in `installer-profile-repair.txt` — the shipped remove left `"dependencies": {}` behind) and the installer-created `pnpm-lock.yaml` was removed; all four pre-add files verify `OK` again, including after the post-remove `--dump-config`; the post-remove dump is byte-identical to the baseline dump (`installer-profile-dump-after-remove.diff` empty); residue/top/`.plugin-manager` unexpected lists are all empty. Live profile: `live-profile-before.sha256` and the immediate re-take `live-profile-recheck.sha256` are identical (`live-profile-drift.diff` empty); `node_modules/@local` listing identical (`live-profile-local.diff` empty); link still resolves to the source checkout `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab`; no `dsh` command received `DSH_HOME=$HOME/.dsh` (all installer commands used `DSH_HOME="$RUN/dsh-home"`; live access was `sha256sum`/`ls`/`find`/`readlink`/existence tests only). |
| G-8 | OK | `evidence-index.txt` (214 lines), `artifacts.sha256`, `git-status.txt`; `SUMMARY.md` names G-0…G-10 and has exact line `Escalations: none`; `TRACEABILITY.md` has exactly 24 `| R-0NN |` rows plus `Escalations: none` and `INS-001`; `traceability.json` non-empty; pre-G-8 `gates.exit-codes.txt` had `G-0 OK`…`G-5 OK` + `G-7 OK`; `devlogs.md` contains the run name `20261103T225047Z`. |
| G-9 | OK | `traceability-check.txt`: `traceability mapping OK: 24 requirements; every listed test id exists in the spec test plan`; `traceability.sha256` = `9a008228d97ca66595d2bbc1964f70f4a571b424e93dc7e1480abc94555cb5c5  …/traceability.json`; the mapping is exactly R-001…R-024 in order, every row has implementing/tests/source, R-015 lists `T-U-13`, R-019 lists `T-U-18`, R-018 lists `T-I-13`. |
| G-6 | OK | `cleanup.json` `status: pass`: server pid `1671079` was alive, SIGTERM-stopped and `processGone: true`; port `37837` `closed: true`; isolated `dsh-home` removed (`absentAfter: true`); all 7 fixture source hashes unchanged; all 7 pinned live fixture session dirs unchanged and `fixturePathChanges: 0` (3 external changes elsewhere in the human's live `~/.dsh/sessions` are recorded as external activity, not attributable to this run); `git-status-unexpected.txt` empty. |
| G-10 | OK | `scope-hai-status.txt` empty (only `M .hai/state.yaml` exists and is excluded); `scope-status-unexpected.txt` empty (status was exactly `M .hai/state.yaml`, `M devlogs.md`, `?? logs/…/20261103T225047Z/`); root `dependencies` + `devDependencies` count `0`; `static.txt` contains `no HTTP`. |

Downloads (7 `download` events, all saved blobs re-hash to the pinned values):

| Check | Suggested filename | Bytes | sha256 |
| --- | --- | --- | --- |
| T-I-13 | `RESEARCH_deepseek_harness.md` | 110268 | `9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0` |
| T-I-12 (keyboard Enter) | `RESEARCH_deepseek_harness.md` | 110268 | `9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0` |
| T-I-12 (pointer click) | `RESEARCH_deepseek_harness.md` | 110268 | `9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0` |
| T-I-10 (isolation) | `RESEARCH_deepseek_harness.md` | 110268 | `9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0` |
| T-I-14 (row) | `W-8BEN_RohanAwhad.pdf` | 70995 | `f7a588ad2f5d4147c8f0be7e7089e79082f28be06968c57aca5528065bd92f38` |
| T-I-14 (preview header) | `W-8BEN_RohanAwhad.pdf` | 70995 | `f7a588ad2f5d4147c8f0be7e7089e79082f28be06968c57aca5528065bd92f38` |
| T-I-14 (checklist row) | `Reasonable-Explanation-Checklist_RohanAwhad.pdf` | 523999 | `b24601db83f1013d55068793ced7aa70070df031933d9b636e3bd17e7083ac6a` |

`ui-checks.json` sha256 `4078059203a917e2dbb09b55bdd4c4b525c2a1caec8f6b59712947d55300ab1f`;
`unit.txt` sha256 `fd2a9886c1d499e7bdcc811ac75e984a92863f6add74d893f47f5944512fa7bc`.

## 5. Report artifacts

| Artifact | Contract | Observed |
| --- | --- | --- |
| `SUMMARY.md` | names G-0…G-10, exact `Escalations: none`, measured results | 11-row gate table (G-0…G-10), every gate named; measured unit/UI/downloads/route-limits/fixtures/installer/live-profile/status; exact `Escalations: none` line. sha256 `23999d8cda5619cf9a742adf12545eb0a3a1bc4a5ef6f42340aae15a371821d7`. |
| `TRACEABILITY.md` | exactly 24 `| R-0NN |` rows, implementing file/section + §10.6 test ids, `Escalations: none`, `INS-001` mention | 24 rows R-001…R-024; `INS-001` coverage paragraph; exact `Escalations: none` line. sha256 `d0a8a46dc92c9cdd572ab765dfe9b0a5a0b0d1bcd523da9be0515611ef8ba3ac`. |
| `traceability.json` | 24 rows R-001…R-024 order, spec test ids, `source` INT/DEC/INS, R-015→T-U-13, R-019→T-U-18, R-018→T-I-13 | G-9 passed; sha256 `9a008228d97ca66595d2bbc1964f70f4a571b424e93dc7e1480abc94555cb5c5` (equals `traceability.sha256`). |

G-6/G-9/G-10 were listed as *planned* in `SUMMARY.md` at report time (they run
after G-8 by §12.1): their final measured results are §4 above and
`gates.exit-codes.txt`/`cleanup.json`/`traceability.sha256`.

## 6. Finalizer and leftover-artifact proof

`finalize.json` (written by the preamble's `EXIT` trap after G-10):

```
{"exit":0,"web_pid_file":true,"dsh_home_absent":true}
```

`finalize.txt`:

```
web.pid=1671079 already gone
removed dsh-home
```

Post-run checks:

- provisioned server pid `1671079`: gone (`ps` empty); warm-up pid `1670776`: gone.
- port `37837` (the isolated server port from `web.port`): not listening.
- `$RUN/dsh-home`: absent (G-6 removed it; the finalizer's second removal is
  idempotent and recorded as `removed dsh-home`).
- `$RUN/web-url.txt` mode `600` (one-shot token, untracked; never copied into a
  commit).
- only the pre-existing human `dsh --profile web` process (pid 282631, started
  Nov 01) remains on the host; it is not ours and was not touched.
- run artifacts live only under `logs/hai-build-loop/INT-004-download/20261103T225047Z/`
  (4.7 MB: 15 screenshots, 5 saved download blobs, isolated dsh-home tree listing
  inside `evidence-index.txt`, no `dsh-home` on disk).
- no other run directory, server, port, `dsh-home` or download blob was created
  in the worktree by this milestone.

## 7. Worktree state

```
$ git status --porcelain
 M .hai/state.yaml
 M devlogs.md
?? logs/hai-build-loop/INT-004-download/20261103T225047Z/
```

After this evidence file was added, the expected final state is the same plus
`?? logs/hai-build-loop/INT-004-download/M3-builder.md`. All paths are inside the
G-6/G-10 allowlist (`M .hai/state.yaml`, `M devlogs.md`, `?? logs/**`); nothing
else is modified. `index.js`, `cordis.patch.yml`, `spec.md`, `.hai/**` (other
than the recorded authority delta), `client.js`, `package.json`, `tests/**` and
`integration/**` are untouched by M3.

## 8. Run-to-run variance / retries

- **No retries.** One official ordered run
  (`20261103T225047Z`) completed with exit 0 and `ALL GATES OK`; no gate failed,
  so no retry was needed or made.
- Pre-flight (not a gate run, side-effect-free, no run directory): `node --test`
  on `tests/**/*.test.mjs` (20/20), the `.hai` validator, the pinned fixture/
  referenced-file hashes (all match), and the live-profile pin were checked
  read-only before launching the official run. No environment drift occurred
  between the pre-flight and the run.
- G-0's skipped-fixture rejection prints `G-2 criteria: missing '# skipped 0'`
  because Node reports `# skipped 20` for that fixture; this is the intended
  rejection (the criteria stop before the pass-count assertion), and the gate
  still passed.
- The two tolerated transcript-image 404s for
  `/home/rohan/1_Projects/dsh_ios_app/providers-models-page.png` and
  `providers-custom-form.png` did **not** occur in this run
  (`imageToleranceExercised` records `recorded:false` for both) — the chat did
  not request them. The tolerance is path/status-scoped and was not widened; the
  two observed `api/file` requests are the FIX-5 chat images (200, attributed)
  and are recorded in `ui-checks.json`/`network.json`.
- G-7's shipped `remove` left `node_modules/@local/dsh-files-tab` behind and left
  `"dependencies": {}` in the isolated profile's `package.json` (the template had
  no `dependencies` key). The gate's recorded repair path handled both: prune
  recorded in `installer-profile-prune.txt`, `package.json` restored from the
  pre-add snapshot with its `diff -u` in `installer-profile-repair.txt`, and the
  installer-created `pnpm-lock.yaml` removed. All four pre-add files then
  verified `OK`, including after the post-remove dump. This is the allowed,
  disclosed repair path (no tolerance was added to the gate).
- G-6 records 3 live-session changes outside the seven pinned fixture dirs; they
  are the human's own live DSH session writing concurrently and are classified
  as external, not attributed to this harness.

## 9. Residuals (unchanged from the spec; not M3 findings)

- Manual checks M-01…M-10 remain human checks (real-browser PDF download M-09 is
  the only real-browser `download` proof; Playwright Chromium is representative,
  ASM-013). Rendered evidence is from the disposable isolated instance, not the
  live 3080 page (ASM-006/SD-08).
- Live-append UC-07 is unit-covered only (no model turn authorized).
- The isolated installer round-trip proves the shipped add/remove mechanics and
  one-row composition on a fresh web-template profile; it does not claim
  composition inside the live profile's own local-bundle stack (ASM-011/SD-08).
- The live profile is pinned to the delivered source checkout; M3 did not
  install, remove or repoint anything there.

## 10. Deliverables for the reviewer

- Run evidence: `logs/hai-build-loop/INT-004-download/20261103T225047Z/`
  (start with `gates.exit-codes.txt`, `SUMMARY.md`, `TRACEABILITY.md`,
  `traceability.json`, `ui-checks.json`, `provision.json`, `cleanup.json`,
  `finalize.json`).
- `devlogs.md` carries the dated M3 entry naming the run directory.
- No commit, no push, no code/test/integration change.
