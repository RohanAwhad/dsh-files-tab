# M2 builder evidence — INT-004 integration harness (download surface)

Builder milestone **M2** of `hai-build-loop` for INT-004 (INT-001 + INT-004 spec v6).
This file is builder evidence, not proof: the independent BUILD_REVIEWER re-runs
§12.1 itself and must not trust these summaries.

- Date: 2026-11-03 (America/New_York), session `session-82ba3226-40de-490f-907b-ad28fd4ed013`
- Milestone scope: **integration harness only** (`integration/**`). `client.js`,
  `package.json`, `tests/**`, `spec.md`, `.hai/**`, `index.js`, `cordis.patch.yml`
  and `devlogs.md` were **not** touched by M2.
- No commit was made (HEAD stays `f291bc5…`, the M1 commit).

## 1. Workspace identity

| Fact | Expected | Observed |
| --- | --- | --- |
| source_root (read-only) | `/home/rohan/1_Projects/dsh_plugins/dsh-files-tab` | same |
| worktree_root | `…/dsh-files-tab/.hai-worktrees/INT-004-download` | same |
| branch | `hai/INT-004-download` | same |
| base_commit | `7aec6aebaeebbf8c84b0b44cc63cc2175647c8bb` | ancestor of HEAD |
| HEAD | `f291bc5` (M1 committed) | `f291bc5215e8e968b76c0938339300176086c444` |
| `spec.md` | sha256 `b3f4d112…98d467`, 3792 lines, unmodified | same hash, 3792 lines, not in `git status` |
| `.hai/state.yaml` | sha256 `a1b0f0c2…e22969`, never edited | same hash; sole `.hai` status entry is the pre-existing ` M` |

```
$ python3 /home/rohan/.dsh/skills/hai-build-loop/scripts/worktree.py verify \
    --worktree-root /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-004-download
exit 0
source_changes: []
```

## 2. Files changed

`git status --porcelain` after M2 (before this file was written):

```
 M .hai/state.yaml                        # pre-existing authority delta (hash pinned)
 M integration/cleanup.mjs
 M integration/lib/browser.mjs
 M integration/lib/common.mjs
 M integration/lib/manifest.mjs
 M integration/provision-fixture.mjs
 M integration/ui-checks.mjs
?? logs/hai-build-loop/INT-004-download/M2-builder.md
```

```
$ git diff --stat
 integration/cleanup.mjs           |   5 +-
 integration/lib/browser.mjs       | 127 +++++-
 integration/lib/common.mjs        |  20 +-
 integration/lib/manifest.mjs      |  95 +++-
 integration/provision-fixture.mjs | 281 +++++++++++-
 integration/ui-checks.mjs         | 897 ++++++++++++++++++++++++++++++++++++--
 6 files changed, 1361 insertions(+), 64 deletions(-)
```

No new file under `integration/` was required: every pinned harness change fits the
six existing modules. No run artifacts were created in the worktree (`logs/` gained
only this file); all smoke runs used disposable `/tmp` run dirs.

## 3. What changed, by spec clause

### 3.1 `integration/lib/manifest.mjs` (§10.2)

