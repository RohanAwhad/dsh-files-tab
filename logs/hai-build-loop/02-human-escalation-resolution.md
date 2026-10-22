# Human escalation resolution — SPEC_REVIEWER round 1 (F-1-01 + error-handling confirmation)

Date: 2026-10-22 (America/New_York)
Workspace (verified after this checkpoint):
source_root `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab` ·
worktree_root `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab` ·
branch `hai/INT-001-files-tab` · base `f2f983823fba5eee575a675ff29c756bf6fc4238` ·
session_id `session-dade5d78-7944-450b-83c7-fad5f95fc37e`.
Router: `hai-escalation-router` loaded; route `ASK_HUMAN` → answered → `PROCEED`
(`authority: human_approved`). Checkpoint recorded with `hai-checkpoint-intent`.

## Trigger

Reviewer round 1 (`logs/hai-build-loop/spec-review-round-1.md`, sha256
`55db9ffb…d8fc6c63`) returned FAIL with `HUMAN_ESCALATION` F-1-01: H2's human
explicit selection lists "open in default app, reveal, and copy path" for the row
menu while DEC-006 lists only open + reveal, and spec v1 excluded copy path as an
agent decision (SD-10). Reviewer also WARNed (F-1-11) that R-015's narrow
try/catch boundaries were unrequested relative to the repo owner's no-try/catch
policy and needed human confirmation.

## Facts checked before asking

- `.hai/state.yaml` H2 selections (`state.yaml:33-40`) and DEC-006 (`104-109`);
  checkpoint transcript `logs/hai-checkpoint/.../2026-10-22T15-07-08/session.json`
  for the approved recon brief's actions row.
- Shipped present-card behavior: delivery-card rows call the chat `openFile`
  (right-sidebar viewer); the separate per-file menu uses
  `api/present.open`/`api/present.host` (`dsh-client-ui-deliverables/lib/client.js:1632-1710, 2216-2222`).
- Reviewer findings F-1-01 through F-1-17 recorded in the round-1 evidence file.

## Questions asked (ask_user_question tool) and verbatim answers

Question 1 (`copy_path`): "The reviewer escalated one human-authority conflict:
your checkpoint selection H2 says the Files-tab row menu offers 'open in default
app, reveal, and copy path', but the checkpoint's DEC-006 ... lists only open +
reveal. Spec v1 therefore excludes Copy path. Should Copy path ship in the row
menu?"
Answer: no option selected; verbatim custom answer:

> not necessarily open in default app. i am thinking the same viewer functionality that present tools execution in the ui has. like open in sidebar in the dsh ui itself. nothing. else.

Question 2 (`error_handling`): "Your AGENTS.md says no try/catch unless explicitly
requested, but the spec's R-015 demands observable failure states ... Resolve the
style before build:"
Answer (verbatim selection): `Keep narrow boundary catches (Recommended)`.

Question 3 (`row_actions`, follow-up to pin the exact row interaction): "You said
you want the same viewer behavior — open in the DSH sidebar — 'nothing else'. What
should the Files-tab rows do?"
Answer (verbatim selection): `Viewer only — no row menu (Recommended)`.

Verbatim tool results are preserved in
`logs/hai-checkpoint/session-dade5d78-7944-450b-83c7-fad5f95fc37e/2026-10-22T20-21-51/human-answers.json`
(tool-result seqs 837 and 853).

## Resolution (human-approved)

1. **Row interaction is viewer-only.** Row click / Enter / Space opens the file in
   the DSH right-sidebar viewer (the same viewer the present card uses). No row
   action menu, no native "open in default application", no file-manager reveal,
   no copy-path action.
2. **Copy path is excluded** by the same answer.
3. **Narrow boundary exception handling is explicitly authorized** at exactly the
   preview command and the backfill paging step (needed to render bounded failure
   states); no other try/catch is approved. The native-open boundary no longer
   exists in scope.

## Checkpoint delta applied to `.hai/state.yaml`

- Old state sha256 `4bb5fdb6f630aee3601ef51d618e84c7d86f346060f3064c99c2fd5cefc9b75a`
  → new sha256 `fd260550420f5f04b2ae29fe72ddec49107b1119f5e60f40eab7d3796225f0c2`.
- Added evidence `H4` (`explicit_selection`, source_ref
  `tool-result:session-dade5d78-7944-450b-83c7-fad5f95fc37e:seq-837,seq-853`) with
  the verbatim custom answer and the two selected option labels.
- Overwrote `DEC-006` (same id) to the viewer-only human decision, evidence
  `[H2, H4]`.
- Added `INS-001` under INT-001: narrow boundary exception handling explicitly
  authorized (evidence `[H4]`).
- `snapshot.captured_through` updated to
  `tool-result:session-dade5d78-7944-450b-83c7-fad5f95fc37e:seq-853`.
- Draft path: `logs/hai-checkpoint/session-dade5d78-7944-450b-83c7-fad5f95fc37e/2026-10-22T20-21-51/draft.yaml`.
- Validator (`cd .hai && npm run validate-state -- state.yaml`):
  `valid: 3 intents, 10 decisions, 1 instructions, 7 research, 5 assumptions, 4 observations, 0 unapproved actions, 5 evidence, 0 open questions`.

## Next step

Resume `hai-spec-loop` with the same writer session: revise `spec.md` to v2
against the updated state (viewer-only DEC-006, INS-001) and resolve the
reviewer's SPEC_BLOCKERs F-1-02/F-1-03/F-1-04 plus the remaining WARN/NIT
findings; then run a fresh independent SPEC_REVIEWER round 2. No build work
starts before a PASS.
