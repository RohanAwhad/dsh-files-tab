#!/usr/bin/env node
/**
 * INT-001 + INT-004 rendered UI checks (spec §10.1, §10.4, G-5).
 *
 * Drives the provisioned isolated instance with Playwright: one fresh context per
 * scenario, shipped stores preseeded before boot, semantic locators only. Records
 * the full request log (`network.json`), the document-start `fetch`/XHR probe
 * (`fetch-probe.json`), every download (`downloads/downloads.json` + saved blobs)
 * and the shipped route's 404/413 bounds (`route-limits.json`); emits one JSON
 * document on stdout (teed to ui-checks.json) and writes the G-5 screenshot set.
 * Exit 0 only when every check passes.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import * as browser from './lib/browser.mjs';
import * as common from './lib/common.mjs';
import {
  COPY,
  EXPECTED_IMAGE_404_PATHS,
  EXPECTED_ROWS,
  FIX1_PREVIEW_HEADING,
  FIX3B_ONLY_PATHS,
  FIX3C_ONLY_PATH,
  FIXTURES,
  MODEL_ENDPOINT_SUFFIXES,
  PLUGIN_ID,
  REFERENCED_FILES,
  SCREENSHOTS,
} from './lib/manifest.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WORKTREE_ROOT = path.resolve(HERE, '..');
const RUN_DIR = common.parseRunDir(process.argv);
const DOWNLOAD_DIR = path.join(RUN_DIR, 'downloads');

const checks = [];
const pageErrors = [];
const consoleErrors = [];
const selectionPaths = [];
const screenshotsTaken = new Set();
const fix1Evidence = {
  menuViolations: null,
  accessibleNameOk: false,
  repeatActivation: null,
  rowSetStable: true,
  downloadControlNames: [],
  rowActivationDownloads: 0,
};
const downloads = [];
const downloadEvents = [];
const probeByScenario = new Map();
const routeLimitProbes = [];
const fix5Evidence = {};
const openedFixtures = [];
const recorder = makeRecorder();

function fail(id, description, error) {
  checks.push({ id, description, pass: false, error: String(error?.message ?? error) });
}

function failIfMissing(id, description, error) {
  if (!checks.some((entry) => entry.id === id)) fail(id, description, error);
}

async function check(id, description, fn) {
  try {
    const details = await fn();
    checks.push({ id, description, pass: true, details: details ?? null });
    return details;
  } catch (error) {
    checks.push({
      id,
      description,
      pass: false,
      error: String(error?.message ?? error),
      details: error?.details ?? null,
    });
    return null;
  }
}

function basename(file) {
  const at = Math.max(file.lastIndexOf('/'), file.lastIndexOf('\\'));
  return at === -1 ? file : file.slice(at + 1);
}

function redactUrl(value) {
  return value.replace(/([?&]token=)[^&]+/g, '$1<redacted>');
}

function pathnameOf(value) {
  try {
    return new URL(value).pathname;
  } catch {
    return value;
  }
}

/** Pathname of a page-level probe URL that may be relative (`api/file?…`). */
function probePathname(value) {
  try {
    return new URL(value, 'http://127.0.0.1/').pathname;
  } catch {
    return value;
  }
}

/** Decoded `path` query of a shipped `api/file` URL, else `null`. */
function decodedFilePath(value) {
  try {
    const parsed = new URL(value);
    if (parsed.pathname !== '/api/file') return null;
    return parsed.searchParams.get('path');
  } catch {
    return null;
  }
}

function isAbsoluteWorkspacePath(value) {
  return value.startsWith('/') || /^[A-Za-z]:[/\\]/.test(value) || value.startsWith('\\\\');
}

/**
 * Harness mirror of the pinned resolution rule (§4.2 rule 1), used to know which
 * absolute path a row's declared path must resolve to. The implementation under
 * test is `client.js`'s `absolutePathFor`; this copy is the oracle only.
 */
function absolutePathFor(cwd, declared) {
  const normalized = declared.replace(/\\/g, '/').replace(/^(?:\.\/)+/, '').replace(/\/+$/, '');
  if (normalized === '') return undefined;
  if (isAbsoluteWorkspacePath(normalized)) return normalized;
  if (cwd === undefined || cwd === '') return undefined;
  const root = cwd.replace(/\\/g, '/').replace(/\/+$/, '');
  return `${root}/${normalized}`;
}

/** Harness mirror of `downloadName` (§4.2): the final non-empty segment. */
function downloadNameOf(absolutePath) {
  const trimmed = absolutePath.replace(/[/\\]+$/, '');
  const at = Math.max(trimmed.lastIndexOf('/'), trimmed.lastIndexOf('\\'));
  const name = at === -1 ? trimmed : trimmed.slice(at + 1);
  return name === '' ? undefined : name;
}

function expectedDownloadLabel(name) {
  return COPY.downloadLabel.replace('{name}', name);
}

function referenceFor(absolutePath) {
  return REFERENCED_FILES.find((file) => file.path === absolutePath) ?? null;
}

function rowKey(row) {
  return `${row.seq}:${row.index}:${row.path}`;
}

function rowsEqual(left, right) {
  return JSON.stringify((left ?? []).map(rowKey)) === JSON.stringify((right ?? []).map(rowKey));
}

function controlsEqual(left, right) {
  const shape = (rows) => (rows ?? []).map((row) => ({
    key: rowKey(row),
    state: row.download?.state ?? null,
    href: row.download?.href ?? null,
    name: row.download?.name ?? null,
    ariaLabel: row.download?.ariaLabel ?? null,
  }));
  return JSON.stringify(shape(left)) === JSON.stringify(shape(right));
}

function assertRows(actual, expected, label) {
  common.assert(actual !== null, `${label}: Files view is not mounted`);
  common.assertEqual(actual.map(rowKey), expected.map(rowKey), `${label}: rows (seq:index:path)`);
  expected.forEach((want, index) => {
    const row = actual[index];
    common.assertEqual(row.title, want.path, `${label}: row ${index} title`);
    common.assert(
      (row.text ?? '').includes(basename(want.path)),
      `${label}: row ${index} displays basename ${basename(want.path)}`,
      { text: row.text },
    );
    common.assert(
      (row.ariaLabel ?? '').includes(basename(want.path)),
      `${label}: row ${index} accessible name contains basename`,
      { ariaLabel: row.ariaLabel },
    );
    if (want.description !== undefined) {
      common.assert(
        (row.text ?? '').includes(want.description),
        `${label}: row ${index} displays the newest description`,
        { text: row.text, description: want.description },
      );
      common.assert(
        (row.ariaLabel ?? '').includes(want.description),
        `${label}: row ${index} accessible name contains the newest description`,
        { ariaLabel: row.ariaLabel },
      );
    }
  });
}

/**
 * Assert one row's INT-004 download surface (T-I-05 row shape): exactly one
 * activation button, exactly one `a[data-dsh-files-download]` as its sibling, no
 * other interactive element, and the ready control's URL/name/accessible name.
 */
function assertRowDownload(row, { label, absolutePath, name }) {
  const download = row.download;
  common.assert(download !== null && download !== undefined, `${label}: row has a download control`);
  common.assertEqual(download.tag, 'A', `${label}: download control is an anchor`);
  common.assertEqual(download.anchorCount, 1, `${label}: exactly one download anchor in the row`);
  common.assertEqual(download.buttonCount, 1, `${label}: exactly one activation button in the row`);
  common.assertEqual(download.interactiveCount, 2, `${label}: no other interactive element in the row`);
  common.assert(download.siblingOfButton === true, `${label}: download anchor is a sibling of the button`, download);
  common.assert(download.insideButton === false, `${label}: download anchor is not inside the button`);
  common.assert(download.buttonInsideAnchor === false, `${label}: activation button is not inside the anchor`);
  common.assertEqual(download.state, 'ready', `${label}: download control state`);
  common.assertEqual(download.name, name, `${label}: anchor download name`);
  common.assertEqual(download.ariaLabel, expectedDownloadLabel(name), `${label}: anchor accessible name`);
  common.assertEqual(download.text, COPY.downloadText, `${label}: visible download copy`);
  common.assert(typeof download.href === 'string' && download.href.length > 0, `${label}: ready anchor carries href`);
  common.assertEqual(decodedFilePath(download.href), absolutePath, `${label}: href decodes to the resolved absolute path`);
  common.assertEqual(download.title, null, `${label}: ready anchor carries no unavailable title`);
  return download;
}

function assertNoMenuViolations(violations, label) {
  common.assert(
    Array.isArray(violations) && violations.length === 0,
    `${label}: menu/action/extra-interactive element appeared inside [data-dsh-files-tab]`,
    { violations },
  );
}

async function screenshot(page, name) {
  const file = await browser.screenshot(page, RUN_DIR, name);
  screenshotsTaken.add(name);
  return file;
}

async function waitForSidebarTab(page, timeout = 20_000) {
  await page.locator('[data-sidebar-right-open]').waitFor({ state: 'visible', timeout });
  await page.waitForFunction(
    () => document.querySelectorAll('span[data-sidebar-right-tab]').length > 0,
    undefined,
    { timeout },
  );
}

async function waitForPreviewDownloadControl(page, timeout = 30_000) {
  await page.locator('[data-dsh-files-preview-download]').first().waitFor({ state: 'visible', timeout });
}