| Spec pin | Implementation |
| --- | --- |
| FIX-5 fixture record | `FIXTURES[6]`: `id 'FIX-5'`, `sessionId session-dccf40c9-bcfb-4b0c-9169-ff7b55a5547a`, `projectKey --home-rohan-1_Projects--`, `sha256 11f177c2…8771b`, `bytes 410178`, `cwd /home/rohan/1_Projects`, `title 'Fidelity recurring investment failed notice'`, `workspaceListed: true`, `workspaceTitle '1_Projects'` |
| workspace title for the click fallback | every fixture record gained `workspaceTitle` (`dsh_ios_app`, `lightwell`, `1_Projects`); the UI runner and the provisioner read that field instead of the two-name ternary |
| `EXPECTED_ROWS['FIX-5']` | exactly the two pinned rows in render order: checklist (seq 418, index 1, pinned description) then W-8BEN (seq 418, index 0, pinned description) |
| third workspace record | `WORKSPACE_DOC.global.workspaceIds` + `tables.workspaces['3b2d9e30-7c4f-4151-9d8c-2e3f40516273']` — path `/home/rohan/1_Projects`, title `1_Projects`, `sessionIds ['session-dccf40c9-…']`, timestamps `2026-11-03T00:00:00.000Z` |
| `REFERENCED_FILES` = exactly the three mandatory files | FIX-1 markdown `9901f993…`/110268, FIX-5 `W-8BEN_RohanAwhad.pdf` `f7a588ad…`/70995, FIX-5 `Reasonable-Explanation-Checklist_RohanAwhad.pdf` `b24601db…`/523999 |
| new `TRANSCRIPT_REFERENCED_FILES` | the five `/tmp` paths with the pinned `{ path, sha256, bytes }`, no existence requirement |
| three new `COPY` keys | `downloadLabel 'Download {name}'`, `downloadText 'Download'`, `downloadUnavailable "This file's location is unknown, so it cannot be downloaded."` |
| new `SCREENSHOTS` entries | `fix1-row-download.png`, `fix1-preview-download.png`, `fix5-rows.png`, `fix5-pdf-preview-download.png` added (15 total, all existing retained) |
| FIX-5 in `UI_FIXTURES` | derived from `workspaceListed` (now FIX-1, FIX-2, FIX-3a, FIX-3b, FIX-4, FIX-5) |
| scoped 404 tolerance data | new `EXPECTED_IMAGE_404_PATHS` = the two decoded FIX-1 transcript-image paths (the tolerance is applied in `ui-checks.mjs` by decoded `path` **and** status 404) |

### 3.2 `integration/provision-fixture.mjs` (§6.9, §10.2, G-4, T-I-01)

- **Seven fixtures** staged, hashed and asserted (`0444` read-only copies after the
  warm-up restore); the FIX-5 log is copied byte-identically like the other six.
- **Loud preconditions.** New `preconditionFailure()` + `assertFixtureSourcesPresent()`;
  `snapshotLiveSessionsBefore()` and `verifyReferencedFiles()` throw with
  `{ reason: 'fixture-missing' | 'fixture-changed', fixture, path, expected,
  observed, expectedBytes, observedBytes }`. The failure path now also writes the
  JSON to **stdout** (which the gate tees to `provision.json`), so a failed run
  records `status: "fail"`, `reason`, `fixture`, `expected`, `observed` there — the
  ASM-012 requirement — in addition to `provision-error.json`.
- **Three mandatory referenced files only** (`REFERENCED_FILES`), each recorded with
  its owning fixture; a missing/drifted member exits non-zero before any check.
- **Five transcript-referenced paths** recorded verbatim in
  `provision.json.transcriptReferencedFiles` as `{ path, exists }` plus
  `{ sha256, bytes, matchesPin }` only when present; no outcome fails.
- **Transcript image references** (§10.2 note) recorded in
  `provision.json.transcriptImageReferences`: each `{ fixture, raw, resolvedPath,
  exists }`, discovered by decoding the concatenated-frame `.jsonl.zstd` logs
  frame-by-frame (`node:zlib` stops at the first frame, so the reader walks the
  Zstandard magic offsets). Evidence only.
- **`$RUN/oversize.pdf`**: sparse file created with `ftruncate(20971521)` and
  recorded as `{ file, bytes, allocatedBytes: 0, sparse: true }`.
- **Three-workspace validation**: `workspace.json` is validated against the shipped
  `workspaceDomainState`/`workspaceRecord` schema, the workspace count is asserted
  to be 3, listed sessions must equal the six `workspaceListed` fixtures, FIX-3c
  must not be listed, and the document round-trips.
- **Discovery** covers all six listed fixtures (FIX-5 included) using
  `fixture.workspaceTitle` to expand each of the three workspaces; both the sidebar
  listing and "each session opens" are asserted.
- **Server environment pin** (see §7.1): `common.SERVER_ENV_SCRUB` keys are removed
  from the detached server env, and `provision.json.runtime.serverEnv` records that
  the desktop session is pinned absent and why.

### 3.3 `integration/lib/browser.mjs` (§10.1 locator contract)

- `newScenarioPage` creates the context with `acceptDownloads: true` (§6.9) and can
  install the **page-level `fetch`/XHR probe** at document start
  (`context.addInitScript`, wrapped `window.fetch` + `XMLHttpRequest.prototype.open`,
  every call recorded with `via`/`method`/`url`).
