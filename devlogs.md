# devlogs

## 2026-10-22 — Intent checkpoint: "Files" tab for presented files

- Invoked `hai-checkpoint-intent` to capture the approved intent before implementation.
- New project root: `dsh-files-tab` (agent-chosen at capture; will be a local DSH plugin bundle).
- `.hai/` mission-control instance materialized from the skill, `npm install` done.
- Snapshot: `session-76b698ce-88df-4d44-9267-5af6cb9b09a9`, captured through the checkpoint-invocation message.
- State written: 2 intents (1 active project intent, 1 completed recon), 8 decisions, 7 research, 5 assumptions, 3 observations, 1 open question (confirm project name).
- Adapted `scripts/fetch-session.ts` to read DSH zstd JSONL session logs
  (`~/.dsh/sessions/<encoded-cwd>/<session-id>/session.v*.jsonl.zstd`) instead of the skill's
  opencode SQLite DB. Transcript snapshot: `logs/hai-checkpoint/<session>/<checkpoint>/session.json`.
- Viewer repointed from `example-state.yaml?raw` to `state.yaml?raw`; `validate-state` and
  `render-state` pass; dev server serves the project state (local only, not persistent).
- Not done: no plugin code, no git repo/commit. Next: confirm project name, then spec/build loop.

## 2026-10-22 — Checkpoint publication

- Resolved the lone open question (project root + package name) with human confirmation; added H3 and DEC-009; `open_questions` now empty.
- Added INT-003 (one_shot_operation, completed): publish the checkpoint project to a new private GitHub remote.
- Re-fetched the transcript snapshot (`2026-10-22T15-07-08`); revalidated: 3 intents, 10 decisions, 7 research, 5 assumptions, 4 observations, 4 evidence.
- Remote: private `github.com/RohanAwhad/dsh-files-tab`, branch `main`.


## 2026-10-22 — hai-implement-intent INT-001: spec approved (v5)

- Execution worktree `.hai-worktrees/INT-001-files-tab` on branch `hai/INT-001-files-tab` (base `f2f9838`), prepared with the hai-build-loop worktree helper; source checkout untouched.
- Spec loop: v1 writer draft → fresh SPEC_REVIEWER round 1 FAIL (1 HUMAN_ESCALATION + 3 SPEC_BLOCKERs). Human escalation answered via the question tool and checkpointed: H4 added, DEC-006 overwritten to a viewer-only row interaction (row click/Enter/Space opens the DSH right-sidebar viewer; no row menu, no native open/reveal, no copy path), INS-001 authorizes exactly the narrow preview/backfill catch boundaries. Spec revisions v2/v3/v4/v5 through four more fresh independent reviewer rounds → **PASS** on v5 (`spec.md` sha256 `1ba3be3d…`, 2551 lines).
- Authority: `.hai/state.yaml` sha256 `fd260550…` (341 lines; validator: 3 intents, 10 decisions, 1 instruction, 7 research, 5 assumptions, 4 observations, 0 unapproved actions, 5 evidence).
- Evidence: `logs/hai-build-loop/{00-readiness,01-integration-harness-spike,02-human-escalation-resolution,spec-review-round-1..5}.md`; checkpoint snapshot `logs/hai-checkpoint/session-dade5d78…/2026-10-22T20-21-51/`.
- Next: build loop — M1 plugin scaffold + client module + unit/static gates; M2 integration harness core + rendered core checks; M3 remaining rendered checks + installer round-trip + evidence; then final delivery summary.

## 2026-10-22 — hai-build-loop INT-001: M1/M2 accepted; M3 integrated gate run

