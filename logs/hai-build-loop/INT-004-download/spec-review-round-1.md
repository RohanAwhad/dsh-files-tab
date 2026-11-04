# SPEC_REVIEWER — round 1 (INT-004, spec v6) evidence

- Date: 2026-11-03 (America/New_York); review start `2026-11-03T15:49:44-05:00`.
- Workspace (verified before and after):
  - source_root `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab`
  - worktree_root `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download`
    (`git rev-parse --show-toplevel`, `pwd -P`; `git rev-parse HEAD` =
    `7aec6aebaeebbf8c84b0b44cc63cc2175647c8bb` = base_commit)
  - branch `hai/INT-004-download`
- Human session (this run): `session-82ba3226-40de-490f-907b-ad28fd4ed013`.
  Checkpoint capture provenance retained (not this run's session):
  `session-c3686f91-6504-40c4-8b96-e8acdea0448b`, captured_through
  `tool-result:session-c3686f91-6504-40c4-8b96-e8acdea0448b:seq-567`.
- Verdict: **SPEC_BLOCKER** — 2 BLOCKER, 7 NIT. No human-authority conflict:
  the amended `DEC-006`, `DEC-013`/H7 and `ASM-008@hai` resolve both surfaces and
  the anchor mechanism; no `HUMAN_ESCALATION` is warranted.

## Artifacts under review (hashed before and after; both unchanged)

| Artifact | sha256 | Lines | Notes |
| --- | --- | --- | --- |
| `spec.md` | `55fd932a555cb14269d9a99782c0473868a01c9dbe0d8ff4f184cc6201d19b10` | 3557 | version `v6`; claimed hash/lines match exactly |
| `.hai/state.yaml` | `a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969` | 560 | `captured_through` `…seq-567`; authority delta, uncommitted |

`worktree.py verify` (exit 0, `source_changes: []`):

```json
{"source_root": ".../dsh-files-tab", "worktree_root": ".../.hai-worktrees/INT-004-download",
 "branch": "hai/INT-004-download", "base_commit": "7aec6aeb…", "source_changes": []}
```

`git status --porcelain` in the worktree: ` M .hai/state.yaml`, ` M spec.md`,
`?? logs/hai-build-loop/INT-004-download/`; `git status --porcelain -- .hai
':(exclude).hai/state.yaml'` is empty (no `.hai` tooling touched). The
`state.yaml` delta is exactly the checkpoint authority (223 insertions / 4
deletions: snapshot session/`captured_through`, `DEC-006` overwrite,
`evidence: [H2, H4]`).

## State validation

```bash
cd /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download/.hai
./node_modules/.bin/tsx scripts/validate-state.ts state.yaml
# valid: 4 intents, 13 decisions, 2 instructions, 15 research, 8 assumptions, 6 observations, 0 unapproved actions, 10 evidence, 0 open questions
# EXIT=0
```

Matches the spec header, G-3's exact grep string and Appendix A.

## What I read / ran (no writer summary trusted)

- `spec.md` v6 in full (3557 lines, including Appendices A/B), `state.yaml` in
  full (560 lines), the readiness packet and the writer packet (context only).
- The v5 canonical spec at the source root
  (`/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/spec.md`, sha256
  `1ba3be3d…`, 2551 lines) and a full `diff -u` against v6 (`/tmp/v5-v6.diff`,
  2496 diff lines) to audit the delta and check for silent weakening of INT-001.
- Installed DSH 0.2.0-rc.2 sources under
  `…/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/` (route,
  `fileMediaUrl`, document-preview slot/branches/PDF body, open-in-app
  precedent, slot/manifest types, attachment/fs/sandbox, connection transport).
- The pinned fixture logs under `~/.dsh/sessions` (FIX-1…FIX-5) and referenced
  files; the live profile with non-mutating commands only.
- Executable probes: `node --check`, baseline `node --test`, `bash -n` on every
  fenced `bash` block, the preamble `unit_tap_ok` criteria, the preamble
  ERR/EXIT traps, the G-9 checker, and a zod validation of the pinned
  `workspace.json`.
- I did **not** start a DSH server, run the installer round-trip, or execute
  G-0…G-10 (the build has not happened); those are declared under
  "checks not run".

## Executed checks (exact commands, outputs)

```bash
# identity + hashes + baseline unit suite
cd …/.hai-worktrees/INT-004-download
node --check client.js; echo $?            # 0
node --check index.js; echo $?            # 0
node --test --test-reporter=tap "tests/**/*.test.mjs" > /tmp/base-unit.txt; echo $?
# EXIT=0; "# pass 16 / # fail 0 / # cancelled 0 / # skipped 0 / # todo 0"; 16 top-level ok
```

Baseline titles are exactly T-U-01…T-U-05, T-U-07…T-U-17 (16 tests), matching
the writer's "previous 16" claim and `devlogs.md`.

```bash
# every fenced bash block
python3 - <<'PY'   # extract 13 ```bash fences from spec.md to /tmp/specblock*.sh
PY
for f in /tmp/specblock*.sh; do bash -n "$f" || echo FAIL; done   # 13/13 OK
```

The per-gate blocks (G-0…G-10) are byte-identical to their copies inside the
§12.1 ordered block (script comparison; only the `# 0)` comment differs in the
preamble). The ordered list is
`preamble → G-0 → G-1 → G-2 → G-3 → G-4 → G-5 → G-7 → G-8 → G-9 → G-6 → G-10`,
so G-0 is first and G-8 precedes G-6 (which consumes `git-status.txt`).