- `readFileState`/`readRows` now return, per row, the download control's `state`,
  `href`, `download`, `aria-label`, `title`, `aria-disabled`, visible text, anchor
  count, button count, interactive count, `siblingOfButton`, `insideButton`,
  `buttonInsideAnchor` (the §10.1 reader contract).
- `readSidebarState` returns the same fields for the single
  `[data-dsh-files-preview-download]`, plus `previewDownloadCount`, `pdfPreview`
  (`[data-pdf-preview]`), and `outsideFilesTab`.
- New `readFetchProbe` and `activeElement` readers.
- The runtime menu observer's per-row rule was **revised, not relaxed**: each row
  must have exactly one `button`, exactly one `a[data-dsh-files-download]`, no other
  `button`/`a`/`input`/`select`/`textarea`/`[role="menuitem"]`, and neither control
  may contain the other (T-I-05, §6.6).

### 3.4 `integration/lib/common.mjs`

Only the server-environment pin (§7.1): `SERVER_ENV_SCRUB` + scrubbing in
`startDetachedServer`. No other helper changed.

### 3.5 `integration/cleanup.mjs`

Comment/note wording only (the fixture count is now seven; the note derives its
counts from the manifest instead of saying "six"). Behaviour is unchanged and the
call is still idempotent.

### 3.6 `integration/ui-checks.mjs` (§10.1, §10.4, G-5)

- **Network recording** unchanged in shape, plus per-record `decodedPath` and
  `attribution`, and a new `network.json.apiFileRequests` list classifying every
  `api/file` request by decoded `path`.
- **New tolerances**: exactly one new class — the two decoded FIX-1 transcript-image
  paths, matched by decoded `path` **and** status 404. The three delivered
  `EXPECTED_FAILURES` entries and the aborted-request classes are byte-identical to
  the delivered harness (nothing removed or widened).
- **`fetch-probe.json`**: every page-level `fetch`/XHR call per scenario, plus
  `apiFileCalls` (must be empty).
- **Downloads (§6.9)**: every activation is captured with
  `page.waitForEvent('download')`, saved to `$RUN/downloads/<check>/<suggested
  filename>`, hashed, and recorded in `$RUN/downloads/downloads.json` as
  `{ check, urlPath, suggestedFilename, bytes, sha256, … }` (plus the URL, decoded
  path, saved path and activation request window). A missing download event is a
  loud failure that dumps the observed events/requests — never a weaker proxy.
