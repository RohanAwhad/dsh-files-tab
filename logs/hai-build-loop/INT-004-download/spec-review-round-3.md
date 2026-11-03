# SPEC_REVIEWER — round 3 (final gate; INT-004, spec v6 revised)

- Date: 2026-11-03 (America/New_York); review window 16:39–16:47 local (UTC-5).
- Workspace (verified before **and** after; identical):
  - source_root `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab` (read-only, never edited)
  - worktree_root `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download`
  - branch `hai/INT-004-download`; `git rev-parse HEAD` =
    `7aec6aebaeebbf8c84b0b44cc63cc2175647c8bb` = base_commit
- Human session (this run): `session-82ba3226-40de-490f-907b-ad28fd4ed013`.
  Checkpoint capture provenance retained: `session-c3686f91-6504-40c4-8b96-e8acdea0448b`,
  captured_through `tool-result:session-c3686f91-6504-40c4-8b96-e8acdea0448b:seq-567`
  (matches `.hai/state.yaml:8-9` and the spec header rows).
- Fresh and independent: I re-derived every round-1/round-2 disposition from files and
  executed the probes below; the writer packets were read as context only.
- **Verdict: PASS** — 0 BLOCKER, 4 NIT. No human-authority conflict: the amended
  `DEC-006`, `DEC-013`/`H7` and `ASM-008@hai` cover both surfaces and the anchor
  mechanism; the 20 MiB cap is the disclosed `ASM-006@hai` residual. No
  `HUMAN_ESCALATION` is warranted and none was invented.

## Artifacts under review (hashed before and after; both unchanged)

| Artifact | sha256 before | sha256 after | Lines |
| --- | --- | --- | --- |
| `spec.md` (v6 revised, unaccepted) | `b3f4d1129386205ffc490971b243ad85dc5174a329c68f502606570b0f98d467` | identical | 3792 |
| `.hai/state.yaml` | `a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969` | identical | 560 |

Both match the values this round was handed. Prior reviewed content: `55fd932a…`/3557
(round 1), `6a0b7889…`/3723 (round 2) — read from the authoritative
`spec-review-round-1.md` / `-round-2.md` (`7d77bb55…`, `f82c4d21…`), not from the
writer packets.

```bash
$ python3 …/worktree.py verify --worktree-root …/.hai-worktrees/INT-004-download
# EXIT=0; "source_changes": []; branch hai/INT-004-download; base 7aec6aeb…

$ git status --porcelain
 M .hai/state.yaml
 M spec.md
?? logs/hai-build-loop/INT-004-download/
$ git status --porcelain -- .hai ':(exclude).hai/state.yaml'
# (empty: no .hai tooling touched)

$ sha256sum spec.md .hai/state.yaml   # b3f4d112…  a1b0f0c2…   (before and after)
$ wc -l spec.md .hai/state.yaml       # 3792  560
$ ls -l --time-style=full-iso spec.md .hai/state.yaml
# state.yaml 2026-11-03 15:21:21  spec.md 2026-11-03 16:38:49   (writer touched only spec.md)
```

```
valid: 4 intents, 13 decisions, 2 instructions, 15 research, 8 assumptions, 6 observations, 0 unapproved actions, 10 evidence, 0 open questions
EXIT=0
```

Matches the spec header row (`spec.md:17`), G-3's exact grep string
(`spec.md:2727`), T-S-04 and Appendix A verbatim.

## Round-2 finding dispositions (re-derived, fix verified — not the claim)

