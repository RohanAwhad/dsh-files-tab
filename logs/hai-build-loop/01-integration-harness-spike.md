# Integration-harness feasibility spike (orchestrator, pre-build)

Purpose: prove that rendered-UI integration evidence can be produced offline for a
local client plugin against the real DSH Web app, without touching the user's live
profile, live sessions, or the authenticated live server at 127.0.0.1:3080.

## Blocked live-server path (recorded, not a gate)

- `curl http://127.0.0.1:3080/` → `401` (`dsh web authentication required; reopen
  the URL printed by dsh web.`). The launch token is per-process, printed once to
  a socket stdout, and not recoverable. The my-webbridge Chrome has no DSH cookie.
- Therefore the live 3080 server cannot be driven by automation for this run.
  Live-profile evidence is limited to composition/registration checks.

## Verified disposable harness (all offline, no live model calls)

1. Isolated home + profile from the shipped web template:
   `DSH_HOME=<tmp-home> dsh --profile <fixture-profile> --from-default-profile web --dump-config`
   → profile created with bundles `@deepseek-ai/dsh-base`, `@deepseek-ai/dsh-web-app`;
   shipped packages resolve from the dsh installation (no pnpm/network install).
2. Add the local plugin (offline pnpm link, updates profile package.json and
   `dsh.profile.bundles`):
   `DSH_HOME=<tmp-home> dsh plugin --profile <fixture-profile> add <absolute-package-dir>`
3. Fixture session: a real session log copied byte-for-byte into
   `<tmp-home>/sessions/<project-key>/<session-id>/session.v4.jsonl.zstd` with a
   matching `<tmp-home>/storages/workspace.json` entry (workspace path, sessionIds)
   is discovered by the isolated Host and opens in the UI.
   - Verified fixture: `--home-rohan-1_Projects-dsh_ios_app--/session-f027af7b-...`
     (963736 bytes, 1 turn / 699 events; one `deliverables/presented` event at
     seq 689 whose `files[]` repeats `docs/research/RESEARCH_deepseek_harness.md`
     twice, a good duplicate-collapse case; the file still exists on disk for
     preview checks). The pinning table in `spec.md` §10.2 is authoritative.
   - Negative result: rewriting the session header `cwd` and zstd-recompressing the
     log made the Host drop the session from the workspace list; prefer
     byte-identical copies (record fixture sha256).
4. Boot and authenticated URL:
   `DSH_HOME=<tmp-home> dsh --profile <fixture-profile> --port 0 --no-open > <log>`
   prints `dsh web: http://127.0.0.1:<port>/?token=<token>`; a browser GET of that
   URL returns `303` with a signed `dsh-auth-*` cookie, then `/` returns `200`.
5. Browser driver: `require('<worktree_root>/.hai/node_modules/playwright')`
   (already installed; no new root dependency/network). Verified: session opens,
   Chat+Trajectory tabs render, and a linked local client bundle executes — after
   linking `@local/dsh-turn-rewind` into the disposable profile, the page contained
   `style[data-plugin="@local/dsh-turn-rewind"]` and no page errors.
6. First-run modals are dismissed by role+name buttons `Configure later` then
   `Continue`.

## Consequences for the spec / build loop

- Primary rendered gate: disposable-home instance + Playwright.
- Live-profile gate: reversible `plugin_manager install_bundle` composition check,
  then removal and byte-identical restore of the live profile files.
- Plugin must expose stable DOM hooks (`data-plugin` style tag, row/empty-state
  attributes, accessible action names) so integration assertions are semantic.
- Evidence must include the fixture provisioning + Playwright runner scripts,
  exact commands, ports, fixture/path hashes, and cleanup; native desktop
  open/reveal handoff stays a residual human UX check (requests are stubbed or
  intercepted, never actually launched).
