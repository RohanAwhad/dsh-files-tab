# SPEC_WRITER — v6 draft packet (orchestrator-recorded)

- Writer subagent: fresh context, one turn. Date: 2026-11-03 (America/New_York).
- Role: `hai-spec-loop` SPEC_WRITER for `hai-implement-intent` INT-004.
- Verdict: **DRAFT_READY**. No escalations.
- Workspace used (verified by the orchestrator before and after the writer turn):
  source_root `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab`;
  worktree_root `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download`;
  branch `hai/INT-004-download`; base_commit
  `7aec6aebaeebbf8c84b0b44cc63cc2175647c8bb`; `source_changes: []`.
- Human session: `session-82ba3226-40de-490f-907b-ad28fd4ed013`; checkpoint capture
  provenance retained (`session-c3686f91…`, `captured_through` seq-567).
- Authority: `<worktree_root>/.hai/state.yaml`, sha256
  `a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969`, 560 lines,
  byte-unchanged before/after the writer turn; validator counts 4 intents,
  13 decisions, 2 instructions, 15 research, 8 assumptions, 6 observations,
  0 unapproved actions, 10 evidence, 0 open questions.

## Delivered artifact

| Artifact | sha256 | Lines |
| --- | --- | --- |
| `<worktree_root>/spec.md` (v6) | `55fd932a555cb14269d9a99782c0473868a01c9dbe0d8ff4f184cc6201d19b10` | 3557 |

Re-hashed by the orchestrator after the writer turn: matches the writer packet.
The writer changed only `spec.md` (plus this run-evidence directory, which is
orchestrator-owned); `.hai/state.yaml` is the pre-existing checkpoint delta, not
a writer edit.

## Writer-reported change set

- requirements_added: R-017, R-018, R-019, R-020, R-021, R-022, R-023, R-024
- requirements_amended: R-001, R-007, R-010, R-013
- tests_added: T-U-18, T-U-19, T-U-20, T-U-21, T-I-12, T-I-13, T-I-14, T-I-15
- tests_amended: T-U-09, T-U-11, T-U-12, T-U-16, T-I-01, T-I-05, T-I-10, T-S-02,
  T-S-03, T-S-04, T-S-06
- gates_amended: G-0 … G-10 and the §12.1 ordered list
- fixtures_added: FIX-5 `session-dccf40c9-bcfb-4b0c-9169-ff7b55a5547a`
  (log sha256 `11f177c2…`, 410178 B, cwd `/home/rohan/1_Projects`, presented
  seq 418) with the two pinned PDFs `w8_forms/W-8BEN_RohanAwhad.pdf`
  (`f7a588ad2f5d4147c8f0be7e7089e79082f28be06968c57aca5528065bd92f38`, 70995 B)
  and `w8_forms/Reasonable-Explanation-Checklist_RohanAwhad.pdf`
  (`b24601db83f1013d55068793ced7aa70070df031933d9b636e3bd17e7083ac6a`,
  523999 B), plus a sparse `$RUN/oversize.pdf` (20971521 B) for the 413 probe.
- open_escalations: none.

## Writer's grounded-citation claims (to be independently re-checked by the reviewer)

- `api/file`: `dsh-api-session-controller/lib/index.js` ~2334–2405; no
  `Content-Disposition`; cap `attachments.imageLimits.maxImageBytes` = 20971520
  (`dsh-attachment-local` ~896); 413/404/403/400 mapping; POSIX-only absolute
  paths (`node:path.isAbsolute`); reads are not sandbox-fenced
  (`dsh-fs-sandbox` ~66–95).
- `fileMediaUrl` = `new URL("api/file?path=" + encodeURIComponent(abs), base)`
  (`dsh-util-workspace-path` ~195–198; `dsh-client-ui-chat` 114/5149;
  `dsh-client-ui-sidebar-documentpreview` 139/1556).
- `sidebar.right.tab.document.actions`: list/session slot, owner
  `{ absolutePath }`, declared at
  `dsh-client-ui-sidebar-documentpreview/lib/client.js` ~6828–6846, rendered
  ~953 (ordinary header, incl. shipped PDF body id ~4964) and ~798 (unsupported
  header); a third branch (~821) renders no header while loading — disclosed in
  R-018.
- Registration: add `@deepseek-ai/dsh-client-ui-sidebar-documentpreview` to
  `dsh.client.inject` (open-in-app precedent) and one
  `ctx.slots.inject`/`register` pair (`id: "download"`, order 10, locale
  `filesTab`, no inject face); cwd via reactive `hooks.sessionList` (SD-15).
- ASM collision: authority `ASM-006`/`007`/`008` cited as `ASM-006@hai…` with a
  mapping table; spec-local ids unchanged; new `ASM-012` (FIX-5 liveness) and
  `ASM-013` (Playwright download event).
- Row shape: download anchor is a sibling of the activation button (no nesting,
  no handler); unresolved form = no `href` + `aria-disabled`;
  `rowModels(rows, previewErrorPath, downloadOf)` third argument required.
- Two false v5 assumptions corrected: (1) `spec.md` is tracked at base, so the
  G-6/G-10 allowlists must accept ` M spec.md` and do; (2) the live profile now
  installs `@local/dsh-files-tab` from the **source** checkout, so G-7's old
  "link absent" assertions were false and are replaced by a `readlink -f` pin to
  `<source_root>` (writer dry-ran the readlink).
- T-I-15 classifies `api/file` requests by `path` query rather than request
  counts because FIX-1/FIX-5 transcripts contain markdown image references
  (documented, not weakened coverage).
- Baseline at base commit: `node --check` OK; `node --test` 16/16 pass; v6 gates
  require 20 T-U tests once T-U-18…21 are added.

## Next

Fresh SPEC_REVIEWER round 1 (independent; instructed to distrust this packet and
re-derive evidence). On PASS: commit the accepted spec revision and this evidence
at the spec boundary, then enter the build loop.
