#!/usr/bin/env node
/**
 * INT-001 integration cleanup (spec §6.9, G-6).
 *
 * Stops the isolated server recorded by the provisioner, confirms the port is
 * closed, removes the disposable DSH home, and verifies the live session sources
 * were never touched (pre/post snapshot from the provisioner). Idempotent: a
 * second call after cleanup reports the already-clean state and still exits 0.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import * as common from './lib/common.mjs';
import { FIXTURES, UI_FIXTURES } from './lib/manifest.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WORKTREE_ROOT = path.resolve(HERE, '..');
const RUN_DIR = common.parseRunDir(process.argv);
const HOME = path.join(RUN_DIR, 'dsh-home');
const PID_FILE = path.join(RUN_DIR, 'web.pid');
const PORT_FILE = path.join(RUN_DIR, 'web.port');
const BEFORE_FILE = path.join(RUN_DIR, 'live-sessions-before.json');
const AFTER_FILE = path.join(RUN_DIR, 'live-sessions-after.json');

const result = {
  status: 'running',
  gate: 'G-6',
  generatedAt: common.isoNow(),
  runDir: RUN_DIR,
  worktree: { root: WORKTREE_ROOT },
  server: {},
  port: {},
  isolatedHome: {},
  sourceFixtures: {},
  liveSessions: {},
  checks: [],
};

function log(message) {
  process.stderr.write(`[cleanup] ${message}\n`);
}

async function main() {
  if (!fs.existsSync(BEFORE_FILE)) {
    throw new common.HarnessError(
      `missing ${BEFORE_FILE}; cleanup cannot verify that the live fixture sources were untouched`,
    );
  }
  const before = common.readJson(BEFORE_FILE);
  const beforeEntries = new Map(Object.entries(before.entries));

  // 1) Stop the recorded server (already-stopped is a clean outcome).
  const pid = common.readPid(PID_FILE);
  if (pid === null) {
    result.server = { pidFile: PID_FILE, pid: null, wasAlive: false, stopped: true, method: 'no-pid-file', processGone: true };
  } else {
    const stopped = await common.stopProcessByPid(pid);
    const gone = !common.pidAlive(pid);
    result.server = { pidFile: PID_FILE, pid, ...stopped, processGone: gone };
  }
  log(`server: ${JSON.stringify(result.server)}`);

  // 2) The port must not be listening.
  const port = fs.existsSync(PORT_FILE) ? Number(fs.readFileSync(PORT_FILE, 'utf8').trim()) : null;
  if (Number.isInteger(port) && port > 0) {
    const closed = await common.waitForPortClosed(port, { timeoutMs: 15_000 });
    result.port = { file: PORT_FILE, port, ...closed };
  } else {
    result.port = { file: PORT_FILE, port: null, closed: true, note: 'no web.port recorded' };
  }
  log(`port: ${JSON.stringify(result.port)}`);

  // 3) Remove the disposable home (idempotent).
  const existedBefore = fs.existsSync(HOME);
  if (existedBefore) fs.rmSync(HOME, { recursive: true, force: true });
  const absentAfter = !fs.existsSync(HOME);
  result.isolatedHome = {
    path: HOME,
    existedBefore,
    removed: existedBefore && absentAfter,
    absentAfter,
    alreadyAbsent: !existedBefore,
  };
  log(`isolated home: ${JSON.stringify(result.isolatedHome)}`);

  // 4) The seven pinned live sources must be unchanged (content + size + mtime).
  const fixtureChecks = [];
  const { snapshot: afterSnapshot, entries: afterEntries } = common.sessionsSnapshotWithMap(FIXTURES);
  for (const fixture of FIXTURES) {
    const previous = before.fixtureSources.find((source) => source.fixture === fixture.id);
    const now = afterSnapshot.fixtureSources.find((source) => source.fixture === fixture.id);
    const unchanged = previous !== undefined
      && now !== undefined
      && previous.sha256 === now.sha256
      && previous.bytes === now.bytes
      && previous.mtimeMs === now.mtimeMs;
    fixtureChecks.push({
      fixture: fixture.id,
      path: now?.path ?? previous?.path,
      expectedSha256: fixture.sha256,
      beforeSha256: previous?.sha256 ?? null,
      afterSha256: now?.sha256 ?? null,
      bytes: now?.bytes ?? null,
      mtimeMs: now?.mtimeMs ?? null,
      unchanged,
    });
  }
  const sourceUnchanged = fixtureChecks.every((entry) => entry.unchanged);
  result.sourceFixtures = { beforeFile: BEFORE_FILE, unchanged: fixtureChecks, allUnchanged: sourceUnchanged };

  // 5) ~/.dsh/sessions: our six fixture session dirs must be untouched. Other
  // paths may legitimately change because the human's own live DSH session is
  // writing concurrently; those are recorded and classified as external.
  const fixtureDirsUnchanged = [];
  for (const beforeDir of before.fixtureDirs) {
    const nowDir = afterSnapshot.fixtureDirs.find((dir) => dir.fixture === beforeDir.fixture);
    const unchanged = nowDir !== undefined
      && JSON.stringify(nowDir.entries) === JSON.stringify(beforeDir.entries);
    fixtureDirsUnchanged.push({
      fixture: beforeDir.fixture,
      relDir: beforeDir.relDir,
      beforeEntries: beforeDir.entries,
      afterEntries: nowDir?.entries ?? null,
      unchanged,
    });
  }
  const allFixtureDirsUnchanged = fixtureDirsUnchanged.every((entry) => entry.unchanged);
  const changes = common.listNewOrChangedPaths(
    { entries: beforeEntries },
    { entries: afterEntries },
  );
  const fixturePrefixes = before.fixtureDirs.map((dir) => `${dir.relDir}${path.sep}`);
  const fixturePathChanges = changes.filter((change) =>
    fixturePrefixes.some((prefix) => change.rel.startsWith(prefix)),
  );
  const externalChanges = changes.filter((change) => !fixturePathChanges.includes(change));
  common.writeJson(AFTER_FILE, {
    generatedAt: common.isoNow(),
    ...afterSnapshot,
    entries: Object.fromEntries([...afterEntries.entries()].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))),
  });
  result.liveSessions = {
    beforeFile: BEFORE_FILE,
    afterFile: AFTER_FILE,
    root: afterSnapshot.root,
    count: afterSnapshot.count,
    aggregateSha256: afterSnapshot.aggregateSha256,
    fixtureDirsUnchanged,
    allFixtureDirsUnchanged,
    fixturePathChanges,
    externalChangeCount: externalChanges.length,
    externalChangesSample: externalChanges.slice(0, 10),
    note:
      'the live DSH home is shared with the human session that is writing its own log; changes outside the '
      + `${UI_FIXTURES.length + 1} pinned fixture dirs (${FIXTURES.length} staged fixture logs) are recorded as `
      + 'external activity, not attributed to this harness',
  };
  log(`live sources unchanged=${sourceUnchanged}; fixture dirs unchanged=${allFixtureDirsUnchanged}; external changes=${externalChanges.length}`);

  // 6) Verdict.
  const processGone = result.server.processGone === true;
  const portClosed = result.port.closed === true;
  const homeClean = result.isolatedHome.absentAfter === true;
  const pass = processGone && portClosed && homeClean && sourceUnchanged && allFixtureDirsUnchanged && fixturePathChanges.length === 0;
  result.checks.push({
    id: 'G-6',
    pass,
    details: {
      processGone,
      portClosed,
      isolatedHomeAbsent: homeClean,
      sourceFixturesUnchanged: sourceUnchanged,
      fixtureSessionDirsUnchanged: allFixtureDirsUnchanged,
      fixturePathChanges: fixturePathChanges.length,
    },
  });
  result.status = pass ? 'pass' : 'fail';
  return result;
}

let exitCode = 0;
try {
  const final = await main();
  final.finishedAt = common.isoNow();
  common.writeJson(path.join(RUN_DIR, 'cleanup-evidence.json'), final);
  const json = `${JSON.stringify(final, null, 2)}\n`;
  await new Promise((resolve, reject) => {
    process.stdout.write(json, (error) => (error ? reject(error) : resolve()));
  });
  exitCode = final.status === 'pass' ? 0 : 1;
} catch (error) {
  exitCode = 1;
  const failure = {
    status: 'fail',
    gate: 'G-6',
    generatedAt: common.isoNow(),
    error: error.message,
    details: error.details ?? null,
    stack: error.stack,
    partial: result,
  };
  common.writeJson(path.join(RUN_DIR, 'cleanup-error.json'), failure);
  process.stderr.write(`[cleanup] FAIL: ${error.message}\n`);
  if (error.details !== undefined) process.stderr.write(`[cleanup] details: ${JSON.stringify(error.details)}\n`);
}
process.exit(exitCode);
