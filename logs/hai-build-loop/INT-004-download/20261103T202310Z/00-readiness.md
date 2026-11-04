# 00 — Readiness (hai-implement-intent INT-004)

Captured by the orchestrator at 2026-11-03T20:23Z.

## Workspace identity (from worktree.py prepare/verify)

```yaml
source_root: /home/rohan/1_Projects/dsh_plugins/dsh-files-tab
worktree_root: /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download
branch: hai/INT-004-download
base_commit: 7aec6aebaeebbf8c84b0b44cc63cc2175647c8bb
```

- `worktree.py verify` → JSON identity matches; `source_changes: []`.
- `git log -1` in worktree: `7aec6ae chore: add MIT license` (= base commit).
- Worktree copied `.hai/state.yaml` (dirty INT-004 capture, byte-for-byte) and
  `spec.md` (v5 from HEAD) from the source checkout; source files untouched.
- Prior run worktree `.hai-worktrees/INT-001-files-tab` (branch
  `hai/INT-001-files-tab`) was already merged into `main` (`b217db5`) and is not
  reused or nested.

## Human session

- Active session id for this run: `session-82ba3226-40de-490f-907b-ad28fd4ed013`
  (`DSH_SESSION_ID`; this conversation). Workspace/session identity stays
  `source_root`/`worktree_root` above; this session is the human channel, not an
  execution directory.
- Checkpoint capture provenance (retained): source session
  `session-c3686f91-6504-40c4-8b96-e8acdea0448b`, `captured_through`
  `tool-result:session-c3686f91-6504-40c4-8b96-e8acdea0448b:seq-567`.

## Authority

- `<worktree_root>/.hai/state.yaml` sha256
  `a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969`,
  560 lines, validator:
  `valid: 4 intents, 13 decisions, 2 instructions, 15 research, 8 assumptions, 6 observations, 0 unapproved actions, 10 evidence, 0 open questions`
  (run as `cd <source_root>/.hai && npm run validate-state -- <worktree_root>/.hai/state.yaml`).
- Target intent: **INT-004** (`lifecycle: active`) with `DEC-011`, `DEC-012`,
  `DEC-013` and `INS-002`; evidence `H5`, `H6`, `H7`; proposals `A2`, `A3`;
  research `RES-008 … RES-015`; assumptions `ASM-006 … ASM-008`; observations
  `OBS-005`, `OBS-006`.
- `DEC-006` was overwritten in place (adds "each row may additionally carry
  exactly one download control"). `INT-001` remains `active` and its delivered
  behavior stays normative except where DEC-006 changed it.
- State is current: no human decision in this conversation is newer than
  `captured_through` (this session carried only the implement invocation).

## Baseline spec / code

- `<worktree_root>/spec.md` sha256
  `1ba3be3dfc63dd1ede3106e4309fd65d46de9e71cdc2685caea86f6581d4f081`,
  2551 lines, version v5 with independent SPEC_REVIEWER PASS for INT-001
  (`devlogs.md`). It is the INT-004 revision base: v6 must add the INT-004 delta,
  remap run paths, and revise the three gates RES-012 names.
- Delivered code at the base commit: `package.json`, `index.js`,
  `cordis.patch.yml`, hand-written `client.js` (481 lines), `tests/` (16 planned
  `T-U-*` unit tests), `integration/` (provisioner, Playwright UI checks,
  cleanup).
- Toolchain: Node 24.21.0; DSH installed `0.2.0-rc.2` at
  `/home/rohan/.local/share/mise/installs/node/24.21.0/lib/node_modules/@deepseek-ai/dsh`;
  Playwright 1.62.1 available from `<worktree_root>/.hai/node_modules` (no
  install needed).
- Live profile `$HOME/.dsh/profiles/web` currently links this plugin from the
  **source checkout** (post-merge install recorded in `devlogs.md`); it is read
  only in this run and no `dsh` command will be given the live `DSH_HOME`.

## INT-004 mechanism facts available to the spec writer

- Shipped authenticated `GET/HEAD /api/file` serves raw bytes for an absolute
  `path` query (`dsh-api-session-controller/lib/index.js`, ~2334–2405),
  `Content-Type` from extension, no `Content-Disposition`, 20 MiB default cap →
  413; auth is the browser cookie on the same origin.
- Shipped `fileMediaUrl(base, absolutePath)` constructs
  `api/file?path=<encoded absolute path>`; same-origin anchors are the shipped
  pattern (`dsh-client-ui-sidebar-documentpreview/lib/client.js:141`,
  `dsh-util-workspace-path/lib/index.js:197`, `dsh-client-ui-chat/lib/client.js:116`).
- `sidebar.right.tab.document.actions` is a session-scoped **list** slot rendered
  with owner `{ absolutePath }` in the document preview header
  (`dsh-client-ui-sidebar-documentpreview/lib/client.js:641–643, 798, 953,
  6828–6846`); registration precedent:
  `dsh-client-ui-open-in-app/lib/client.js:866–871` plus its package manifest
  `dsh.client.inject` entry naming `@deepseek-ai/dsh-client-ui-sidebar-documentpreview`.
- Real presented-PDF fixture candidates found on disk (orchestrator scan, for the
  spec writer to verify and pin):
  - `session-dccf40c9-bcfb-4b0c-9169-ff7b55a5547a` under
    `~/.dsh/sessions/--home-rohan-1_Projects--/` — sha256
    `11f177c296f2d659078293e1f543c66a648a6321875e657fcac9f490e8a8771b`,
    410178 bytes, 427 events, cwd `/home/rohan/1_Projects`, user origin
    (`isSeeded: false`, `delegationDepth: 0`), title
    `Fidelity recurring investment failed notice`; one
    `deliverables/presented` at seq 418 with relative PDF paths
    `w8_forms/W-8BEN_RohanAwhad.pdf` (70995 bytes, sha256
    `f7a588ad…`) and `w8_forms/Reasonable-Explanation-Checklist_RohanAwhad.pdf`
    (523999 bytes, sha256 `b24601db…`), both files still present. The log was
    last written 2026-11-03T14:50 local; a continued session breaks the pin
    loudly (ASM-007 pattern).
  - `session-ca818ebd-f491-4a7b-af0e-98fdf434a6a1` under
    `~/.dsh/sessions/--home-rohan-~007E--/` — absolute PDF paths in
    `/home/rohan/Downloads/` (OOS licence 206829 bytes, lease 6566167 bytes),
    last written 2026-10-28; alternative or second PDF fixture.
- `~/.dsh/sessions` is read only at provision time (byte-identical staging); no
  gate writes to it.

## Next

Phase 1 spec loop: fresh SPEC_WRITER drafts v6 from this authority; fresh
SPEC_REVIEWER independently reviews; repeat until PASS. No pause at PASS.