- **Route limits**: `GET api/file?path=<missing>` and `HEAD api/file?path=<run>/oversize.pdf`
  with `context.request` (the page's authenticated cookie jar), recorded in
  `$RUN/route-limits.json`; the Files rows/preview are asserted unchanged afterwards.
- **Checks**: T-I-02/T-I-03/T-I-04 kept; **T-I-12**, **T-I-13**, **T-I-14**,
  **T-I-15a**, **T-I-15b** added; **T-I-05** and **T-I-10** amended per v6; T-I-06,
  T-I-07, T-I-08, T-I-09, T-I-11 unchanged in substance. Extra harness-level checks
  `G5-DOWNLOADS` (JSON + every saved blob re-hashed) and `T-I-15` (the two named
  route-limit probes plus every activation captured) sit beside the existing
  `G5-PAGE-ERRORS`/`G5-NETWORK`/`G5-SCREENSHOTS`.

## 4. Smoke runs (disposable `/tmp` run dirs, outside the worktree)

Each run is the three commands the gates run, in order, from the worktree root:

```
node integration/provision-fixture.mjs --run-dir "$RUN"
node integration/ui-checks.mjs        --run-dir "$RUN"
node integration/cleanup.mjs          --run-dir "$RUN"
```

Codes were captured **without** a pipe (`cmd > file 2> file; echo $?`) so no gate
masking is involved.

| Pass | RUN | provision | ui-checks | cleanup |
| --- | --- | --- | --- | --- |
| A (final code) | `/tmp/int004-m2-smoke-A` | 0 | 0 (20/20 checks pass) | 0 |
| B (repeat, no code change) | `/tmp/int004-m2-smoke-B` | 0 | 0 (20/20 checks pass) | 0 |

An earlier pass (before three harness bugs and the environment pin were fixed) is
disclosed in §6; it is **not** counted as a passing smoke run.

### 4.1 Provision (run A, `provision.json`)

```
status: pass
runtime.serverEnv: { desktopSession: "absent (pinned)", removedEnvKeys: ["DISPLAY","WAYLAND_DISPLAY"] }
profile: hai-files-tab-fixture   port: 36095   pid: 1653671
tokenUrlFile: /tmp/int004-m2-smoke-A/web-url.txt   mode: 600
```

Seven staged copies (all `0444`, `match: true`):

```
FIX-1  1887bf15b1e0…/963736    FIX-2  cfcbde61acd7…/2254590
FIX-3a 0981f54faf1d…/437614    FIX-3b 725fdf120d74…/1405612
FIX-3c 472b9bc1e4a4…/216281    FIX-4  cac31e5ec109…/49574
FIX-5  11f177c296f2…/410178
```

Three mandatory referenced files (stderr: `mandatory referenced files: 3/3 match their pins`):

```
RESEARCH_deepseek_harness.md                       9901f9930058… 110268  fixture FIX-1
W-8BEN_RohanAwhad.pdf                              f7a588ad2f5d…  70995  fixture FIX-5
Reasonable-Explanation-Checklist_RohanAwhad.pdf    b24601db83f1… 523999  fixture FIX-5
```

Five transcript-referenced paths (stderr: `5 recorded, 0 present on this host`) —
recorded, no failure:

```
/tmp/term_evidence.png            exists:false
/tmp/slack_preview.png            exists:false
/tmp/lw/ef-bakeoff-waterfall.html exists:false
/tmp/lw/shiv_sheet.xlsx           exists:false
/tmp/lw/two-sink-decomposition.md exists:false
```

Oversize probe:

```
{ "file": "/tmp/int004-m2-smoke-A/oversize.pdf", "bytes": 20971521,
  "allocatedBytes": 0, "sparse": true }
```

`workspace.json`: `3 × workspaceRecord.safeParse ok`, `workspaceDomainState.safeParse
ok`, `isoTimestamps: true`, `roundTrip: true`, `workspaceIds.length: 3`,
`listedSessionIds.length: 6`, `fix3cListed: false`.

Discovery (runtime, not just file shape): `FIX-1, FIX-2, FIX-3a, FIX-3b, FIX-4,
FIX-5` opened; sidebar listing exact-title visible for all six with expansions
`dsh_ios_app: already-expanded`, `lightwell: workspace-click`,
`1_Projects: workspace-click`.

Transcript image references (evidence for the expected chat traffic):

```
FIX-1  providers-models-page.png                 → /home/rohan/1_Projects/dsh_ios_app/providers-models-page.png            exists:false
FIX-1  providers-custom-form.png                 → /home/rohan/1_Projects/dsh_ios_app/providers-custom-form.png            exists:false
FIX-5  w8_forms/preview/w8ben_full.png           → /home/rohan/1_Projects/w8_forms/preview/w8ben_full.png                  exists:true
FIX-5  w8_forms/preview/reasonable_explanation_full.png → /home/rohan/1_Projects/w8_forms/preview/reasonable_explanation_full.png exists:true
```

### 4.2 UI checks (run A, `ui-checks.json`)

```
status: pass     checks: 20/20 pass, 0 fail
pageErrors: 0    model-completion requests: 0
network: 259 requests, 10 expected failures, 0 unexpected failures,
         present.open: 0, present.host: 5 (attributed to the shipped delivery card)
fetch probe: 178 calls, 0 with URL path /api/file
selection: every scenario used the localStorage preseed (no sidebar-click fallback)
```

Downloads (`downloads/downloads.json`, saved blobs re-hashed by `G5-DOWNLOADS`):

```
T-I-13  RESEARCH_deepseek_harness.md                110268  9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0
T-I-12  RESEARCH_deepseek_harness.md                110268  9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0   (keyboard Enter)
T-I-12  RESEARCH_deepseek_harness.md                110268  9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0   (pointer click)
T-I-10  RESEARCH_deepseek_harness.md                110268  9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0   (isolation pass)
T-I-14  W-8BEN_RohanAwhad.pdf                        70995  f7a588ad2f5d4147c8f0be7e7089e79082f28be06968c57aca5528065bd92f38   (row)
T-I-14  W-8BEN_RohanAwhad.pdf                        70995  f7a588ad2f5d4147c8f0be7e7089e79082f28be06968c57aca5528065bd92f38   (preview header)
T-I-14  Reasonable-Explanation-Checklist_RohanAwhad.pdf 523999 b24601db83f1013d55068793ced7aa70070df031933d9b636e3bd17e7083ac6a (row)
```

Every suggested filename equals the resolved basename; every saved sha256/byte
count equals the pinned file. Route limits (`route-limits.json`):

```
missing-path-get  GET  api/file?path=%2Ftmp%2Fint004-m2-smoke-A%2Froute-limits-missing.txt  → 404 (expected 404)
oversize-head     HEAD api/file?path=%2Ftmp%2Fint004-m2-smoke-A%2Foversize.pdf (20971521 B)    → 413 (expected 413)
```

`api/file` traffic actually observed (all attributed by decoded path; no presented
file is ever requested):

```
…/w8_forms/preview/w8ben_full.png                   200  shipped chat markdown image (FIX-5 transcript)
…/w8_forms/preview/reasonable_explanation_full.png  200  shipped chat markdown image (FIX-5 transcript)
```

The two FIX-1 absent PNGs were **not requested** by the shipped page in this state
(§7.2); `T-I-15a` records `imageToleranceExercised: [{path, recorded:false}, …]` and
the tolerance stays path+status-scoped.

Screenshots (15/15 exist and are non-empty):

```
fix1-rows fix1-preview fix1-activation-click fix1-activation-enter fix1-activation-space
fix1-row-download fix1-preview-download
fix2-before-backfill fix2-after-backfill fix2-restored-mount
fix4-empty fix3a-scope fix3b-scope
fix5-rows fix5-pdf-preview-download
```

Per-check highlights (details are in `ui-checks.json`):

- **T-I-05**: `rows 1 / buttons 1 / anchors 1 / interactive 2 / nested 0 /
  anchorNestsButton 0`; click, `Enter` and `Space` each open the same preview; the
  row control stays `ready` with the same `href` across all three activations.
- **T-I-10**: row activation produced **0** downloads; the download control produced
  one download and left the sidebar closed and the rows/backfill unchanged;
  `present.host` recorded and attributed; no `present.open`; probe has no `/api/file`.
- **T-I-12**: focus lands on `A[data-dsh-files-download]` inside the row before
  `Enter`; both passes captured; sidebar closed before and after; rows, coordinates,
  backfill and backfill-complete value unchanged; no page error.
- **T-I-13**: exactly one preview-header control, `ready`,
  `download="RESEARCH_deepseek_harness.md"`, `aria-label="Download
  RESEARCH_deepseek_harness.md"`, href decodes to the same absolute path as the row
  control; download hashes to the pin; markdown heading, tab title, session binding,
  rows and backfill unchanged before/after.
- **T-I-14**: rows `418:1:w8_forms/Reasonable-Explanation-Checklist_RohanAwhad.pdf`
  then `418:0:w8_forms/W-8BEN_RohanAwhad.pdf`, both `ready`; both hrefs decode to
  `/home/rohan/1_Projects/w8_forms/<basename>`; the shipped PDF body renders
  (`pdfPreview: 1`) and the single preview-header control downloads the same bytes;
  the checklist row control downloads its own pinned bytes; rows/backfill/sidebar
  unchanged afterwards.
- **T-I-15b**: both probes recorded, then rows/preview/backfill/empty-state/sidebar
  unchanged, `errorCount` still 0 (no plugin-visible error UI, retry or state change).

### 4.3 Cleanup (run A, `cleanup.json`; run B identical)

```
status: pass
server: pid 1653671, wasAlive true, stopped true, method SIGTERM, processGone true
port:   36095, closed true (waitedMs 2)
home:   /tmp/int004-m2-smoke-A/dsh-home existedBefore true, removed true, absentAfter true
sourceFixtures: 7/7 unchanged (sha256 + bytes + mtime)
~/.dsh/sessions: all 7 fixture dirs unchanged; fixturePathChanges 0;
                 externalChangeCount 8 (the human's own live session writing, recorded not attributed)
```

Idempotency (G-6 requirement, second call after the home was removed):

```
$ node integration/cleanup.mjs --run-dir /tmp/int004-m2-smoke-A
exit 0   {"status":"pass","server":"already-gone","home.alreadyAbsent":true,"port.closed":true}
```

Run B cleanup: pid 1655758 killed by SIGTERM, port 44827 closed (1 ms), home removed,
7/7 sources unchanged, 7/7 fixture dirs unchanged, `fixturePathChanges 0`,
`externalChangeCount 3`.

## 5. Negative controls for the loud preconditions (T-I-01/ASM-012)

Run out-of-tree: `integration/` + the four worktree files were copied to
`/tmp/int004-m2-negctl` (with `.hai` symlinked read-only for Playwright) and the copy
of `lib/manifest.mjs` was mutated. The worktree was never modified by these probes.

**NC-1 — drifted FIX-5 pin → `fixture-changed`** (exit 1, stdout carries the failure):

```json
{ "status": "fail", "reason": "fixture-changed", "fixture": "FIX-5",
  "expected": "000…000", "observed": "11f177c296f2…8771b",
  "path": "/home/rohan/.dsh/sessions/--home-rohan-1_Projects--/session-dccf40c9-…/session.v4.jsonl.zstd" }
```

**NC-2 — missing mandatory PDF → `fixture-missing`** (exit 1):

```json
{ "status": "fail", "reason": "fixture-missing", "fixture": "FIX-5",
  "expected": "f7a588ad2f5d…2f38", "observed": null,
  "path": "/home/rohan/1_Projects/w8_forms/DOES-NOT-EXIST_RohanAwhad.pdf" }
```

Both abort before profile creation/boot (no `dsh` process left running), and the
run stops before any check — the FIX-5 PDF checks cannot be skipped or substituted.

## 6. Earlier (discarded) smoke pass — disclosed

The first pass ran before final code and produced `UI_EXIT=1`. Its failures and the
fix for each (all in `integration/**`, none in product code):

| Failure | Cause | Fix |
| --- | --- | --- |
| `T-I-12/13/14: recorder is not defined` | `captureDownload()` referenced the recorder owned by `main()` | recorder hoisted to module scope |
| `T-I-10: no api/present.open request … got 1`; `G5-NETWORK: 7 unexpected failed requests` (`/open-in-app/icon/filemanager`) | the shell has `DISPLAY=:0`, so the shipped open-in-app surface resolves `filemanager` (untolerated icon 404) and the shipped delivery card GETs `api/present.open` for its actions | isolated server pinned to no desktop session (`common.SERVER_ENV_SCRUB`), which is the state the delivered tolerance set was defined against — see §7.1 |
| `T-I-15a: the expected FIX-1 transcript-image request … was recorded` | the shipped chat does not render those tool-payload images, so the 404s are a permission, not a requirement | assert the scoped class conditionally (`recorded: true` ⇒ must be 404 and attributed) |

The product code (`client.js`) was never changed by M2, and no assertion was
weakened, dropped, or replaced by a proxy.

## 7. Disclosures / known risks for the reviewer

### 7.1 Desktop-session pin for the isolated server (most important)

`integration/lib/common.mjs` removes `DISPLAY` and `WAYLAND_DISPLAY` from the
detached server's environment (`SERVER_ENV_SCRUB`), and
`provision.json.runtime.serverEnv` records it. Reason, measured on this host:

- The shipped session-header control (`dsh-client-ui-open-in-app`) picks its
  preferred app from the Host catalog; on Linux `filemanager` (`xdg-open`) only
  resolves when `canOpenNativePath` sees `DISPLAY`/`WAYLAND_DISPLAY`
  (`dsh-native-command/lib/index.js:205-211`). With `DISPLAY` set the page requests
  `/open-in-app/icon/filemanager` (404, **not** in the delivered tolerated set) and
  the shipped delivery card's `FileRouteAction` `fetch`es
  `/api/present.open?sessionId=…&seq=…&index=…` (which T-I-10 asserts never happens).
- Probe against the same isolated instance with the two variables unset reproduced
  the delivered state exactly: `/open-in-app/apps` + `/open-in-app/icon/cursor` (404,
  the delivered tolerance) and **zero** `present.open` requests.
- This removes shipped desktop-only traffic instead of tolerating it; it widens no
  tolerance and pins the environment the spec's complete tolerated set was measured
  in ("no desktop host"). Without the pin, the §12.1 block fails in any
  desktop-enabled shell (measured, §6).

### 7.2 The two FIX-1 transcript-image 404s are not emitted in this state

The shipped chat does not request the two absent PNGs (they appear in tool-call
payloads the chat does not render as images), so the INT-004 tolerance is never
exercised. `T-I-15a` therefore asserts the class is path-scoped, records
`imageToleranceExercised` (`recorded: false`), and would require 404 + attribution
if the browser ever does request them. The tolerance is not widened to other images.

### 7.3 Downloads are not visible as network requests

Chromium's download of a same-origin `<a download>` produces a Playwright `download`
event but **no** `context` `request`/`response` record (measured: 7 downloads, 0
`api/file` request records beyond the two chat images). The harness still records an
activation request window on each download record; that window is consequently
vacuous, and T-I-15a's "presented file without a gesture" rule is enforced over the
records the page actually emits (all of which are attributed by decoded path).

### 7.4 Other facts the reviewer should not miss

- **ASM-013 holds**: keyboard `Enter`, pointer click and the preview-header control
  each fire a real Playwright `download`; the saved bytes match all three pins
  byte-for-byte. No proxy was needed.
- **PDF body**: FIX-5's preview renders the shipped `[data-pdf-preview]` (lazy
  `client.pdf.js` chunk) and the preview-header control is `ready` there; the PDF is
  loaded through the shipped `workspaceFiles.readBytes` RPC, not `api/file`.