```bash
# G-2 acceptance criteria, exercised on real and synthetic TAP logs
bash -c 'source /tmp/unitfn.sh; unit_tap_ok /tmp/base-unit.txt; echo $?'
# 1  "G-2 criteria: '# pass' is not >= 20 (got '16')"        -> correctly rejects the base suite
# a complete 20-title fixture (G-0's form):                   -> accept (exit 0)
# the same fixture with CONTROL_SKIP=1:                       -> reject ("missing '# skipped 0'")
```

The 20-ID loop in the preamble, G-0's fixture, G-2's prose and §10.3's table
all agree on `T-U-01…05, 07…21` (20 tests), and `# pass` floor is 20 everywhere.

```bash
# preamble traps + finalizer (copy with RUN=/tmp/…): deliberate `false` after arming
bash /tmp/preamble-test.sh   # EXIT=1 (expected)
# gates.exit-codes.txt: G-TEST FAIL exit=1 line=50 cmd=false
# finalize.txt: "web.pid=999999 already gone" + "removed dsh-home"
# finalize.json: {"exit":1,"web_pid_file":true,"dsh_home_absent":true}
```

The ERR trap records gate/exit/line/command and the EXIT finalizer kills the
recorded server (or notes it already gone), removes `$RUN/dsh-home`, and writes
both evidence files. `unit_tap_ok` and the finalizer are real, not decorative.

```bash
# G-9 checker, run with -e semantics against a synthetic 24-row mapping
node -e "$(cat /tmp/g9check.js)" /tmp/traceability.json …/spec.md
# traceability mapping OK: 24 requirements; every listed test id exists in the spec test plan (exit 0)
```

`spec.md` exposes 41 table-defined test IDs via G-9's regex
(`T-I-01…15, T-S-01…06, T-U-01…05, 07…21`); all IDs used in §10.6 exist. The
spec's own §10.6 mapping lists exactly R-001…R-024 and the special assertions
`R-015→T-U-13`, `R-019→T-U-18`, `R-018→T-I-13` match G-9.

```bash
# pinned workspace.json v2, validated with the shipped zod schemas
node --input-type=module -e "import('…/dsh-workspace/lib/index.js')… parse doc …"
# global valid: true; records: 3/3 valid; unit {name:'workspace',version:2};
# workspaceIds coherent: true; defaultWorkspaceId in workspaceIds: true; session count 6
```

## Shipped-contract verification (independent)

All paths relative to the installed `@deepseek-ai/` tree; line numbers checked
against the installed files.