| Finding | Disposition | Evidence (re-run this round) |
| --- | --- | --- |
| F-2-01 (BLOCKER) | **fixed** | §10.2 now splits the sets: three-file **mandatory** table (`spec.md:2165-2173`, md `9901f993…`/110268 + PDFs `f7a588ad…`/70995, `b24601db…`/523999) and a five-row **transcript-referenced, expected absent** table (`:2175-2185`); harness contract at `:2201-2218` (`REFERENCED_FILES` exactly three; new `TRANSCRIPT_REFERENCED_FILES`; `provision-fixture.mjs` keeps `verifyReferencedFiles()` loud on the mandatory set only and records `transcriptReferencedFiles` `{path,exists,sha256,bytes,matchesPin}` "without failing on any of its outcomes"); counts updated in T-I-01 (`:2405` "seven logs"/"three mandatory"/five recorded), G-4 (`:2744-2754`), ASM-007 (`:1669`), Appendix A (`:3598-3608`), Appendix B.3 (`:3731-3740`), §10.2 prose (`:2187-2199`, `:2252-2262`). Premise re-derived independently: all three mandatory files hash+size match; all five `/tmp` paths ABSENT (`uptime -s` → 2026-11-01 10:16:40). No requirement, fixture id, expected row or oracle changed: the five paths still appear in the FIX-2/FIX-3 oracles exactly as pinned (`:2129-2134`, verified against real folds), and the delivered `REFERENCED_FILES` (`integration/lib/manifest.mjs:114-146`) still holds the same five path/sha/byte triples — the edit is a move, not a re-pin. No gate can fail on an absent transcript path and none passes vacuously if one reappears (nothing asserts `exists === false`; `matchesPin` is recorded only). |
| F-2-02 | **fixed** | R-020 (`spec.md:593-607`) now reads "strip trailing separators from **the declared path** and from `cwd` (that trailing-separator strip is stated normatively only in §4.2 rule 1)"; §4.2 rule 1 (`:1022-1027`) remains the single normative statement. No duplicate normative statement survives: §3.3 item 14 (`:834-838`) and SD-14 (`:1694`) both *defer* to §4.2; §4.3 O-2 is the different (address) helper. Executed: `docs/` → `/a/b/docs`, `ready`, name `docs`. |
| F-2-03 | **fixed** | G-5 (`spec.md:2773-2794`) states "INT-004 adds exactly **one** new tolerated class (two decoded paths) to the harness's already-delivered ones", then names the complete set: three shipped `EXPECTED_FAILURES` (`/open-in-app/icon/cursor`, `/api/changes.summary`, `/favicon.ico`) + the two aborted classes (`/plugins/events`; `ERR_ABORTED|NS_BINDING_ABORTED`) + the two INT-004 paths, "Those five classes plus the two INT-004 paths are the complete tolerated set, and every other failed request is a gate failure". Matches the delivered harness exactly (`integration/ui-checks.mjs:179-197` `EXPECTED_FAILURES`, `:663-677` `unexpectedFailures`); §10.1 (`:2042-2046`) and §10.2 (`:2257-2262`) scope the same way. |
| F-2-04 | **fixed** | §10.2 (`spec.md:2236-2241`) now says "in **tool-call/result payloads** … not in assistant prose". Decoded FIX-1: exactly four `![…](providers-*.png)` refs, all at `tool/ptc-dispatch` seq 373 and `tool/result` seq 374 (2 each); seq 273/274 are a bash directory listing of the same names — all tool payloads, zero assistant messages. Decoded paths + absence correct. (Wording NIT F-3-01 below; no assertion changes.) |
| F-2-05 | **fixed** | §10.2 FIX-5 row is `10 / 426` (`spec.md:2122`); FIX-5 decodes to 427 lines / **426 events** / last seq 425 / 10 `turn/start`; Appendix A (`:3659`) keeps "427 decoded lines". No other "427" event-count claim (`grep -n 427` → only the §10.2 hash substring, Appendix A line, and one transcript hash). |
| F-2-06 | **fixed** | §4.2 UNC row is now one literal notation — `` `\\srv\share\x.pdf` `` "(UNC; literal declared string, same notation as the row above)" (`spec.md:1060`) — and T-U-18 (`:2370`) says "`undefined` for … a base that is neither `http(s)` nor `dsh-app://app/` (e.g. `ftp://x/`; the verbatim helper accepts `dsh-app://app/`)". Executed the pinned formulas: literal UNC → `//srv/share/x.pdf`, `unresolved`; `fileMediaUrl('ftp://x/',…)` → undefined; `fileMediaUrl('dsh-app://app/',…)` → URL. R-020's `` `\\server\share` `` (`:604`) and rule 3's `` `\\host\share` `` (`:1031`) use the same literal spelling. |
| F-2-07 | **fixed** | `grep -n 'MUST\|SHOULD' spec.md` outside `:349-657` returns **only** the preamble rule at `:25`. Both former offenders are lower-case and cite the owning requirement: §4.3 O-3 "must not appear in `client.js` … (R-019)" (`:1138`), §5 F-03.5 "must not reach this flow (R-017, R-022; F-08)" (`:1194-1195`). |

## Findings

### F-3-01 — NIT — §10.2's seq parenthetical overstates where the FIX-1 markdown image refs live

