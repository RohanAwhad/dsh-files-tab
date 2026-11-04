# M2 build review — INT-004 integration harness

Independent BUILD_REVIEWER evidence for milestone **M2** of `hai-build-loop`
(INT-004 download surface, spec v6). This review is adversarial: the builder's
`M2-builder.md` was used only as a list of claims to test; every result below was
reproduced by the reviewer in a disposable run directory outside the worktree.
The builder's evidence file was not trusted, edited, or treated as proof.

- Reviewer date: 2026-11-03 (America/New_York), session
  `session-82ba3226-40de-490f-907b-ad28fd4ed013`
- Review run (removed after this evidence was written):
  `/tmp/int004-m2-review-20261103T223529Z`
- Scope of review: identity/scope + the six M2 harness files + the M2 builder
  evidence. No product code was changed or reviewed as a fix; M1 `client.js` was
  exercised only through the rendered instance.

---

## 1. Workspace identity and scope

### 1.1 Identity (before and after every command)

| Fact | Pinned value | Observed |
| --- | --- | --- |
| source_root | `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab` (read-only) | same; `worktree.py verify` `source_changes: []` |
| worktree_root | `<source_root>/.hai-worktrees/INT-004-download` | same (`pwd -P`) |
| branch | `hai/INT-004-download` | same |
| base_commit | `7aec6aebaeebbf8c84b0b44cc63cc2175647c8bb` | ancestor of HEAD |
| expected HEAD | `f291bc5215e8e968b76c0938339300176086c444` (M1 commit) | same; no commit after M1 |
| `spec.md` | sha256 `b3f4d1129386205ffc490971b243ad85dc5174a329c68f502606570b0f98d467`, 3792 lines | same hash, 3792 lines |
| `.hai/state.yaml` | sha256 `a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969` | same hash; ` M` is the pre-existing authority delta |

```text
$ cd /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download
$ git rev-parse HEAD
f291bc5215e8e968b76c0938339300176086c444
$ sha256sum spec.md .hai/state.yaml
b3f4d1129386205ffc490971b243ad85dc5174a329c68f502606570b0f98d467  spec.md
a1b0f0c2b7c0868e62de7a1b7d70aecf234b69636cc866af576e0249b1e22969  .hai/state.yaml

$ python3 /home/rohan/.dsh/skills/hai-build-loop/scripts/worktree.py verify \
    --worktree-root /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download
exit 0
source_changes: []
```

The verifier's `source_inputs.spec.md` is the source checkout's spec
(`1ba3be3d…`, 2551 lines), because `worktree.py` records the source-root input;
the execution worktree's `spec.md` is the accepted v6 file (`b3f4d112…`,
3792 lines), which is the contract actually used here. Both values are as
delivered before M2 and unchanged afterwards.

### 1.2 Diff audit and scope

`git status --porcelain` after M2, after the reviewer run, and after writing this
file (this file is the only addition by the reviewer):

```text
 M .hai/state.yaml                        # pre-existing authority delta (hash matches)
 M integration/cleanup.mjs
 M integration/lib/browser.mjs
 M integration/lib/common.mjs
 M integration/lib/manifest.mjs
 M integration/provision-fixture.mjs
 M integration/ui-checks.mjs
?? logs/hai-build-loop/INT-004-download/M2-builder.md
?? logs/hai-build-loop/INT-004-download/M2-review.md
```

```text
$ git diff --stat
 .hai/state.yaml                   | 227 +++++++++-
 integration/cleanup.mjs           |   5 +-
 integration/lib/browser.mjs       | 127 +++++-
 integration/lib/common.mjs        |  20 +-
 integration/lib/manifest.mjs      |  95 +++-
 integration/provision-fixture.mjs | 281 +++++++++++-
 integration/ui-checks.mjs         | 897 ++++++++++++++++++++++++++++++++++++--
 7 files changed, 1584 insertions(+), 68 deletions(-)

$ git status --porcelain -- .hai ':(exclude).hai/state.yaml'
(empty)

$ git diff --name-only -- client.js package.json tests spec.md index.js cordis.patch.yml devlogs.md
(empty)
```

- Only the six permitted integration modules are modified; `M2-builder.md` and
  this review file are the only new paths. No deletions (`D`) and no renames.
- `.hai/state.yaml` is the expected dirty authority delta; its bytes match the
  authority hash, and no other `.hai` path is dirty.
- `client.js`, `package.json`, `tests/**`, `spec.md`, `index.js`,
  `cordis.patch.yml` and `devlogs.md` were untouched by M2 (the M1 commit still
  supplies `client.js`).
- No commit was made during M2; `git log -1` is still the M1 commit.

---

## 2. Harness vs accepted spec (v6)

Citations are to the execution worktree. "Run" is the reviewer run named in the
header. The full read of all six files and the complete `git diff integration`
(2079 lines) was done before the independent run.

### 2.1 `integration/lib/manifest.mjs` (§10.2)