| Claim | Result |
| --- | --- |
| `GET/HEAD /api/file`, `SessionMediaReferences`, `methods:["GET","HEAD"]`, mounted `:2870` | Verified (`dsh-api-session-controller/lib/index.js:2388–2401`, `:2397`, `:2870`) |
| Absolute POSIX path required (`node:path.isAbsolute`, import `:2`); NUL/missing → 400 | Verified (`:2`, `:2351`) |
| `BASE_HEADERS` = `private, no-store` + `nosniff` + `CSP sandbox`; no `Content-Disposition` | Verified (`:2339–2343`; no `Content-Disposition` in `serveFile`) |
| `Content-Type` from `mime.lookup` else octet-stream; `Content-Length` set | Verified (`:2354`, GET/HEAD) |
| Cap = `ctx.attachments.imageLimits.maxImageBytes`, default `20971520`; HEAD 413 above cap; `FS_TOO_LARGE` at `dsh-fs-local:389` | Verified (`:2395`; `dsh-attachment-local/lib/index.js:896`, schema/fallback `:973`/`:999`; `dsh-fs-local:389`) |
| FsError map 404/403/403/403/413/499 | Verified (`:2374–2386`) |
| Reads not sandbox-fenced ("Reads pass through untouched") | Verified (`dsh-fs-sandbox/lib/index.js:66–95`) |
| `fileMediaUrl` = `new URL('api/file?path='+encodeURIComponent(path), base).href`, http(s)/`dsh-app://app/` base, absolute not UNC, no control chars | Verified (`dsh-util-workspace-path/lib/index.js:195–198`; copies at documentpreview `:139–143`, chat `:114–118`; `document.baseURI` at documentpreview `:1556`, chat `:5149`) |
| `sidebar.right.tab.document.actions` list/session, owner `{absolutePath}`, declared at `:6833`, ordinary header `:953`, unsupported header `:786–798`, loading branch no header `:821–829`, `absolutePath` from meta `:641` | Verified (all cited lines present; slot kind/scope/owner match `contract.d.ts:67–74`) |
| PDF not in `UNVIEWABLE_BINARY_EXTENSIONS` (`doc`/`docx`/`xls`/`xlsx` are); builtin PDF body id `:4964`, `data-pdf-preview` in `lib/client.pdf.js:32491` | Verified |
| open-in-app precedent: `ctx.slots.inject("sidebar.right.tab.document.actions", … register({id:"open-in-app", locale:NS, inject}))` `:866–871`; its `dsh.client.inject` lists the document-preview package | Verified |
| Slot options `id`/`order`/`label`, `locale`/`inject` in `RegisterOptions`; `PropsRuntime` owner+inject+scope; `slots.inject` synchronous/after-commit + fiber disposer | Verified (`dsh-client-ui-slots/lib/types/index.d.ts` `KindOptions`/`RegisterOptions`; `dsh-client-ui-renderer/lib/types/client/registry.d.ts:100–111`) |
| `dsh.client.inject` semantics (rows that must materialize first) | Verified (`dsh-client-modules/lib/types/client/manifest.d.ts:41–49`) |
| The page's unary RPC transport defaults to the page's global `fetch` | Verified (`dsh-client-connection/lib/client.js:1210` `globalThis.fetch`; `__DSH_TRANSPORT__` is undefined in the browser web boot, so `createWebConnectionRpc(undefined, undefined)` is used) |

The five `dsh.client.inject` package names are real shipped client rows
(`dsh-client-ui-conversation`, `dsh-api-session-controller`,
`dsh-client-ui-sidebar-right`, `dsh-client-locale`,
`dsh-client-ui-sidebar-documentpreview`; all `dsh.client.platform: web`).
Toolchain claims hold: Node v24.21.0, DSH 0.2.0-rc.2, Playwright 1.62.1 at
`.hai/node_modules/playwright`, local `tsx`/`tsc`.

## Authority coverage and INT-001 preservation

- `INT-004` statement clauses: row control → R-017; preview header via
  `sidebar.right.tab.document.actions` → R-018 (plus R-001/R-010 registration and
  manifest inject); anchor URL + basename → R-019; absolute-path resolution
  (relative paths, unknown cwd/UNC) → R-020; "especially PDFs" → R-024; no new
  Host route/patch → R-001/R-021; no state change → R-022; bounded failure/no
  recovery → R-023.