- Location: `spec.md:2236-2241`.
- Issue: the sentence attributes the two `![…](providers-*.png)` constructs to "seq
  273/274 (bash output) and seq 373/374 (a read result)". The markdown refs occur only at
  seq 373/374; 273/274 are a bash directory listing that names the two files without
  image syntax. The fix's substance ("tool-call/result payloads, not assistant prose")
  is correct, the decoded paths and their absence are correct, and "FIX-1's four
  references" is consistent with the 373/374-only reading, so no assertion or gate
  outcome changes.
- Suggested (non-blocking): say "273/274 name the two files in bash output; the markdown
  refs are at 373/374".

### F-3-02 — NIT — G-4's pass prose abbreviates the required `transcriptReferencedFiles` shape

- Location: `spec.md:2745-2748` vs `spec.md:2214-2218`.
- Issue: §10.2 requires `transcriptReferencedFiles` entries as
  `{path, exists, sha256, bytes, matchesPin}`; G-4's acceptance prose repeats
  "(exists, plus sha256/bytes when present …)" and omits `matchesPin`. "recorded
  verbatim" is the binding phrase and no gate parses the key, so this cannot change a
  verdict — but a reviewer reading only G-4's pass list would not require `matchesPin`.
- Suggested (non-blocking): add `matchesPin` to G-4's parenthetical.

### F-3-03 — NIT — Appendix B.8(d) mis-states the Windows-spelled path outcome

- Location: `spec.md:3758-3762`.
- Issue: "Windows-spelled and UNC paths are carried by the copied URL helper exactly as
  the shipped code does, but this POSIX Host rejects a non-POSIX absolute `path` with
  `400` and `fileMediaUrl` itself declines UNC, so such declared paths render the inert
  control on this platform." Executed: `fileMediaUrl` **accepts** Windows drive
  spellings (`isWindowsStylePath` = `/^[A-Za-z]:[/\\]/` or a leading `\\`), so a
  `C:/…` path renders `ready` and the Host answers `400` — exactly what R-023(d)
  discloses. Only UNC renders inert. The normative set (R-020, R-023(d), T-U-18's
  "Windows drive path → unchanged") is correct; the non-normative appendix conflates the
  two cases.

### F-3-04 — NIT — revision history records the round-1 fixes to the unreleased v6 but not the round-2 revision

- Location: `spec.md:131-147` (and `:2392-2398` for the test-plan note).
- Issue: the "**Within the unreleased `v6`** (round-1 review fixes …)" paragraph is
  accurate but has no companion entry for the round-2 revision whose edits are present
  in the text (referenced-file split, R-020 wording, G-5 tolerances, FIX-1 attribution,
  `10 / 426`, UNC notation, MUST removal). Nothing false is claimed and no gate depends
  on it, but the spec's own convention of recording in-flight revisions is followed for
  only one of the two.

## Premise re-derivation (independent of the writer)

```bash
# seven fixture logs (sha256 / bytes) all equal §10.2 (`spec.md:2116-2122`)
1887bf15…  963736  session-f027af7b…   (FIX-1)
cfcbde61… 2254590  session-d1225ddc…   (FIX-2)
0981f54f…  437614  session-157218c4…   (FIX-3a)
725fdf12… 1405612  session-b072e824…   (FIX-3b)
472b9bc1…  216281  37f5a024…           (FIX-3c)
cac31e5e…   49574  session-89eaa811…   (FIX-4)
11f177c2…  410178  session-dccf40c9…   (FIX-5)

# mandatory three referenced files
9901f993…  110268  …/dsh_ios_app/docs/research/RESEARCH_deepseek_harness.md
f7a588ad…   70995  …/w8_forms/W-8BEN_RohanAwhad.pdf          (PDF 1.7)
b24601db…  523999  …/w8_forms/Reasonable-Explanation-Checklist_RohanAwhad.pdf (PDF 1.7)

# transcript-referenced five — ABSENT (no such file or directory), uptime -s = 2026-11-01 10:16:40
/tmp/term_evidence.png  /tmp/slack_preview.png  /tmp/lw/ef-bakeoff-waterfall.html
/tmp/lw/shiv_sheet.xlsx  /tmp/lw/two-sink-decomposition.md
```

Fold re-derivation from the real logs (my own fold script, DEC-004 rules) reproduces every
pinned oracle, including the event counts:

| Fixture | events / turns (mine) | rows (mine) | §10.2 oracle |
| --- | --- | --- | --- |
| FIX-1 | 699 / 1 | `docs/research/RESEARCH_deepseek_harness.md` (689,1) | identical |
| FIX-2 | 1519 / 26 | `/tmp/term_evidence.png` (902,0); `/tmp/slack_preview.png` (863,0) | identical |
| FIX-3a | 330 / 2 | `/tmp/lw/shiv_sheet.xlsx` (323,1); `/tmp/lw/ef-bakeoff-waterfall.html` (323,0) | identical |
| FIX-3b | 1123 / 23 | 7 rows: (896,0)(862,0)(794,0)(696,1)(360,0)(321,1)(321,0) | identical |
| FIX-3c | 143 / 1 | `/tmp/lw/two-sink-decomposition.md` (136,0) | identical |
| FIX-4 | 49 / 1 | none | identical |
| FIX-5 | 426 / 10 | Checklist (418,1); W-8BEN (418,0) | identical |

- FIX-5 header/`cwd`/`isSeeded:false`/`delegationDepth:0`, mtime 2026-11-03 14:50:15,
  one `deliverables/presented` at seq 418 — matches §10.2, `ASM-012` and Appendix A.
- FIX-5's preview PNGs exist at 734735 / 384548 bytes (`w8_forms/preview/`); its message
  refs are assistant `message` events (399/404/422) — §10.2's "FIX-5's messages include"
  is correct.
- Pinned `workspace.json` block (`spec.md:2286-2331`) parses to unit `{name:'workspace',
  version:2}`, 3 coherent `workspaceIds` + `defaultWorkspaceId`, records with exactly the
  five documented fields, and **six** listed sessions = FIX-1/FIX-2/FIX-3a/FIX-3b/FIX-4/
  FIX-5 with FIX-3c deliberately unlisted (`:2340-2348`).
- `tests/fixtures/scope-events.json` really holds the 9 FIX-3b + 1 FIX-3c presented events
  (12 entries / 7 paths) that T-U-14 folds.
- The alternative PDF session (`session-ca818ebd…`, `--home-rohan-~007E--`, log
  `dec1143f…`) exists, so the §10.2/Appendix A option is not invented.

## Executability probes (what I actually ran)

```bash
node --check client.js   # 0
node --check index.js    # 0
node --test --test-reporter=tap "tests/**/*.test.mjs" > /tmp/base-unit-r3.txt   # EXIT 0
#   "# pass 16 / # fail 0 / # cancelled 0 / # skipped 0 / # todo 0"  (baseline, pre-build)

# every fenced bash block: 13 fences -> /tmp/specblock-r3/00..12.sh
for f in /tmp/specblock-r3/*.sh; do bash -n "$f"; done      # 13/13 exit 0

# §12.1 == the gate blocks, byte-identical, each exactly once, in order
# order: preamble → G-0 → G-1 → G-2 → G-3 → G-4 → G-5 → G-7 → G-8 → G-9 → G-6 → G-10

# G-0 / T-S-06 unit criteria (preamble transcription)
unit_tap_ok /tmp/base-unit-r3.txt          # 1  "# pass is not >= 20 (got '16')"
unit_tap_ok /tmp/g0r3/pass.log             # 0  (20-ID fixture, "# pass 20")
unit_tap_ok /tmp/g0r3/skip.log             # 1  "missing '# skipped 0'"
node --check /tmp/bad-syntax.js            # 1
node --test … /tmp/failing.test.mjs        # 1
bash -c 'set -euo pipefail; false | tee /dev/null'   # 1

# G-1 manifest checks on the CURRENT tree (non-vacuous, expected pre-build failure)
node -e '<G-1 package.json check>'         # 0  "package.json OK"
node -e '<G-1 inject check>'               # 1  BAD ["not exactly the pinned five…",
                                           #         "document-preview row is not named exactly once"]

# G-9 on a mapping rebuilt independently from §10.6 (24 rows) + §2.2 sources
node -e '<G-9 checker>' /tmp/traceability-r3.json spec.md
# "traceability mapping OK: 24 requirements; every listed test id exists in the spec test plan"  EXIT 0
# negatives: drop T-U-18 from R-019 -> 1; 23 rows -> 1; unknown T-U-99 -> 1

# §4.2 rules transcribed verbatim and executed over every listed case
#   docs/ -> /a/b/docs ready docs ; docs\ -> same ; /a/b/docs/ -> /a/b/docs ;
#   '' / '/' / './' / '///' -> undefined ; unknown cwd|'' -> undefined ;
#   UNC (literal \\srv\share\x.pdf) -> //srv/share/x.pdf unresolved ; cwd '/' -> /p ;
#   absolute inside/outside unchanged ; C:/… unchanged ; + the two §4.2 table rows
# fileMediaUrl matrix: full encodeURIComponent (%2Fa%2Fb%20c.pdf), ftp://x/ → undefined,
#   dsh-app://app/ → URL, relative/UNC/control → undefined

# G-7 drift logic simulated on /tmp/g7sim-r3: clean → empty diff (pass);
#   tamper cordis.patch.yml → non-empty diff, FAIL branch prints "-…cordis.patch.yml"
# G-7 residue regexes simulated on a pnpm-shaped tree (+ the block's rmdir): 0 unexpected rows

# minimum-form probes cited by §10.1
node --test --test-reporter=tap "tests/**/nomatch-*.test.mjs"   # EXIT 0 (empty match passes)
node --test --test-reporter=tap tests/                          # fails (module loader throw)
```