| Pinned change | Location | Observed |
| --- | --- | --- |
| FIX-5 record: id, session id, projectKey, sha256, bytes, cwd, title, `workspaceListed`, `workspaceTitle: '1_Projects'` | `manifest.mjs:85-96` | exact: `session-dccf40c9-bcfb-4b0c-9169-ff7b55a5547a`, `--home-rohan-1_Projects--`, `11f177c2…8771b`, `410178`, `/home/rohan/1_Projects`, `Fidelity recurring investment failed notice`, true, `1_Projects` |
| `EXPECTED_ROWS['FIX-5']` order + exact descriptions | `manifest.mjs:254-269` | checklist `(418,1)` first with the SPT-92-days description, W-8BEN `(418,0)` second with the SSN/PAN/DOB description; byte-identical to §10.2 |
| Third workspace `/home/rohan/1_Projects` titled `1_Projects`, FIX-5's session | `manifest.mjs:104-107, 134-140` | id `3b2d9e30-7c4f-4151-9d8c-2e3f40516273`, path/title/session/timestamps exactly as pinned; `workspaceIds` lists exactly three in the pinned order |
| `REFERENCED_FILES` exactly the three mandatory files | `manifest.mjs:151-167` | exactly 3: FIX-1 markdown, W-8BEN PDF, checklist PDF, with the pinned sha256/bytes |
| `TRANSCRIPT_REFERENCED_FILES` with the five `/tmp` paths | `manifest.mjs:175-201` | exactly 5, `{path, sha256, bytes}` only, no existence semantics |
| Three new `COPY` keys | `manifest.mjs:286-295` | `downloadLabel 'Download {name}'`, `downloadText 'Download'`, `downloadUnavailable "This file's location is unknown, so it cannot be downloaded."` (matches §6.7) |
| New screenshots | `manifest.mjs:307-323` | 15 entries: the 11 delivered plus `fix1-row-download.png`, `fix1-preview-download.png`, `fix5-rows.png`, `fix5-pdf-preview-download.png` |
| FIX-5 in `UI_FIXTURES` | `manifest.mjs:326` | derives 6 listed fixtures (FIX-1/2/3a/3b/4/5); FIX-3c excluded |
| `workspaceTitle` fallback (not the old two-name ternary) | `manifest.mjs:27,39,50,61,72,83,94`; used at `provision-fixture.mjs:822` and `ui-checks.mjs:539` | both readers use `fixture.workspaceTitle`; no ternary remains |

The scoped image-tolerance data is exported as `EXPECTED_IMAGE_404_PATHS`
(`manifest.mjs:208-211`) and is consumed only by the UI runner's decoded-path
matcher.

### 2.2 `integration/provision-fixture.mjs` (§6.9, §10.2, G-4)

| Pinned change | Location | Observed in the reviewer run |
| --- | --- | --- |
| Seven fixture copies staged, hashed, read-only for the measured run | `provision-fixture.mjs:378-428, 758-788` | `provision.json.fixtures` length 7; all `sha256`/`bytes` match `manifest`; measured mode `0444`; `sha256AfterDiscovery` matches; `fixtures.sha256`/`source-fixtures.sha256` written |
| Loud `fixture-missing`/`fixture-changed` only on the mandatory set | `provision-fixture.mjs:97-138, 435-471` | `referencedFiles` length 3, all `match: true`; `transcriptReferencedFiles` length 5, all `exists: false`, no failure. Negative controls below prove both failures and the non-failure of the `/tmp` set |
| `transcriptReferencedFiles` `{path,exists,sha256,bytes,matchesPin}` recorded without failing | `provision-fixture.mjs:238-256` | Run: all five `{path, exists:false}` only; run stderr: `transcript-referenced files: 5 recorded, 0 present on this host` |
| Transcript-image evidence | `provision-fixture.mjs:146-205` | `transcriptImageReferences`: FIX-1 `providers-models-page.png` and `providers-custom-form.png` (`exists:false`), FIX-5 `w8_forms/preview/w8ben_full.png` and `reason…_full.png` (`exists:true`) |
| `$RUN/oversize.pdf` sparse `20971521` bytes | `provision-fixture.mjs:211-232` | `{"bytes":20971521,"allocatedBytes":0,"sparse":true}`; `stat` showed `blocks=0` |
| Three-workspace `workspace.json` schema + round-trip validation | `provision-fixture.mjs:485-563` | `workspaceIds.length 3`, `3 × workspaceRecord.safeParse ok`, `workspaceDomainState.safeParse ok`, `isoTimestamps true`, `roundTrip true`, listed sessions exactly the six `workspaceListed` fixtures, `fix3cListed false` |
| Discovery incl. FIX-5, before the gate passes | `provision-fixture.mjs:804-885` | `opened: FIX-1, FIX-2, FIX-3a, FIX-3b, FIX-4, FIX-5`; sidebar exact-title visible for all six; expansions `dsh_ios_app: already-expanded`, `lightwell: workspace-click`, `1_Projects: workspace-click`; FIX-3c sidebar-visible `false` (recorded, not asserted visible) |
| Oversized/missing preconditions abort before boot | `provision-fixture.mjs:920-935` | Negative controls below: exit 1 before profile creation; no `web.pid`, no server, no check |
| Server environment pin recorded | `provision-fixture.mjs:287-300`; `common.mjs:108-122,289` | `runtime.serverEnv: { desktopSession: "absent (pinned)", removedEnvKeys: ["DISPLAY","WAYLAND_DISPLAY"], why: ... }` |

Provision run exit 0; `status: pass`, `profile: hai-files-tab-fixture`,
`web.httpReady 303`, `tokenUrlFile` mode `600`, `web.logFileMode 0600`.
`isolated-dump-config.txt` contains `- id: files-tab` and
`name: '@local/dsh-files-tab'`; `plugin-add.txt` shows the link into the
worktree.

### 2.3 `integration/lib/browser.mjs` and download capture (§10.1, §6.9)

| Pinned change | Location | Observed |
| --- | --- | --- |
| Browser context `acceptDownloads: true` | `browser.mjs:161-164` | present; 7 real Playwright download events captured |
| Document-start fetch/XHR probe records every call; no zero-call assertion | `browser.mjs:112-138,166-168` | `fetch-probe.json` has 178 calls across 7 scenarios; no assertion of zero or of a fixed count; `apiFileCalls: []` |
| Row reader exposes download state/href/download/aria-label/sibling | `browser.mjs:230-276` | returned fields include `state`, `href`, `name`, `ariaLabel`, `title`, `ariaDisabled`, `text`, `anchorCount`, `buttonCount`, `interactiveCount`, `siblingOfButton`, `insideButton`, `buttonInsideAnchor` |
| Sidebar reader exposes the single preview-header control + outside-view position | `browser.mjs:327-357` | returned `previewDownloadCount`, `previewDownload`, `pdfPreview`, `outsideFilesTab` |
| Revised menu/extra-interactive observer | `browser.mjs:63-103` | per row exactly one `button`, exactly one `a[data-dsh-files-download]`, no other interactive element, neither nested; also the five menu/action selectors |
| Download capture: `waitForEvent('download')`, save blob, bytes + sha256 + suggestedFilename in `downloads/downloads.json` | `ui-checks.mjs:386-447` | 7 records, 7 `download` events; every `savedTo` exists and re-hashes to its recorded sha256; suggested filenames exact |