async function waitForPdfPreview(page, timeout = 90_000) {
  await page.locator('[data-pdf-preview]').first().waitFor({ state: 'visible', timeout });
}

async function readSidebarTabs(page) {
  return page.evaluate(() => [...document.querySelectorAll('span[data-sidebar-right-tab]')].map((span) => {
    const occurrence = span.getAttribute('data-sidebar-right-occurrence');
    return { text: (span.textContent ?? '').trim(), occurrence };
  }));
}

function makeRecorder() {
  const records = [];
  const byRequest = new Map();
  return {
    records,
    attach(context) {
      context.on('request', (request) => {
        const record = {
          method: request.method(),
          url: redactUrl(request.url()),
          resourceType: request.resourceType(),
          status: null,
          failed: null,
          expectedFailureReason: null,
          attribution: null,
        };
        records.push(record);
        byRequest.set(request, record);
      });
      context.on('response', (response) => {
        const record = byRequest.get(response.request());
        if (record !== undefined && record.status === null) record.status = response.status();
      });
      context.on('requestfailed', (request) => {
        const record = byRequest.get(request);
        if (record !== undefined) record.failed = request.failure()?.errorText ?? 'failed';
      });
    },
  };
}

const EXPECTED_FAILURES = [
  {
    match: (url) => pathnameOf(url) === '/open-in-app/icon/cursor',
    reason: 'shipped open-in-app icon probe: this host has no desktop host; not plugin traffic',
  },
  {
    match: (url) => pathnameOf(url) === '/api/changes.summary',
    reason:
      'shipped workspace-changes summary returns 404 for a copied fixture session without a change projection; '
      + 'the request originates in shipped client rows, not this plugin (client.js has no HTTP)',
  },
  {
    match: (url) => pathnameOf(url) === '/favicon.ico',
    reason: 'browser favicon request; the shipped page declares no favicon',
  },
  {
    // INT-004's single new tolerated class: the two decoded FIX-1 transcript-image
    // paths, scoped by decoded `path` *and* status 404 (no blanket 404/image ignore).
    match: (url, record) => EXPECTED_IMAGE_404_PATHS.includes(decodedFilePath(url))
      && (record?.status === 404 || /404/.test(record?.failed ?? '')),
    reason:
      'shipped chat markdown image for a FIX-1 transcript reference that is absent on disk '
      + '(spec §10.1/§10.2: the only failure tolerance INT-004 adds, path-scoped)',
  },
];

function transcriptImagePaths(provision) {
  const paths = new Map();
  for (const entry of provision.transcriptImageReferences ?? []) {
    paths.set(entry.resolvedPath, entry);
  }
  return paths;
}

/** Download activations, as request-index windows, for the presented-file claim. */
function downloadWindows() {
  return downloads.map((entry) => ({
    check: entry.check,
    decodedPath: entry.decodedPath,
    activationStartIndex: entry.activationStartIndex,
    activationEndIndex: entry.activationEndIndex,
  }));
}

function expectedFailureReason(record, index, context) {
  for (const entry of EXPECTED_FAILURES) {
    if (entry.match(record.url, record)) return entry.reason;
  }
  const decoded = decodedFilePath(record.url);
  if (decoded !== null) {
    const claimed = context.windows.some(
      (window) => window.decodedPath === decoded
        && index >= window.activationStartIndex
        && index <= window.activationEndIndex,
    );
    if (claimed) return "download activation's own api/file request (spec §10.1; recorded, never plugin traffic)";
    const image = context.transcriptImages.get(decoded);
    if (image !== undefined) {
      return `shipped chat markdown image for a ${image.fixture} transcript reference (spec §10.1; expected shipped traffic)`;
    }
  }
  if (record.failed !== null) {
    const pathname = pathnameOf(record.url);
    if (pathname === '/plugins/events') return 'shipped HMR event stream aborted on page/context close';
    if (/ERR_ABORTED|NS_BINDING_ABORTED/.test(record.failed)) return 'request aborted by page/context close';
  }
  return null;
}

function writeDownloadsEvidence() {
  common.writeJson(path.join(DOWNLOAD_DIR, 'downloads.json'), {
    generatedAt: common.isoNow(),
    runDir: RUN_DIR,
    note:
      'Every Playwright download of a row or preview-header control: the suggested filename, the saved '
      + 'bytes and their sha256 (spec §6.9). Blobs are run evidence only and are never committed.',
    downloads,
    observedDownloadEvents: downloadEvents,
  });
}

/**
 * Capture one activation's Playwright `download` event, save the blob under
 * `$RUN/downloads/<check>/<suggested filename>`, hash it and assert the pinned
 * expectations. A missing event is a loud failure with the observed evidence —
 * never a weaker substitution (ASM-013).
 */
async function captureDownload(page, { check: checkId, activation, label, expected = {} }) {
  const startIndex = recorder.records.length;
  const eventsBefore = downloadEvents.length;
  let download;
  try {
    [download] = await Promise.all([
      page.waitForEvent('download', { timeout: 30_000 }),
      activation(),
    ]);
  } catch (error) {
    throw new common.HarnessError(
      `${checkId}: no Playwright download event for ${label} (ASM-013)`,
      {
        check: checkId,
        label,
        pageUrl: page.url(),
        observedDownloadEvents: downloadEvents.slice(eventsBefore),
        lastRequests: recorder.records.slice(-10),
        cause: String(error?.message ?? error),
        note: 'Playwright/Chromium did not emit a download event for the same-origin <a download>; '
          + 'the assertion is not weakened and no proxy substitutes for it',
      },
    );
  }
  const suggestedFilename = download.suggestedFilename();
  const url = download.url();
  const decodedPath = decodedFilePath(url);
  const dir = path.join(DOWNLOAD_DIR, checkId);
  common.ensureDir(dir);
  const savedTo = path.join(dir, suggestedFilename);
  await download.saveAs(savedTo);
  const failure = await download.failure();
  const bytes = common.statOf(savedTo).size;
  const sha256 = common.sha256File(savedTo);
  const record = {
    check: checkId,
    label,
    urlPath: pathnameOf(url),
    url: redactUrl(url),
    decodedPath,
    suggestedFilename,
    savedTo,
    bytes,
    sha256,
    downloadFailure: failure,
    activationStartIndex: startIndex,
    activationEndIndex: recorder.records.length,
  };
  downloads.push(record);
  writeDownloadsEvidence();
  if (expected.suggestedFilename !== undefined) {
    common.assertEqual(suggestedFilename, expected.suggestedFilename, `${checkId}: suggested filename`);
  }
  if (expected.decodedPath !== undefined) {
    common.assertEqual(decodedPath, expected.decodedPath, `${checkId}: download URL decodes to the presented file`);
  }
  if (expected.bytes !== undefined) common.assertEqual(bytes, expected.bytes, `${checkId}: saved bytes`);
  if (expected.sha256 !== undefined) {
    common.assertEqual(sha256, expected.sha256, `${checkId}: saved bytes sha256`);
  }
  return record;
}

async function collectFetchProbe(page, label) {
  try {
    probeByScenario.set(label, await browser.readFetchProbe(page));
  } catch {
    probeByScenario.set(label, []);
  }
}

async function closeScenario(scenario, label) {
  await collectFetchProbe(scenario.page, label);
  await scenario.context.close();
}

function allProbeCalls() {
  const calls = [];
  for (const [scenario, entries] of probeByScenario.entries()) {
    for (const entry of entries) calls.push({ scenario, ...entry });
  }
  return calls;
}