## Shipped-contract spot-checks (independent; all under
`…/dsh/node_modules/@deepseek-ai/`)

| Claim (spec) | Result |
| --- | --- |
| `GET`/`HEAD /api/file`, `maxBytes = ctx.attachments.imageLimits.maxImageBytes`, mounted in the plugin list (`§3.3:13`) | Verified (`dsh-api-session-controller/lib/index.js`, `SessionMediaReferences.apply`) |
| 400 for missing/NUL/relative `path` (`node:path.isAbsolute` imported at `:2`); `BASE_HEADERS` `private, no-store` + `nosniff` + CSP `sandbox`; **no** `Content-Disposition`; mime from extension; `Content-Length` | Verified |
| `FsError` map 404/403/403/403/413/499; HEAD 413 above cap; `FS_TOO_LARGE` in `dsh-fs-local:389`; cap default `20*1024*1024` (`dsh-attachment-local:896`, schema `:973`) | Verified |
| `fileMediaUrl` verbatim (http(s) or `dsh-app://app/`, absolute, not `^[/\\]{2}`, no control chars; `new URL('api/file?path='+encodeURIComponent(path), base)`) at `dsh-util-workspace-path:195-198`, copies at chat `:114-118` / documentpreview `:139-143`, baseURI call sites | Verified |
| `sidebar.right.tab.document.actions` `{kind:'list',scope:'session'}`, owner `{absolutePath}`, rendered at the ordinary header and the unsupported-binary header, no header in the `state===void 0||selected===void 0` loading branch, `absolutePath` derivation, PDF not in `UNVIEWABLE_BINARY_EXTENSIONS`, `PDF_BODY_ID` + `extensions:["pdf"]` + `data-pdf-preview` | Verified |
| open-in-app precedent (`ctx.slots.inject` + `register({id:'open-in-app', locale, inject})`) and its `dsh.client.inject` naming `dsh-client-ui-sidebar-documentpreview` | Verified |
| All five pinned `dsh.client.inject` targets are shipped web client rows (`dsh.client.platform="web"`, `exports["./client"]`); `inject` semantics wording in `manifest.d.ts` | Verified |
| `KindOptions` list arm `id/order/label` (no `locale`), `BaseOptions.locale`, `register()` overloads (`inject?: undefined` vs inject-bearing) | Verified |
| Page transport defaults to `globalThis.fetch`; `__DSH_TRANSPORT__` only supplied by a boot shim | Verified |
| `prepareProfile` rewrites `<profile>/cordis.yml` (`:189`, constant `:121`, filename `:127`); `--from-default-profile` and `dsh plugin --profile <name> <pnpm-args>` exist | Verified |
| Live profile (read-only): five managed files present, `cordis.yml` = `c300dcf2…` (223 bytes), `@local/dsh-files-tab` → `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab`, `dsh.profile.bundles` contains it, `dependencies["@local/dsh-files-tab"]="link:<source_root>"`, `workspaces === undefined` | Verified |
| Harness gap statements: `loadRegisteredFace` throws unless exactly one registration; document stub has no `baseURI`; React stub is exactly the six keys; `ui-checks.mjs` hard-codes a two-name workspace ternary; `network.json` redacts only `token=` (so a decoded `path` query is usable); `EXPECTED_FAILURES`/`expectedFailureReason` as quoted | Verified |