### 2.4 `integration/ui-checks.mjs` — T-I rows and gate rules

| Spec row | Location | Reviewer result |
| --- | --- | --- |
| T-I-01 provisioning: 7 logs, 3 mandatory refs, 5 transcript refs, oversize, 3 workspaces, discovery | provisioner above | pass; counts exactly 7/3/5/20971521/3/6 |
| T-I-02 tab strip/mount | `ui-checks.mjs:567-580` | pass |
| T-I-03 FIX-1 row/coords/description | `582-586` | pass; `689:1:docs/research/RESEARCH_deepseek_harness.md` |
| T-I-04 preview/sidebar/markdown | `588-607` | pass; sidebar bound to FIX-1, tab basename, heading present |
| T-I-05 amended: one button + one sibling download anchor, no nesting/menu; click/Enter/Space | `726-791` | pass; `rows 1 / buttons 1 / anchors 1 / interactive 2 / nested 0 / anchorNestsButton 0`; all three activations re-opened the preview and kept the control `ready` with the same href |
| T-I-10 amended: no `api/present.open`, present.host attributed, no menu in view, repeat activation, accessible names, download isolation | `808-881` | pass; `presentOpenRequests: []`, `presentHostRequests` 1 in FIX-1 (5 total, all attributed to the shipped card), `menuSeen: []`, repeat activation same tab, row activation produced 0 downloads, download control left sidebar closed and rows/backfill unchanged, activation aria-label contains basename+description, download aria-label `Download RESEARCH_deepseek_harness.md` |
| T-I-12 FIX-1 row download, keyboard then pointer, pinned bytes, no preview/page error | `664-723` | pass; focus on `A[data-dsh-files-download]`, both passes captured, sidebar closed before/after, rows/backfill unchanged, no page error |
| T-I-13 FIX-1 preview-header download, single control, same path, pinned bytes, state unchanged | `610-661` | pass; exactly one ready control outside the view, `download="RESEARCH_deepseek_harness.md"`, href decodes to the presented absolute path, markdown/tab/binding/rows/backfill unchanged |
| T-I-14 FIX-5 real PDFs: row order, relative→cwd hrefs, row+preview downloads, `[data-pdf-preview]` | `1143-1246` | pass; rows `418:1:…Checklist…` then `418:0:…W-8BEN…`; both hrefs decode to `/home/rohan/1_Projects/w8_forms/<basename>`; both row controls ready; W-8BEN row+preview and checklist row each downloaded pinned bytes; `pdfPreview: 1`; rows/backfill/errorCount/sidebar unchanged |
| T-I-15a no plugin request: probe has no `/api/file`; no presented-file request without activation; every `api/file` attributed | `1393-1464` | pass; probe 178 calls / 0 `/api/file`; 12 presented paths tracked; `unclaimedPresentedFileRequests: []`; only 2 `api/file` requests observed, both FIX-5 chat images, both attributed; image tolerance recorded `recorded:false` (see disclosure b) |
| T-I-15b shipped 404/413 with page cookie; no plugin state change | `1248-1297` | pass; `missing-path-get 404`, `oversize-head 413` with `bytes:20971521`; rows/backfill/errorCount/empty/sidebar/pdf unchanged |
| T-I-06, T-I-07, T-I-08, T-I-09, T-I-11 delivered checks | unchanged in substance (diff only recorder/close refactors) | all pass; FIX-2 backfill, restored mount, FIX-3 scope, FIX-4 empty, model-endpoint absence, staged copies unchanged |
| G-5 page errors / network / downloads / screenshots | `1484-1544` | `pageErrors: []`, `pluginConsoleErrors: []`, `unexpectedFailures: []`, 10 expected failures all in the delivered tolerance classes; 15/15 screenshots exist and are non-empty; 7 pinned download oracles |

### 2.5 Tolerances and no weakened/deleted checks

- Current `EXPECTED_FAILURES` (`ui-checks.mjs:299-323`) contains exactly the
  three delivered entries (`/open-in-app/icon/cursor`, `/api/changes.summary`,
  `/favicon.ico`) plus INT-004's single new class matched by **decoded path and
  status 404** for the two FIX-1 image paths. The delivered aborted-request
  classes (`/plugins/events`, `ERR_ABORTED|NS_BINDING_ABORTED`) are unchanged
  (`343-366`).
- Diff audit of every deleted line: the only assertion-like deletion is the old
  per-row menu rule (`interactive.length !== 1`), replaced by the strictly
  stronger v6 rule (exactly one button + exactly one download anchor + no other
  interactive + no nesting). Count/comment strings (`six` → `${UI_FIXTURES.length + 1}`)
  are the only other deletions. No T-I or G5 check ID was removed; the current
  check list contains all delivered IDs plus T-I-12, T-I-13, T-I-14, T-I-15a,
  T-I-15b, `G5-DOWNLOADS` and the umbrella `T-I-15`.
- The old T-I-10's one-button count is now asserted more strongly in T-I-05 and
  the per-row observer; no assertion was proxied or made vacuous by removal.
- The two image-404 paths are not blanket-ignored: any other failed request,
  any `api/file` request for a presented file outside a download window, and any
  un-attributed `api/file` request fail the run.

---

## 3. Independent integration re-run (commands and exact results)

All commands were run from the execution worktree root with a `/tmp` run dir
outside the worktree. The run dir was removed after this file was written; the
excerpts below are the retained evidence.