- Accepted milestones: M1 `44f1cde` (plugin bundle `package.json`/`index.js`/`cordis.patch.yml`/`client.js` + `tests/`, 16 T-U tests), M2 `c6eddda` (offline `integration/` harness: provisioner, Playwright UI checks, cleanup). Independent reviews: M1 PASS, M2 PASS with NITs M2-01…M2-04.
- Commits already on `hai/INT-001-files-tab`: `06f5462` (reviewer-approved spec v5), `44f1cde` (M1), `c6eddda` (M2); M3 adds no commit.
- Spec v5 (`1ba3be3d…`, 2551 lines); authority `.hai/state.yaml` (`fd260550…`); worktree `.hai-worktrees/INT-001-files-tab`, branch `hai/INT-001-files-tab`, base `f2f9838`.
- M3 run `20261022T234720Z-m3`: full ordered §12.1 gate list G-0→G-1→G-2→G-3→G-4→G-5→G-7→G-8→G-9→G-6→G-10 under `set -Eeuo pipefail`; evidence `logs/hai-build-loop/INT-001-files-tab/20261022T234720Z-m3/` (`gates.exit-codes.txt`, `SUMMARY.md`, `TRACEABILITY.md`, `traceability.json`, `provision.json`, `ui-checks.json`, `cleanup.json`, live-profile/installer evidence, 11 screenshots).
- Result: all eleven gates finished OK in the ordered list `G-0 G-1 G-2 G-3 G-4 G-5 G-7 G-8 G-9 G-6 G-10` (`20261022T234720Z-m3/gates.exit-codes.txt`); driver exit 0, `finalize.json` exit 0 and `dsh_home_absent: true`; measured details (`G-2` 16/16, `G-5` 13/13, `G-7` one-row installer delta + post-remove dump equality, `G-9` `6cb39296…`) in `20261022T234720Z-m3/SUMMARY.md`.
- Residuals: F-5-01 NIT (spec §10.6 omits T-S-06; no gate impact); M2-01…M2-04 NITs disclosed, not fixed (a tracked `integration/` edit falls outside the G-6/G-10 allowlist); M-01…M-08 remain human checks; rendered evidence is from the disposable isolated instance (ASM-006/SD-08); fixture-scope live-session disclosure. No commit in M3.

## 2026-10-23 — INT-001 live delivery: merged and installed

- Merged `hai/INT-001-files-tab` into `main` (merge commit `b217db5`) and pushed `origin/main`.
- Installed the bundle into the live `web` profile via the plugin manager (`install_bundle` tool, target = repo root): `application: applied`, no warnings. Profile now links `@local/dsh-files-tab` and lists it in `dsh.profile.bundles`; the composed Host row is `files-tab` (`include:files-tab`).
- The Files tab loads in the GUI after a browser page refresh (new client-graph rows are not hot-added by client-hmr); after reload the header reads Chat · Files · Trajectory and row clicks open the right-sidebar viewer.

## 2026-11-03 — hai-build-loop INT-004: M3 final integrated gate run (20261103T225047Z)

- Run directory `logs/hai-build-loop/INT-004-download/20261103T225047Z` (untracked evidence; M3 makes no commit).
- Full ordered §12.1 gate list in one `set -Eeuo pipefail` shell: G-0 → G-1 → G-2 → G-3 → G-4 → G-5 → G-7 → report generation → G-8 → G-9 → G-6 → G-10.
- Result before G-8: G-0, G-1, G-2, G-3, G-4, G-5, G-7 recorded OK in `gates.exit-codes.txt`; G-6/G-9/G-10 run after G-8 in the same block.
- Measured: G-2 unit 20/20 TAP pass (20 top-level T-U ids); G-5 20/20 rendered checks, 7 downloads, 15/15 screenshots, 0 page errors, 0 unexpected failures; G-4 7 fixture logs, 3 mandatory referenced files, 5 transcript-referenced paths, oversize probe 20971521 bytes, workspace validation valid; G-7 installer delta 1 row (files-tab), live profile unchanged and pinned to `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab`; G-9 traceability 24 rows, sha256 `9a008228d97ca66595d2bbc1964f70f4a571b424e93dc7e1480abc94555cb5c5`.
- Authority: `.hai/state.yaml` sha256 `a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969` unchanged; `spec.md` sha256 `b3f4d1129386205ffc490971b243ad85dc5174a329c68f502606570b0f98d467` unchanged; no code/test/integration edit and no commit in M3.

## 2026-11-03 — INT-004 M3 independent build review

- Review run: `logs/hai-build-loop/INT-004-download/20261103T225908Z-review` — the §12.1 ordered gate list
  re-extracted from the accepted spec and re-run by the final BUILD_REVIEWER; verdict
  and comparison in `logs/hai-build-loop/INT-004-download/M3-review.md`.

## 2026-11-03 — INT-004 delivery: spec v6 PASS, M1/M2/M3 PASS, branch ready