## Internal consistency / anti-cheat

- **Requirements.** Extracting `§2.3` from the base commit's spec (v5, `1ba3be3d…`) and
  from the current file: R-002…R-006, R-008, R-009, R-011, R-012, R-014, R-015, R-016 are
  **byte-identical**; exactly R-001, R-007, R-010, R-013 change, each additively (the
  DEC-013 second entry, the download-control sibling/name rules, the fifth inject row,
  and the single `api/file` carve-out plus the beacon/WS/ES/prefetch prohibitions). So no
  INT-001 requirement is silently weakened and the four disclosed amendments are exactly
  the ones the v6 note claims.
- **Tests.** 33 → 41 rows; **no id removed**; the 8 added ids are T-U-18…21 and
  T-I-12…15; every changed row grew and none loses an assertion (T-S-06's only change is
  16 → **20**). Table-defined ids = 41 (15 T-I + 6 T-S + 20 T-U); the planned unit set is
  identical (20 ids) in the preamble, G-0's inline fixture, G-2's prose and §10.3.
- **G-9 / traceability.** 24 rows in R-001…R-024 order pass the gate's own checker; every
  listed id exists in §10; R-015→T-U-13, R-019→T-U-18, R-018→T-I-13 hold. G-8's
  `TRACEABILITY.md` regex (`| R-0NN |`, 24 rows) is satisfiable from §10.6.
