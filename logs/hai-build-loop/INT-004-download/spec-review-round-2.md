# SPEC_REVIEWER — round 2 (INT-004, spec v6 revised) evidence

- Date: 2026-11-03 (America/New_York); review start ~16:18 local.
- Workspace (verified before and after):
  - source_root `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab` (read-only)
  - worktree_root `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download`
  - branch `hai/INT-004-download`; `git rev-parse HEAD` =
    `7aec6aebaeebbf8c84b0b44cc63cc2175647c8bb` = base_commit
- Human session (this run): `session-82ba3226-40de-490f-907b-ad28fd4ed013`.
  Checkpoint capture provenance retained: `session-c3686f91-6504-40c4-8b96-e8acdea0448b`,
  captured_through `tool-result:session-c3686f91-6504-40c4-8b96-e8acdea0448b:seq-567`.
- Fresh and independent: I re-derived every round-1 disposition from the files and
  executed the probes below; the writer's packet was read as context only.
- Verdict: **SPEC_BLOCKER** — 1 BLOCKER, 6 NIT. No human-authority conflict:
  the amended `DEC-006`, `DEC-013`/H7 and `ASM-008@hai` cover both surfaces and the
  anchor mechanism; the 20 MiB cap is the disclosed `ASM-006@hai` residual. No
  `HUMAN_ESCALATION` is warranted.

## Artifacts under review (hashed before and after; both unchanged)

| Artifact | sha256 before | sha256 after | Lines |
| --- | --- | --- | --- |
| `spec.md` | `6a0b7889d0190b9f4b73052ecec2e345e9e1606e97cabc3bd9d62d91ef10f08e` | identical | 3723 |
| `.hai/state.yaml` | `a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969` | identical | 560 |

`worktree.py verify` (before and after; exit 0, `source_changes: []`):

```json
{"source_root": ".../dsh-files-tab", "worktree_root": ".../.hai-worktrees/INT-004-download",
 "branch": "hai/INT-004-download", "base_commit": "7aec6aeb…", "source_changes": []}
```

`git status --porcelain`: ` M .hai/state.yaml`, ` M spec.md`,
`?? logs/hai-build-loop/INT-004-download/`; `git status --porcelain -- .hai
':(exclude).hai/state.yaml'` is **empty** (no `.hai` tooling touched). The
`state.yaml` delta is exactly the checkpoint authority (223 insertions / 4
deletions vs the base commit), byte-identical to the pinned hash.

## State validation

```bash
cd …/.hai-worktrees/INT-004-download/.hai
./node_modules/.bin/tsx scripts/validate-state.ts state.yaml
# valid: 4 intents, 13 decisions, 2 instructions, 15 research, 8 assumptions, 6 observations, 0 unapproved actions, 10 evidence, 0 open questions
# EXIT=0
```

Matches the spec header, G-3's exact grep string, T-S-04 and Appendix A.

## Round-1 finding dispositions (re-derived, not trusted)