| # | Command | Exit | Key result |
| --- | --- | --- | --- |
| 1 | `worktree.py verify --worktree-root …` | 0 | `source_changes: []` |
| 2 | `node integration/provision-fixture.mjs --run-dir "$RUN"` | 0 | `status pass`, 7 fixtures, 3 refs, 5 transcript refs, oversize 20971521, 3 workspaces, 6 discovery |
| 3 | `node integration/ui-checks.mjs --run-dir "$RUN"` | 0 | `status pass`, 20/20 checks, 7 downloads, 0 page errors, 0 unexpected failures, 15 screenshots |
| 4 | `node integration/cleanup.mjs --run-dir "$RUN"` | 0 | server stopped, port closed, home removed, 7/7 live sources unchanged |
| 5 | second `cleanup.mjs` on the same run dir | 0 | `already-gone`, `alreadyAbsent`, port closed |
| 6 | negative control NC-1 (drifted FIX-5 hash, out-of-tree copy) | 1 | `status fail`, `reason fixture-changed`, `fixture FIX-5`, expected/observed hashes |
| 7 | negative control NC-2 (missing mandatory PDF, out-of-tree copy) | 1 | `status fail`, `reason fixture-missing`, `fixture FIX-5`, expected hash, observed `null` |
| 8 | DISPLAY probe: same isolated home, server restarted with `DISPLAY=:0`, `ui-checks` | 1 | 19/20; `G5-NETWORK` 7 unexpected `/open-in-app/icon/filemanager` 404s; 5 `api/present.open` GETs in FIX-3a/3b/5; T-I-10 did not trip in this particular FIX-1 pass (see disclosure a) |
| 9 | independent `sha256sum` of every saved blob | 0 | all 7 download records match their recorded hashes and pins |
| 10 | process/port residue check after cleanup | 0 | no fixture server, ports 42935/38749/34053 closed, `dsh-home` absent |

### 3.1 Provision (exact excerpts)

```json
status: pass
fixtures: 7   FIX-1 1887bf15… (963736)  FIX-2 cfcbde61… (2254590)
              FIX-3a 0981f54f… (437614) FIX-3b 725fdf12… (1405612)
              FIX-3c 472b9bc1… (216281) FIX-4 cac31e5e… (49574)
              FIX-5 11f177c2… (410178)    all mode 0444, match true
referencedFiles: 3
  /home/rohan/1_Projects/dsh_ios_app/docs/research/RESEARCH_deepseek_harness.md
   9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0 110268 FIX-1
  /home/rohan/1_Projects/w8_forms/W-8BEN_RohanAwhad.pdf
   f7a588ad2f5d4147c8f0be7e7089e79082f28be06968c57aca5528065bd92f38 70995 FIX-5
  /home/rohan/1_Projects/w8_forms/Reasonable-Explanation-Checklist_RohanAwhad.pdf
   b24601db83f1013d55068793ced7aa70070df031933d9b636e3bd17e7083ac6a 523999 FIX-5
transcriptReferencedFiles: 5, all exists:false
  /tmp/term_evidence.png, /tmp/slack_preview.png,
  /tmp/lw/ef-bakeoff-waterfall.html, /tmp/lw/shiv_sheet.xlsx,
  /tmp/lw/two-sink-decomposition.md
oversizeProbe: {bytes: 20971521, allocatedBytes: 0, sparse: true}
workspace: 3 workspaces, 6 listed session ids (FIX-3c absent),
  validation {global: workspaceDomainState.safeParse ok,
               records: 3 × workspaceRecord.safeParse ok,
               isoTimestamps: true, roundTrip: true}
discovery: FIX-1, FIX-2, FIX-3a, FIX-3b, FIX-4, FIX-5 opened;
  sidebar exact-title visible for all six; FIX-3c not visible
runtime.serverEnv: {desktopSession: "absent (pinned)",
  removedEnvKeys: ["DISPLAY","WAYLAND_DISPLAY"], why: ...}
web: pid 1660686, port 42935, httpReady 303, web-url.txt mode 600
```

Stderr lines included `[provision] mandatory referenced files: 3/3 match
their pins`, `[provision] transcript-referenced files: 5 recorded, 0 present on
this host`, `[provision] workspace.json validated against …/dsh-workspace/lib/types/spec.js`,
and one `discovery: FIX-n opened` line per fixture. The provision process
returned 0 and `provision-evidence.json`/`provision.json` are byte-identical
(40141 bytes each).

### 3.2 UI checks (exact excerpts)

```text
status: pass
checks: 20/20 pass, 0 fail
pageErrors: []   modelCompletionRequests: []
network: 259 requests, 10 expected failures, 0 unexpected failures,
         presentOpen 0, presentHost 5 (all attributed to the shipped card)
fetch probe: 178 calls, 0 with URL path /api/file
selection: all 7 scenarios used the localStorage preseed (no fallback)
downloads: 7
  T-I-13  RESEARCH_deepseek_harness.md 110268 9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0
  T-I-12  RESEARCH_deepseek_harness.md 110268 9901f993… (keyboard Enter)
  T-I-12  RESEARCH_deepseek_harness.md 110268 9901f993… (pointer click)
  T-I-10  RESEARCH_deepseek_harness.md 110268 9901f993… (download isolation)
  T-I-14  W-8BEN_RohanAwhad.pdf        70995  f7a588ad2f5d4147c8f0be7e7089e79082f28be06968c57aca5528065bd92f38
  T-I-14  W-8BEN_RohanAwhad.pdf        70995  f7a588ad… (preview header)
  T-I-14  Reasonable-Explanation-Checklist_RohanAwhad.pdf 523999 b24601db83f1013d55068793ced7aa70070df031933d9b636e3bd17e7083ac6a
route-limits:
  missing-path-get GET  -> 404 (expected 404)
  oversize-head    HEAD -> 413 (expected 413), bytes 20971521
screenshots: 15/15 exist, non-empty
```

Observed `api/file` traffic was exactly two GETs, both 200, both the FIX-5 chat
markdown images (`w8ben_full.png`, `reasonable_explanation_full.png`), each
attributed by decoded path to the FIX-5 transcript. No presented-file `api/file`
record exists; the two FIX-1 image paths were not requested
(`imageToleranceExercised: [{path, recorded:false}, …]`).

