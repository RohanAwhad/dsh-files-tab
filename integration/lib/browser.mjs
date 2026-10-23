/**
 * Playwright helpers bound to the isolated DSH Web instance (spec §10.1).
 * Locators use only roles and the documented data attributes; no hashed CSS classes.
 */
import fs from 'node:fs';
import path from 'node:path';
import { loadPlaywright } from './common.mjs';

export { loadPlaywright };

const TAB_STRIP = '[data-conversation-tabs]';
const FILES_ROOT = '[data-dsh-files-tab]';
const ROW = '[data-dsh-files-row]';

/** Browser-side init script: preseed the shipped session-selection and view-preference stores. */
function seedShippedStores({ sessionId, view }) {
  if (sessionId) {
    localStorage.setItem('dsh.sessions.current', JSON.stringify({ sessionId }));
    if (view) {
      localStorage.setItem(
        `dsh.conversation.${sessionId}`,
        JSON.stringify({ draft: '', view, viewRequest: null }),
      );
    }
  }
}

/** Browser-side init script: record the Files view's rendered transition sequence. */
function installObserverSetup() {
  window.__filesTabObs = [];
  const snapshot = () => {
    const root = document.querySelector('[data-dsh-files-tab]');
    if (!root) return;
    const rows = [...root.querySelectorAll('[data-dsh-files-row]')].map(
      (row) => `${row.getAttribute('data-dsh-files-seq')}:${row.getAttribute('data-dsh-files-path')}`,
    );
    const state = {
      backfill: root.getAttribute('data-dsh-files-backfill'),
      label: root.querySelector('[data-dsh-files-backfill-label]') !== null,
      rows,
    };
    const last = window.__filesTabObs[window.__filesTabObs.length - 1];
    if (
      last === undefined
      || last.backfill !== state.backfill
      || last.label !== state.label
      || last.rows.join('|') !== state.rows.join('|')
    ) {
      window.__filesTabObs.push(state);
    }
  };
  const observer = new MutationObserver(snapshot);
  observer.observe(document, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['data-dsh-files-backfill'],
  });
  window.__filesTabObsSnap = snapshot;
}

/** Browser-side: flag any menu/action/extra interactive element inside the Files view. */
function installMenuObserverSetup() {
  window.__filesTabMenuSeen = [];
  const inspect = () => {
    const root = document.querySelector('[data-dsh-files-tab]');
    if (!root) return;
    const selectors = [
      '[data-dsh-files-menu]',
      '[data-dsh-files-action]',
      '[role="menu"]',
      '[role="menuitem"]',
      '[data-dsh-files-chevron]',
    ];
    for (const selector of selectors) {
      if (root.querySelector(selector) !== null) window.__filesTabMenuSeen.push(selector);
    }
    const rows = [...root.querySelectorAll('[data-dsh-files-row]')];
    for (const row of rows) {
      const interactive = row.querySelectorAll('button, a, input, select, textarea, [role="menuitem"]');
      if (interactive.length !== 1 || interactive[0].tagName !== 'BUTTON') {
        window.__filesTabMenuSeen.push(`row-interactive-count:${interactive.length}`);
      }
    }
  };
  new MutationObserver(inspect).observe(document, { subtree: true, childList: true });
  window.__filesTabMenuSnap = inspect;
}

export async function launchBrowser() {
  const { chromium } = loadPlaywright();
  return chromium.launch({ headless: true });
}

/**
 * Fresh context + page with the shipped stores preseeded before any page script runs.
 * `initObserver` installs the transition observer at document start (restored-view mount).
 */
export async function newScenarioPage(
  browser,
  { tokenUrl, sessionId, view, initObserver = false, initMenuObserver = false, onPage },
) {
  const context = await browser.newContext({ viewport: { width: 1500, height: 950 } });
  await context.addInitScript(seedShippedStores, { sessionId: sessionId ?? null, view: view ?? null });
  if (initObserver) await context.addInitScript(installObserverSetup);
  if (initMenuObserver) await context.addInitScript(installMenuObserverSetup);
  const page = await context.newPage();
  if (onPage !== undefined) await onPage(page, context);
  await page.goto(tokenUrl, { waitUntil: 'domcontentloaded', timeout: 90_000 });
  return { context, page };
}

export async function dismissFirstRun(page) {
  const dismissed = [];
  for (const name of ['Configure later', 'Continue']) {
    const button = page.getByRole('button', { name, exact: true });
    if ((await button.count()) > 0) {
      try {
        await button.first().click({ timeout: 5_000 });
        dismissed.push(name);
        await page.waitForTimeout(500);
      } catch {
        // The modal may disappear between count and click; not a gate failure.
      }
    }
  }
  return dismissed;
}

export async function waitForTabs(page, timeout = 90_000) {
  await page.locator(TAB_STRIP).first().waitFor({ state: 'visible', timeout });
}

export async function waitForSessionTitle(page, title, timeout = 60_000) {
  await page.waitForFunction(
    (expected) => document.title.startsWith(expected),
    title,
    { timeout, polling: 100 },
  );
}