- Intent: INT-004 (download presented files from the Files tab — one control per row plus the right-sidebar preview header — via the shipped authenticated `api/file` route). Authority `.hai/state.yaml` sha256 `a1b0f0c2…` (560 lines, 4 intents / 13 decisions / 2 instructions / 15 research / 8 assumptions / 6 observations / 10 evidence, 0 unapproved actions, 0 open questions), `captured_through` `tool-result:session-c3686f91…:seq-567`.
- Spec loop: canonical `spec.md` revised v5 → v6 in the execution worktree and accepted by a fresh independent SPEC_REVIEWER on round 3 (round 1: 2 blockers — unsatisfiable "zero page fetch" probe and a trailing-separator contradiction; round 2: 1 blocker — five pinned `/tmp` referenced files absent since the 2026-11-01 reboot; all fixed). v6 adds R-017…R-024, amends R-001/R-007/R-010/R-013 additively, adds T-U-18…21, T-I-12…15, the FIX-5 real-presented-PDF fixture, and re-bases all gates on `.hai-worktrees/INT-004-download`. Spec sha256 `b3f4d112…`, 3792 lines; 24 requirements / 41 tests / gates G-0…G-10. Commit `9377c59` (pushed).
- M1 `f291bc5` (pushed): `client.js` download helpers/resolution/URL/name, per-row anchor sibling of the activation button, preview-header control registered in `sidebar.right.tab.document.actions`, reactive cwd via the session list, locale/CSS; `package.json` gains the shipped document-preview client row; new T-U-18…21 and amended T-U-09/11/13/16; independent review PASS_WITH_WARN (20/20 unit).
- M2 `b472c8b` (pushed): offline integration harness — 7 fixtures incl. FIX-5, 3 mandatory reference files + 5 transcript-referenced expected-absent paths, sparse 20 MiB+1 probe, page fetch/XHR probe, 7 real Playwright downloads hashed against pinned bytes, authenticated 404/413 route probes, T-I-12…15 + amended T-I-05/T-I-10; independent review PASS_WITH_WARN (20/20 checks, 0 page errors, 0 unexpected failures).
- M3: one official §12.1 ordered run in `logs/hai-build-loop/INT-004-download/20261103T225047Z` — all eleven gates `OK` in the order `G-0 G-1 G-2 G-3 G-4 G-5 G-7 G-8 G-9 G-6 G-10`, `finalize.json` exit 0 / `dsh_home_absent: true`, traceability `sha256 9a008228…` (24 rows), installer round-trip one-row delta + live profile pinned to the source checkout and unchanged, cleanup clean, scope clean. Final independent review re-extracted the gate text itself and re-ran it in `…/20261103T225908Z-review`: 11/11 `OK`, same measured results, builder-vs-reviewer discrepancies none — **final verdict PASS** (`M3-review.md`).
- Measured evidence: G-2 20/20 unit; G-5 20 checks (7 downloads byte-identical to the three pinned files: FIX-1 markdown 110268 B, FIX-5 W-8BEN 70995 B, FIX-5 checklist 523999 B), 15/15 screenshots; G-4 7 fixture logs / 3 mandatory refs / 5 transcript refs / 3 workspaces; G-7 one composed installer row and dump equality; G-9 24-row machine-checked mapping; G-6/G-10 clean.
- Carried residuals (disclosed, gate-permitted): M1-03 degenerate empty-normalized path keeps a non-basename accessible name on the inert control; M2-01 isolated server pinned headless (`DISPLAY`/`WAYLAND_DISPLAY` scrubbed) so shipped desktop-only open-in-app traffic is not exercised; M2-02 two FIX-1 transcript-image 404 tolerances unexercised on this host (path/status-scoped); M2-03/M2-05 optional harness strengthenings not taken; M3-01 builder line-range citations approximate; M3-02 pre-existing never-exercised status-agnostic transcript-image branch; M3-03 earlier residuals not restated in M3 builder evidence; spec NITs F-3-01…F-3-04 (documentation only). Human checks M-01…M-12 remain, notably M-09 (real-browser live-profile PDF download).
- Not done here: branch `hai/INT-004-download` is not merged into `main`; the live profile still installs the plugin from the source checkout, so the new controls appear only after merge plus a plugin reload/page refresh. Evidence stays under `logs/hai-build-loop/INT-004-download/`; worktree retained for inspection.

## 2026-12-26 — Public package prep

- Renamed to `@rohanawhad/dsh-files-tab`, added README, locale metadata, icon, `files` allowlist, `engines.dsh: "^0.3.0-rc.5"`, and a unit-test script.
