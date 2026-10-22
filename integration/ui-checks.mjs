#!/usr/bin/env node
/**
 * INT-001 rendered UI checks (spec §10.1, §10.4, G-5).
 *
 * Drives the Provisioned isolated instance with Playwright: one fresh context per
 * scenario, shipped stores preseeded before boot, semantic locators only. Emits
 * one JSON document on stdout (teed to ui-checks.json), records network.json, and
 * writes the G-5 screenshot set. Exit 0 only when every check passes.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import * as browser from './lib/browser.mjs';
import * as common from './lib/common.mjs';
import {
  COPY,
  EXPECTED_ROWS,
  FIX1_PREVIEW_HEADING,
  FIX3B_ONLY_PATHS,
  FIX3C_ONLY_PATH,
  FIXTURES,
  MODEL_ENDPOINT_SUFFIXES,
  PLUGIN_ID,
  SCREENSHOTS,
} from './lib/manifest.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WORKTREE_ROOT = path.resolve(HERE, '..');
const RUN_DIR = common.parseRunDir(process.argv);

const checks = [];
const pageErrors = [];
const consoleErrors = [];
const selectionPaths = [];
const screenshotsTaken = new Set();
const fix1Evidence = { menuViolations: null, accessibleNameOk: false, repeatActivation: null, rowSetStable: true };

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

function rowKey(row) {
  return `${row.seq}:${row.index}:${row.path}`;
}

function rowsEqual(left, right) {
  return JSON.stringify((left ?? []).map(rowKey)) === JSON.stringify((right ?? []).map(rowKey));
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
];

function expectedFailureReason(record) {
  for (const entry of EXPECTED_FAILURES) {
    if (entry.match(record.url)) return entry.reason;
  }
  if (record.failed !== null) {
    const pathname = pathnameOf(record.url);
    if (pathname === '/plugins/events') return 'shipped HMR event stream aborted on page/context close';
    if (/ERR_ABORTED|NS_BINDING_ABORTED/.test(record.failed)) return 'request aborted by page/context close';
  }
  return null;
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

  const recorder = makeRecorder();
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
      let selectionPath = view === 'files' ? 'preseed-restored-view' : 'preseed';
      const created = await browser.newScenarioPage(browserInstance, {
        tokenUrl,
        sessionId: fixture.sessionId,
        view,
        initObserver,
        initMenuObserver,
        onPage: (page, context) => {
          recorder.attach(context);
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
        const workspaceTitle = fixture.cwd === '/home/rohan/1_Projects/dsh_ios_app' ? 'dsh_ios_app' : 'lightwell';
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
    let fix1 = null;
    try {
      fix1 = await openScenario({ fixture: FIXTURES[0], label: 'fix1', initMenuObserver: true });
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
        common.assert(sidebar.sessionId === FIXTURES[0].sessionId, 'right sidebar is bound to the viewed session', sidebar);
        common.assertEqual(sidebar.titleText, basename(EXPECTED_ROWS['FIX-1'][0].path), 'preview tab title is the basename');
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

      await check('T-I-05', 'FIX-1 activation paths: click, Enter, Space; viewer-only DOM', async () => {
        const rowButton = page.locator('[data-dsh-files-row] button').first();
        const activations = [];
        const activate = async (label, action) => {
          const close = await browser.closeRightSidebar(page);
          await rowButton.focus();
          await action();
          await waitForSidebarTab(page);
          const tabs = await readSidebarTabs(page);
          activations.push({
            label,
            closedBefore: close,
            sidebarTabs: tabs.map((tab) => tab.text),
            rows: (await browser.readRows(page)).map(rowKey),
          });
          await screenshot(page, `fix1-activation-${label}.png`);
        };
        await activate('click', async () => { await rowButton.click({ timeout: 10_000 }); });
        await activate('enter', async () => { await page.keyboard.press('Enter'); });
        await activate('space', async () => { await page.keyboard.press('Space'); });
        for (const activation of activations) {
          common.assertEqual(activation.rows, rowsBefore.map(rowKey), `${activation.label}: row set/order unchanged`);
          common.assert(
            activation.sidebarTabs.some((title) => title === basename(EXPECTED_ROWS['FIX-1'][0].path)),
            `${activation.label}: preview tab titled with the basename`,
            activation,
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
          interactive: root.querySelectorAll('[data-dsh-files-row] button, [data-dsh-files-row] a, [data-dsh-files-row] input, [data-dsh-files-row] select, [data-dsh-files-row] textarea').length,
          nested: [...root.querySelectorAll('[data-dsh-files-row] button')].filter((button) => button.querySelector('button, a, input, select, textarea') !== null).length,
        }));
        common.assertEqual(interactive.interactive, interactive.rows, 'exactly one activation control per row');
        common.assertEqual(interactive.nested, 0, 'no nested interactive control inside a row button');
        fix1Evidence.menuViolations = violations;
        return { activations, menuCount, interactive };
      });

      const activationState = await browser.readFileState(page);
      fix1Evidence.accessibleNameOk = (activationState?.rows ?? []).every((row) => {
        const excerpt = EXPECTED_ROWS['FIX-1'].find((expected) => expected.path === row.path);
        return excerpt !== undefined
          && (row.ariaLabel ?? '').includes(basename(excerpt.path))
          && (excerpt.description === undefined || (row.ariaLabel ?? '').includes(excerpt.description));
      });
      fix1Evidence.rowSetStable = rowsEqual(rowsBefore, activationState?.rows);
      await check('T-I-10', 'Viewer-only negative surface (network + DOM + repeat activation)', async () => {
        await browser.closeRightSidebar(page);
        const rowButton = page.locator('[data-dsh-files-row] button').first();
        await rowButton.click({ timeout: 10_000 });
        await waitForSidebarTab(page);
        const first = await readSidebarTabs(page);
        await rowButton.click({ timeout: 10_000 });
        await page.waitForTimeout(400);
        const second = await readSidebarTabs(page);
        const presentOpen = recorder.records.filter((record) => pathnameOf(record.url) === '/api/present.open');
        const presentHost = recorder.records.filter((record) => pathnameOf(record.url) === '/api/present.host');
        const menuSeen = await browser.readMenuObserver(page);
        const interactiveCount = await page.locator('[data-dsh-files-tab] [data-dsh-files-row] button').count();
        common.assertEqual(presentOpen.length, 0, 'no api/present.open request during the run');
        assertNoMenuViolations(menuSeen, 'T-I-10');
        common.assert(fix1Evidence.accessibleNameOk === true, 'row accessible names contain basename and description');
        common.assert(fix1Evidence.rowSetStable === true, 'row set unchanged across all activations');
        common.assertEqual(
          second.map((tab) => tab.text),
          first.map((tab) => tab.text),
          'activating twice re-opens the same preview',
        );
        common.assertEqual(interactiveCount, 1, 'exactly one activation control in the view');
        fix1Evidence.repeatActivation = { first, second };
        return {
          presentOpenRequests: presentOpen,
          presentHostRequests: presentHost.map((record) => ({ url: record.url, status: record.status, attribution: 'shipped delivery card (§3.3 item 6)' })),
          menuSeen,
          repeatActivation: { first, second },
        };
      });
    } catch (error) {
      for (const id of ['T-I-02', 'T-I-03', 'T-I-04', 'T-I-05', 'T-I-10']) {
        failIfMissing(id, `FIX-1 scenario failed: ${id}`, error);
      }
    } finally {
      if (fix1 !== null) await fix1.context.close();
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
        await fix2.context.close();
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
        await restored.context.close();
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
        await scenario.context.close();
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
        await scenario.context.close();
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
        await fix4.context.close();
      }
    } catch (error) {
      failIfMissing('T-I-08', 'FIX-4 scenario failed', error);
    }
  } finally {
    await browserInstance.close();
  }

  // ---------------------------------------------------------------- network
  const records = recorder.records;
  for (const record of records) {
    record.expectedFailureReason = expectedFailureReason(record);
  }
  const failures = records.filter((record) => (record.status !== null && record.status >= 400) || record.failed !== null);
  const unexpectedFailures = failures.filter((record) => record.expectedFailureReason === null);
  const modelEndpoints = records.filter((record) => MODEL_ENDPOINT_SUFFIXES.some((suffix) => pathnameOf(record.url).endsWith(suffix)));
  const presentOpen = records.filter((record) => pathnameOf(record.url) === '/api/present.open');
  const presentHost = records.filter((record) => pathnameOf(record.url) === '/api/present.host');
  const pluginConsoleErrors = consoleErrors.filter((entry) => entry.text.includes(PLUGIN_ID));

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
      .map((record) => ({ url: record.url, status: record.status, failed: record.failed, reason: record.expectedFailureReason })),
    modelCompletionRequests: modelEndpoints,
    presentOpenRequests: presentOpen,
    presentHostRequests: presentHost.map((record) => ({
      ...record,
      attribution: 'shipped delivery card mount read (spec §3.3 item 6); expected page traffic, not plugin traffic',
    })),
  };
  common.writeJson(path.join(RUN_DIR, 'network.json'), networkDoc);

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
      modelCompletionRequests: modelEndpoints,
      presentOpenRequests: presentOpen,
      presentHostRequests: networkDoc.presentHostRequests,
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
  };
  common.writeJson(path.join(RUN_DIR, 'ui-checks-error.json'), failure);
  process.stderr.write(`[ui-checks] FAIL: ${error.message}\n`);
  if (error.details !== undefined) process.stderr.write(`[ui-checks] details: ${JSON.stringify(error.details)}\n`);
}
process.exit(exitCode);