| Finding | Disposition | Evidence |
| --- | --- | --- |
| F-1-01 | **fixed** | §10.1 (`spec.md:2014-2041`) now defines the probe as recording *every* fetch/XHR call and asserts "no call whose URL path is `/api/file`" plus "no `api/file` request whose decoded `path` query is a presented file before that file's download activation"; T-I-15a (`spec.md:2377`) restates exactly that and attributes the chat-image traffic by decoded path; **T-I-15b exists concretely** in §10.4 (404/413 route probes) and §10.1 references it; T-I-10 (`spec.md:2372`) and SD-16 (`spec.md:1695`) no longer claim "zero calls". `grep` for "zero call(s)" finds only the revision-history description and §10.1's explicit prohibition ("Never assert … 'the probe recorded zero calls'"). The assertion is satisfiable: `<img>` loads are not fetch/XHR, so the probe sees no `api/file` call even though the chat renders images (chat uses `fileMediaUrl` for `<img src>` at `dsh-client-ui-chat/lib/client.js:5149`). |
| F-1-02 | **fixed** (two NITs below) | §4.2 rule 1 (`spec.md:1022-1027`) is the single normative trailing-separator policy (strip on the declared string); I transcribed the rules verbatim to Node and ran every listed case: `docs/` → `/a/b/docs`, `ready`, name `docs`; `docs\` → `/a/b/docs`; `/a/b/docs/` → `/a/b/docs`; `''`/`'/'`/`'./'`/`'///'` → `undefined`; unknown cwd/`''` cwd → `undefined`; UNC (`'\\\\srv\\share\\x.pdf'` as a JS literal) → `//srv/share/x.pdf` → declined by `fileMediaUrl`; `cwd === '/'` → `/p`; absolute inside/outside unchanged; `C:/…` unchanged. The §4.2 table (`spec.md:1049-1060`) has exactly **two** `unresolved` rows, matching T-U-18's "including the two `unresolved` rows" (`spec.md:2328`); UC-14 (`spec.md:1919-1940`) now states the trailing-separator case is **not** unresolved and makes no contradictory claim. |
| F-1-03 | **fixed** | T-U-13 (`spec.md:2319`) passes `rowModels(rows, failedPath, downloadOf)` with a deterministic third argument and labels the call-site amendment; T-U-16 (`spec.md:2322`) likewise. No `rowModels(rows, path)` two-arg call remains in the spec. |
| F-1-04 | **fixed** | §10.2 (`spec.md:2296-2299`) says "each of the **six** listed fixture sessions … (FIX-1, FIX-2, FIX-3a, FIX-3b, FIX-4 and FIX-5)"; the pinned `workspace.json` lists 1+4+1 = **6** sessions (validated below). No stale "five" remains. |
| F-1-05 | **fixed** | G-1 (`spec.md:2643`) now asserts `dsh.client.inject` is exactly the five pinned shipped rows **in order**, no duplicates, document-preview exactly once, `immediately === true`, `dsh.client.external` absent — and it **fails on the current 4-entry manifest** (`EXIT=1`, "not exactly the pinned five…", "document-preview row is not named exactly once"), so it cannot pass vacuously. §10.5 (`spec.md:2409`) now correctly attributes T-S-02's inject clause to G-1. All five names are real shipped web client rows with `exports["./client"]`; the open-in-app precedent declares the same document-preview package (`dsh-client-ui-open-in-app/package.json`), and `immediately` is a real shipped `dsh.client` field (10 shipped packages use it). |
| F-1-06 | **fixed** (attribution NIT) | §10.2 (`spec.md:2198-2221`) and G-5 (`spec.md:2725-2731`) name exactly the two decoded paths `/home/rohan/1_Projects/dsh_ios_app/providers-models-page.png` and `…/providers-custom-form.png`; FIX-1's transcript contains `](providers-models-page.png)` and `](providers-custom-form.png)` (2 each), resolved against cwd `dsh_ios_app`; **both files are absent** on disk (`ls` → No such file); FIX-5's two preview PNGs exist at 734735/384548 bytes. The tolerance is path+404-scoped to non-presented files, so it cannot mask a plugin-caused request (the plugin never requests images; the only presented file is `docs/research/RESEARCH_deepseek_harness.md`). |
| F-1-07 | **fixed** | UC-14 (`spec.md:1928-1942`) is now "unit-level only" and explicitly says the browser late-publish re-render is not automation-owned (Appendix B.10); T-U-19 asserts the deterministic `unresolved → ready` re-model; SD-15 (`spec.md:1694`), §10.6 (`spec.md:2349`) and Appendix B.10 (`spec.md:3705-3712`) all agree that the reactive transition is DOM-free only. No orphaned UI claim remains. |
| F-1-08 | **fixed** | `ASM-006@hai`…`ASM-008@hai` now appear in all three delta summaries: revision history (`spec.md:104`), §2.1 collision note/mapping (`spec.md:262-275`, `:287`) and Appendix A (`spec.md:3450`). Bare `ASM-006…008` occur only in the convention text and the spec-local §7.1 rows, as defined. |
| F-1-09 | **fixed** | R-017 (`spec.md:550-561`) defines `Download <basename>` for **both** forms (inert = `aria-disabled` + `title`, same name); §6.6 (`spec.md:1466-1473`) and §6.7 (`download.label` = `Download {name}`) agree; T-U-19 asserts the unresolved anchor's identical `aria-label`; T-U-20 asserts it for the preview control. SD-12 agrees. |
| note-7 | **fixed** | G-7 7a/7g (`spec.md:2774-2790`, `:2855-2879`): the asserted surface is exactly the five installer-managed files (`package.json`, `cordis.patch.yml`, `cordis.yml`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`; the code hashes 4 + the lock), the normalized `@local` listing and the source-checkout pin; `ls -la` is recorded only; a 7a→7g diff fails the gate and prints the exact changed file names. Simulated on a throwaway live dir: clean → empty diff (pass), mtime-only touch → still pass, one-file tamper → non-empty diff and the FAIL branch prints `cordis.patch.yml`. No tolerance/filter/`*.bak` ignore exists. |
| note-8 | **fixed** | §3.3 item 16 (`spec.md:836-860`) now cites the real locations: `KindOptions` at `dsh-client-ui-slots/lib/types/index.d.ts:560` (list arm `id`/`order`/`label` `:564-569`), `BaseOptions` `:597-613` with `locale` at `:610`, and the two `register()` overloads at `:789` (`inject?: undefined`) and `:802` (inject-bearing). No nonexistent type name is used. |

## Findings

### F-2-01 — BLOCKER — five `/tmp/...` "referenced files" pinned by §10.2/T-I-01/G-4 no longer exist on this host; the delivered provisioner aborts the run at G-4

- Location: `spec.md:2159-2163` (referenced-file table, the five `/tmp` rows),
  `spec.md:2363` (T-I-01 "referenced-file hashes (**eight** files …)"),
  `spec.md:2700-2702` (G-4 "**eight** referenced-file hashes"),
  `spec.md:3543` (Appendix A "every referenced declared file exists with the
  recorded hash (including `/tmp/lw/two-sink-decomposition.md`)"),
  `spec.md:3667-3671` (Appendix B.3), and the already-delivered harness
  `integration/provision-fixture.mjs:235-257` (`verifyReferencedFiles` →
  `fail('referenced fixture file is missing: … (ASM-007)')`, called
  unconditionally at `:704`), `integration/lib/manifest.mjs:114-146`
  (`REFERENCED_FILES`).
- Issue: `/tmp/term_evidence.png`, `/tmp/slack_preview.png`,
  `/tmp/lw/ef-bakeoff-waterfall.html`, `/tmp/lw/shiv_sheet.xlsx` and
  `/tmp/lw/two-sink-decomposition.md` do **not** exist any more (they were last
  verified on 2026-10-22, during the INT-001 M3 gate run recorded in `devlogs.md`;
  the machine booted 2026-11-01T10:16:40 and the files are absent from `/tmp` and
  from the whole home tree). The spec still pins them with hashes/sizes, G-4/T-I-01
  require eight referenced-file hashes, and the delivered provisioner treats a
  missing path as fatal (`fixture-missing`) before any rendered check. Appendix A's
  blanket existence claim is therefore false, and Appendix B.3's mitigation
  ("another pinned session must be substituted") has no in-spec alternative: these
  five files are only row-list fixtures (their bytes are never downloaded), so the
  run would abort at T-I-01/G-4 for fixtures no assertion needs.
- Required fix: stop treating the five `/tmp` paths as mandatory fixtures —
  remove them from `REFERENCED_FILES`/the §10.2 table and record them as
  "referenced by the transcript, expected absent, not required by any assertion"
  (keep the FIX-1 markdown + the two FIX-5 PDFs as the download oracles), then
  update T-I-01 (`:2363`) and G-4 (`:2701`) from "eight" to the new count
  (three), correct Appendix A (`:3543`) and Appendix B.3 (`:3667`). No requirement,
  fixture id, row expectation or download oracle changes.
- Execution evidence:

```bash
$ ls -l /tmp/term_evidence.png /tmp/slack_preview.png /tmp/lw
ls: cannot access '/tmp/term_evidence.png': No such file or directory
ls: cannot access '/tmp/slack_preview.png': No such file or directory
ls: cannot access '/tmp/lw/': No such file or directory

$ uptime -s
2026-11-01 10:16:40

$ find /home/rohan -maxdepth 4 \( -name 'shiv_sheet.xlsx' -o -name 'term_evidence.png' \
    -o -name 'two-sink-decomposition.md' \) 2>/dev/null
(no output)

$ node -e '… verifyReferencedFiles() logic on REFERENCED_FILES …'
# first missing entry -> referenced fixture file is missing: /tmp/term_evidence.png (ASM-007)
# G-4 / T-I-01 would exit non-zero before any UI check
```

The two FIX-5 PDFs and the FIX-1 markdown **do** exist and match their pins, so
the download oracles themselves are intact.

### F-2-02 — NIT — R-020's inline enumeration omits the declared-path trailing-separator strip that §4.2 rule 1 makes normative

- Location: `spec.md:593-599` (R-020; the list at `:597`: "normalize `\` → `/`,
  strip leading `./` runs, strip trailing separators from `cwd`, and join with
  exactly one `/`") vs `spec.md:1022-1027` (§4.2 rule 1: "…**plus a
  trailing-separator strip**. This is the one normative trailing-separator
  policy").
- Issue: R-020 is the traced requirement and its summary strips trailing
  separators only from `cwd`. A builder implementing exactly that list resolves
  `docs/` to `/a/b/docs/`, which contradicts §4.2's table row and T-U-18's pinned
  `absolutePathFor` value `/a/b/docs` (the `ready`/`docs` outcome is the same, so
  only the pinned value differs). It is an omission rather than the round-1
  contradiction (R-020 does say "by the rule in §4.2"), hence non-blocking.
- Required fix: add "and strip trailing separators from the declared path" to
  R-020's list (and keep §4.2 as the single normative statement).
- Evidence: the executed rule probe (`docs/` → `/a/b/docs` under §4.2 rule 1) and
  the R-020 text above; T-U-18 row at `spec.md:2328`.

### F-2-03 — NIT — G-5 says "the **only** tolerated failures are the two image 404s", but the delivered harness already tolerates three further shipped failures

- Location: `spec.md:2725-2731` (G-5 pass) vs
  `integration/ui-checks.mjs:176-197` (`EXPECTED_FAILURES` also tolerates
  `/open-in-app/icon/cursor`, `/api/changes.summary` and `/favicon.ico`, with
  reasons; `unexpectedFailures` excludes them).
- Issue: the "only" sentence describes neither the delivered harness nor a state
  the builder can reach by deleting those three tolerances (they are shipped page
  traffic on the isolated instance, so G-5 would then fail). A builder that follows
  the sentence literally either removes a needed tolerance or leaves the spec's
  wording false.
- Required fix: scope the sentence to INT-004 traffic ("the only *new* tolerated
  failures are …") or list all five tolerated classes (the three shipped ones
  plus the two transcript images) in G-5 and §10.1.
- Evidence: `spec.md:2725-2731`; `integration/ui-checks.mjs:176-197`, `:663-677`,
  `:723-725`.

### F-2-04 — NIT — §10.2 attributes FIX-1's image references to "assistant messages"; they occur only inside tool payloads

- Location: `spec.md:2199-2205`.
- Issue: `](providers-models-page.png)` / `](providers-custom-form.png)` appear in
  FIX-1 only in `tool/ptc-dispatch` + `tool/result` events (bash output at seq
  273/274 and a `read` result at seq 373/374 — the fetched upstream `providers.md`);
  no `message`/assistant event contains them. The two decoded paths and their
  absence are correct, and the path-scoped tolerance is harmless either way, but
  the sentence's premise is wrong, and a provisioner that scanned assistant prose
  only would record no image references at all while §10.2 says it records them.
- Required fix: say "tool-call/result payloads" (or "the transcript's rendered
  markdown, wherever it appears") instead of "assistant messages".
- Evidence: `zstdcat` of FIX-1 decompressed to 700 lines; exactly four events
  contain either name (273/274, 373/374), all `tool/*`; the two markdown refs are
  `](providers-*.png)` relative to cwd `/home/rohan/1_Projects/dsh_ios_app`; both
  absolute paths absent on disk.

### F-2-05 — NIT — the §10.2 fixture table's FIX-5 "Turns / events" value is the decoded line count, not the event count

- Location: `spec.md:2117` (`| FIX-5 (INT-004) | … | 10 / 427 |`).
- Issue: every other row of that column counts durable events (FIX-1 700 lines →
  "1 / 699", FIX-2 1520 → 1519, FIX-3a 331 → 330, FIX-3b 1124 → 1123, FIX-3c 144
  → 143, FIX-4 50 → 49). FIX-5 decodes to 427 lines but 426 events (last seq 425),
  so the row is off by one under its own convention (Appendix A correctly says
  "427 decoded lines").
- Required fix: `10 / 426`.
- Evidence: `zstdcat … | wc -l` = 427; header line + events with last `seq` 425;
  10 `turn/start`.

### F-2-06 — NIT — two pinned example inputs are written in an ambiguous spelling that can contradict the stated output

- Location: `spec.md:1059` (§4.2 table UNC row `\\\\srv\\share\\x.pdf`) and
  `spec.md:2328` (T-U-18 "`undefined` for … a non-http base").
- Issue: (a) the UNC cell is doubled (a JS-source spelling) while the neighbouring
  `docs\x.pdf` cell on `:1057` is a literal single backslash; read as literal text,
  the UNC input normalises to `////srv//share//x.pdf`, not the table's pinned
  `//srv/share/x.pdf` (the state is `unresolved` either way because the helper
  declines any `//`-prefixed path). (b) `dsh-app://app/` is a *non-http* base that
  the verbatim helper **accepts** (`fileMediaUrl('dsh-app://app/','/a/b.pdf')` →
  `dsh-app://app/api/file?path=…`), so a test written from "undefined for … a
  non-http base" with that base fails.
- Required fix: state the UNC example's input in one notation (e.g. "the JS literal
  `'\\\\srv\\share\\x.pdf'`, i.e. the path `\\srv\share\x.pdf`") and replace
  "non-http base" with "a base that is neither `http(s)` nor `dsh-app://app/`
  (e.g. `ftp://x/`)".
- Evidence: `node` probes above (`absolutePathFor` on the literal cell text:
  4 backslashes → `////srv//share//x.pdf`; `fileMediaUrl` with `ftp://x/` →
  undefined, with `dsh-app://app/` → URL).

### F-2-07 — NIT — two `MUST`/`MUST NOT` statements sit outside `R-*`, against the spec's own normative-language rule

- Location: `spec.md:1137` (§4.3 O-3 "The **literal `/api/` MUST NOT appear in
  `client.js`"), `spec.md:1193` (§5 F-03.5 "…MUST NOT reach this flow") vs the
  preamble rule at `spec.md:25-30` ("`MUST` / `MUST NOT` / `SHOULD` appear only
  inside traced requirements `R-*`").
- Issue: both statements are legitimate design consequences of R-019/R-017/R-022,
  but they are phrased as requirements in non-requirement sections, which the
  preamble forbids; a reader cannot tell whether they are normative and untraced.
- Required fix: lower-case them and cite the owning `R-*` (as the surrounding text
  already does), or move the normative content into the existing requirement.
- Evidence: `grep -n MUST` outside `spec.md:349-657` yields exactly the preamble
  rule, `:1137` and `:1193`.

## Coverage packet

- INT-004 (statement): R-017 (row control), R-018 (preview-header control),
  R-019 (media URL + basename), R-020 (absolute-path resolution), R-024
  (PDF-as-generic). Constraints: R-001, R-007, R-021, R-022, R-023.
- DEC-011 → R-001, R-010. DEC-012 → R-001, R-013, R-018, R-019, R-020, R-021,
  R-023, R-024. DEC-013 → R-001, R-007, R-010, R-017, R-018, R-019, R-020, R-022,
  R-024. DEC-006 amended → R-006, R-007, R-015, R-017, R-022. INS-002 → process
  only (§2.1 derives nothing; verified against `state.yaml:250-256`).
- No requirement is sourced only from RES/ASM/OBS; the trace-honesty paragraph
  (`spec.md:328-348`) discloses the design-constraint splits (RES-004/005/007/009/
  010/011/014) and never claims them as human text.
- INT-001 preserved: v5→v6 diff shows **no** change to R-002…R-006, R-008, R-009,
  R-011, R-012, R-014, R-015, R-016; only the four disclosed amendments (R-001,
  R-007, R-010, R-013). 33→41 test rows, **no test removed or weakened**; every
  changed row (T-I-01/05/10, T-S-02…T-S-06, T-U-09/11/12/13/16) gains INT-004
  precision or is the disclosed T-U-13 call-site fix. `.hai` is not edited.

## Shipped-contract spot-checks (independent)

All paths under `…/lib/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/`.

| Claim | Result |
| --- | --- |
| `GET/HEAD /api/file`, `methods: ["GET","HEAD"]`, mount `:2870`, `maxBytes` from `imageLimits.maxImageBytes` | Verified (`dsh-api-session-controller/lib/index.js:2395-2398`, `:2870`) |
| `isAbsolute`/NUL/missing `path` → 400; `BASE_HEADERS` `private, no-store` + `nosniff` + CSP sandbox; no `Content-Disposition`; `Content-Type` from `mime.lookup`; `Content-Length` | Verified (`:2`, `:2339-2343`, `:2351`, `:2354-2357`) |
| Cap default 20971520; HEAD 413 above cap; `FS_TOO_LARGE` in `dsh-fs-local:389` | Verified (`dsh-attachment-local/lib/index.js` `DEFAULT_MAX_IMAGE_BYTES`, schema `.default(...)`, fallback `20971520`; `dsh-fs-local/lib/index.js:389`) |
| `FsError` map 404/403/403/403/413/499 | Verified (`:2374-2386`) |
| `fileMediaUrl` verbatim semantics (http(s) or `dsh-app://app/`, absolute, not UNC, no control chars; `new URL('api/file?path='+encodeURIComponent(path), base)`) | Verified (`dsh-util-workspace-path/lib/index.js:195-198`) and probed in Node |
| `sidebar.right.tab.document.actions` list/session, owner `{absolutePath}`, declared `:6828-6846`, ordinary header `:953`, unsupported `:786-798`, loading branch no header `:821-829`, `absolutePath` `:598`/`:641-643`, type `contract.d.ts:66-74` | Verified |
| PDF not in `UNVIEWABLE_BINARY_EXTENSIONS` (`:370`…), `PDF_BODY_ID` `:4964`, `data-pdf-preview` `dsh-client.pdf.js:32491` | Verified |
| open-in-app precedent `:866-871` + its `dsh.client.inject` naming document-preview | Verified |
| Slot options: `KindOptions` `:560`, list arm `:564-569`; `BaseOptions` `:597-613`, `locale` `:610`; `register()` overloads `:789`/`:802`; `slots.inject` sync/after-commit, fiber disposer (`registry.d.ts:100-111`) | Verified |
| `dsh.client.inject` semantics ("row factories that must arrive before this row materializes") `manifest.d.ts:41-49`; all five pinned names are shipped web client rows with `exports["./client"]` | Verified |
| Page transport defaults to `globalThis.fetch` (`dsh-client-connection/lib/client.js:1210`); `__DSH_TRANSPORT__` only at `:1486` | Verified |
| `prepareProfile` rewrites `<profile>/cordis.yml` with `PROFILE_ROOT_CONFIG` (`dsh/lib/profile-boot-BZ2ZjNWi.js:189`, constant at `:121`, filename `:127`) | Verified |
| `--from-default-profile` and `dsh plugin --profile <name> <pnpm-args>` exist | Verified (`dsh/lib/bin.js:62`, `:105`) |
| Live profile (read-only): five managed files present; `cordis.yml` = `c300dcf2…` (223 bytes); `@local/dsh-files-tab` → `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab`; `dsh.profile.bundles` contains it; `dependencies["@local/dsh-files-tab"] = "link:<source_root>"`; no `workspaces` field | Verified |

## Fixture re-verification

- Seven fixture logs (sha256 + bytes) all match §10.2 exactly; re-derived folds
  match the pinned row sets and coordinates: FIX-1 `689/1`; FIX-2 `902/0` then
  `863/0`; FIX-3a `323/1` then `323/0`; FIX-3b the seven pinned rows
  (896/0, 862/0, 794/0, 696/1, 360/0, 321/1, 321/0) from 9 presented events / 12
  entries / 7 paths; FIX-3c `136/0`; FIX-4 none; FIX-5 `418/1` then `418/0`.
- FIX-5: 427 decoded lines, header `type: session`, `version 4`, `cwd
  /home/rohan/1_Projects`, `isSeeded: false`, `delegationDepth: 0`, 10 turns, last
  `seq` 425, exactly one `deliverables/presented` at seq 418; mtime 2026-11-03
  14:50, so the live-session disclosure (ASM-012) is accurate.
- PDFs: `f7a588ad…` 70995 bytes and `b24601db…` 523999 bytes; `file` reports
  `PDF document, version 1.7`; both far under the cap.
- FIX-1 markdown `9901f993…` 110268 bytes present; FIX-5 preview PNGs 734735 /
  384548 bytes present; the two FIX-1 transcript PNGs absent (expected, F-1-06).
- The five `/tmp` referenced files are **absent** (blocker F-2-01).
- Sparse `oversize.pdf` creation is executable (`truncate -s 20971521` → size
  20971521 > 20971520; sparse, 0 blocks).
- Pinned `workspace.json`: `unit {name:'workspace',version:2}`; `global` valid
  against the shipped `workspaceDomainState`; 3/3 records valid against
  `workspaceRecord`; `workspaceIds` coherent; `defaultWorkspaceId` present; **6**
  listed sessions.

## Executability probes

```bash
# syntax + baseline unit suite
node --check client.js; echo $?              # 0
node --check index.js; echo $?               # 0
node --test --test-reporter=tap "tests/**/*.test.mjs" > /tmp/base-unit-r2.txt; echo $?
# EXIT=0; 16 top-level ok; "# pass 16 / # fail 0 / # cancelled 0 / # skipped 0 / # todo 0"