`T-I-05` details: `rows 1 / buttons 1 / anchors 1 / interactive 2 / nested 0 /
anchorNestsButton 0`; click, Enter, Space each produced a sidebar tab
`RESEARCH_deepseek_harness.md`; the control stayed `ready` with the same href.
`T-I-14` details: rows `418:1:w8_forms/Reasonable-Explanation-Checklist_RohanAwhad.pdf`
then `418:0:w8_forms/W-8BEN_RohanAwhad.pdf`; `pdfPreview: 1`; all three T-I-14
download records match the pins. `T-I-15b` state after probes: rows unchanged,
`backfill complete`, `errorCount 0`, sidebar/PDF unchanged.

The reviewer re-hashed the saved blobs independently:

```text
f7a588ad…2f38  downloads/T-I-14/W-8BEN_RohanAwhad.pdf
b24601db…ac6a  downloads/T-I-14/Reasonable-Explanation-Checklist_RohanAwhad.pdf
9901f993…6db0  downloads/T-I-13/RESEARCH_deepseek_harness.md
9901f993…6db0  downloads/T-I-12/RESEARCH_deepseek_harness.md
9901f993…6db0  downloads/T-I-10/RESEARCH_deepseek_harness.md
```

`fix5-pdf-preview-download.png` and `fix1-rows.png` were visually inspected:
each shows the actual isolated instance (1_Projects/dsh_ios_app workspaces, the
pinned rows, the preview-header `Download` control, the rendered W-8BEN PDF),
not a static mock.

### 3.3 Cleanup (exact excerpts)

```json
{"status":"pass",
 "server":{"pid":1660686,"wasAlive":true,"stopped":true,"method":"SIGTERM","processGone":true},
 "port":{"port":42935,"closed":true,"waitedMs":2},
 "isolatedHome":{"existedBefore":true,"removed":true,"absentAfter":true},
 "sourceFixtures":{"allUnchanged":true,"unchanged":[7 × true]},
 "liveSessions":{"allFixtureDirsUnchanged":true,"fixturePathChanges":[],
                 "externalChangeCount":3}}
```

Second call:

```json
{"status":"pass","server":{"method":"already-gone"},
 "isolatedHome":{"existedBefore":false,"alreadyAbsent":true},
 "port":{"port":42935,"closed":true}}
```

After cleanup: no `dsh --profile hai-files-tab-fixture` process, ports 42935,
38749 and 34053 closed, `$RUN/dsh-home` absent. FIX-5's live log and both PDFs
were re-hashed after the runs and still match the pins. No live-profile file was
read or written by any command in this review (the harness only reads the live
session sources and stats `~/.dsh/sessions`).

---

## 4. Negative controls for the loud preconditions

Run from an out-of-tree copy `/tmp/int004-m2-negctl` (integration + the four
worktree files, `.hai` symlinked read-only; the worktree was never modified).
Only the copy's `manifest.mjs` was mutated.

**NC-1 — drifted FIX-5 log (sha256 `000…`), exit 1.** Stdout (tee target of
G-4) carried:

```json
{"status":"fail","reason":"fixture-changed","fixture":"FIX-5",
 "path":"/home/rohan/.dsh/sessions/--home-rohan-1_Projects--/session-dccf40c9-bcfb-4b0c-9169-ff7b55a5547a/session.v4.jsonl.zstd",
 "expected":"0000000000000000000000000000000000000000000000000000000000000000",
 "observed":"11f177c296f2d659078293e1f543c66a648a6321875e657fcac9f490e8a8771b",
 "expectedBytes":410178,"observedBytes":410178}
```

**NC-2 — missing mandatory PDF path, exit 1.** Stdout:

```json
{"status":"fail","reason":"fixture-missing","fixture":"FIX-5",
 "path":"/home/rohan/1_Projects/w8_forms/DOES-NOT-EXIST_RohanAwhad.pdf",
 "expected":"f7a588ad2f5d4147c8f0be7e7089e79082f28be06968c57aca5528065bd92f38",
 "observed":null,"expectedBytes":70995,"observedBytes":null}
```

Both runs stopped before profile creation/boot (no `web.pid`, no `dsh web`
process, no `checks` in the failure JSON). The five absent
`transcriptReferencedFiles` in the normal reviewer run did **not** fail anything.

---

## 5. Disclosure adjudications (a–e)

### (a) `SERVER_ENV_SCRUB` removes `DISPLAY`/`WAYLAND_DISPLAY` from the isolated server — ACCEPT (WARN, disclosed)

Builder claim: with `DISPLAY=:0` the shipped open-in-app surface emits an
untolerated `/open-in-app/icon/filemanager` 404 and the shipped delivery card
requests `/api/present.open`; scrubbing reproduces the delivered INT-001
"no desktop host" state.

Reviewer evidence:

1. The host shell has `DISPLAY=:0` and `XDG_SESSION_TYPE=x11`.
2. Shipped source confirms the mechanism: `canOpenNativePath` is
   `isWsl() || present(env.DISPLAY) || present(env.WAYLAND_DISPLAY)`
   (`…/dsh-native-command/lib/index.js:205-211`), and the shipped
   `FileRouteAction` calls `useFileApplications(props.actionUrl, queryRoute,
   props.available)` which `fetch`es `api/present.open?sessionId=…&seq=…&index=…`
   when the Host reports desktop availability
   (`…/dsh-client-ui-deliverables/lib/client.js:274,311,423,623-646`). This is
   shipped delivery-card traffic, not this plugin (the plugin registers only
   `conversation.view` and `sidebar.right.tab.document.actions`; T-U-09/T-U-21).
3. Reviewer DISPLAY probe: provisioned an identical isolated home, stopped the
   scrubbed server, restarted `dsh --profile hai-files-tab-fixture --port 0
   --no-open` with `DISPLAY=:0` inherited, and ran the same `ui-checks.mjs`.
   Result: exit 1, 19/20 checks, `G5-NETWORK` = 7 unexpected
   `/open-in-app/icon/filemanager` 404s, and 5 GETs to
   `/api/present.open?sessionId=…&seq=…` (FIX-3a ×2, FIX-3b ×1, FIX-5 ×2).
   `T-I-10` itself did not trip in that probe because the FIX-1 delivery card
   did not request `present.open` in that pass (the builder's earlier run
   reported one `present.open` in FIX-1); this nuance does not change the
   conclusion, because the untolerated filemanager 404 alone would fail G-5.
