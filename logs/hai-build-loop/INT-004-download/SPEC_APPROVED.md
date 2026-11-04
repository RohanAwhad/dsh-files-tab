# SPEC_APPROVED handoff — INT-004 v6

Recorded by the orchestrator at spec acceptance (2026-11-03T21:48Z). This is the
Phase-1 → Phase-2 handoff fact set for the build loop.

## Workspace identity

```yaml
source_root: /home/rohan/1_Projects/dsh_plugins/dsh-files-tab
worktree_root: /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download
branch: hai/INT-004-download
base_commit: 7aec6aebaeebbf8c84b0b44cc63cc2175647c8bb
session_id: session-82ba3226-40de-490f-907b-ad28fd4ed013
```

`worktree.py verify` exit 0, `source_changes: []`; HEAD = base commit; source
checkout untouched; prior INT-001 worktree merged into `main` (`b217db5`) and not
nested.

## Authority and spec

| Fact | Value |
| --- | --- |
| Authority file | `<worktree_root>/.hai/state.yaml` |
| Authority sha256 / lines | `a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969` / 560 |
| Authority captured_through | `tool-result:session-c3686f91-6504-40c4-8b96-e8acdea0448b:seq-567` |
| Authority validator | `valid: 4 intents, 13 decisions, 2 instructions, 15 research, 8 assumptions, 6 observations, 0 unapproved actions, 10 evidence, 0 open questions` |
| Canonical spec | `<worktree_root>/spec.md` |
| Spec version | `v6` |
| Spec sha256 / lines | `b3f4d1129386205ffc490971b243ad85dc5174a329c68f502606570b0f98d467` / 3792 |
| Target intent | INT-004 (download presented files: Files-tab row + preview header) |
| Human session | `session-82ba3226-40de-490f-907b-ad28fd4ed013`; checkpoint capture provenance retained (`session-c3686f91…`) |

## Reviewer verdict

| Round | Verdict | Findings |
| --- | --- | --- |
| 1 | SPEC_BLOCKER | 2 BLOCKER (unsatisfiable zero-fetch probe; trailing-separator contradiction), 7 NIT |
| 2 | SPEC_BLOCKER | 1 BLOCKER (five pinned `/tmp` referenced files absent since 2026-11-01 reboot), 6 NIT |
| 3 | **PASS** | 0 BLOCKER, 4 NIT (documentation only) — **accepted** |

Round-3 evidence: `logs/hai-build-loop/INT-004-download/spec-review-round-3.md`
(independent verifier; re-derived fixtures, requirements diff v5→v6 changes only
R-001/R-007/R-010/R-013 additively, test plan 33→41 rows with no id removed or
assertion weakened, 13/13 gate fences `bash -n` + §12.1 byte-identical, G-9
mapping audit, G-1 non-vacuity, G-7 drift branch).

### Carried NITs (documentation only; do not block the build; disclose at delivery)

- F-3-01 §10.2's seq parenthetical for FIX-1 image refs (273/274 file listing vs
  refs at 373/374).
- F-3-02 G-4 prose omits the `matchesPin` field name.
- F-3-03 Appendix B.8(d) says Windows-spelled paths render inert; they render
  `ready` and the route answers 400 (R-023(d) is correct).
- F-3-04 no revision-history note for the round-2 revision of the unreleased v6.

## Trace coverage / contract summary

- 24 normative requirements R-001…R-024 (INT-001 R-001…R-016 preserved,
  R-001/R-007/R-010/R-013 additively amended; INT-004 R-017…R-024 new).
- 41 planned tests: 20 `T-U-*` unit (T-U-01…05, 07…21), 15 `T-I-*` integration
  (T-I-01…15), 6 `T-S-*` static/process.
- Done gates G-0…G-10 in the §12.1 ordered list (G-0 negative control first,
  G-8 before G-6).
- Fixtures: FIX-1…FIX-4 unchanged, FIX-5 new real-PDF fixture; mandatory
  referenced files = 3 (FIX-1 markdown + 2 FIX-5 PDFs); five `/tmp` paths are
  transcript-referenced expected-absent.
- Manual checks M-01…M-12 (real browser/live-profile checks incl. PDF download).

## Next

Commit this accepted spec revision + spec-loop evidence at the boundary (standing
authorization), then Phase 2 build loop: M1 plugin code + unit/static gates, M2
integration harness + rendered download evidence, M3 ordered gate run + evidence,
each with an independent BUILD_REVIEWER; final integrated verdict must be PASS.