- **`$RUN/oversize.pdf` is sparse** (`allocatedBytes: 0`), created with
  `ftruncate`; it is run evidence only. In the gate's §12.1 run it lands under
  `logs/**`, which G-6/G-10 already allowlist.
- **FIX-5 is live**: the pinned log was last written `2026-11-03T14:50` and still
  matches its pin (`11f177c2…`, 410178 B) and both PDFs match theirs at run time;
  the preconditions exist so a future drift aborts loudly (§5) rather than skipping.
- **Transcript image discovery** decodes the concatenated-frame session logs with
  `node:zlib` one frame at a time (FIX-1: 295 frames/700 events, FIX-5: 224
  frames/427 events). It is provisioner evidence and never a precondition.
- **Existing behaviour preserved**: T-I-02…T-I-11 still pass unchanged; the three
  delivered `EXPECTED_FAILURES` and the aborted-request classes are untouched; the
  FIX-3a/FIX-3b/FIX-4 scenarios and screenshots are unchanged.
- **Extra check ids**: `G5-DOWNLOADS` and an umbrella `T-I-15` add assertions on top
  of the named `T-I-15a`/`T-I-15b`; no planned id was removed or renamed.
- **M1-03 edge carried**: the inert control's accessible name for declared paths
  that normalize to empty (`/`, `./`, `///`) is still the raw declared string; the
  spec pins no name for a file-less path and M2 does not touch `client.js`.