export async function waitForFilesRoot(page, timeout = 60_000) {
  await page.locator(FILES_ROOT).first().waitFor({ state: 'visible', timeout });
}

export async function waitForTerminal(page, timeout = 180_000) {
  await page.waitForFunction(
    (selector) => {
      const root = document.querySelector(selector);
      if (root === null) return false;
      const state = root.getAttribute('data-dsh-files-backfill');
      return state === 'complete' || state === 'incomplete';
    },
    FILES_ROOT,
    { timeout, polling: 100 },
  );
}

export async function readTabs(page) {
  return page.locator(`${TAB_STRIP} [role="tab"]`).evaluateAll((tabs) =>
    tabs.map((tab) => ({
      text: (tab.textContent ?? '').trim(),
      selected: tab.getAttribute('aria-selected') === 'true',
    })),
  );
}

export async function readFileState(page) {
  return page.evaluate((selector) => {
    const root = document.querySelector(selector);
    if (root === null) return null;
    const rows = [...root.querySelectorAll('[data-dsh-files-row]')].map((row) => {
      const button = row.querySelector('button');
      return {
        path: row.getAttribute('data-dsh-files-path'),
        seq: row.getAttribute('data-dsh-files-seq'),
        index: row.getAttribute('data-dsh-files-index'),
        title: row.getAttribute('title'),
        text: (row.textContent ?? '').trim(),
        ariaLabel: button === null ? null : button.getAttribute('aria-label'),
        error: row.querySelector('[data-dsh-files-status="error"]') !== null,
      };
    });
    const label = root.querySelector('[data-dsh-files-backfill-label]');
    const empty = root.querySelector('[data-dsh-files-empty]');
    return {
      backfill: root.getAttribute('data-dsh-files-backfill'),
      ariaLabel: root.getAttribute('aria-label'),
      rows,
      labelPresent: label !== null,
      labelText: label === null ? null : (label.textContent ?? '').trim(),
      emptyPresent: empty !== null,
      emptyText: empty === null ? null : (empty.textContent ?? '').trim(),
      errorCount: rows.filter((row) => row.error).length,
    };
  }, FILES_ROOT);
}

export async function readRows(page) {
  const state = await readFileState(page);
  return state === null ? null : state.rows;
}

export async function clickFiles(page) {
  await dismissFirstRun(page);
  await page.getByRole('tab', { name: 'Files', exact: true }).click({ timeout: 30_000 });
  await waitForFilesRoot(page);
}

export async function switchTab(page, name) {
  await page.getByRole('tab', { name, exact: true }).click({ timeout: 30_000 });
}

export async function installObserverNow(page) {
  await page.evaluate(installObserverSetup);
}

export async function installMenuObserverNow(page) {
  await page.evaluate(installMenuObserverSetup);
}

export async function readObserver(page) {
  return page.evaluate(() => {
    if (typeof window.__filesTabObsSnap === 'function') window.__filesTabObsSnap();
    return window.__filesTabObs ?? [];
  });
}

export async function readMenuObserver(page) {
  return page.evaluate(() => {
    if (typeof window.__filesTabMenuSnap === 'function') window.__filesTabMenuSnap();
    return window.__filesTabMenuSeen ?? [];
  });
}

export async function closeRightSidebar(page) {
  const close = page.locator('[data-sidebar-right-open] [data-dockkit-tab-close]').first();
  if ((await close.count()) === 0) return { closed: false, reason: 'no open sidebar tab' };
  await close.click({ timeout: 10_000 });
  try {
    await page.locator('[data-sidebar-right-open]').waitFor({ state: 'detached', timeout: 10_000 });
    return { closed: true };
  } catch {
    return { closed: false, reason: 'sidebar stayed open after close click' };
  }
}

export async function readSidebarState(page) {
  return page.evaluate(() => {
    const open = document.querySelector('[data-sidebar-right-open]');
    const title = document.querySelector('span[data-sidebar-right-tab]');
    return {
      open: open !== null,
      sessionId: open === null ? null : open.getAttribute('data-sidebar-right-session'),
      titleText: title === null ? null : (title.textContent ?? '').trim(),
      titleCount: document.querySelectorAll('span[data-sidebar-right-tab]').length,
      docPreview: document.querySelectorAll('[data-document-preview]').length,
      docMarkdown: document.querySelectorAll('[data-document-markdown]').length,
      markdownText: document.querySelector('[data-document-markdown]')?.textContent ?? '',
    };
  });
}

export async function readRightSidebarSessionAttr(page) {
  return page.evaluate(() => {
    const element = document.querySelector('[data-sidebar-right-session]');
    return element === null ? null : element.getAttribute('data-sidebar-right-session');
  });
}

export async function screenshot(page, runDir, name) {
  const file = path.join(runDir, name);
  await page.screenshot({ path: file });
  return file;
}

export function screenshotExists(runDir, name) {
  const file = path.join(runDir, name);
  return fs.existsSync(file) && fs.statSync(file).size > 0;
}