async function main() {
  const provisionFile = fs.existsSync(path.join(RUN_DIR, 'provision.json'))
    ? path.join(RUN_DIR, 'provision.json')
    : path.join(RUN_DIR, 'provision-evidence.json');
  common.assert(fs.existsSync(provisionFile), `missing ${provisionFile}; run provision-fixture.mjs first`);
  const provision = common.readJson(provisionFile);
  common.assert(provision.status === 'pass', 'provisioning did not pass; refusing to run rendered checks');

  const { url: tokenUrl } = common.readWebUrl(RUN_DIR);
  const pid = common.readPid(path.join(RUN_DIR, 'web.pid'));
  common.assert(pid !== null && common.pidAlive(pid), 'the isolated web server recorded in web.pid is not running');
  const oversizeFile = provision.oversizeProbe?.file ?? path.join(RUN_DIR, 'oversize.pdf');
  common.assert(
    fs.existsSync(oversizeFile) && common.statOf(oversizeFile).size === 20971521,
    `missing the 20971521-byte oversize probe file ${oversizeFile}; re-run provision-fixture.mjs`,
  );
  const transcriptImages = transcriptImagePaths(provision);

  const browserInstance = await browser.launchBrowser();
  const scenarioLabels = [];
  try {
    const openScenario = async ({
      fixture,
      label,
      view,
      initObserver = false,
      initMenuObserver = false,
      waitForTitle = true,
      fallback = true,
    }) => {
      scenarioLabels.push(label);
      openedFixtures.push(fixture);
      let selectionPath = view === 'files' ? 'preseed-restored-view' : 'preseed';
      const created = await browser.newScenarioPage(browserInstance, {
        tokenUrl,
        sessionId: fixture.sessionId,
        view,
        initObserver,
        initMenuObserver,
        initFetchProbe: true,
        onPage: (page, context) => {
          recorder.attach(context);
          context.on('download', (download) => {
            downloadEvents.push({
              scenario: label,
              suggestedFilename: download.suggestedFilename(),
              url: redactUrl(download.url()),
            });
          });
          page.on('pageerror', (error) => pageErrors.push({ label, error: String(error) }));
          page.on('console', (message) => {
            if (message.type() === 'error') consoleErrors.push({ label, text: message.text() });
          });
        },
      });
      const { context, page } = created;
      await browser.dismissFirstRun(page);
      try {
        if (view === 'files') {
          await browser.waitForFilesRoot(page, 60_000);
          if (waitForTitle) await browser.waitForSessionTitle(page, fixture.title);
        } else {
          await browser.waitForTabs(page, 60_000);
          if (waitForTitle) await browser.waitForSessionTitle(page, fixture.title);
        }
      } catch (error) {
        if (!fallback) throw error;
        // The pinned manifest owns the workspace title (§10.2), so a third
        // workspace cannot break the sidebar-click fallback.
        const workspaceTitle = fixture.workspaceTitle;
        try {
          await page.getByText(workspaceTitle, { exact: true }).first().click({ timeout: 5_000 });
        } catch {
          // Workspace may already be expanded.
        }
        await page.getByText(fixture.title, { exact: true }).first().click({ timeout: 10_000 });
        await browser.waitForTabs(page, 60_000);
        await browser.waitForSessionTitle(page, fixture.title);
        selectionPath = 'sidebar-click-fallback';
      }
      selectionPaths.push({ scenario: label, path: selectionPath });
      return { context, page, selectionPath };
    };

    // ---------------------------------------------------------------- FIX-1
    const fix1Fixture = FIXTURES[0];
    const fix1Path = EXPECTED_ROWS['FIX-1'][0].path;
    const fix1Absolute = absolutePathFor(fix1Fixture.cwd, fix1Path);
    const fix1Reference = referenceFor(fix1Absolute);
    common.assert(fix1Reference !== null, `FIX-1's presented file is missing from the mandatory referenced set`);
    let fix1 = null;
    try {
      fix1 = await openScenario({ fixture: fix1Fixture, label: 'fix1', initMenuObserver: true });
      const { page } = fix1;
      const tabsBefore = await browser.readTabs(page);
      const styleCount = await page.locator(`style[data-plugin="${PLUGIN_ID}"]`).count();

      const mounted = await check('T-I-02', 'FIX-1 tab strip order, module-executed marker, Files mount', async () => {
        common.assertEqual(tabsBefore.map((tab) => tab.text), ['Chat', 'Files', 'Trajectory'], 'tab strip order');
        common.assert(tabsBefore[0].selected === true && tabsBefore[1].selected === false, 'Chat is selected before activation', { tabsBefore });
        common.assert(styleCount > 0, `style[data-plugin="${PLUGIN_ID}"] is present (module executed)`);
        await browser.clickFiles(page);
        await browser.waitForTerminal(page);
        const state = await browser.readFileState(page);
        common.assert(state !== null, 'Files view root mounted');
        common.assert(pageErrors.length === 0, 'no uncaught page errors so far', { pageErrors });
        return { tabsBefore, styleCount, backfill: state.backfill };
      });
      if (mounted === null) throw new Error('T-I-02 failed; skipping the dependent FIX-1 checks');

      const rowsBefore = await browser.readRows(page);
      await screenshot(page, 'fix1-rows.png');
      await check('T-I-03', 'FIX-1 rows: one collapsed row with the newest description and coordinates', async () => {
        assertRows(rowsBefore, EXPECTED_ROWS['FIX-1'], 'FIX-1');
        common.assertEqual(rowsBefore.length, 1, 'FIX-1 row count');
        return { rows: rowsBefore };
      });

      await check('T-I-04', 'FIX-1 preview opens the right-sidebar markdown viewer for the viewed session', async () => {
        const rowButton = page.locator('[data-dsh-files-row] button').first();
        await rowButton.click({ timeout: 10_000 });
        await waitForSidebarTab(page);
        const sidebar = await browser.readSidebarState(page);
        common.assert(sidebar.sessionId === fix1Fixture.sessionId, 'right sidebar is bound to the viewed session', sidebar);
        common.assertEqual(sidebar.titleText, basename(fix1Path), 'preview tab title is the basename');
        common.assert(sidebar.docMarkdown > 0, 'markdown preview body is rendered');
        common.assert(sidebar.markdownText.includes(FIX1_PREVIEW_HEADING), 'preview heading text is present');
        const rowsAfter = await browser.readRows(page);
        common.assert(rowsEqual(rowsBefore, rowsAfter), 'row set and order are unchanged after preview', { before: rowsBefore, after: rowsAfter });
        await screenshot(page, 'fix1-preview.png');
        return {
          sessionId: sidebar.sessionId,
          tabTitle: sidebar.titleText,
          docPreview: sidebar.docPreview,
          docMarkdown: sidebar.docMarkdown,
          heading: FIX1_PREVIEW_HEADING,
        };
      });

      // -------------------------------------------------- T-I-13 (INT-004)
      await check('T-I-13', 'FIX-1 preview-header download: single ready control, pinned bytes, no state change', async () => {
        await waitForSidebarTab(page);
        await waitForPreviewDownloadControl(page);
        const sidebar = await browser.readSidebarState(page);
        const stateBefore = await browser.readFileState(page);
        common.assertEqual(sidebar.sessionId, fix1Fixture.sessionId, 'sidebar still bound to the viewed session');
        common.assertEqual(sidebar.previewDownloadCount, 1, 'exactly one preview-header download control');
        const control = sidebar.previewDownload;
        common.assert(control !== null, 'the preview-header control is mounted');
        common.assertEqual(control.tag, 'A', 'preview-header control is an anchor');
        common.assert(control.outsideFilesTab === true, 'preview-header control lives outside [data-dsh-files-tab]');
        common.assertEqual(control.state, 'ready', 'preview-header control state');
        common.assertEqual(control.name, basename(fix1Path), 'preview-header download name');
        common.assertEqual(control.ariaLabel, expectedDownloadLabel(basename(fix1Path)), 'preview-header accessible name');
        common.assertEqual(control.text, COPY.downloadText, 'preview-header visible copy');
        common.assertEqual(decodedFilePath(control.href), fix1Absolute, 'preview-header href decodes to the same absolute path as the row control');
        const rowControl = stateBefore.rows[0].download;
        common.assert(rowControl !== null, 'the row control is still mounted');
        common.assertEqual(decodedFilePath(rowControl.href), decodedFilePath(control.href), 'row and preview-header hrefs address the same path');

        const record = await captureDownload(page, {
          check: 'T-I-13',
          label: 'fix1 preview-header control',
          activation: () => page.locator('[data-dsh-files-preview-download]').click({ timeout: 10_000 }),
          expected: {
            suggestedFilename: basename(fix1Path),
            decodedPath: fix1Absolute,
            bytes: fix1Reference.bytes,
            sha256: fix1Reference.sha256,
          },
        });
        const sidebarAfter = await browser.readSidebarState(page);
        const stateAfter = await browser.readFileState(page);
        await screenshot(page, 'fix1-preview-download.png');
        common.assertEqual(sidebarAfter.sessionId, sidebar.sessionId, 'sidebar binding unchanged after the download');
        common.assertEqual(sidebarAfter.titleText, sidebar.titleText, 'preview tab title unchanged after the download');
        common.assertEqual(sidebarAfter.docMarkdown, sidebar.docMarkdown, 'preview body unchanged after the download');
        common.assert(
          sidebarAfter.markdownText.includes(FIX1_PREVIEW_HEADING),
          'preview heading still present after the download',
        );
        common.assert(rowsEqual(stateBefore.rows, stateAfter.rows), 'row set/order unchanged after the download');
        common.assertEqual(stateAfter.backfill, stateBefore.backfill, 'backfill value unchanged after the download');
        return {
          control,
          rowControl,
          download: record,
          sidebarBefore: { sessionId: sidebar.sessionId, tabTitle: sidebar.titleText, docMarkdown: sidebar.docMarkdown },
          sidebarAfter: { sessionId: sidebarAfter.sessionId, tabTitle: sidebarAfter.titleText, docMarkdown: sidebarAfter.docMarkdown },
          backfill: stateAfter.backfill,
        };
      });

      // -------------------------------------------------- T-I-12 (INT-004)
      await check('T-I-12', 'FIX-1 row download: keyboard and pointer passes, pinned bytes, no preview/state change', async () => {
        const closed = await browser.closeRightSidebar(page);
        const stateBefore = await browser.readFileState(page);
        const sidebarBefore = await browser.readSidebarState(page);
        const pageErrorsBefore = pageErrors.length;
        const row = stateBefore.rows[0];
        const download = assertRowDownload(row, {
          label: 'FIX-1 row 0',
          absolutePath: fix1Absolute,
          name: basename(fix1Path),
        });
        const anchor = page.locator('[data-dsh-files-row] a[data-dsh-files-download]').first();
        await anchor.focus({ timeout: 10_000 });
        const focused = await browser.activeElement(page);
        common.assertEqual(focused?.attribute, 'data-dsh-files-download', 'the row anchor holds focus before Enter');
        common.assert(focused?.inRow === true, 'the focused element is inside a Files row');

        const keyboard = await captureDownload(page, {
          check: 'T-I-12',
          label: 'fix1 row control (keyboard Enter)',
          activation: () => page.keyboard.press('Enter'),
          expected: {
            suggestedFilename: basename(fix1Path),
            decodedPath: fix1Absolute,
            bytes: fix1Reference.bytes,
            sha256: fix1Reference.sha256,
          },
        });
        const pointer = await captureDownload(page, {
          check: 'T-I-12',
          label: 'fix1 row control (pointer click)',
          activation: () => anchor.click({ timeout: 10_000 }),
          expected: {
            suggestedFilename: basename(fix1Path),
            decodedPath: fix1Absolute,
            bytes: fix1Reference.bytes,
            sha256: fix1Reference.sha256,
          },
        });
        const stateAfter = await browser.readFileState(page);
        const sidebarAfter = await browser.readSidebarState(page);
        await screenshot(page, 'fix1-row-download.png');
        common.assertEqual(sidebarAfter.open, false, 'no preview opened by the download control');
        common.assertEqual(sidebarBefore.open, false, 'the sidebar was closed before the download passes', { closed });
        common.assert(rowsEqual(stateBefore.rows, stateAfter.rows), 'row set/order/coordinates unchanged', {
          before: stateBefore.rows.map(rowKey),
          after: stateAfter.rows.map(rowKey),
        });
        common.assertEqual(stateAfter.backfill, stateBefore.backfill, 'backfill value unchanged');
        common.assertEqual(pageErrors.length, pageErrorsBefore, 'no page error during the download passes');
        return {
          download,
          focused,
          passes: { keyboard, pointer },
          sidebarBefore: sidebarBefore.open,
          sidebarAfter: sidebarAfter.open,
          backfill: stateAfter.backfill,
          rowControls: stateAfter.rows.map((entry) => entry.download),
        };
      });

      // -------------------------------------------------- T-I-05 (amended)
      await check('T-I-05', 'FIX-1 row DOM: one button + one sibling download anchor; click/Enter/Space activations', async () => {
        const rowButton = page.locator('[data-dsh-files-row] button').first();
        const stateBefore = await browser.readFileState(page);
        const rowShape = stateBefore.rows[0];
        const download = assertRowDownload(rowShape, {
          label: 'FIX-1 row 0',
          absolutePath: fix1Absolute,
          name: basename(fix1Path),
        });
        const activations = [];
        const activate = async (label, action) => {
          const close = await browser.closeRightSidebar(page);
          await rowButton.focus();
          await action();
          await waitForSidebarTab(page);
          const tabs = await readSidebarTabs(page);
          const state = await browser.readFileState(page);
          activations.push({
            label,
            closedBefore: close,
            sidebarTabs: tabs.map((tab) => tab.text),
            rows: state.rows.map(rowKey),
            controls: state.rows.map((entry) => entry.download),
          });
          await screenshot(page, `fix1-activation-${label}.png`);
        };
        await activate('click', async () => { await rowButton.click({ timeout: 10_000 }); });
        await activate('enter', async () => { await page.keyboard.press('Enter'); });
        await activate('space', async () => { await page.keyboard.press('Space'); });
        for (const activation of activations) {
          common.assertEqual(activation.rows, rowsBefore.map(rowKey), `${activation.label}: row set/order unchanged`);
          common.assert(
            activation.sidebarTabs.some((title) => title === basename(fix1Path)),
            `${activation.label}: preview tab titled with the basename`,
            activation,
          );
          common.assert(
            controlsEqual(activation.controls, [download]),
            `${activation.label}: download control unchanged (ready, same href) across activations`,
            { before: download, after: activation.controls },
          );
        }
        const violations = await browser.readMenuObserver(page);
        const menuCount = await page.locator(
          '[data-dsh-files-tab] [data-dsh-files-menu], [data-dsh-files-tab] [data-dsh-files-action], '
          + '[data-dsh-files-tab] [role="menu"], [data-dsh-files-tab] [role="menuitem"]',
        ).count();
        common.assertEqual(menuCount, 0, 'no menu/action selectors inside the Files view');
        assertNoMenuViolations(violations, 'FIX-1');
        const interactive = await page.locator('[data-dsh-files-tab]').evaluate((root) => ({
          rows: root.querySelectorAll('[data-dsh-files-row]').length,
          buttons: root.querySelectorAll('[data-dsh-files-row] button').length,
          anchors: root.querySelectorAll('[data-dsh-files-row] a[data-dsh-files-download]').length,
          interactive: root.querySelectorAll('[data-dsh-files-row] button, [data-dsh-files-row] a, [data-dsh-files-row] input, [data-dsh-files-row] select, [data-dsh-files-row] textarea').length,
          nested: [...root.querySelectorAll('[data-dsh-files-row] button')].filter((button) => button.querySelector('button, a, input, select, textarea') !== null).length,
          anchorNestsButton: [...root.querySelectorAll('[data-dsh-files-row] a[data-dsh-files-download]')]
            .filter((anchor) => anchor.querySelector('button, a, input, select, textarea') !== null).length,
        }));
        common.assertEqual(interactive.buttons, interactive.rows, 'exactly one activation button per row');
        common.assertEqual(interactive.anchors, interactive.rows, 'exactly one download anchor per row');
        common.assertEqual(interactive.interactive, interactive.rows * 2, 'no other interactive element in a row');
        common.assertEqual(interactive.nested, 0, 'no nested interactive control inside a row button');
        common.assertEqual(interactive.anchorNestsButton, 0, 'no nested interactive control inside a download anchor');
        fix1Evidence.menuViolations = violations;
        return { activations, menuCount, interactive, download };
      });

      const activationState = await browser.readFileState(page);
      fix1Evidence.accessibleNameOk = (activationState?.rows ?? []).every((row) => {
        const excerpt = EXPECTED_ROWS['FIX-1'].find((expected) => expected.path === row.path);
        return excerpt !== undefined
          && (row.ariaLabel ?? '').includes(basename(excerpt.path))
          && (excerpt.description === undefined || (row.ariaLabel ?? '').includes(excerpt.description));
      });
      fix1Evidence.rowSetStable = rowsEqual(rowsBefore, activationState?.rows);
      fix1Evidence.downloadControlNames = (activationState?.rows ?? []).map((row) => ({
        path: row.path,
        state: row.download?.state ?? null,
        ariaLabel: row.download?.ariaLabel ?? null,
        text: row.download?.text ?? null,
      }));

      await check('T-I-10', 'Viewer-only negative surface (network + DOM + repeat activation + download isolation)', async () => {
        await browser.closeRightSidebar(page);
        const downloadsBefore = downloadEvents.length;
        const rowButton = page.locator('[data-dsh-files-row] button').first();
        await rowButton.click({ timeout: 10_000 });
        await waitForSidebarTab(page);
        const first = await readSidebarTabs(page);
        await rowButton.click({ timeout: 10_000 });
        await page.waitForTimeout(400);
        const second = await readSidebarTabs(page);
        const downloadsAfterRowActivation = downloadEvents.length;
        const presentOpen = recorder.records.filter((record) => pathnameOf(record.url) === '/api/present.open');
        const presentHost = recorder.records.filter((record) => pathnameOf(record.url) === '/api/present.host');
        const probeCalls = await browser.readFetchProbe(page);
        const probeFileCalls = probeCalls.filter((call) => probePathname(call.url) === '/api/file');
        const menuSeen = await browser.readMenuObserver(page);
        const state = await browser.readFileState(page);
        const downloadAnchors = await page.locator('[data-dsh-files-tab] a[data-dsh-files-download]').count();
        common.assertEqual(presentOpen.length, 0, 'no api/present.open request during the run');
        assertNoMenuViolations(menuSeen, 'T-I-10');
        common.assert(fix1Evidence.accessibleNameOk === true, 'row accessible names contain basename and description');
        common.assert(fix1Evidence.rowSetStable === true, 'row set unchanged across all activations');
        common.assertEqual(
          second.map((tab) => tab.text),
          first.map((tab) => tab.text),
          'activating twice re-opens the same preview',
        );
        common.assertEqual(downloadAnchors, 1, 'exactly one download control in the view');
        common.assertEqual(downloadsAfterRowActivation, downloadsBefore, 'activating the row triggered no download');
        common.assertEqual(probeFileCalls.length, 0, 'the page-level fetch/XHR probe contains no /api/file call', { probeFileCalls });
        fix1Evidence.rowActivationDownloads = downloadsAfterRowActivation - downloadsBefore;
        // Activating the download control must not open or change the preview.
        await browser.closeRightSidebar(page);
        const beforeDownloadControl = await browser.readFileState(page);
        const downloadControlActivation = await captureDownload(page, {
          check: 'T-I-10',
          label: 'fix1 row control (download isolation)',
          activation: () => page.locator('[data-dsh-files-row] a[data-dsh-files-download]').first().click({ timeout: 10_000 }),
          expected: {
            suggestedFilename: basename(fix1Path),
            decodedPath: fix1Absolute,
            bytes: fix1Reference.bytes,
            sha256: fix1Reference.sha256,
          },
        });
        const sidebarAfter = await browser.readSidebarState(page);
        const afterDownloadControl = await browser.readFileState(page);
        common.assertEqual(sidebarAfter.open, false, 'activating the download control did not open the preview');
        common.assert(
          rowsEqual(beforeDownloadControl.rows, afterDownloadControl.rows),
          'activating the download control did not change the row set',
        );
        common.assertEqual(
          afterDownloadControl.backfill,
          beforeDownloadControl.backfill,
          'activating the download control did not change the backfill state',
        );
        fix1Evidence.repeatActivation = { first, second };
        return {
          presentOpenRequests: presentOpen,
          presentHostRequests: presentHost.map((record) => ({
            url: record.url,
            status: record.status,
            attribution: 'shipped delivery card (§3.3 item 6); expected page traffic, not plugin traffic',
          })),
          probeFileCalls,
          probeCallCount: probeCalls.length,
          menuSeen,
          repeatActivation: { first, second },
          downloads: { before: downloadsBefore, afterRowActivation: downloadsAfterRowActivation, control: downloadControlActivation },
          downloadControlNames: fix1Evidence.downloadControlNames,
          rows: state.rows.map(rowKey),
        };
      });
    } catch (error) {
      for (const id of ['T-I-02', 'T-I-03', 'T-I-04', 'T-I-05', 'T-I-10', 'T-I-12', 'T-I-13']) {
        failIfMissing(id, `FIX-1 scenario failed: ${id}`, error);
      }
    } finally {
      if (fix1 !== null) await closeScenario(fix1, 'fix1');
    }

    // ---------------------------------------------------------------- FIX-2
    try {
      const fix2 = await openScenario({ fixture: FIXTURES[1], label: 'fix2' });
      const { page } = fix2;
      try {
        await page.waitForTimeout(600);
        const scrollBefore = await page.locator('[data-conversation-scroll]').evaluate((element) => ({
          scrollTop: element.scrollTop,
          scrollHeight: element.scrollHeight,
          clientHeight: element.clientHeight,
        }));
        await page.evaluate(() => {
          window.__chatScrollEvents = [];
          const element = document.querySelector('[data-conversation-scroll]');
          window.__chatScrollElement = element;
          if (element !== null) {
            element.addEventListener('scroll', () => {
              window.__chatScrollEvents.push({ top: element.scrollTop });
            }, { passive: true });
          }
        });
        await browser.installObserverNow(page);
        await browser.clickFiles(page);
        const firstPaint = await browser.readFileState(page);
        await screenshot(page, 'fix2-before-backfill.png');
        await browser.waitForTerminal(page);
        const states = await browser.readObserver(page);
        const finalState = await browser.readFileState(page);
        const scrollEvents = await page.evaluate(() => window.__chatScrollEvents ?? []);
        const scrollDuringFiles = await page.evaluate(() => ({
          elementPresent: window.__chatScrollElement !== null,
          scrollTop: window.__chatScrollElement?.scrollTop ?? null,
          scrollHeight: window.__chatScrollElement?.scrollHeight ?? null,
        }));
        await screenshot(page, 'fix2-after-backfill.png');
        await check('T-I-06', 'FIX-2 deferred backfill: first paint running, terminal complete, two rows, no chat scrolling', async () => {
          const firstState = states[0];
          common.assert(firstState !== undefined, 'the MutationObserver recorded the Files view');
          common.assertEqual(firstState.backfill, 'running', 'first observed state is running');
          common.assert(firstState.label === true, 'the running status label is present at first paint');
          common.assert(
            !firstState.rows.includes('863:/tmp/slack_preview.png'),
            'first paint does not contain the pre-window seq-863 row',
            { firstState },
          );
          const completeWhileAbsent = states.filter(
            (state) => state.backfill === 'complete' && !state.rows.includes('863:/tmp/slack_preview.png'),
          );
          common.assertEqual(completeWhileAbsent.length, 0, 'complete is never observed while the seq-863 row is absent');
          common.assertEqual(finalState.backfill, 'complete', 'final backfill state');
          common.assertEqual(finalState.labelPresent, false, 'the status label disappears at completion');
          assertRows(finalState.rows, EXPECTED_ROWS['FIX-2'], 'FIX-2');
          const chatAtTail = scrollBefore.scrollTop === scrollBefore.scrollHeight - scrollBefore.clientHeight;
          common.assert(chatAtTail === true, 'the chat transcript was at its tail before activation (no scrolling needed)', { scrollBefore });
          // Switching views resets the hidden transcript's scrollTop to 0 (a zero-offset
          // layout reset observed 4 ms after activation); it is not transcript scrolling
          // and cannot trigger history paging. Any positive-offset scroll would be.
          const positiveScrolls = scrollEvents.filter((event) => event.top > 0);
          common.assertEqual(positiveScrolls.length, 0, 'no positive chat-transcript scroll during backfill', {
            scrollEvents,
            scrollBefore,
          });
          return {
            firstPaint,
            firstObservedState: firstState,
            transitions: states,
            final: { backfill: finalState.backfill, labelPresent: finalState.labelPresent, rows: finalState.rows.map(rowKey) },
            scrollBefore,
            chatAtTail,
            scrollEventsDuringBackfill: scrollEvents,
            activationResetEvents: scrollEvents.filter((event) => event.top === 0),
            scrollDuringFiles,
          };
        });
      } finally {
        await closeScenario(fix2, 'fix2');
      }
    } catch (error) {
      failIfMissing('T-I-06', 'FIX-2 scenario failed', error);
    }

    // ---------------------------------------------- FIX-2 restored-view mount
    try {
      const restored = await openScenario({
        fixture: FIXTURES[1],
        label: 'fix2-restored',
        view: 'files',
        initObserver: true,
        initMenuObserver: true,
        waitForTitle: false,
        fallback: false,
      });
      const { page } = restored;
      try {
        const earlyState = await browser.readFileState(page);
        const earlyStates = await browser.readObserver(page);
        await browser.waitForTerminal(page);
        const states = await browser.readObserver(page);
        const finalState = await browser.readFileState(page);
        await screenshot(page, 'fix2-restored-mount.png');
        await check('T-I-11', 'Restored-view mount while loading defers backfill and never completes early', async () => {
          common.assert(states.length > 0, 'the document-start observer recorded rendered states');
          const firstState = states[0];
          common.assertEqual(firstState.backfill, 'running', 'the first observed state is running');
          common.assert(firstState.label === true, 'the running status label is present while the session opens');
          const earlyComplete = states.filter(
            (state) => state.backfill === 'complete' && !state.rows.includes('863:/tmp/slack_preview.png'),
          );
          common.assertEqual(earlyComplete.length, 0, 'complete is never observed while seq-863 is absent');
          common.assertEqual(finalState.backfill, 'complete', 'final backfill state');
          common.assertEqual(finalState.labelPresent, false, 'the status label is absent after completion');
          assertRows(finalState.rows, EXPECTED_ROWS['FIX-2'], 'FIX-2 restored');
          return {
            earlyState,
            earlyStates,
            transitions: states,
            final: { backfill: finalState.backfill, labelPresent: finalState.labelPresent, rows: finalState.rows.map(rowKey) },
          };
        });
      } finally {
        await closeScenario(restored, 'fix2-restored');
      }
    } catch (error) {
      failIfMissing('T-I-11', 'FIX-2 restored-view scenario failed', error);
    }

    // ---------------------------------------------------------------- FIX-3a
    let fix3a = null;
    try {
      const scenario = await openScenario({ fixture: FIXTURES[2], label: 'fix3a' });
      const { page } = scenario;
      try {
        await browser.clickFiles(page);
        await browser.waitForTerminal(page);
        const state = await browser.readFileState(page);
        await screenshot(page, 'fix3a-scope.png');
        fix3a = { state };
      } finally {
        await closeScenario(scenario, 'fix3a');
      }
    } catch (error) {
      fix3a = { error: String(error) };
    }

    // ---------------------------------------------------------------- FIX-3b
    let fix3b = null;
    try {
      const scenario = await openScenario({ fixture: FIXTURES[3], label: 'fix3b' });
      const { page } = scenario;
      try {
        await browser.clickFiles(page);
        await browser.waitForTerminal(page);
        const state = await browser.readFileState(page);
        await screenshot(page, 'fix3b-scope.png');
        fix3b = { state };
      } finally {
        await closeScenario(scenario, 'fix3b');
      }
    } catch (error) {
      fix3b = { error: String(error) };
    }

    await check('T-I-07', 'FIX-3 scope: fork/child declarations stay out of the viewed session', async () => {
      common.assert(fix3a?.state !== undefined && fix3b?.state !== undefined, 'both FIX-3 scenarios rendered the Files view', {
        fix3aError: fix3a?.error ?? null,
        fix3bError: fix3b?.error ?? null,
      });
      assertRows(fix3a.state.rows, EXPECTED_ROWS['FIX-3a'], 'FIX-3a');
      const fix3aPaths = fix3a.state.rows.map((row) => row.path);
      for (const absent of FIX3B_ONLY_PATHS) {
        common.assert(!fix3aPaths.includes(absent), `FIX-3a does not list the fork-only path ${absent}`);
      }
      assertRows(fix3b.state.rows, EXPECTED_ROWS['FIX-3b'], 'FIX-3b');
      const fix3bPaths = fix3b.state.rows.map((row) => row.path);
      common.assert(!fix3bPaths.includes(FIX3C_ONLY_PATH), 'FIX-3b does not list the child-only path even though FIX-3c is staged');
      const fix3c = provision.fixtures.find((fixture) => fixture.fixture === 'FIX-3c');
      common.assert(fix3c !== undefined && fix3c.sha256 === FIXTURES.find((fixture) => fixture.id === 'FIX-3c').sha256, 'FIX-3c is staged with the pinned hash');
      return {
        fix3a: fix3a.state.rows.map(rowKey),
        fix3b: fix3b.state.rows.map(rowKey),
        fix3bOnlyPathsAbsent: FIX3B_ONLY_PATHS,
        fix3cStagedSha256: fix3c.sha256,
        fix3cPathAbsent: true,
      };
    });

    // ---------------------------------------------------------------- FIX-4
    try {
      const fix4 = await openScenario({ fixture: FIXTURES[5], label: 'fix4' });
      const { page } = fix4;
      try {
        await browser.clickFiles(page);
        await browser.waitForTerminal(page);
        const emptyState = await browser.readFileState(page);
        await screenshot(page, 'fix4-empty.png');
        await browser.switchTab(page, 'Chat');
        await page.waitForTimeout(500);
        const chatSelected = (await browser.readTabs(page)).find((tab) => tab.text === 'Chat')?.selected === true;
        const filesAfterChat = await page.locator('[data-dsh-files-tab]').count();
        await browser.switchTab(page, 'Trajectory');
        await page.waitForTimeout(800);
        const trajectory = (await browser.readTabs(page)).find((tab) => tab.text === 'Trajectory');
        const filesAfterTrajectory = await page.locator('[data-dsh-files-tab]').count();
        await browser.switchTab(page, 'Files');
        await browser.waitForFilesRoot(page);
        await browser.waitForTerminal(page);
        const returned = await browser.readFileState(page);
        await check('T-I-08', 'FIX-4 empty state and Chat/Files/Trajectory switching', async () => {
          common.assertEqual(emptyState.rows.length, 0, 'zero rows for FIX-4');
          common.assertEqual(emptyState.emptyPresent, true, 'the empty state is visible');
          common.assert((emptyState.emptyText ?? '').includes(COPY.emptyTitle), 'empty-state title copy');
          common.assert((emptyState.emptyText ?? '').includes(COPY.emptyHint), 'empty-state hint copy');
          common.assertEqual(emptyState.errorCount, 0, 'no error status in the empty state');
          common.assertEqual(emptyState.backfill, 'complete', 'backfill completes on the open empty session');
          common.assert(chatSelected === true, 'Chat is selected after switching away', { chatSelected, filesAfterChat });
          common.assertEqual(filesAfterChat, 0, 'Files view unmounts when Chat is selected');
          common.assertEqual(trajectory?.selected, true, 'Trajectory is selectable');
          common.assertEqual(filesAfterTrajectory, 0, 'Files view unmounts when Trajectory is selected');
          common.assertEqual(returned.emptyPresent, true, 'returning to Files restores the same empty state');
          common.assertEqual(returned.rows.length, 0, 'returning to Files still has zero rows');
          common.assertEqual(returned.backfill, 'complete', 'returning to Files keeps the complete state');
          return {
            empty: { backfill: emptyState.backfill, labelPresent: emptyState.labelPresent, emptyText: emptyState.emptyText, rows: emptyState.rows.length },
            chatSelected,
            trajectorySelected: trajectory?.selected ?? null,
            returned: { backfill: returned.backfill, emptyPresent: returned.emptyPresent, rows: returned.rows.length },
          };
        });
      } finally {
        await closeScenario(fix4, 'fix4');
      }
    } catch (error) {
      failIfMissing('T-I-08', 'FIX-4 scenario failed', error);
    }

    // ---------------------------------------------------------------- FIX-5
    const fix5Fixture = FIXTURES.find((fixture) => fixture.id === 'FIX-5');
    const fix5Rows = EXPECTED_ROWS['FIX-5'].map((row) => {
      const absolutePath = absolutePathFor(fix5Fixture.cwd, row.path);
      const reference = referenceFor(absolutePath);
      common.assert(reference !== null, `FIX-5's ${row.path} is missing from the mandatory referenced set`);
      return { ...row, absolutePath, reference, name: downloadNameOf(absolutePath) };
    });
    try {
      const fix5 = await openScenario({ fixture: fix5Fixture, label: 'fix5', initMenuObserver: true });
      const { page } = fix5;
      try {
        await browser.clickFiles(page);
        await browser.waitForTerminal(page);
        const state = await browser.readFileState(page);
        await screenshot(page, 'fix5-rows.png');
        fix5Evidence.rows = state.rows;

        await check('T-I-14', 'FIX-5 real-PDF downloads: relative→cwd resolution, row and preview-header bytes', async () => {
          assertRows(state.rows, EXPECTED_ROWS['FIX-5'], 'FIX-5');
          common.assertEqual(state.rows.length, 2, 'FIX-5 row count');
          common.assertEqual(state.errorCount, 0, 'no preview-error status on the FIX-5 rows');
          const controls = state.rows.map((row, index) => assertRowDownload(row, {
            label: `FIX-5 row ${index}`,
            absolutePath: fix5Rows[index].absolutePath,
            name: fix5Rows[index].name,
          }));
          common.assertEqual(
            controls.map((control) => control.name),
            fix5Rows.map((row) => row.name),
            'both row controls name their own absolute-path basename',
          );

          const w8ben = fix5Rows.find((row) => row.path === 'w8_forms/W-8BEN_RohanAwhad.pdf');
          const checklist = fix5Rows.find((row) => row.path === 'w8_forms/Reasonable-Explanation-Checklist_RohanAwhad.pdf');
          const w8benRowButton = page.locator(
            `[data-dsh-files-row][data-dsh-files-path="${w8ben.path}"] button`,
          ).first();
          const w8benAnchor = page.locator(
            `[data-dsh-files-row][data-dsh-files-path="${w8ben.path}"] a[data-dsh-files-download]`,
          ).first();
          const checklistAnchor = page.locator(
            `[data-dsh-files-row][data-dsh-files-path="${checklist.path}"] a[data-dsh-files-download]`,
          ).first();

          const rowDownload = await captureDownload(page, {
            check: 'T-I-14',
            label: 'fix5 W-8BEN row control',
            activation: () => w8benAnchor.click({ timeout: 10_000 }),
            expected: {
              suggestedFilename: w8ben.name,
              decodedPath: w8ben.absolutePath,
              bytes: w8ben.reference.bytes,
              sha256: w8ben.reference.sha256,
            },
          });

          await browser.closeRightSidebar(page);
          await w8benRowButton.click({ timeout: 10_000 });
          await waitForSidebarTab(page);
          await waitForPdfPreview(page);
          await waitForPreviewDownloadControl(page);
          const sidebar = await browser.readSidebarState(page);
          common.assertEqual(sidebar.sessionId, fix5Fixture.sessionId, 'preview is bound to the FIX-5 session');
          common.assertEqual(sidebar.titleText, w8ben.name, 'preview tab title is the PDF basename');
          common.assert(sidebar.pdfPreview > 0, 'the shipped PDF body is rendered ([data-pdf-preview])');
          common.assertEqual(sidebar.previewDownloadCount, 1, 'exactly one preview-header download control');
          const previewControl = sidebar.previewDownload;
          common.assert(previewControl !== null, 'the preview-header control is mounted');
          common.assert(previewControl.outsideFilesTab === true, 'preview-header control lives outside the Files view root');
          common.assertEqual(previewControl.state, 'ready', 'preview-header control state for the PDF');
          common.assertEqual(previewControl.name, w8ben.name, 'preview-header download name for the PDF');
          common.assertEqual(previewControl.ariaLabel, expectedDownloadLabel(w8ben.name), 'preview-header accessible name');
          common.assertEqual(
            decodedFilePath(previewControl.href),
            w8ben.absolutePath,
            'preview-header href decodes to the resolved absolute PDF path',
          );

          const previewDownload = await captureDownload(page, {
            check: 'T-I-14',
            label: 'fix5 W-8BEN preview-header control',
            activation: () => page.locator('[data-dsh-files-preview-download]').click({ timeout: 10_000 }),
            expected: {
              suggestedFilename: w8ben.name,
              decodedPath: w8ben.absolutePath,
              bytes: w8ben.reference.bytes,
              sha256: w8ben.reference.sha256,
            },
          });
          await screenshot(page, 'fix5-pdf-preview-download.png');

          const checklistDownload = await captureDownload(page, {
            check: 'T-I-14',
            label: 'fix5 checklist row control',
            activation: () => checklistAnchor.click({ timeout: 10_000 }),
            expected: {
              suggestedFilename: checklist.name,
              decodedPath: checklist.absolutePath,
              bytes: checklist.reference.bytes,
              sha256: checklist.reference.sha256,
            },
          });

          const stateAfter = await browser.readFileState(page);
          const sidebarAfter = await browser.readSidebarState(page);
          common.assert(rowsEqual(state.rows, stateAfter.rows), 'FIX-5 row set/order unchanged by downloads and preview');
          common.assertEqual(stateAfter.backfill, state.backfill, 'FIX-5 backfill value unchanged');
          common.assertEqual(stateAfter.errorCount, 0, 'no preview-error status after the downloads');
          common.assertEqual(sidebarAfter.sessionId, fix5Fixture.sessionId, 'sidebar binding unchanged after downloads');
          common.assertEqual(sidebarAfter.pdfPreview, sidebar.pdfPreview, 'PDF body unchanged after downloads');
          fix5Evidence.t14 = {
            rows: state.rows.map(rowKey),
            controls,
            rowDownload,
            previewControl,
            previewDownload,
            checklistDownload,
            pdfPreview: sidebar.pdfPreview,
          };
          return fix5Evidence.t14;
        });

        await check('T-I-15b', 'Route bounds: shipped api/file 404 (missing) and 413 (oversize) with no plugin state change', async () => {
          const stateBefore = await browser.readFileState(page);
          const sidebarBefore = await browser.readSidebarState(page);
          const base = common.readWebUrl(RUN_DIR).url;
          const missingPath = path.join(RUN_DIR, 'route-limits-missing.txt');
          if (fs.existsSync(missingPath)) fs.rmSync(missingPath, { force: true });
          const getUrl = new URL(`api/file?path=${encodeURIComponent(missingPath)}`, base).href;
          const getResponse = await fix5.context.request.get(getUrl);
          routeLimitProbes.push({
            case: 'missing-path-get',
            method: 'GET',
            url: redactUrl(getUrl),
            decodedPath: missingPath,
            status: getResponse.status(),
            expectedStatus: 404,
          });
          const oversizeBytes = common.statOf(oversizeFile).size;
          const headUrl = new URL(`api/file?path=${encodeURIComponent(oversizeFile)}`, base).href;
          const headResponse = await fix5.context.request.head(headUrl);
          routeLimitProbes.push({
            case: 'oversize-head',
            method: 'HEAD',
            url: redactUrl(headUrl),
            decodedPath: oversizeFile,
            bytes: oversizeBytes,
            status: headResponse.status(),
            expectedStatus: 413,
          });
          common.writeJson(path.join(RUN_DIR, 'route-limits.json'), {
            generatedAt: common.isoNow(),
            runDir: RUN_DIR,
            note:
              'Explicit same-origin requests with the page\'s authenticated context against the shipped '
              + 'api/file route: these probe the route bounds and are not plugin traffic (spec §6.9/T-I-15b).',
            probes: routeLimitProbes,
          });
          const stateAfter = await browser.readFileState(page);
          const sidebarAfter = await browser.readSidebarState(page);
          const missing = routeLimitProbes.find((probe) => probe.case === 'missing-path-get');
          const oversize = routeLimitProbes.find((probe) => probe.case === 'oversize-head');
          common.assertEqual(missing.status, 404, 'GET api/file for a missing path answers 404');
          common.assertEqual(oversize.status, 413, 'HEAD api/file for the 20971521-byte probe answers 413');
          common.assert(rowsEqual(stateBefore.rows, stateAfter.rows), 'Files rows unchanged after the route probes');
          common.assertEqual(stateAfter.backfill, stateBefore.backfill, 'backfill unchanged after the route probes');
          common.assertEqual(stateAfter.errorCount, 0, 'no plugin-visible error UI after the failed probes');
          common.assertEqual(stateAfter.emptyPresent, stateBefore.emptyPresent, 'no empty-state change after the probes');
          common.assertEqual(sidebarAfter.open, sidebarBefore.open, 'sidebar state unchanged after the probes');
          common.assertEqual(sidebarAfter.pdfPreview, sidebarBefore.pdfPreview, 'PDF preview unchanged after the probes');
          return { probes: routeLimitProbes, rows: stateAfter.rows.map(rowKey), backfill: stateAfter.backfill };
        });
      } finally {
        await closeScenario(fix5, 'fix5');
      }
    } catch (error) {
      for (const id of ['T-I-14', 'T-I-15b']) {
        failIfMissing(id, `FIX-5 scenario failed: ${id}`, error);
      }
    }
  } finally {
    await browserInstance.close();
  }

  // ---------------------------------------------------------------- network
  const records = recorder.records;
  const failureContext = { windows: downloadWindows(), transcriptImages };
  records.forEach((record, index) => {
    record.expectedFailureReason = expectedFailureReason(record, index, failureContext);
    const decoded = decodedFilePath(record.url);
    if (decoded !== null) {
      const window = failureContext.windows.find(
        (entry) => entry.decodedPath === decoded
          && index >= entry.activationStartIndex
          && index <= entry.activationEndIndex,
      );
      const image = transcriptImages.get(decoded);
      record.attribution = window !== undefined
        ? `download activation (${window.check})`
        : image !== undefined
          ? `shipped chat markdown image (${image.fixture} transcript)`
          : null;
    }
  });
  const failures = records.filter((record) => (record.status !== null && record.status >= 400) || record.failed !== null);
  const unexpectedFailures = failures.filter((record) => record.expectedFailureReason === null);
  const modelEndpoints = records.filter((record) => MODEL_ENDPOINT_SUFFIXES.some((suffix) => pathnameOf(record.url).endsWith(suffix)));
  const presentOpen = records.filter((record) => pathnameOf(record.url) === '/api/present.open');
  const presentHost = records.filter((record) => pathnameOf(record.url) === '/api/present.host');
  const pluginConsoleErrors = consoleErrors.filter((entry) => entry.text.includes(PLUGIN_ID));
  const apiFileRequests = records
    .map((record, index) => ({ record, index }))
    .filter(({ record }) => pathnameOf(record.url) === '/api/file')
    .map(({ record, index }) => ({
      index,
      url: record.url,
      status: record.status,
      failed: record.failed,
      decodedPath: decodedFilePath(record.url),
      attribution: record.attribution,
      expectedFailureReason: record.expectedFailureReason,
    }));

  const networkDoc = {
    generatedAt: common.isoNow(),
    runDir: RUN_DIR,
    tokenRedaction: 'query parameter token=<redacted>',
    requestCount: records.length,
    requests: records,
    responseFailures: failures,
    unexpectedFailures,
    expectedFailures: failures
      .filter((record) => record.expectedFailureReason !== null)
      .map((record) => ({
        url: record.url,
        status: record.status,
        failed: record.failed,
        decodedPath: decodedFilePath(record.url),
        attribution: record.attribution,
        reason: record.expectedFailureReason,
      })),
    apiFileRequests,
    modelCompletionRequests: modelEndpoints,
    presentOpenRequests: presentOpen,
    presentHostRequests: presentHost.map((record) => ({
      ...record,
      attribution: 'shipped delivery card mount read (spec §3.3 item 6); expected page traffic, not plugin traffic',
    })),
  };
  common.writeJson(path.join(RUN_DIR, 'network.json'), networkDoc);

  // ---------------------------------------------------------------- fetch probe
  const probeCalls = allProbeCalls();
  const probeFileCalls = probeCalls.filter((call) => probePathname(call.url) === '/api/file');
  common.writeJson(path.join(RUN_DIR, 'fetch-probe.json'), {
    generatedAt: common.isoNow(),
    runDir: RUN_DIR,
    note:
      'Every page-level fetch/XMLHttpRequest call recorded by the document-start probe (spec §10.1). The '
      + 'shipped page sends all unary RPC through globalThis.fetch, so a call count is not a property this '
      + 'feature can have; the assertion is that no call\'s URL path is /api/file (T-I-15a).',
    callCount: probeCalls.length,
    calls: probeCalls,
    apiFileCalls: probeFileCalls,
  });

  // ---------------------------------------------------------------- T-I-15a
  await check('T-I-15a', 'No plugin request: no api/file probe call and no presented-file request without a download gesture', async () => {
    common.assertEqual(probeFileCalls.length, 0, 'the page-level fetch/XHR probe contains no /api/file call', { probeFileCalls });
    const presented = new Map();
    for (const fixture of openedFixtures) {
      for (const row of EXPECTED_ROWS[fixture.id] ?? []) {
        const absolutePath = absolutePathFor(fixture.cwd, row.path);
        if (absolutePath !== undefined) presented.set(absolutePath, fixture.id);
      }
    }
    const unclaimed = [];
    records.forEach((record, index) => {
      if (pathnameOf(record.url) !== '/api/file') return;
      const decoded = decodedFilePath(record.url);
      if (decoded === null || !presented.has(decoded)) return;
      const claimed = failureContext.windows.some(
        (window) => window.decodedPath === decoded
          && index >= window.activationStartIndex
          && index <= window.activationEndIndex,
      );
      if (!claimed) {
        unclaimed.push({
          index,
          url: record.url,
          decodedPath: decoded,
          presentedBy: presented.get(decoded),
          status: record.status,
          failed: record.failed,
        });
      }
    });
    common.assertEqual(
      unclaimed,
      [],
      'an api/file request for a presented file had no download activation before it',
    );
    const unclassified = apiFileRequests.filter((entry) => entry.attribution === null);
    common.assertEqual(unclassified, [], 'every api/file request is attributed by decoded path', { unclassified });
    const expectedImages = apiFileRequests.filter((entry) => transcriptImages.has(entry.decodedPath));
    // The two absent FIX-1 images are a scoped tolerance, not a required request:
    // where the shipped chat does request them they must answer 404 and be named.
    const imageToleranceExercised = [];
    for (const expected of EXPECTED_IMAGE_404_PATHS) {
      const image = expectedImages.find((entry) => entry.decodedPath === expected);
      imageToleranceExercised.push({ path: expected, recorded: image !== undefined, status: image?.status ?? null });
      if (image !== undefined) {
        common.assertEqual(image.status, 404, `the transcript image ${expected} answers 404`);
        common.assert(
          image.expectedFailureReason !== null,
          `the transcript image ${expected} is classified as an expected failed request`,
        );
      }
    }
    const downloadsRecorded = downloads.map((entry) => ({
      check: entry.check,
      suggestedFilename: entry.suggestedFilename,
      bytes: entry.bytes,
      sha256: entry.sha256,
      decodedPath: entry.decodedPath,
    }));
    common.assert(downloadsRecorded.length >= 1, 'at least one download activation was captured');
    return {
      probeCallCount: probeCalls.length,
      probeFileCalls,
      presentedFiles: [...presented.entries()].map(([absolutePath, fixture]) => ({ absolutePath, fixture })),
      apiFileRequests,
      expectedTranscriptImages: expectedImages,
      imageToleranceExercised,
      unclaimedPresentedFileRequests: unclaimed,
      downloadActivations: failureContext.windows,
      downloads: downloadsRecorded,
    };
  });

  // ---------------------------------------------------------------- fixtures
  const stagedCopies = provision.fixtures.map((fixture) => {
    const exists = fs.existsSync(fixture.target);
    const sha256 = exists ? common.sha256File(fixture.target) : null;
    const bytes = exists ? common.statOf(fixture.target).size : null;
    return {
      fixture: fixture.fixture,
      target: fixture.target,
      expectedSha256: fixture.sha256,
      sha256,
      bytes,
      mode: exists ? common.statOf(fixture.target).mode : null,
      modeOctal: exists ? common.statOf(fixture.target).mode.toString(8).padStart(4, '0') : null,
      unchanged: exists && sha256 === fixture.sha256 && bytes === fixture.bytes,
    };
  });
  const copiesUnchanged = stagedCopies.every((copy) => copy.unchanged);

  await check('T-I-09', 'No live model activity: pinned fixture copies unchanged, no completion endpoint', async () => {
    common.assert(copiesUnchanged, 'every staged fixture copy is byte-identical after the rendered run', { stagedCopies });
    common.assertEqual(modelEndpoints.length, 0, 'no model-completion endpoint request was recorded', { modelEndpoints });
    return {
      copies: stagedCopies,
      modelCompletionRequests: modelEndpoints,
      modelEndpointSuffixes: MODEL_ENDPOINT_SUFFIXES,
    };
  });

  await check('G5-PAGE-ERRORS', 'Zero uncaught page errors (and no plugin console errors)', async () => {
    common.assertEqual(pageErrors.length, 0, 'uncaught page errors', { pageErrors });
    common.assertEqual(pluginConsoleErrors.length, 0, 'plugin console errors', { pluginConsoleErrors });
    return { pageErrors, pluginConsoleErrors, consoleErrorCount: consoleErrors.length };
  });

  await check('G5-NETWORK', 'Zero unexpected failed requests', async () => {
    common.assertEqual(unexpectedFailures.length, 0, 'unexpected failed requests', { unexpectedFailures });
    return { failures, unexpectedFailures, expectedFailures: networkDoc.expectedFailures };
  });

  await check('G5-DOWNLOADS', 'Download evidence: JSON plus every saved blob exists and matches its record', async () => {
    const downloadsFile = path.join(DOWNLOAD_DIR, 'downloads.json');
    common.assert(fs.existsSync(downloadsFile), `missing ${downloadsFile}`);
    const saved = downloads.map((entry) => ({
      check: entry.check,
      suggestedFilename: entry.suggestedFilename,
      savedTo: entry.savedTo,
      exists: fs.existsSync(entry.savedTo) && common.statOf(entry.savedTo).size > 0,
      sha256: fs.existsSync(entry.savedTo) ? common.sha256File(entry.savedTo) : null,
      recordedSha256: entry.sha256,
    }));
    const missing = saved.filter((entry) => !entry.exists || entry.sha256 !== entry.recordedSha256);
    common.assertEqual(missing, [], 'missing or mismatched saved download blobs');
    const pinned = downloads.filter((entry) => entry.sha256 !== null && referenceFor(entry.decodedPath) !== null);
    common.assert(pinned.length >= 3, 'the three pinned download oracles were captured', { pinned });
    return { downloads: saved, pinnedOracles: pinned.map((entry) => ({ check: entry.check, sha256: entry.sha256 })) };
  });

  await check('T-I-15', 'Route-limit probes recorded (T-I-15b) and every download activation recorded', async () => {
    const routeLimitsFile = path.join(RUN_DIR, 'route-limits.json');
    common.assert(fs.existsSync(routeLimitsFile), `missing ${routeLimitsFile}`);
    const routeLimits = common.readJson(routeLimitsFile);
    const missing = routeLimits.probes.find((probe) => probe.case === 'missing-path-get');
    const oversize = routeLimits.probes.find((probe) => probe.case === 'oversize-head');
    common.assert(missing !== undefined && oversize !== undefined, 'both route-limit probes are recorded', routeLimits);
    common.assertEqual(missing.status, 404, 'missing-path GET status');
    common.assertEqual(oversize.status, 413, 'oversize HEAD status');
    common.assert(
      downloads.length >= 4,
      'every row/preview-header activation of the FIX-1 and FIX-5 controls was captured',
      { downloads: downloads.length },
    );
    return { probes: routeLimits.probes, downloadCount: downloads.length };
  });

  await check('G5-SCREENSHOTS', 'G-5 screenshot set exists', async () => {
    const missing = SCREENSHOTS.filter((name) => !browser.screenshotExists(RUN_DIR, name));
    common.assertEqual(missing, [], 'missing or empty screenshots');
    return { screenshots: SCREENSHOTS };
  });

  const status = checks.every((entry) => entry.pass) ? 'pass' : 'fail';
  const doc = {
    status,
    gate: 'G-5',
    generatedAt: common.isoNow(),
    finishedAt: common.isoNow(),
    runDir: RUN_DIR,
    worktree: { root: WORKTREE_ROOT, head: common.gitHead(), branch: common.gitBranch() },
    instance: { pid, urlHost: provision.web.urlHost, tokenUrlFile: provision.web.tokenUrlFile },
    sessionSelection: 'localStorage preseed before boot (addInitScript); sidebar-click fallback recorded per scenario',
    selectionPaths,
    scenarioLabels,
    checks,
    network: {
      file: path.join(RUN_DIR, 'network.json'),
      requestCount: records.length,
      unexpectedFailures,
      expectedFailures: networkDoc.expectedFailures,
      apiFileRequests,
      modelCompletionRequests: modelEndpoints,
      presentOpenRequests: presentOpen,
      presentHostRequests: networkDoc.presentHostRequests,
    },
    fetchProbe: {
      file: path.join(RUN_DIR, 'fetch-probe.json'),
      callCount: probeCalls.length,
      apiFileCalls: probeFileCalls,
    },
    downloads: {
      file: path.join(DOWNLOAD_DIR, 'downloads.json'),
      count: downloads.length,
      records: downloads,
      observedEvents: downloadEvents,
    },
    routeLimits: {
      file: path.join(RUN_DIR, 'route-limits.json'),
      probes: routeLimitProbes,
    },
    fixtures: { stagedCopies, copiesUnchanged },
    screenshots: SCREENSHOTS.map((name) => ({ name, path: path.join(RUN_DIR, name), exists: browser.screenshotExists(RUN_DIR, name) })),
    pageErrors,
    consoleErrors,
    warnings: consoleErrors.length === 0
      ? []
      : ['shipped page logged console resource errors (expected 404s); see network.json expectedFailures'],
  };
  common.writeJson(path.join(RUN_DIR, 'ui-checks-evidence.json'), doc);
  const json = `${JSON.stringify(doc, null, 2)}\n`;
  await new Promise((resolve, reject) => {
    process.stdout.write(json, (error) => (error ? reject(error) : resolve()));
  });
  process.exit(status === 'pass' ? 0 : 1);
}

let exitCode = 0;
try {
  await main();
} catch (error) {
  exitCode = 1;
  const failure = {
    status: 'fail',
    gate: 'G-5',
    generatedAt: common.isoNow(),
    error: error.message,
    stack: error.stack,
    details: error.details ?? null,
    checks,
    pageErrors,
    consoleErrors,
    downloads,
    routeLimits: routeLimitProbes,
  };
  common.writeJson(path.join(RUN_DIR, 'ui-checks-error.json'), failure);
  process.stderr.write(`[ui-checks] FAIL: ${error.message}\n`);
  if (error.details !== undefined) process.stderr.write(`[ui-checks] details: ${JSON.stringify(error.details)}\n`);
}
process.exit(exitCode);