- **Run-to-run variance**: run A and run B are numerically identical in every
  harness assertion (20/20 checks, 7 downloads, 259 requests, 10 expected failures,
  0 unexpected, 178 probe calls). Only the ephemeral facts differ (OS-assigned port
  and pid, ports 36095 vs 44827) and the live `~/.dsh/sessions` external-change count
  (8 vs 3 — the human's own session writing concurrently, recorded not attributed).

## 8. Residual / scope

- No stray directories in the worktree: the only new path is this evidence file.
- No commits, no `.hai` writes, no live-profile writes, no `dsh` command with
  `DSH_HOME=$HOME/.dsh`; the five live-profile files were never touched by M2 (the
  harness only reads the fixture sources and stats `~/.dsh/sessions`).
- Run artifacts (both `/tmp` run dirs, the negative-control copies) were removed
  after this evidence was captured; the JSON excerpts above are the retained record.

```
M2_BUILDER_RESULT
status: READY_FOR_REVIEW
head: f291bc5215e8e968b76c0938339300176086c444
worktree_verify: exit 0, source_changes []
files_changed: [integration/lib/manifest.mjs, integration/lib/browser.mjs, integration/lib/common.mjs, integration/provision-fixture.mjs, integration/ui-checks.mjs, integration/cleanup.mjs, logs/hai-build-loop/INT-004-download/M2-builder.md]
```