4. Scrubbed reviewer run: 0 `present.open`, 7 tolerated
   `/open-in-app/icon/cursor` 404s, 5 attributed `present.host` 200s — exactly
   the delivered tolerance state. No delivered tolerance was removed or widened
   (diff audit §2.5); the plugin's download behavior is independent of desktop
   capability and all download checks pass.

Conclusion: this is a disclosed environment pin of a headless isolated
fixture, not a hidden plugin regression and not an untestable behavior. The
spec's tolerance set was measured in the no-desktop state (the `/cursor` reason
says so), and G-5 forbids adding desktop tolerances. Residual risk (recorded as
M2-01): the rendered gate does not exercise the shipped desktop-enabled
surfaces; that is carried to M3/live manual M-01/M-09 and is outside the plugin's
download contract. No spec change is required for INT-004's download feature;
if the owner later wants desktop-surface coverage, that is a separate spec
question, not an M2 code fix.

### (b) FIX-1's two transcript-image 404s are never requested — ACCEPT

- `T-I-15a`/§10.2 assert path+status scope, not occurrence: "the chat's markdown
  images (FIX-1's two absent PNGs therefore 404, named individually) … is
  classified by decoded path, attributed, and recorded verbatim"; they do not
  require the browser to request them. The failure case is an `api/file`
  request for a presented file with no activation.
- Reviewer run: 2 `api/file` requests total, both FIX-5 images; the two FIX-1
  paths `providers-models-page.png` and `providers-custom-form.png` were
  recorded as `recorded:false`. The matcher is scoped to those decoded paths
  and status 404 (`ui-checks.mjs:317-321, 1434-1444`); no blanket 404/image
  ignore exists, and the 10 expected failures are all delivered classes.
- The tolerance is therefore correctly conditional and conservative; no false
  claim of occurrence was made in the builder or reviewer evidence. Accepted
  residual (M2-02, NIT): the tolerance path is not exercised in this host state.

### (c) Chromium downloads emit no `context` request records — ACCEPT

- Reviewer run: 7 Playwright download events, 7 `downloads.json` records, 7 saved
  blobs/hashes matching the pins; `network.json` contains only the two FIX-5
  chat-image `api/file` GETs. Each download record has
  `activationStartIndex === activationEndIndex`, so its request window is empty.
- Spec Appendix B.8(e) explicitly anticipates this: "Whether the browser's
  download GET is *visible* in the page request log is browser-dependent;
  T-I-15a therefore asserts the absence of an `api/file` request for a
  presented file before that file's activation … and records whatever is
  observed afterwards, instead of asserting a fixed request count."
- The meaningful enforcement is still present: the document-start probe has
  178 calls and zero `/api/file`; all `api/file` records are attributed by
  decoded path; any unclaimed presented-file request would fail; and the real
  Playwright download events + saved bytes are the proof of activation
  (ASM-013). No false claim of "tested pre-activation absence" exists; the
  builder disclosed the vacuity. Accepted residual (M2-03, NIT).

### (d) FIX-5 liveness — ACCEPT

- Reviewer run provision: FIX-5 log sha256 `11f177c2…8771b`, 410178 bytes; both
  PDFs match `f7a588ad…`/70995 and `b24601db…`/523999.
- Cleanup after the run: all seven fixture sources `unchanged:true` (sha256,
  bytes and mtime), all seven fixture dirs unchanged, `fixturePathChanges: []`.
- Post-run independent `sha256sum` of FIX-5's live log and both PDFs still
  matches the pins.
- Negative controls NC-1/NC-2 prove drift/missing aborts loudly (exit 1 with
  expected/observed) rather than skipping or substituting. Accepted.

### (e) ASM-013 real downloads / FIX-5 PDF body — ACCEPT

- Reviewer run: 7 real `page.waitForEvent('download')` events — keyboard Enter
  (T-I-12), pointer click (T-I-12), preview-header (T-I-13), download-isolation
  (T-I-10), FIX-5 row, FIX-5 preview-header, FIX-5 checklist row. Every saved
  artifact was re-hashed by the reviewer and matches the pinned FIX-1 markdown /
  W-8BEN / checklist bytes.
- FIX-5's `[data-pdf-preview]` rendered (`pdfPreview: 1`); `network.json`
  shows `api/workspaceFiles/readBytes` (and `read`/`stat`) with no `api/file`
  for the PDFs. The PDF preview screenshot shows the actual rendered W-8BEN.
- Accepted.

---

## 6. Cross-check with the builder evidence

| Builder claim (`M2-builder.md`) | Reviewer observation |
| --- | --- |
| HEAD `f291bc5…`, no commit; scope six integration files + builder file | Confirmed |
| Provision 7 fixtures, 3 refs, 5 transcript entries, oversize 20971521, 3 workspaces, FIX-5 discovery | Confirmed exactly (counts and hashes) |
| UI 20/20, 259 requests, 10 expected failures, 0 unexpected, 0 present.open, 5 present.host, 178 probe calls, 0 probe `/api/file` | Confirmed exactly (same counts) |
| 7 downloads, pinned names/hashes | Confirmed; reviewer independently re-hashed all blobs |
| Route limits 404/413 | Confirmed |
| 15 screenshots | Confirmed; two inspected visually |
| Cleanup stopped/port closed/home removed, 7/7 sources, idempotent second call | Confirmed; second call exit 0 |
| Negative controls fixture-changed/fixture-missing | Confirmed independently |
| §7.1 DISPLAY claim | Mechanism confirmed in shipped source; DISPLAY probe produced 7 filemanager 404s + 5 present.open GETs. Minor discrepancy: in the reviewer's FIX-1 DISPLAY pass T-I-10 did not trip (present.open was in FIX-3a/3b/5), only G5-NETWORK; the builder's earlier "got 1" is plausible but not reproduced. Does not affect the acceptance. |
| §7.2 image 404s not requested | Confirmed (`recorded:false` ×2) |
| §7.3 download windows vacuous | Confirmed (`activationStartIndex === activationEndIndex` for all 7; 0 presented-file API records) |
| §7.4 FIX-5 live pins / PDF via readBytes | Confirmed |

No discrepancy changes a gate result. The builder's earlier discarded pass is
not counted as evidence; the reviewer used only its own run.

---

## 7. Findings

| ID | Severity | Location | Issue | Required fix | Evidence |
| --- | --- | --- | --- | --- | --- |
| M2-01 | WARN | `integration/lib/common.mjs:108-122,289`; `integration/provision-fixture.mjs:287-300` | The isolated server is pinned to a no-desktop environment by scrubbing `DISPLAY`/`WAYLAND_DISPLAY`. This is disclosed and reproduces the delivered tolerance state, but the rendered gate does not exercise shipped desktop-only behavior (open-in-app filemanager/`present.open`). It hides no plugin behavior and widens no tolerance, but it is a residual environment restriction. | No code change for M2. Keep the disclosed pin and carry it to M3/live M-09; if desktop-surface coverage is later required, raise a spec question (not an M2 fix). | Reviewer DISPLAY probe: exit 1, 19/20, 7 `/open-in-app/icon/filemanager` 404s, 5 `present.open` GETs; scrubbed run: 0 `present.open`, 7 tolerated `/cursor` 404s. Source `dsh-native-command/lib/index.js:205-211`, `dsh-client-ui-deliverables/lib/client.js:623-646`. |
| M2-02 | NIT | `integration/ui-checks.mjs:317-321,1434-1444`; `manifest.mjs:208-211` | The two FIX-1 transcript-image 404 tolerances are never exercised in this host state; the code correctly records `recorded:false` and would require 404+attribution if requested. | None required; keep the conditional path. (If a future host requests them, the run will exercise it.) | Run: `api/file` only 2 FIX-5 images; `imageToleranceExercised: [{recorded:false},{recorded:false}]`; expected failures 10 all delivered classes. |
| M2-03 | NIT | `integration/ui-checks.mjs:386-447` | Repeated activations with the same `(check, suggestedFilename)` overwrite the saved blob: 7 download records but 5 files (`T-I-12` ×2 and `T-I-14` W-8BEN ×2 share paths). All records are checked against the final blob by `G5-DOWNLOADS`, so no false pass; only per-activation artifact retention is weaker. | Optional: include the pass label/subdir in `savedTo` or copy per record. No correctness change needed for M2. | `find $RUN/downloads` = 5 blobs + `downloads.json`; all 7 records `savedTo` exist and re-hash to their recorded sha256. |
| M2-04 | NIT | `integration/ui-checks.mjs:801-806,878` | `T-I-10` records `downloadControlNames` but does not assert the download control's `Download <basename>` accessible name inside `T-I-10`; the same label is asserted by T-I-05 (`assertRowDownload`), T-I-12 and T-I-14. | Optional: add the assertion to T-I-10 or keep the cross-check note. Overall gate is not weakened. | T-I-05 detail `ariaLabel: Download RESEARCH_deepseek_harness.md`; T-I-10 detail only records the name. |
| M2-05 | NIT | `integration/provision-fixture.mjs:959-986` | `T-I-01` records `fixtureCount`/`referencedFileCount`/`transcriptReferencedFileCount` but does not assert the pinned cardinalities (7/3/5); a manifest-only omission (e.g. dropping a transcript entry) would not fail the provisioner itself. The current manifest is exact and the reviewer verified the counts. | Optional: assert `FIXTURES.length === 7`, `REFERENCED_FILES.length === 3`, `TRANSCRIPT_REFERENCED_FILES.length === 5` before `status: pass`. | `provision.json` fields show 7/3/5; no cardinality assertion in the code. This does not affect the accepted M2 state. |

No BLOCKER, no scope violation, no weakened delivered assertion, and no
integration failure was found. The warnings are disclosed residual risks, not
defects in the implemented download surface.

---

## 8. Reviewer cleanup

- All reviewer `/tmp` run dirs (`/tmp/int004-m2-review-*`,
  `/tmp/int004-m2-display-probe*`, `/tmp/int004-m2-negctl*`) were removed after
  the excerpts above were retained.
- No worktree run dir, server, port, `dsh-home`, or download blob remains.
- The reviewer's only worktree write is this file; no tracked file, spec,
  `.hai`, source checkout, live profile/session, or ~/.dsh state was edited.
- The DISPLAY probe required a manual server restart; the first cleanup attempt
  correctly failed because the probe's `setsid` wrapper PID was recorded rather
  than the inner node PID. The reviewer killed the wrapper's child and re-ran
  cleanup, which passed; the harness's own detached spawn (primary run) recorded
  the server PID and cleanup passed on the first call. This is a probe-method
  artifact, not an M2 defect.

---

M2_REVIEW_RESULT
verdict: PASS_WITH_WARN
head: f291bc5215e8e968b76c0938339300176086c444
worktree_verify: exit 0, source_changes []
scope_clean: true
integration_rerun:
  provision: { exit: 0, fixtures: 7, mandatory_refs: 3, transcript_refs: 5, workspaces: 3, oversize_bytes: 20971521 }
  ui_checks: { exit: 0, checks_pass: 20/20, downloads: [RESEARCH_deepseek_harness.md:9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0, RESEARCH_deepseek_harness.md:9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0, RESEARCH_deepseek_harness.md:9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0, RESEARCH_deepseek_harness.md:9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0, W-8BEN_RohanAwhad.pdf:f7a588ad2f5d4147c8f0be7e7089e79082f28be06968c57aca5528065bd92f38, W-8BEN_RohanAwhad.pdf:f7a588ad2f5d4147c8f0be7e7089e79082f28be06968c57aca5528065bd92f38, Reasonable-Explanation-Checklist_RohanAwhad.pdf:b24601db83f1013d55068793ced7aa70070df031933d9b636e3bd17e7083ac6a], route_limits: [missing-path-get:404, oversize-head:413], screenshots: 15, page_errors: 0, unexpected_failures: 0 }
  cleanup: { exit: 0, server_stopped: true, port_closed: true, dsh_home_removed: true, live_sessions_unchanged: true }
disclosure_adjudications:
  display_env_scrub: ACCEPT — disclosed headless environment pin; shipped `canOpenNativePath` is DISPLAY-dependent and `FileRouteAction` fetches `present.open` only with desktop available; reviewer DISPLAY probe reproduced 7 untolerated `/open-in-app/icon/filemanager` 404s and 5 `present.open` GETs (FIX-3a/3b/5), while the scrubbed run has 0 `present.open`, 7 tolerated `/cursor` 404s, 5 attributed `present.host`; no delivered tolerance removed/widened and no plugin behavior hidden; residual WARN M2-01.
  fix1_image_tolerance_unexercised: ACCEPT — spec T-I-15a/§10.2 are path+status-scoped, not occurrence assertions; reviewer run recorded `recorded:false` for both paths, only the 2 existing FIX-5 images were requested, and the matcher stays scoped to the exact decoded paths + 404.
  vacuous_download_windows: ACCEPT — spec Appendix B.8(e) explicitly says request visibility is browser-dependent and requires recording observed requests instead of a fixed count; 7 real downloads with pinned bytes, 0 presented-file API records, activation windows empty; no false claim of tested pre-activation absence.
  fix5_liveness: ACCEPT — FIX-5 log/PDF pins matched before and after the run; cleanup 7/7 sources unchanged; independent post-run hashes match; NC-1/NC-2 prove drift/missing aborts loudly before boot.
  asm013_downloads: ACCEPT — 7 real Playwright downloads (keyboard Enter, pointer, preview headers, FIX-5 row/preview/checklist), every saved artifact re-hashed to the pinned bytes; FIX-5 `[data-pdf-preview]` rendered and PDF bytes came via `api/workspaceFiles/readBytes`, not `api/file`.
findings:
  - id: M2-01
    severity: WARN
    location: integration/lib/common.mjs:108-122,289
    issue: Isolated server is pinned to a no-desktop environment (DISPLAY/WAYLAND_DISPLAY scrubbed), so the rendered gate does not exercise shipped desktop-only open-in-app/present.open traffic; disclosed, no plugin behavior hidden, no tolerance widened.
    required_fix: No M2 code change; keep the disclosed pin, carry the residual to M3/live M-09, and treat desktop-surface coverage as a separate spec question if ever required.
    evidence: Reviewer DISPLAY probe exit 1, 19/20, G5-NETWORK 7 `/open-in-app/icon/filemanager` 404s, 5 `present.open` GETs; scrubbed run exit 0, 0 `present.open`, 7 tolerated `/open-in-app/icon/cursor` 404s, 5 attributed `present.host`; shipped source `dsh-native-command/lib/index.js:205-211` and `dsh-client-ui-deliverables/lib/client.js:623-646`.
  - id: M2-02
    severity: NIT
    location: integration/ui-checks.mjs:317-321,1434-1444
    issue: The two FIX-1 transcript-image 404 tolerances are not exercised on this host (recorded:false); the conditional path is correct and spec-permitted.
    required_fix: None.
    evidence: Reviewer network.json: 2 api/file requests total (FIX-5 images 200); imageToleranceExercised both recorded:false; 10 expected failures all delivered tolerance classes.
  - id: M2-03
    severity: NIT
    location: integration/ui-checks.mjs:386-447
    issue: Repeated activations with the same check+filename overwrite the saved blob (7 records, 5 files); G5-DOWNLOADS re-hashes each record's savedTo, so no false pass, but per-activation artifact retention is weaker.
    required_fix: Optional pass-label/subdir in savedTo or per-record copy.
    evidence: `find $RUN/downloads` shows 5 blobs + downloads.json; all 7 records exist and re-hash to recorded sha256.
  - id: M2-04
    severity: NIT
    location: integration/ui-checks.mjs:801-806,878
    issue: T-I-10 records but does not assert the download control's `Download <basename>` accessible name; it is asserted in T-I-05/T-I-12/T-I-14.
    required_fix: Optional add assertion to T-I-10 or keep cross-check note.
    evidence: T-I-05 reports ariaLabel `Download RESEARCH_deepseek_harness.md`; T-I-10 detail only records downloadControlNames.
  - id: M2-05
    severity: NIT
    location: integration/provision-fixture.mjs:959-986
    issue: T-I-01 records but does not assert the pinned cardinalities (7 fixtures/3 mandatory/5 transcript); a manifest-only omission would not fail the provisioner itself.
    required_fix: Optional assert FIXTURES.length===7, REFERENCED_FILES.length===3, TRANSCRIPT_REFERENCED_FILES.length===5 before status pass.
    evidence: provision.json records 7/3/5; no cardinality assertion in code; current manifest and run are exact.
evidence_file: logs/hai-build-loop/INT-004-download/M2-review.md
notes: No BLOCKER; worktree verify exit 0 with source_changes []; HEAD unchanged at the M1 commit; scope clean. Independent provision/ui/cleanup rerun green: 7 fixtures, 3 refs, 5 transcript entries, 3 workspaces, 20971521-byte sparse oversize; 20/20 UI checks; 7 real downloads all re-hashed to pins; route 404/413; 15 screenshots; 0 page errors/0 unexpected failures; cleanup and idempotent rerun clean. All five disclosures adjudicated ACCEPT; DISPLAY pin is the one WARN (M2-01), plus four non-blocking NITs. Builder evidence cross-checked; only the FIX-1 DISPLAY-side T-I-10 detail differed (G5-NETWORK still failed with 7 filemanager 404s).