- **Gates.** §12.1 contains all 11 gate blocks + the preamble byte-identically, once each,
  in the documented order; the finalizer, `ERR` trap, `unit_tap_ok` and G-0's negative
  controls are intact and non-vacuous (I executed the criteria and G-1's inject check).
- **Allowlists.** G-6/G-10 permit exactly `client.js`, `package.json`, `tests/**`,
  `integration/**`, `spec.md`, `devlogs.md`, `logs/**` plus the authority delta — the same
  set §3.1 names for this milestone (`index.js`, `cordis.patch.yml`, every other shipped
  file and `.hai` stay untouched).
- **Path remap.** `INT-001-files-tab` survives only in the historical v5 note and its
  remap sentence (`:82`, `:128`); `RUN` is absolute under `INT-004-download` (`:2591`).
- **Honesty.** Download coverage is still proven on both surfaces with filename+bytes
  (T-I-12 FIX-1 md, T-I-13 preview header, T-I-14 the two real PDFs incl. relative-path
  resolution); `413`/`404`/`403`/`400`, the missing `Content-Disposition`, the
  browser-dependent visibility of the download GET, the lazy PDF chunk and the
  live-session FIX-5 are disclosed rather than faked (R-023, `ASM-006@hai`, `ASM-012`,
  `ASM-013`, Appendix B.8/B.9, M-09/M-10); `.hai` is not edited; no approval is invented
  (H6/H7 quotes match `state.yaml` verbatim).

## Coverage packet

- INT-004 → R-017 (row control), R-018 (preview-header control), R-019 (media URL +
  basename), R-020 (absolute-path resolution), R-024 (PDF-as-generic); constraints R-001,
  R-007, R-021, R-022, R-023.
- DEC-011 → R-001, R-010; DEC-012 → R-001, R-013, R-018, R-019, R-020, R-021, R-023,
  R-024; DEC-013 → R-001, R-007, R-010, R-017, R-018, R-019, R-020, R-022, R-024;
  DEC-006 amended → R-006, R-007, R-015, R-017, R-022; INS-002 → process only (§2.1).
- No requirement is sourced only from RES/ASM/OBS; the trace-honesty paragraph
  (`:330-348`) discloses the design-constraint splits. `ASM-006@hai`…`008@hai` collision
  handling is faithful to `state.yaml` and appears in all three delta summaries.

## Notes

1. The round-2 BLOCKER is genuinely closed and the premise was re-derived from disk: the
   three download oracles match their pins and the five `/tmp` paths are absent, so the
   revised contract is the only one that can execute; the edit preserves every fixture id,
   row oracle and download assertion.
2. All six round-2 NITs are fixed in the text; the four NITs I raise are documentation
   precision only (no assertion, gate or authority outcome changes) and do not block
   acceptance.
3. The base-vs-current requirement diff is the strongest anti-weakening evidence: only the
   four disclosed amendments differ, and each is additive.
4. I ran no `dsh` command, no server, no installer, no Playwright and no gate sequence;
   the live profile was only read (`sha256sum`, `ls`, `readlink -f`) and `~/.dsh/sessions`
   only decompressed read-only (zstdcat to /tmp).
5. Only this evidence file was written outside `/tmp`. No commit, push, install, or
   escalation.

SPEC_REVIEW_RESULT
verdict: PASS
spec_sha256_before: b3f4d1129386205ffc490971b243ad85dc5174a329c68f502606570b0f98d467
spec_sha256_after: b3f4d1129386205ffc490971b243ad85dc5174a329c68f502606570b0f98d467
spec_lines: 3792
state_sha256_before: a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969
state_sha256_after: a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969
round2_dispositions:
  F-2-01: fixed — §10.2:2159-2199 splits three mandatory (md `9901f993…`/110268 + PDFs `f7a588ad…`/70995, `b24601db…`/523999, all re-hashed) from five transcript-referenced expected-absent `/tmp` paths (all five re-checked ABSENT, `uptime -s` 2026-11-01); harness contract at :2201-2218 (`REFERENCED_FILES`=3, new `TRANSCRIPT_REFERENCED_FILES`, loud failure only on the mandatory set, `transcriptReferencedFiles {path,exists,sha256,bytes,matchesPin}` never failing); counts fixed in T-I-01 :2405, G-4 :2744-2754, ASM-007 :1669, Appendix A :3598-3608, B.3 :3731-3740; no requirement/fixture id/row/oracle changed and no gate can fail on an absent transcript path.
  F-2-02: fixed — R-020 :597-599 now strips trailing separators from the declared path and names §4.2 rule 1 as the single normative statement; §3.3 item 14 and SD-14 defer to it, no duplicate normative policy remains; executed `docs/` → `/a/b/docs` ready `docs`.
  F-2-03: fixed — G-5 :2773-2794 scopes INT-004's addition to one class (two decoded paths) and states the complete tolerated set: three shipped EXPECTED_FAILURES + two aborted classes + the two paths; matches `integration/ui-checks.mjs:179-197`/`:663-677`; §10.1 and §10.2 match.
  F-2-04: fixed — §10.2 :2236-2241 attributes the refs to tool-call/result payloads, not assistant prose; decoded FIX-1 has exactly four `![…](providers-*.png)` refs, all in `tool/*` events (373/374), zero in messages.
  F-2-05: fixed — FIX-5 row now `10 / 426`; decoded log is 427 lines / 426 events / last seq 425 / 10 turns; Appendix A keeps "427 decoded lines"; no other 427 claim.
  F-2-06: fixed — §4.2 UNC row uses one literal notation (`\\srv\share\x.pdf`, labelled) and T-U-18 excludes only bases that are neither http(s) nor `dsh-app://app/`; executed formulas give `//srv/share/x.pdf` unresolved, `ftp://x/` undefined, `dsh-app://app/` accepted.
  F-2-07: fixed — `grep MUST|SHOULD` outside the R block returns only the preamble rule (:25); :1138 and :1194 are lower-case and cite R-019 / R-017,R-022.
findings:
  - id: F-3-01
    severity: NIT
    location: spec.md:2236-2241
    issue: §10.2's parenthetical says the FIX-1 markdown refs are at seq 273/274 *and* 373/374, but the `![…](providers-*.png)` constructs occur only at 373/374; 273/274 are a bash listing of the same filenames. The tool-payload attribution (the F-2-04 fix) and the decoded paths/absence are correct.
    suggested_fix: name 273/274 as bash output that lists the files and 373/374 as the markdown refs.
  - id: F-3-02
    severity: NIT
    location: spec.md:2745-2748 (G-4 pass) vs spec.md:2214-2218
    issue: G-4's acceptance prose lists `exists` + sha256/bytes for `transcriptReferencedFiles` but omits `matchesPin`, which §10.2 requires in the same shape; "recorded verbatim" keeps it non-contradictory and no gate parses the key.
    suggested_fix: add `matchesPin` to G-4's parenthetical.
  - id: F-3-03
    severity: NIT
    location: spec.md:3758-3762 (Appendix B.8(d))
    issue: says Windows-spelled and UNC paths "render the inert control on this platform"; executed, `fileMediaUrl` accepts Windows drive spellings (`isWindowsStylePath`), so a `C:/…` path renders `ready` and the Host answers 400 (as R-023(d) correctly discloses) — only UNC is inert. Non-normative text; R-020/R-023(d)/T-U-18 are right.
    suggested_fix: scope "render the inert control" to UNC and say a Windows spelling renders ready but answers 400.
  - id: F-3-04
    severity: NIT
    location: spec.md:131-147
    issue: the "within the unreleased v6 (round-1 review fixes)" note is accurate but no note records the round-2 revision whose edits are present; no false claim and no gate depends on it.
    suggested_fix: add a one-paragraph round-2 revision note.
checks_executed: [worktree.py verify before+after (exit 0, source_changes []); validate-state.ts (exit 0, exact counts); sha256sum+wc spec/state before+after (b3f4d112/3792, a1b0f0c2/560, identical); git status + `.hai`-excluding-state status (empty); node --check client.js/index.js (0/0); baseline node --test (0, 16/16); 13 bash fences bash -n (13/13 exit 0); §12.1 vs gate blocks byte-identical/once/ordered; unit_tap_ok on base(1)/complete(0)/skipped(1); G-0's three failure branches (node --check 1, node --test 1, pipefail 1); G-1 package.json (0) and five-entry inject check (1, expected pre-build); G-9 checker on a mapping rebuilt from §10.6 (0) + three negative controls (1/1/1); test-id inventory (41 rows; 20 unit ids identical in preamble/G-0/§10.3); base-vs-current requirement extraction (16→24, only R-001/007/010/013 changed, other 12 byte-identical) and test-row diff (33→41, none removed); §4.2 rules executed over all listed cases; fileMediaUrl matrix executed; seven fixture log hashes/bytes + independent fold/count re-derivation; three mandatory files hashed; five /tmp paths confirmed absent; FIX-1 image-ref scan; FIX-5 event/line/turn counts and mtime; pinned workspace.json parse (3 workspaces, 6 listed sessions, FIX-3c unlisted); scope-events.json contents; G-7 drift simulation (pass + named-file FAIL) and residue regex simulation (0 unexpected); node --test empty-glob(0)/directory-form(fails); shipped-source spot checks (api/file route+headers+cap+FsError, fileMediaUrl verbatim, document.actions declaration/three render branches/PDF body, open-in-app precedent + manifest, manifest inject semantics, five inject targets shipped, slots KindOptions/BaseOptions/register overloads, globalThis.fetch/__DSH_TRANSPORT__, prepareProfile, CLI flags); live profile read-only (five hashes, @local link → source root, bundles/deps); delivered harness inspection (manifest REFERENCED_FILES, provisioner verifyReferencedFiles + parseRunDir + stderr logging, ui-checks EXPECTED_FAILURES/redactUrl/network.json, loadRegisteredFace, React/document stubs, Playwright 1.62.1)]
checks_not_run: [ordered G-0…G-10 gate run, fixture provisioning, isolated server boot, Playwright download/route runtime probes, installer round-trip (pre-build contract; would create state and run dsh), any `dsh` invocation (none run; live DSH_HOME never used), live 3080 page (auth gate ASM-006), full fixture staging into an isolated home (write), real-browser download behavior (ASM-013/M-09)]
notes: 1) PASS: the round-2 BLOCKER is fixed by a fixture-truthfulness edit that I re-derived from disk (three mandatory files match, five /tmp paths absent); every download oracle is intact. 2) The base-commit (v5) → current requirement diff changes only R-001/R-007/R-010/R-013, all additively; the other 12 INT-001 requirements are byte-identical, and no test row was removed or weakened. 3) All six round-2 NITs are fixed; the four NITs above are documentation precision with no assertion, gate or authority consequence. 4) Non-vacuity demonstrated where it matters: G-1's inject check fails on the current manifest, G-9's checker rejects three mutated mappings, the unit criteria reject the 16-test baseline and a fully skipped suite, and G-7's drift branch names the tampered file. 5) I ran no dsh, no server, no installer, no Playwright; the live profile and ~/.dsh/sessions were read-only. 6) Only this evidence file was written outside /tmp. 7) No commit/push/install/escalation; no approval invented (H6/H7 match state.yaml verbatim; the 20 MiB cap is the disclosed ASM-006@hai residual).