# every fenced bash block
python3 … # extract 13 ```bash fences -> /tmp/specblock-r2/00..12.sh
for f in /tmp/specblock-r2/*.sh; do bash -n "$f"; done     # 13/13 exit 0
# §12.1 copies: preamble unit_tap_ok/finalize + all 11 gate blocks byte-identical to the §12.1 block
# ordered list: preamble → G-0 → G-1 → G-2 → G-3 → G-4 → G-5 → G-7 → G-8 → G-9 → G-6 → G-10

# unit-gate criteria (extracted from the preamble, not sourced — no run dir created)
unit_tap_ok /tmp/base-unit-r2.txt            # 1  "# pass is not >= 20 (got '16')"
unit_tap_ok /tmp/g0-pass.log                 # 0   (G-0's 20-ID fixture, "# pass 20")
unit_tap_ok /tmp/g0-skip.log                 # 1   "missing '# skipped 0'"

# G-1's new inject assertion against the current 4-entry manifest (expected pre-build)
node -e '<G-1 inject check>' ; echo $?       # 1  BAD ['not exactly the pinned five…','document-preview row is not named exactly once']
#   -> fails on the real manifest, not vacuously

# G-9 checker on a mapping rebuilt independently from §10.6
node -e "$(cat /tmp/g9check-r2.js)" /tmp/traceability-r2.json spec.md
# traceability mapping OK: 24 requirements; every listed test id exists in the spec test plan   (EXIT=0)
# negative control (drop T-U-18 from R-019) -> EXIT=1 "R-019 must list … T-U-18"
# spec exposes 41 table-defined test ids: T-I-01…15, T-S-01…06, T-U-01…05, 07…21

# §4.2 rules transcribed verbatim and run over every listed case -> matches the table
# G-7 drift logic simulated on /tmp/g7sim: clean pass, mtime-only pass, tamper FAIL with exact file
# truncate -s 20971521 -> 20971521 bytes, over cap
```

Delivered-harness facts used above: `loadRegisteredFace` really asserts one
registration (`tests/helpers/harness.mjs:111-121`), the stub `ctx` records both
slot injections and registrations (`:55-100`), the React stub matches §10.1
(`tests/helpers/react-stub.mjs`), the document stub has no `baseURI` yet (the spec
says the build adds it), and `ui-checks.mjs` already records every request to
`network.json` and classifies expected failures.

## Notes

1. Fix F-2-01 first: it is a fixture-truthfulness/feasibility edit (five table
   rows + "eight"→"three" in three places + one Appendix A sentence), not a design
   change, and the download oracles (FIX-1 markdown, FIX-5 PDFs) are intact.
2. The round-1 BLOCKERs are genuinely resolved: no "zero calls" claim survives, the
   probe assertion is satisfiable, T-I-15b exists, and the trailing-separator
   policy is coherent for every listed case (I executed the formulas).
3. The §4.2 policy's two `unresolved` rows are exactly the unknown-`cwd` and UNC
   rows; `docs/` is `ready` with name `docs` in the rule, the table, T-U-18 and
   UC-14 alike.
4. G-7's live-profile logic is sound and non-vacuous; the `sha256sum -c` line on
   the fresh re-take is a self-check, the real assertion is the 7a→7g diff (which
   correctly names files). `ls -la` is evidence only.
5. G-1's inject assertion is the strongest new gate check and fails correctly on
   the pre-build manifest; it is not vacuous.
6. I did not run any `dsh` command, no server, no installer, no Playwright, and no
   gate sequence; the live profile and `~/.dsh/sessions` were only read.
7. I wrote only this evidence file outside `/tmp`. An accidental run directory
   created by extracting the preamble into a subshell was removed immediately
   (`logs/hai-build-loop/INT-004-download/20261103T212316Z/`); the tree now
   contains only the pre-existing evidence plus this file.
8. No commit, push, install, or escalation was performed.

SPEC_REVIEW_RESULT
verdict: SPEC_BLOCKER
spec_sha256_before: 6a0b7889d0190b9f4b73052ecec2e345e9e1606e97cabc3bd9d62d91ef10f08e
spec_sha256_after: 6a0b7889d0190b9f4b73052ecec2e345e9e1606e97cabc3bd9d62d91ef10f08e
spec_lines: 3723
state_sha256_before: a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969
state_sha256_after: a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969
round1_dispositions:
  F-1-01: fixed — probe records every fetch/XHR call and asserts no `/api/file` call; T-I-15a restated as no `api/file` request for a presented file before its activation with chat-image traffic attributed by decoded path; T-I-15b exists in §10.4; T-I-10/SD-16 "zero calls" removed; assertion satisfiable (img loads are not fetch/XHR).
  F-1-02: fixed — §4.2 rule 1 is the single trailing-separator policy; executed formulas give `docs/`→`/a/b/docs` ready name `docs`, `docs\`→same, `/a/b/docs/`→`/a/b/docs`, `''`/`'/'`/`'./'`/`'///'`→undefined, UNC→`//srv/share/x.pdf` unresolved, `cwd==='/'`→`/p`; table has exactly two unresolved rows; T-U-18 and UC-14 agree (NITs F-2-02/F-2-06 only).
  F-1-03: fixed — T-U-13 (spec.md:2319) passes the required deterministic third `downloadOf`; T-U-16 likewise; no two-arg `rowModels` call remains.
  F-1-04: fixed — "six listed fixture sessions" (spec.md:2296-2299); pinned workspace.json lists 1+4+1 = 6 (zod-validated via the shipped schemas).
  F-1-05: fixed — G-1 asserts the exact five-row `dsh.client.inject` in order, document-preview once, `immediately === true`, no `dsh.client.external`; exits 1 on the current 4-entry manifest (not vacuous); §10.5 attributes T-S-02 there; all five are shipped web client rows (open-in-app precedent).
  F-1-06: fixed — G-5/§10.2 tolerate only the two named FIX-1 image 404s (`/home/rohan/1_Projects/dsh_ios_app/providers-{models-page,custom-form}.png`), both really absent and really referenced by FIX-1; path-scoped, cannot mask plugin traffic (NIT F-2-04 on the "assistant messages" attribution).
  F-1-07: fixed — UC-14 is unit-level only, T-U-19 asserts the DOM-free `unresolved→ready` re-model, SD-15/§10.6/Appendix B.10 disclose the residual; no UI claim left unowned.
  F-1-08: fixed — `ASM-006@hai`…`ASM-008@hai` used in all three delta summaries (spec.md:104, :262-275/:287, :3450); bare ids only in the convention text and the spec-local table.
  F-1-09: fixed — R-017/§6.6/§6.7 define `Download <basename>` for both forms; T-U-19 and T-U-20 assert the unresolved control's identical aria-label; SD-12 agrees.
  note-7: fixed — G-7 asserts exactly the five managed-file hashes (7a baseline diffed against a 7g re-take), the normalized `@local` listing and the source pin; drift fails with exact file names; `ls -la` evidence only; simulated pass/tamper behavior matches.
  note-8: fixed — §3.3 item 16 cites real 0.2.0-rc.2 locations (KindOptions :560, list arm :564-569, BaseOptions :597-613 with locale :610, the two register() overloads :789/:802); no nonexistent type name.
findings:
  - id: F-2-01
    severity: BLOCKER
    location: spec.md:2159-2163 (§10.2 referenced-file table), spec.md:2363 (T-I-01 "eight" files), spec.md:2700-2702 (G-4 "eight" hashes), spec.md:3543 (Appendix A existence claim), spec.md:3667-3671 (Appendix B.3); delivered harness integration/provision-fixture.mjs:235-257 and :704; integration/lib/manifest.mjs:114-146
    issue: Five pinned `/tmp` referenced files (`term_evidence.png`, `slack_preview.png`, `lw/ef-bakeoff-waterfall.html`, `lw/shiv_sheet.xlsx`, `lw/two-sink-decomposition.md`) no longer exist on this host (machine booted 2026-11-01T10:16:40; last verified 2026-10-22 during the INT-001 M3 run per devlogs.md). The delivered provisioner fails fatally on a missing path (`referenced fixture file is missing: … (ASM-007)`) before any check, so the run aborts at T-I-01/G-4; Appendix A's "every referenced declared file exists with the recorded hash" is false and B.3's substitution mitigation has no in-spec alternative.
    required_fix: Remove the five `/tmp` paths from the mandatory referenced-file set (record them as transcript-referenced/expected-absent; they are row-list-only fixtures, never downloaded), keep the FIX-1 markdown and two FIX-5 PDFs as the oracles, then change T-I-01 and G-4 from "eight" referenced files to the new count (three) and correct Appendix A and Appendix B.3. No requirement, fixture id, row expectation or download oracle changes.
    evidence: `ls -l /tmp/term_evidence.png /tmp/slack_preview.png /tmp/lw` → three "No such file or directory"; `uptime -s` → 2026-11-01 10:16:40; `find /home/rohan -maxdepth 4 -name shiv_sheet.xlsx -o -name term_evidence.png -o -name two-sink-decomposition.md` → no output; provisioner `verifyReferencedFiles` fail() at :238, called unconditionally at :704; FIX-1 markdown 9901f993…/110268 and both FIX-5 PDFs f7a588ad…/70995, b24601db…/523999 still match.
  - id: F-2-02
    severity: NIT
    location: spec.md:597 (R-020 list) vs spec.md:1022-1027 (§4.2 rule 1)
    issue: R-020's inline enumeration strips trailing separators only from `cwd` and omits the declared-path trailing-separator strip that §4.2 calls "the one normative trailing-separator policy"; a literal implementation of R-020 resolves `docs/` to `/a/b/docs/`, contradicting T-U-18's pinned `/a/b/docs` (same ready/`docs` outcome).
    required_fix: Add "and strip trailing separators from the declared path" to R-020's list, keeping §4.2 as the single normative statement.
    evidence: executed §4.2 rules (`docs/` → `/a/b/docs`); R-020 text at spec.md:593-599; T-U-18 at spec.md:2328.
  - id: F-2-03
    severity: NIT
    location: spec.md:2725-2731 (G-5 pass) vs integration/ui-checks.mjs:176-197
    issue: G-5 states "the only tolerated failures are the two expected shipped transcript-image 404s", but the delivered harness already tolerates three further shipped failures (`/open-in-app/icon/cursor`, `/api/changes.summary`, `/favicon.ico`); removing them to satisfy the sentence would make the gate fail on the real page.
    required_fix: Scope the sentence to INT-004's new tolerance ("the only new tolerated failures…") or list all five tolerated classes in G-5/§10.1.
    evidence: ui-checks.mjs EXPECTED_FAILURES at :176-197, unexpectedFailures at :663-677, assertion at :723-725.
  - id: F-2-04
    severity: NIT
    location: spec.md:2199-2205
    issue: §10.2 says "FIX-1's assistant messages include `![…](providers-*.png)`", but the refs occur only in tool payloads (bash output seq 273/274, `read` result seq 373/374); a provisioner scanning assistant prose would record none while §10.2 says it records them. The decoded paths and absence are correct.
    required_fix: Say "tool-call/result payloads" (or "rendered markdown wherever it appears").
    evidence: zstdcat FIX-1 → 700 lines; exactly four events contain either name, all `tool/*`; both absolute paths absent.
  - id: F-2-05
    severity: NIT
    location: spec.md:2117
    issue: The FIX-5 "Turns / events" cell "10 / 427" uses the decoded line count; the event count is 426 (last seq 425), unlike every other row of the column (lines−1).
    required_fix: "10 / 426".
    evidence: zstdcat … | wc -l = 427; header + events ending at seq 425; 10 turn/start; Appendix A itself says "427 decoded lines".
  - id: F-2-06
    severity: NIT
    location: spec.md:1059 (§4.2 UNC row) and spec.md:2328 (T-U-18 "non-http base")
    issue: The UNC cell is doubled (JS-source spelling) while the neighbouring `docs\x.pdf` cell is literal; read literally it normalises to `////srv//share//x.pdf`, not the pinned `//srv/share/x.pdf` (state unresolved either way). And `dsh-app://app/` is a non-http base the verbatim helper accepts, so "undefined for a non-http base" can be written to fail.
    required_fix: Use one notation for the UNC input and replace "non-http base" with "a base that is neither http(s) nor `dsh-app://app/` (e.g. `ftp://x/`)".
    evidence: node probes — absolutePathFor on the literal cell text (4 backslashes) → `////srv//share//x.pdf`; fileMediaUrl('ftp://x/','/a/b.pdf') → undefined; fileMediaUrl('dsh-app://app/','/a/b.pdf') → `dsh-app://app/api/file?path=%2Fa%2Fb.pdf`.
  - id: F-2-07
    severity: NIT
    location: spec.md:1137 (§4.3 O-3), spec.md:1193 (§5 F-03.5) vs spec.md:25-30 (preamble normative-language rule)
    issue: Two MUST/MUST NOT statements appear outside traced `R-*`, against the spec's own rule that normative language appears only inside requirements; both are design consequences of R-019/R-017/R-022.
    required_fix: Lower-case them and cite the owning R-* (or fold the normative content into the requirement).
    evidence: `grep -n MUST` outside spec.md:349-657 returns exactly the preamble rule, :1137 and :1193.
checks_executed: [worktree.py verify before+after (exit 0, source_changes []); validate-state.ts (exit 0, exact counts); sha256sum+wc spec/state before+after (identical); git status (only spec.md, .hai/state.yaml, untracked logs; .hai excluding state.yaml empty); node --check client.js (0) and index.js (0); baseline node --test (0, 16/16); extracted 13 bash fences and bash -n each (13/13 exit 0); §12.1 embedded-block byte comparison (preamble + 11 gates identical); unit_tap_ok on base/complete/skipped logs (1/0/1); G-0's 20-ID fixture generated and run (pass 20); G-1 inject-list node check on base manifest (exit 1, expected); G-9 checker on independently rebuilt §10.6 mapping (0) and negative control (1); test-id inventory (41); §4.2 rules executed over every listed case; fileMediaUrl probes (encodeURIComponent, relative/UNC/control/ftp/dsh-app); pinned workspace.json zod validation (global valid, 3/3 records, 6 sessions); seven fixture-log hash/size checks and independent fold re-derivation (FIX-1…FIX-5); referenced-file checks (FIX-1 md + FIX-5 PDFs match, five /tmp paths absent); FIX-1 transcript image-reference scan; sparse 20971521-byte file creation; G-7 drift-logic simulation (clean pass / mtime pass / tamper fail with exact file); shipped-source spot checks (api/file route+headers+cap+FsError map, fileMediaUrl, document.actions declaration/branches/PDF body, open-in-app precedent, slots types line numbers, manifest inject semantics, five client rows, prepareProfile rewrite, globalThis.fetch transport, CLI flags); live-profile read-only reads (5 hashes, @local link → source root, bundles/deps); delivered harness inspection (loadRegisteredFace, ctx stub, React/document stubs, ui-checks EXPECTED_FAILURES, provisioner verifyReferencedFiles)]
checks_not_run: [ordered G-0…G-10 gate run, fixture provisioning, isolated server boot, Playwright UI/download/route 404/413 runtime probes, installer round-trip (pre-build contract; would create state); any `dsh` invocation (none run — live DSH_HOME never used); live 3080 page (auth gate ASM-006); full fixture staging into an isolated home (write); browser download behavior (ASM-013)]
notes: 1) F-2-01 is the only blocker and it is a fixture-truthfulness edit, not a design change; the download oracles are intact. 2) Both round-1 BLOCKERs are genuinely fixed and the trailing-separator policy is coherent under execution. 3) G-1's inject assertion and G-7's drift logic are non-vacuous (both demonstrated by failing/tampering probes). 4) The six NITs are wording/counting issues; none changes an assertion outcome by itself. 5) I ran no `dsh`, no server, no installer, no Playwright; live profile and `~/.dsh/sessions` were read-only. 6) Only this evidence file was written outside /tmp; an accidental preamble-created run dir was removed. 7) No commit/push/install/escalation. 8) No invented approval: amended DEC-006 + H6/H7 + ASM-008@hai cover both surfaces; 20 MiB cap is the disclosed ASM-006@hai residual.
