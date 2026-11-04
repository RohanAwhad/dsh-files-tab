# SPEC_WRITER-REV — round 2 revision packet (orchestrator-recorded)

- Fresh SPEC_WRITER-REV subagent (round 1 writer session was no longer resumable;
  new self-contained prompt carried all round-1 findings and the reviewer
  evidence path). Date: 2026-11-03 (America/New_York).
- Worktree verified before/after: `source_changes: []`; branch
  `hai/INT-004-download`; base `7aec6ae`.
- Authority: `.hai/state.yaml` sha256
  `a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969` —
  byte-identical before/after; validator re-run valid with the same counts.
- Only `spec.md` edited.

## Artifact

| Artifact | sha256 | Lines |
| --- | --- | --- |
| `spec.md` v6 (unaccepted, revised) | `6a0b7889d0190b9f4b73052ecec2e345e9e1606e97cabc3bd9d62d91ef10f08e` | 3723 |

Previous draft hash `55fd932a…` (3557 lines) was the round-1 reviewed content.

## Reviewer round-1 findings and writer dispositions (writer-reported; reviewer round 2 must re-verify)

- **F-1-01 (BLOCKER)** — probe no longer claims "zero calls": it records every
  fetch/XHR URL and asserts no `/api/file` call; T-I-15(a) is "no api/file request
  for a presented file before that file's activation"; T-I-15(b) is now defined as
  the 404/413 route probe; "zero calls" removed from T-I-10 and SD-16.
- **F-1-02 (BLOCKER)** — one trailing-separator policy: §4.2 rule 1 strips trailing
  separators from the declared string, so `docs/` resolves to `<cwd>/docs`,
  `ready`, name `docs`; §4.2 table now has exactly two unresolved rows; T-U-18 and
  UC-14 aligned.
- **F-1-03** — T-U-13 passes the required deterministic `downloadOf`.
- **F-1-04** — "six listed fixture sessions".
- **F-1-05** — G-1 asserts the five-entry `dsh.client.inject` list (document-preview
  exactly once, `immediately === true`, no `dsh.client.external`), matching the
  T-S-02/§10.5 claim.
- **F-1-06** — G-5 tolerates only the two named FIX-1 transcript-image 404s,
  classified by decoded path (no blanket ignore).
- **F-1-07** — reactive-cwd transition marked unit-only; UC-14's UI-level claim
  dropped; T-U-19 asserts the re-model; disclosed in Appendix B.10.
- **F-1-08** — `ASM-006@hai`…`ASM-008@hai` in the three delta summaries.
- **F-1-09** — inert control's accessible name defined as `Download <basename>`
  and asserted in T-U-19/T-U-20.
- **Reviewer note 7 (G-7 live-profile drift)** — asserted live-profile surface is
  now the five installer-managed file hashes (baseline re-taken immediately before
  the assertions) plus the normalized `@local` listing and source-checkout pin;
  managed-file drift inside the window fails with exact file names, `ls -la` is
  evidence only, no tolerance added.
- **Reviewer note 8 (slots citation)** — citation corrected to the KindOptions
  ranges / `register()` overload that exist in 0.2.0-rc.2.

## Writer-reported checks

13 bash fences `bash -n` OK and byte-identical to the §12.1 copies; 18 markdown
tables column-consistent; `git diff --check` clean; G-9 checker on the rebuilt
24-row mapping exits 0; formula probe: `docs/` → `/a/b/docs` `ready` name `docs`,
unknown cwd/UNC unresolved; G-7 simulation passes unchanged and fails with exact
names on tamper. Known expected pre-build state: G-1 will fail until the build adds
the fifth `dsh.client.inject` row — not a spec defect.

## Next

Fresh SPEC_REVIEWER round 2 (independent; reads round-1 evidence and re-derives).