- `DEC-011` → R-001, R-010. `DEC-012` → R-001, R-013, R-018, R-019, R-020,
  R-021, R-023, R-024. `DEC-013` → R-001, R-007, R-010, R-017, R-018, R-019,
  R-020, R-022, R-024. `DEC-006` (amended in place, verified against
  `state.yaml:162–170`: "Each row may additionally carry exactly one download
  control. Rows still have no action menu…") → R-006, R-007, R-015, R-017,
  R-022. `INS-002` is a process instruction; §2.1 correctly derives no
  requirement from it. No new R is sourced from RES/ASM/OBS alone.
- Amended INT-001 requirements are disclosed and traceable: R-001 (second
  registration), R-007 (download control beside viewer-only activation),
  R-010 (fifth `inject` entry), R-013 (single browser GET carve-out). The v5→v6
  diff shows no other R-002…R-016 text change except the coverage table, and no
  INT-001 test was deleted. `INS-001` remains exactly two catch boundaries
  (no new `try`/`catch`), consistent with `T-U-13`.
- `DEC-004`'s "for native open" residue is disclosed in §2.1 and reflected in
  R-004/Trace; the authority still contains the phrase (`state.yaml:155–158`),
  so the disclosure is honest, not a silent reinterpretation.
- ASM collision: `state.yaml:473–506` defines `ASM-006`/`007`/`008` for
  INT-004; the spec cites them as `ASM-006@hai`…`ASM-008@hai` with a mapping
  table and keeps spec-local ASM IDs unchanged. `.hai` is not edited.

## Fixture verification (independently re-derived)

- FIX-5 log
  `~/.dsh/sessions/--home-rohan-1_Projects--/session-dccf40c9-bcfb-4b0c-9169-ff7b55a5547a/session.v4.jsonl.zstd`:
  sha256 `11f177c2…` (410178 bytes), `zstdcat | wc -l` = **427**, header
  `{"type":"session","version":4,"id":…,"cwd":"/home/rohan/1_Projects",
  "isSeeded":false,"delegationDepth":0,"agentPreset":"standard"}` (no
  `origin`/`parentSession` → ordinary user session), latest `session/title`
  "Fidelity recurring investment failed notice", 10 `turn/start`, last event
  `seq 425`; exactly one `deliverables/presented` at **seq 418** with files
  `w8_forms/W-8BEN_RohanAwhad.pdf` (index 0) and
  `w8_forms/Reasonable-Explanation-Checklist_RohanAwhad.pdf` (index 1) —
  newest-first by `(418,index)` indeed puts index 1 first.
- PDFs: `f7a588ad…` 70995 bytes and `b24601db…` 523999 bytes; `file` says
  `PDF document, version 1.7`; both far under 20971520.
- Other fixture logs FIX-1…FIX-4 match §10.2 byte-for-byte (hashes and sizes
  re-computed); FIX-3b folds to exactly the seven pinned rows with the pinned
  coordinates (9 events / 12 entries / 7 paths); FIX-3c's header is
  `origin:"subagent"`, `parentSession` = FIX-3b, `delegationDepth:1` and its one
  presented event is `seq 136` for `/tmp/lw/two-sink-decomposition.md`.
- Alternative candidate `session-ca818ebd-…` exists under
  `--home-rohan-~007E--`, log sha256 `dec1143f…`, cwd `/home/rohan/~`, two
  absolute `/home/rohan/Downloads/*.pdf` presentations — the "recorded as an
  option only, not hash-verified" note is accurate.
- Pinned `workspace.json` is schema-valid v2 via the shipped
  `workspaceDomainState`/`workspaceRecord`; 3 workspaces, coherent
  `workspaceIds`/`defaultWorkspaceId`, **6** listed sessions; FIX-5's record
  path equals its cwd (`/home/rohan/1_Projects`), FIX-3c intentionally absent.
- Sparse `$RUN/oversize.pdf` = `20971521` bytes > `20971520` cap; the
  provisioner step is specified (§10.2/T-I-01/G-4) and executable; the 413 HEAD
  path is the documented `serveFile` branch.

## Findings

### F-1-01 — BLOCKER — T-I-15(a)/T-I-10/SD-16 assert "zero fetch/XHR calls", and T-I-15(a) bans *all* `api/file` traffic before the first download, contradicting §10.1, UC-16 and the shipped page transport

- Location: `spec.md:2294` (T-I-15), `spec.md:2289` (T-I-10),
  `spec.md:1644` (SD-16), `spec.md:1962–1975` (§10.1 network recording).
- Issue: The installed web page sends **all unary RPC** through
  `globalThis.fetch` (`dsh-client-connection/lib/client.js:1210`; the browser
  boot provides no `__DSH_TRANSPORT__`, so `createWebConnectionRpc` falls back
  to it). A page-level probe that "records every call URL" will therefore
  record many `fetch` calls on any working page, so "records **zero** calls in
  the whole run" (T-I-15a), "the plugin itself issues no request of its own
  (`fetch`/XHR probe records zero calls)" (T-I-10) and "must record **zero**
  calls" (SD-16) are unsatisfiable as written. Separately, T-I-15(a)'s "the
  recorded network log contains no `api/file` request in the segment before the
  first download activation" contradicts §10.1 and UC-16, which correctly
  disclose that the shipped chat resolves markdown images through
  `fileMediaUrl` and the fixtures contain image references (FIX-5's two preview
  PNGs exist; FIX-1's two referenced PNGs do not). Those `api/file?path=<image>`
  GETs happen while Chat is mounted, before any download activation, so the
  blanket pre-activation ban fails on the shipped surface. §10.1 also names a
  `(T-I-15b)` for the presented-file attribution, but T-I-15 has only (a) and
  (b)=route-limit probes; there is no T-I-15b.
- Required fix: define the probe as recording **every** fetch/XHR call and
  asserting **no call whose URL path is `/api/file`** (the plugin makes none;
  the browser's download is a document navigation, not fetch/XHR); restate
  T-I-15(a) as "no `api/file` request whose decoded `path` is a **presented
  file** before that file's download activation", with the expected chat-image
  traffic classified by decoded path; either define the T-I-15b sub-check
  (§10.1) or renumber/remove that reference; fix the same "zero calls" wording
  in T-I-10 and SD-16.
- Evidence: `dsh-client-connection/lib/client.js:1210`; §10.1's own words
  (`spec.md:1962–1975`: "records every call URL and must contain no `/api/file`
  call…"; "the failing case is an `api/file` request for a presented file with
  no download activation (T-I-15b)"); T-I-15 (`spec.md:2294`); T-I-10
  (`spec.md:2289`); SD-16 (`spec.md:1644`); §10.2 note (`spec.md:2131–2144`);
  `integration/ui-checks.mjs` already records every request to
  `$RUN/network.json` (existing harness).

### F-1-02 — BLOCKER — the §4.2 trailing-separator example contradicts `absolutePathFor` rule 4 and the `downloadName` definition, and T-U-18 miscounts the unresolved rows

- Location: `spec.md:1006–1015` (§4.2 table, row `/a/b` + `docs/`),
  `spec.md:989–1002` (rules and `downloadName`), `spec.md:2251` (T-U-18),
  `spec.md:1879` (UC-14), `spec.md:1642` (SD-14).
- Issue: Rule 4 is ``root = cwd.replace(/\\/g,'/').replace(/\/+$/,'')`` and
  ``return `${root}/${normalized}` ``, with
  `normalized = path.replace(/\\/g,'/').replace(/^(?:\.\/)+/,'')`; this yields
  `/a/b/docs/` (trailing separator retained), not the table's `/a/b/docs`.
  `downloadName` is defined as "the final non-empty segment of the resolved
  absolute path, with trailing `/` or `\` separators ignored" (R-019) /
  "trailing-separator-trimmed basename" (SD-14), so `/a/b/docs/` yields
  `docs` — a non-empty basename — and the control would be **ready**, not
  `unresolved`. The table row therefore contradicts both the normative join
  rule and its own stated failure reason ("empty basename"). T-U-18 pins the
  table row by row "including the **two** `unresolved` rows", but the table has
  **three** `unresolved` rows (unknown cwd, UNC, trailing separator); UC-14
  independently expects the trailing-separator path to be unresolved. A builder
  cannot satisfy the rule, the table value, the table state and T-U-18's count
  at once.
- Required fix: specify trailing-separator handling once, normatively — e.g.
  strip trailing separators after normalization and make `downloadName` return
  `undefined` when the resulting final segment is empty (then the table's
  `absolutePathFor` value must become `/a/b/docs` and the state `unresolved` is
  coherent), or delete the trailing-separator row and make
  `downloadName('/a/b/docs/') = 'docs'`/`ready` explicit. Update the table, the
  rule text, T-U-18's "two/three unresolved rows" count and UC-14 to match.
- Evidence: executed the §4.2 rules verbatim in Node:
  `"docs/" => abs "/a/b/docs/" name "docs"`; grep shows `unresolved` on
  `spec.md:1013`, `:1014`, `:1015`; T-U-18 `spec.md:2251`; UC-14
  `spec.md:1879`.

### F-1-03 — NIT — T-U-13 still calls `rowModels(rows, path)` with two arguments although §4.2/T-U-16 make `downloadOf` required

- Location: `spec.md:2246` (T-U-13), `spec.md:967–974` (§4.2 row model),
  `spec.md:2249` (T-U-16).
- Issue: §4.2 says `downloadOf` is "a required third argument"; T-U-16 says
  "the third argument is required since v6"; T-U-19 passes three. T-U-13 (listed
  as unchanged in v6) still says `rowModels(rows, path)`; if `downloadOf` is
  required, that call passes `undefined` and throws. The existing
  `tests/unit/boundaries.test.mjs` also calls it with two arguments.
- Required fix: amend T-U-13 (and the sentence listing amended tests) to pass a
  deterministic `downloadOf`; make the v6 delta explicit that T-U-13's call
  site changes.
- Evidence: `spec.md:2246`, `:967`, `:2249`, `:2252`;
  `tests/unit/boundaries.test.mjs:50,57,85`.

### F-1-04 — NIT — "five listed fixture sessions" is stale; the pinned workspace lists six

- Location: `spec.md:2222–2229`; pinned JSON `spec.md:2168–2213`.
- Issue: The pinned `workspace.json` lists FIX-1 (1), FIX-2/FIX-3a/FIX-3b/FIX-4
  (4) and FIX-5 (1) = **six** sessions (zod check: `session count 6`), not five.
  G-4 correctly says "every listed fixture session"; only this sentence's count
  is stale from v5.
- Required fix: "six listed fixture sessions" (or drop the number).
- Evidence: zod validation above; `spec.md:2228`.

### F-1-05 — NIT — §10.5 says T-S-02 is executed by G-1, but G-1 does not assert the five-entry `dsh.client.inject` list

- Location: `spec.md:2318–2319` (§10.5 mapping), `spec.md:2545–2560` (G-1),
  `spec.md:2312` (T-S-02).
- Issue: T-S-02 includes "the five-entry `dsh.client.inject` list including the
  document-preview row"; G-1's package.json check asserts name/private/type/
  exports/`dsh.bundle.patch`/`dsh.client.platform`/no-`workspaces`/no-`.hai`
  only. The inject list and `immediately` are asserted by T-U-11/T-U-21 (run in
  G-2), not by the gate that §10.5 names.
- Required fix: either add the inject/`immediately` assertions to G-1's
  package check or correct §10.5 to say T-S-02 is executed by G-2's T-U-11/
  T-U-21.
- Evidence: G-1 `node -e` package check (`spec.md:2550`); T-S-02
  `spec.md:2312`; §10.5 `spec.md:2318`.

### F-1-06 — NIT — G-5's "zero unexpected failed requests" will see the deliberately missing FIX-1 transcript images

- Location: `spec.md:2621–2635` (G-5 pass), `spec.md:2131–2144` (§10.2 note),
  `spec.md:2026–2037` (locator/readers).
- Issue: FIX-1's assistant messages reference
  `providers-models-page.png` and `providers-custom-form.png`; the spec itself
  says those files do **not** exist on disk. The shipped chat resolves them
  through `fileMediaUrl`, so they produce `api/file` 404s while Chat is mounted.
  G-5 requires "zero unexpected failed requests"; the spec's expected-traffic
  disclosure (§10.1) names only the shipped delivery card's `api/present.host`
  GET, and neither G-5 nor the runner contract whitelists these image 404s.
- Required fix: name the FIX-1 image 404s as expected shipped traffic in G-5's
  pass text (and in the runner's expected-request classification), or scope the
  failed-request assertion to non-image/unexpected requests.
- Evidence: `spec.md:2131–2134`; actual transcript references found in FIX-1
  (`providers-custom-form.png` 4×, `providers-models-page.png` 4×); neither file
  exists; FIX-5's two PNGs do exist at 734735/384548 bytes.

### F-1-07 — NIT — R-020's reactive `cwd` clause (SD-15) has no direct test; UC-14's UI-level transition is unowned

- Location: `spec.md:570–583` (R-020), `spec.md:1643` (SD-15),
  `spec.md:1877–1887` (UC-14), §10.6 mapping `spec.md:2342`.
- Issue: R-020 requires `cwd` to be a reactive source and UC-14 claims a
  UI-level row whose `cwd` arrives later re-renders `ready` without a reload,
  but no T-I asserts that transition; T-I-12/T-I-14 only require the final
  `ready` control (the fixture session list is typically loaded before the Files
  click). T-U-18/19/20 are static model/DOM renders.
- Required fix: either add an integration assertion (e.g. delay/hide the
  session-list `cwd` for one scenario and observe
  `unresolved → ready` without reload) or mark the reactive transition as
  unit/pure-model coverage and state that UC-14's UI-level claim is not
  automation-owned.
- Evidence: T-I-12 `spec.md:2291`, T-I-14 `spec.md:2293`; T-U-18/19/20
  `spec.md:2251–2253`; mapping `spec.md:2342`.

### F-1-08 — NIT — bare `ASM-006…ASM-008` in the delta summaries denote the authority records, violating the spec's own "bare ASM = spec-local" convention

- Location: `spec.md:104` (revision history), `spec.md:269` (§2.1 delta),
  `spec.md:3305` (Appendix A); convention at `spec.md:1597–1604`.
- Issue: The convention says "Bare `ASM-0NN` always means the spec-local record
  in §7.1" and authority records must use `@hai`. These three prose references
  list the INT-004 checkpoint delta's `ASM-006…ASM-008` (the authority records)
  without the suffix; they are the only bare citations that mean the authority
  set. The collision note (`spec.md:243–257`) and the mapping table are correct
  and unambiguous for the behavioural citations.
- Required fix: use `ASM-006@hai`…`ASM-008@hai` in those three delta summaries.
- Evidence: `state.yaml:473–506`; `spec.md:104,269,3305`; convention
  `spec.md:1599–1604`.

### F-1-09 — NIT — the unresolved download form's accessible name is unspecified

- Location: `spec.md:524–539` (R-017), `spec.md:1428–1431` (§6.6 accessible
  names), `spec.md:2252` (T-U-19).
- Issue: R-017 requires `Download <basename>` only "when ready"; §6.6 says
  "both download controls are named `Download <basename>`" without conditioning
  on state; T-U-19 asserts the accessible name only for the ready anchor and
  only the title/`aria-disabled` for the unresolved one. A builder can satisfy
  §6.6 by putting `aria-label` on both, or satisfy R-017/T-U-19 with the
  visible `download.text`/"title" only on the unresolved form — the tests differ
  on whether that is a failure.
- Required fix: state the unresolved control's accessible-name contract (e.g.
  `aria-label` = `download.label` with the basename also when unresolved, plus
  `title` = `download.unavailable`) and have T-U-19 assert it, or explicitly
  scope §6.6's sentence to ready controls.
- Evidence: `spec.md:536–537`, `:1428–1431`, `:2252`.

## Coverage packet (as required by the reviewer contract)

- INT-004 (statement): R-017, R-018, R-019, R-020, R-024; the constraints that
  make it safe are R-001, R-007, R-021, R-022, R-023.
- DEC-011: R-001, R-010.
- DEC-012: R-001, R-013, R-018, R-019, R-020, R-021, R-023, R-024.
- DEC-013: R-001, R-007, R-010, R-017, R-018, R-019, R-020, R-022, R-024.
- DEC-006_amended: R-006, R-007, R-015, R-017, R-022.
- INS-002: none (process only; §2.1 explicitly derives no requirement).
- INT-001_preserved: R-001…R-016; R-001/R-007/R-010/R-013 amended and
  disclosed; no silent weakening found (v5→v6 diff audited; no test removed).

## Gates executed / checks not run

Executed (all read-only or `/tmp` only):

- `worktree.py verify` → exit 0, `source_changes: []`.
- `validate-state.ts` → exit 0, exact counts.
- `node --check client.js` / `index.js` → 0.
- baseline `node --test` → 0, 16/16, TAP summary clean.
- 13 fenced `bash` blocks extracted and `bash -n` → all 0; per-gate blocks and
  §12.1 copies identical.
- `unit_tap_ok` acceptance criteria on base/20-test/skipped logs → 1/0/1
  (expected).
- preamble ERR/EXIT trap + finalizer on a `/tmp` RUN → recorded failure and
  cleanup as designed.
- G-9 checker on a synthetic 24-row `traceability.json` + real `spec.md` → 0.
- zod validation of the pinned `workspace.json` → valid, 3 workspaces, 6
  sessions.
- FIX-5 decompress/hash/line/title/event checks; FIX-1…FIX-4 log hashes/sizes;
  PDF and preview-PNG hashes/sizes; FIX-3b fold and child header.
- live profile reads: five managed files present, `cordis.yml` sha256 equals the
  shipped `PROFILE_ROOT_CONFIG` (`c300dcf2…`, 223 bytes), link
  `@local/dsh-files-tab → /home/rohan/1_Projects/dsh_plugins/dsh-files-tab`,
  `dsh.profile.bundles` contains it, `dependencies["@local/dsh-files-tab"] =
  "link:<source_root>"`.

Not run (must not be silently claimed):

- The full G-0…G-10 ordered run, provisioning, Playwright UI checks, any
  browser download/`download` event, the 404/413 runtime probes, the isolated
  installer round-trip, and the isolated DSH server boot — the build code is
  pending and the review is the pre-build contract.
- Any `dsh --from-default-profile web` invocation (would create a disposable
  profile; only read/tmp probes were in scope).
- The live 3080 page (auth gate; ASM-006).
- A live provider/model call (none used; no network requests issued).

## Notes (writer must not miss next round)

1. Fix the two BLOCKERs first; they are one-paragraph edits, not design changes.
   F-1-01 is the "no request" evidence for the whole milestone — make T-I-15
   assert the *presented-file*/`/api/file` property, not "zero calls".
2. `globalThis.fetch` is the shipped RPC transport
   (`dsh-client-connection/lib/client.js:1210`); that is the concrete reason
   "zero fetch/XHR calls" cannot be a gate.
3. The §4.2 table/rule/`downloadName` mismatch is reproducible with the spec's
   own formulas: `docs/` → `/a/b/docs/` → `docs` → ready. Decide the
   trailing-separator policy once and align T-U-18/UC-14.
4. `rowModels`' third argument is required in §4.2/T-U-16/T-U-19; T-U-13 is the
   stale call site.
5. The pinned workspace has six listed sessions, not five (zod-validated).
6. G-1 and T-S-02 disagree about where the five-entry `dsh.client.inject` is
   checked; pick one and make G-8/G-9's mapping honest.
7. G-5 will see FIX-1's two missing transcript images as 404s; whitelist them
   as expected shipped traffic (they are documented, but the gate text does not
   say so).
8. R-020's reactive `cwd` clause has unit/model coverage only; UC-14's UI-level
   claim is currently unowned.
9. Bare ASM citations at spec.md:104/269/3305 should use `@hai`; the collision
   table itself is correct.
10. Live-profile drift: while reviewing, `~/.dsh/profiles/web/package.json` and
    `cordis.patch.yml` were being rewritten (backups
    `*.bak-pre-rinny.20261103-155052`). G-7 fails loudly on that, which is
    correct, but the run should snapshot immediately before G-7 and expect human
    quiescence for the duration (it also re-checks `ls -la`, which includes
    mtimes).
11. The `api/file` route, `fileMediaUrl`, slot branches, PDF body, open-in-app
    precedent and page transport all check out against the installed source;
    the shipped-contract section is trustworthy apart from the minor line-range
    slip for `dsh-client-ui-slots` (the `locale`/`inject` fields are in
    `RegisterOptions`, not in the cited `KindOptions` range).
12. I wrote only this evidence file outside `/tmp`; `spec.md`, `.hai/`, project
    source, fixtures, the live profile and `~/.dsh/sessions` were not modified;
    no commit/push and no installs.
