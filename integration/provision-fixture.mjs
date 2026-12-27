#!/usr/bin/env node
/**
 * INT-001 + INT-004 integration provisioner (spec §6.9, §10.2, G-4).
 *
 * Creates a disposable DSH home, stages the seven pinned fixture logs as
 * byte-identical read-only copies, writes the pinned three-workspace workspace.json,
 * creates the isolated profile from the shipped web template, installs the worktree
 * bundle, boots the detached server, proves the fixtures are discovered and
 * openable, and emits one JSON document on stdout (the gate tees it to
 * provision.json).
 *
 * INT-004 adds the two FIX-5 PDFs to the mandatory referenced set (loud
 * `fixture-missing`/`fixture-changed` preconditions), records the five
 * transcript-referenced `/tmp` paths verbatim without failing on them, and creates
 * the sparse `$RUN/oversize.pdf` probe file for the shipped route's 413 bound.
 *
 * Safety: every dsh command runs with DSH_HOME=<RUN>/dsh-home. The live home is
 * only read (seven source logs + a stat snapshot of ~/.dsh/sessions).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { zstdDecompressSync } from 'node:zlib';

import * as browser from './lib/browser.mjs';
import * as common from './lib/common.mjs';
import {
  FIXTURES,
  MODEL_ENDPOINT_SUFFIXES,
  PLUGIN_ID,
  PROFILE_NAME,
  REFERENCED_FILES,
  TRANSCRIPT_REFERENCED_FILES,
  UI_FIXTURES,
  WORKSPACE_DOC,
  WORKSPACE_UNIT,
} from './lib/manifest.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WORKTREE_ROOT = path.resolve(HERE, '..');
const RUN_DIR = common.parseRunDir(process.argv);
const HOME = path.join(RUN_DIR, 'dsh-home');
const PROFILE_DIR = path.join(HOME, 'profiles', PROFILE_NAME);
const PID_FILE = path.join(RUN_DIR, 'web.pid');
const PORT_FILE = path.join(RUN_DIR, 'web.port');
const URL_FILE = path.join(RUN_DIR, 'web-url.txt');
const SERVER_LOG = path.join(RUN_DIR, 'isolated-web.log');
const DUMP_INSTALLED = path.join(RUN_DIR, 'isolated-dump-config.txt');
const ADD_LOG = path.join(RUN_DIR, 'plugin-add.txt');
const OVERSIZE_BYTES = 20971521;
const OVERSIZE_FILE = path.join(RUN_DIR, 'oversize.pdf');
const ZSTD_MAGIC = Buffer.from([0x28, 0xb5, 0x2f, 0xfd]);

const result = {
  status: 'running',
  gate: 'G-4',
  check: 'T-I-01',
  generatedAt: common.isoNow(),
  runDir: RUN_DIR,
  worktree: {
    root: WORKTREE_ROOT,
    branch: common.gitBranch(),
    head: common.gitHead(),
    packageName: common.readJson(path.join(WORKTREE_ROOT, 'package.json')).name,
  },
  isolatedHome: HOME,
  profile: PROFILE_NAME,
  runtime: {},
  sourceFixtures: {},
  fixtures: [],
  referencedFiles: [],
  transcriptReferencedFiles: [],
  transcriptImageReferences: [],
  oversizeProbe: {},
  workspace: {},
  profileEvidence: {},
  web: {},
  discovery: {},
  liveSessions: {},
  checks: [],
  notes: [],
};

function log(message) {
  process.stderr.write(`[provision] ${message}\n`);
}

function fail(message, details) {
  throw new common.HarnessError(message, details);
}

/**
 * A loud fixture precondition failure (ASM-007/ASM-012): the run stops before any
 * check and `provision.json` records `status: "fail"` with the fixture, the reason
 * (`fixture-missing` / `fixture-changed`) and the expected/observed sha256.
 */
function preconditionFailure({ reason, fixture, file, expected, observed, expectedBytes, observedBytes, message }) {
  throw new common.HarnessError(message, {
    precondition: {
      reason,
      fixture: fixture ?? null,
      path: file ?? null,
      expected: expected ?? null,
      observed: observed ?? null,
      expectedBytes: expectedBytes ?? null,
      observedBytes: observedBytes ?? null,
    },
  });
}

/** The fixture whose workspace cwd most specifically owns an absolute path. */
function fixtureOwningPath(filePath) {
  let owner = null;
  for (const fixture of FIXTURES) {
    const prefix = `${fixture.cwd.replace(/\/+$/, '')}/`;
    if (filePath.startsWith(prefix) && (owner === null || fixture.cwd.length > owner.cwd.length)) {
      owner = fixture;
    }
  }
  return owner;
}

/** Fail loudly before hashing when a pinned source log is absent (T-I-01, ASM-012). */
function assertFixtureSourcesPresent() {
  for (const fixture of FIXTURES) {
    const source = common.fixtureSourcePath(fixture);
    if (!fs.existsSync(source)) {
      preconditionFailure({
        reason: 'fixture-missing',
        fixture: fixture.id,
        file: source,
        expected: fixture.sha256,
        expectedBytes: fixture.bytes,
        message: `pinned fixture source for ${fixture.id} is missing: ${source} (ASM-007)`,
      });
    }
  }
}

/**
 * Read every record of a concatenated-frame `.jsonl.zstd` session log. The shipped
 * writer appends one independently decodable frame per write (224 frames in FIX-5),
 * so the log is decoded frame by frame; a frame start is located by the Zstandard
 * magic and an offset that does not decode to JSON records is skipped.
 */
function readSessionRecords(file) {
  const bytes = fs.readFileSync(file);
  const offsets = [];
  for (let at = bytes.indexOf(ZSTD_MAGIC); at !== -1; at = bytes.indexOf(ZSTD_MAGIC, at + 4)) {
    offsets.push(at);
  }
  const seen = new Set();
  const records = [];
  for (const offset of offsets) {
    let text;
    try {
      text = zstdDecompressSync(bytes.subarray(offset)).toString('utf8');
    } catch {
      continue;
    }
    for (const line of text.split('\n')) {
      if (line === '' || seen.has(line)) continue;
      let record;
      try {
        record = JSON.parse(line);
      } catch {
        continue;
      }
      seen.add(line);
      records.push(record);
    }
  }
  return records;
}

/**
 * The markdown image references the fixture transcripts carry (spec §10.2 note):
 * recorded so the expected chat `api/file` traffic is evidence, not an assumption.
 * Template placeholders (`<path/to/image.png>`) and split-text artifacts are
 * skipped; each kept reference is resolved against the fixture's cwd.
 */
const MARKDOWN_IMAGE = /!\[[^\]]*\]\(([^)\s]+)\)/g;
const PLAUSIBLE_IMAGE_PATH = /^[^<>"',\s]+[.](?:png|jpe?g|gif|webp|svg|avif)$/i;

function discoverTranscriptImageReferences() {
  for (const fixture of FIXTURES.filter((entry) => entry.transcriptImageScan === true)) {
    const records = readSessionRecords(common.fixtureSourcePath(fixture));
    const references = new Map();
    for (const record of records) {
      for (const match of JSON.stringify(record).matchAll(MARKDOWN_IMAGE)) {
        const raw = match[1];
        if (!PLAUSIBLE_IMAGE_PATH.test(raw)) continue;
        const resolvedPath = raw.startsWith('/') ? raw : path.posix.join(fixture.cwd, raw);
        references.set(`${raw}\u0000${resolvedPath}`, {
          fixture: fixture.id,
          raw,
          resolvedPath,
          exists: fs.existsSync(resolvedPath),
        });
      }
    }
    result.transcriptImageReferences.push(...references.values());
    log(`transcript images: ${fixture.id} records ${records.length} events, ${references.size} image references`);
  }
}

/**
 * The sparse 20971521-byte probe file the shipped route's 413 bound is proven
 * against (T-I-15b). Run evidence only: never a fixture, never committed.
 */
function createOversizeProbe() {
  if (fs.existsSync(OVERSIZE_FILE)) fs.rmSync(OVERSIZE_FILE, { force: true });
  const fd = fs.openSync(OVERSIZE_FILE, 'w');
  try {
    fs.ftruncateSync(fd, OVERSIZE_BYTES);
  } finally {
    fs.closeSync(fd);
  }
  const st = fs.statSync(OVERSIZE_FILE);
  const allocatedBytes = st.blocks * 512;
  if (st.size !== OVERSIZE_BYTES) {
    fail(`oversize probe file has ${st.size} bytes, expected ${OVERSIZE_BYTES}`, { file: OVERSIZE_FILE });
  }
  result.oversizeProbe = {
    file: OVERSIZE_FILE,
    bytes: st.size,
    allocatedBytes,
    sparse: allocatedBytes < st.size,
    purpose: 'shipped GET/HEAD /api/file 413 byte-limit probe (spec §6.9, T-I-15b)',
  };
  log(`oversize probe: ${OVERSIZE_FILE} ${st.size} bytes (sparse=${allocatedBytes < st.size})`);
}

/**
 * The five transcript-referenced `/tmp` paths: recorded verbatim, never a
 * precondition (spec §10.2). `sha256`/`bytes`/`matchesPin` only when present.
 */
function recordTranscriptReferencedFiles() {
  for (const file of TRANSCRIPT_REFERENCED_FILES) {
    if (!fs.existsSync(file.path)) {
      result.transcriptReferencedFiles.push({ path: file.path, exists: false });
      continue;
    }
    const st = common.statOf(file.path);
    const sha256 = common.sha256File(file.path);
    result.transcriptReferencedFiles.push({
      path: file.path,
      exists: true,
      sha256,
      bytes: st.size,
      matchesPin: sha256 === file.sha256 && st.size === file.bytes,
    });
  }
  const present = result.transcriptReferencedFiles.filter((entry) => entry.exists === true).length;
  log(`transcript-referenced files: ${TRANSCRIPT_REFERENCED_FILES.length} recorded, ${present} present on this host`);
}

function writeCommandLog(file, command) {
  common.writeText(
    file,
    [
      `$ ${command.argv.join(' ')}`,
      `exit: ${command.status}${command.signal ? ` signal=${command.signal}` : ''}`,
      `durationMs: ${command.durationMs}`,
      '--- stdout ---',
      command.stdout.trimEnd(),
      '--- stderr ---',
      command.stderr.trimEnd(),
      '',
    ].join('\n'),
  );
}

function assertCommandOk(command, label) {
  if (command.status !== 0) {
    fail(`${label} failed (exit ${command.status})`, { stdout: command.stdout, stderr: command.stderr });
  }
}

async function verifyWorktree() {
  if (result.worktree.packageName !== PLUGIN_ID) {
    fail(`worktree root ${WORKTREE_ROOT} is not ${PLUGIN_ID}`, { packageName: result.worktree.packageName });
  }
  for (const file of ['package.json', 'index.js', 'cordis.patch.yml', 'client.js']) {
    if (!fs.existsSync(path.join(WORKTREE_ROOT, file))) fail(`missing worktree file ${file}`);
  }
  result.runtime = {
    node: process.version,
    dsh: common.dshVersion(),
    playwright: common.playwrightVersion(),
    dshRuntimeRoot: common.dshRuntimeRoot(),
    serverEnv: {
      desktopSession: 'absent (pinned)',
      removedEnvKeys: common.SERVER_ENV_SCRUB,
      why:
        'the shipped open-in-app surface is DISPLAY/WAYLAND_DISPLAY-dependent; pinning the detached server to '
        + 'no desktop session keeps the rendered gate deterministic and removes shipped desktop-only traffic '
        + '(see common.mjs SERVER_ENV_SCRUB)',
    },
  };
}

function clearPreviousRun() {
  const priorPid = common.readPid(PID_FILE);
  if (priorPid !== null) {
    if (common.pidAlive(priorPid)) {
      log(`stopping stale isolated server pid=${priorPid}`);
      const stopped = common.stopProcessByPid(priorPid);
      result.notes.push({ staleServer: { pid: priorPid, stopped } });
    } else {
      result.notes.push({ staleServer: { pid: priorPid, stopped: 'already-gone' } });
    }
  }
  if (fs.existsSync(HOME)) {
    fs.rmSync(HOME, { recursive: true, force: true });
    result.notes.push({ removedPreviousHome: true });
  }
  for (const file of [
    PID_FILE,
    PORT_FILE,
    URL_FILE,
    path.join(RUN_DIR, 'isolated-web.log'),
    path.join(RUN_DIR, 'isolated-warmup-web.log'),
    path.join(RUN_DIR, 'warmup-web.pid'),
    path.join(RUN_DIR, 'warmup-web.port'),
    path.join(RUN_DIR, 'warmup-web-url.txt'),
    path.join(RUN_DIR, 'provision-error.json'),
  ]) {
    if (fs.existsSync(file)) fs.rmSync(file, { force: true });
  }
  common.ensureDir(HOME);
  common.ensureDir(path.join(HOME, 'sessions'));
  common.ensureDir(path.join(HOME, 'storages'));
  common.ensureDir(path.join(HOME, 'profiles'));
}

function snapshotLiveSessionsBefore() {
  const { snapshot, entries } = common.sessionsSnapshotWithMap(FIXTURES);
  const beforeFile = path.join(RUN_DIR, 'live-sessions-before.json');
  common.writeJson(beforeFile, {
    generatedAt: common.isoNow(),
    ...snapshot,
    entries: Object.fromEntries([...entries.entries()].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))),
  });
  result.liveSessions = {
    beforeFile,
    root: snapshot.root,
    count: snapshot.count,
    aggregateSha256: snapshot.aggregateSha256,
    fixtureSources: snapshot.fixtureSources.map((source) => ({
      fixture: source.fixture,
      sha256: source.sha256,
      bytes: source.bytes,
      mtimeMs: source.mtimeMs,
    })),
  };
  for (const source of snapshot.fixtureSources) {
    const fixture = FIXTURES.find((entry) => entry.id === source.fixture);
    if (source.sha256 !== fixture.sha256 || source.bytes !== fixture.bytes) {
      preconditionFailure({
        reason: 'fixture-changed',
        fixture: fixture.id,
        file: source.path,
        expected: fixture.sha256,
        observed: source.sha256,
        expectedBytes: fixture.bytes,
        observedBytes: source.bytes,
        message:
          `pinned fixture ${fixture.id} source drifted (${fixture.sha256} / ${fixture.bytes} bytes expected; `
          + `got ${source.sha256} / ${source.bytes} bytes); replace the pinned fixture per ASM-007/ASM-012`,
      });
    }
  }
  result.sourceFixtures = { file: beforeFile, fixtures: snapshot.fixtureSources };
  return snapshot;
}

function stageFixtures({ writable = false, label = 'read-only copy in the disposable home' } = {}) {
  for (const fixture of FIXTURES) {
    const source = common.fixtureSourcePath(fixture);
    const target = common.fixtureTargetPath(HOME, fixture);
    common.ensureDir(path.dirname(target));
    if (fs.existsSync(target)) fs.rmSync(target, { force: true });
    fs.copyFileSync(source, target);
    // The warm-up pass needs writable logs so the shipped Host can build the
    // derived session_projcache (the sidebar title source). The measured pass
    // always restores the pinned bytes and makes the copies read-only, so the
    // shipped resume marker cannot mutate them (T-I-09).
    fs.chmodSync(target, writable ? 0o644 : 0o444);
    const sourceStat = common.statOf(source);
    const targetStat = common.statOf(target);
    const sourceSha = common.sha256File(source);
    const targetSha = common.sha256File(target);
    if (targetSha !== fixture.sha256 || targetStat.size !== fixture.bytes) {
      fail(`staged copy for ${fixture.id} does not match the pinned bytes`, {
        target,
        expected: fixture.sha256,
        actual: targetSha,
      });
    }
    if (sourceSha !== fixture.sha256 || sourceStat.size !== fixture.bytes) {
      fail(`source fixture for ${fixture.id} does not match the pinned bytes`, {
        source,
        expected: fixture.sha256,
        actual: sourceSha,
      });
    }
    const existing = result.fixtures.find((entry) => entry.fixture === fixture.id);
    const record = {
      fixture: fixture.id,
      sessionId: fixture.sessionId,
      source,
      target,
      targetRel: path.relative(HOME, target),
      sha256: targetSha,
      bytes: targetStat.size,
      mode: targetStat.mode,
      modeOctal: targetStat.mode.toString(8).padStart(4, '0'),
      sourceSha256: sourceSha,
      sourceBytes: sourceStat.size,
      match: targetSha === fixture.sha256 && targetStat.size === fixture.bytes,
      protection: label,
    };
    if (existing === undefined) result.fixtures.push(record);
    else Object.assign(existing, record);
    log(`staged ${fixture.id} ${fixture.sha256} (${fixture.bytes} bytes, mode ${targetStat.mode.toString(8)})`);
  }
}

/**
 * The three mandatory referenced files (REFERENCED_FILES): existence + sha256 +
 * bytes are preconditions, so a missing or drifted member exits non-zero with
 * `fixture-missing`/`fixture-changed` before any check runs (spec T-I-01).
 */
function verifyReferencedFiles() {
  for (const file of REFERENCED_FILES) {
    const owner = fixtureOwningPath(file.path);
    if (!fs.existsSync(file.path)) {
      preconditionFailure({
        reason: 'fixture-missing',
        fixture: owner?.id ?? null,
        file: file.path,
        expected: file.sha256,
        expectedBytes: file.bytes,
        message: `mandatory referenced fixture file is missing: ${file.path} (ASM-007)`,
      });
    }
    const st = common.statOf(file.path);
    const sha = common.sha256File(file.path);
    if (sha !== file.sha256 || st.size !== file.bytes) {
      preconditionFailure({
        reason: 'fixture-changed',
        fixture: owner?.id ?? null,
        file: file.path,
        expected: file.sha256,
        observed: sha,
        expectedBytes: file.bytes,
        observedBytes: st.size,
        message: `mandatory referenced fixture file drifted: ${file.path} (ASM-007)`,
      });
    }
    result.referencedFiles.push({
      fixture: owner?.id ?? null,
      path: file.path,
      sha256: sha,
      bytes: st.size,
      match: true,
    });
  }
  log(`mandatory referenced files: ${result.referencedFiles.length}/${REFERENCED_FILES.length} match their pins`);
}

function validateWorkspaceRecord(record) {
  return (
    typeof record.path === 'string'
    && record.path.length > 0
    && typeof record.title === 'string'
    && Array.isArray(record.sessionIds)
    && record.sessionIds.every((sessionId) => typeof sessionId === 'string' && sessionId.startsWith('session-'))
    && Number.isFinite(Date.parse(record.createdAt))
    && Number.isFinite(Date.parse(record.updatedAt))
  );
}

async function writeWorkspaceDocument() {
  const schemaPath = path.join(
    result.runtime.dshRuntimeRoot,
    'node_modules',
    '@deepseek-ai',
    'dsh-workspace',
    'lib',
    'types',
    'spec.js',
  );
  if (!fs.existsSync(schemaPath)) fail(`shipped workspace domain schema is missing: ${schemaPath}`);
  const schema = await import(pathToFileURL(schemaPath).href);

  const parsedGlobal = schema.workspaceDomainState.safeParse(WORKSPACE_DOC.global);
  if (!parsedGlobal.success) {
    fail('pinned workspace.json global section does not satisfy workspaceDomainState', {
      issues: parsedGlobal.error.issues,
    });
  }
  const workspaceIds = Object.keys(WORKSPACE_DOC.tables.workspaces);
  if (workspaceIds.length !== 3) {
    fail(`pinned workspace.json must list the three pinned workspaces, got ${workspaceIds.length}`, { workspaceIds });
  }
  if (JSON.stringify(parsedGlobal.data.workspaceIds) !== JSON.stringify(workspaceIds)) {
    fail('workspaceIds are not exactly the keys of tables.workspaces', {
      workspaceIds: parsedGlobal.data.workspaceIds,
      tableKeys: workspaceIds,
    });
  }
  if (parsedGlobal.data.defaultWorkspaceId !== WORKSPACE_DOC.global.defaultWorkspaceId) {
    fail('defaultWorkspaceId is not preserved by the shipped schema');
  }
  for (const [workspaceId, record] of Object.entries(WORKSPACE_DOC.tables.workspaces)) {
    if (!validateWorkspaceRecord(record)) fail(`workspace record ${workspaceId} has an invalid shape`, record);
    const parsed = schema.workspaceRecord.safeParse(record);
    if (!parsed.success) {
      fail(`workspace record ${workspaceId} does not satisfy workspaceRecord`, { issues: parsed.error.issues });
    }
    common.assertEqual(parsed.data, record, `workspace record ${workspaceId} after schema parse`);
  }
  if (WORKSPACE_DOC.unit.name !== schema.workspaceDomainSpec.name || WORKSPACE_DOC.unit.version !== schema.workspaceDomainSpec.version) {
    fail('pinned workspace unit does not match the shipped domain spec', {
      expected: { name: schema.workspaceDomainSpec.name, version: schema.workspaceDomainSpec.version },
    });
  }
  const listed = Object.values(WORKSPACE_DOC.tables.workspaces).flatMap((record) => record.sessionIds);
  const expectedListed = FIXTURES.filter((fixture) => fixture.workspaceListed).map((fixture) => fixture.sessionId);
  common.assertEqual([...listed].sort(), [...expectedListed].sort(), 'workspace.json listed fixture sessions');
  for (const fixture of FIXTURES.filter((entry) => !entry.workspaceListed)) {
    if (listed.includes(fixture.sessionId)) fail(`${fixture.id} must not be listed in workspace.json`);
  }
  for (const fixture of FIXTURES.filter((entry) => entry.workspaceListed)) {
    if (!listed.includes(fixture.sessionId)) fail(`${fixture.id} is missing from workspace.json`);
  }
  common.assertEqual(WORKSPACE_DOC.unit, WORKSPACE_UNIT, 'workspace unit');

  const documentText = `${JSON.stringify(WORKSPACE_DOC, null, 2)}\n`;
  const target = path.join(HOME, 'storages', 'workspace.json');
  common.ensureDir(path.dirname(target));
  fs.writeFileSync(target, documentText, { mode: 0o600 });
  const reparsed = common.readJson(target);
  common.assertEqual(reparsed, WORKSPACE_DOC, 'workspace.json round-trip');
  result.workspace = {
    path: target,
    sha256: common.sha256Text(documentText),
    unit: WORKSPACE_DOC.unit,
    workspaceIds,
    listedSessionIds: expectedListed,
    fix3cListed: listed.includes(FIXTURES.find((fixture) => fixture.id === 'FIX-3c').sessionId),
    validation: {
      schema: schemaPath,
      global: 'workspaceDomainState.safeParse ok',
      records: `${workspaceIds.length} × workspaceRecord.safeParse ok`,
      isoTimestamps: true,
      roundTrip: true,
    },
  };
  log(`workspace.json validated against ${schemaPath}`);
}

function createProfile() {
  const baseline = common.runDsh(
    ['--profile', PROFILE_NAME, '--from-default-profile', 'web', '--dump-config'],
    { home: HOME },
  );
  writeCommandLog(path.join(RUN_DIR, 'isolated-profile-create.txt'), baseline);
  assertCommandOk(baseline, 'isolated profile creation');
  if (!fs.existsSync(path.join(PROFILE_DIR, 'package.json'))) {
    fail(`profile creation did not write ${PROFILE_DIR}/package.json`);
  }

  const add = common.runDsh(['plugin', '--profile', PROFILE_NAME, 'add', WORKTREE_ROOT], { home: HOME });
  writeCommandLog(ADD_LOG, add);
  assertCommandOk(add, 'dsh plugin add');

  const link = path.join(PROFILE_DIR, 'node_modules', '@rohanawhad', 'dsh-files-tab');
  if (!fs.existsSync(link)) fail(`dsh plugin add did not link the bundle at ${link}`);
  const linkStat = fs.lstatSync(link);
  if (!linkStat.isSymbolicLink()) fail(`expected a symlink at ${link}`);
  const linkTarget = fs.realpathSync(link);
  if (linkTarget !== fs.realpathSync(WORKTREE_ROOT)) {
    fail('installed bundle link does not resolve to the execution worktree', { linkTarget });
  }

  const installed = common.runDsh(['--profile', PROFILE_NAME, '--dump-config'], { home: HOME });
  writeCommandLog(DUMP_INSTALLED, installed);
  assertCommandOk(installed, 'isolated profile dump');
  const dumpText = installed.stdout;
  if (!/- id: files-tab/.test(dumpText) || !/name: '@rohanawhad\/dsh-files-tab'/.test(dumpText)) {
    fail('isolated dump does not contain the files-tab row / @rohanawhad/dsh-files-tab', {
      dump: DUMP_INSTALLED,
    });
  }
  const profilePackage = common.readJson(path.join(PROFILE_DIR, 'package.json'));
  const bundles = profilePackage.dsh?.profile?.bundles ?? [];
  if (!bundles.includes(PLUGIN_ID)) fail('profile package.json does not list the bundle in dsh.profile.bundles');

  result.profileEvidence = {
    profileDir: PROFILE_DIR,
    createLog: path.join(RUN_DIR, 'isolated-profile-create.txt'),
    addLog: ADD_LOG,
    installedDump: DUMP_INSTALLED,
    bundleLink: link,
    bundleLinkTarget: linkTarget,
    bundles,
    dumpHasFilesTabRow: true,
    dumpHasBundleName: true,
  };
  log(`profile ${PROFILE_NAME} composed; files-tab row present in ${DUMP_INSTALLED}`);
}

async function bootServer({
  logFile = SERVER_LOG,
  pidFile = PID_FILE,
  portFile = PORT_FILE,
  urlFile = URL_FILE,
} = {}) {
  const pid = common.startDetachedServer({
    home: HOME,
    profile: PROFILE_NAME,
    cwd: WORKTREE_ROOT,
    logFile,
  });
  common.writeText(pidFile, `${pid}\n`);
  const ready = await common.waitForServerUrl(logFile, { pid, timeoutMs: 90_000 });
  common.writeText(portFile, `${ready.port}\n`);
  fs.writeFileSync(urlFile, `${ready.url}\n`, { mode: 0o600 });
  fs.chmodSync(urlFile, 0o600);
  const http = await common.waitForHttpReady(ready.url);
  const info = {
    pid,
    pidFile,
    port: ready.port,
    portFile,
    tokenUrlFile: urlFile,
    tokenUrlFileMode: common.statOf(urlFile).mode.toString(8),
    logFile,
    httpReady: http.status,
    urlHost: `http://127.0.0.1:${ready.port}/`,
    url: ready.url,
  };
  log(`isolated server pid=${pid} port=${ready.port} ready (${http.status}) [${path.basename(logFile)}]`);
  return info;
}

/**
 * The shipped sidebar titles come from the derived storages/session_projcache,
 * not from the pinned workspace.json. A cold disposable home labels every copied
 * session "Untitled", so warm each listed fixture once with writable logs, then
 * restore the pinned bytes (0444) before the measured server boots.
 */
async function warmProjectionCache() {
  const warmWeb = await bootServer({
    logFile: path.join(RUN_DIR, 'isolated-warmup-web.log'),
    pidFile: path.join(RUN_DIR, 'warmup-web.pid'),
    portFile: path.join(RUN_DIR, 'warmup-web.port'),
    urlFile: path.join(RUN_DIR, 'warmup-web-url.txt'),
  });
  const cacheDir = path.join(HOME, 'storages', 'session_projcache', 'sessions');
  const opened = [];
  const warmupRequests = [];
  try {
    const browserInstance = await browser.launchBrowser();
    try {
      for (const fixture of UI_FIXTURES) {
        const scenario = await browser.newScenarioPage(browserInstance, {
          tokenUrl: warmWeb.url,
          sessionId: fixture.sessionId,
          onPage: (_page, context) => {
            context.on('request', (request) => {
              warmupRequests.push({
                method: request.method(),
                url: request.url().replace(/([?&]token=)[^&]+/g, '$1<redacted>'),
              });
            });
          },
        });
        await browser.dismissFirstRun(scenario.page);
        await browser.waitForTabs(scenario.page);
        await browser.waitForSessionTitle(scenario.page, fixture.title);
        opened.push({ fixture: fixture.id, sessionId: fixture.sessionId, title: await scenario.page.title() });
        await scenario.page.waitForTimeout(400);
        await scenario.context.close();
      }
    } finally {
      await browserInstance.close();
    }
    const warmupModelRequests = warmupRequests.filter((request) => {
      try {
        return MODEL_ENDPOINT_SUFFIXES.some((suffix) => new URL(request.url).pathname.endsWith(suffix));
      } catch {
        return false;
      }
    });
    if (warmupModelRequests.length > 0) {
      fail('warm-up recorded a model-completion endpoint request', { warmupModelRequests });
    }
    const started = Date.now();
    while (Date.now() - started < 30_000) {
      const missing = UI_FIXTURES.filter(
        (fixture) => !fs.existsSync(path.join(cacheDir, `${fixture.sessionId}.json`)),
      );
      if (missing.length === 0) break;
      await common.sleep(200);
    }
    const missing = UI_FIXTURES.filter(
      (fixture) => !fs.existsSync(path.join(cacheDir, `${fixture.sessionId}.json`)),
    );
    if (missing.length > 0) {
      fail('warm-up did not produce the derived session_projcache for every listed fixture', {
        missing: missing.map((fixture) => fixture.id),
        cacheDir,
      });
    }
    const cacheFiles = UI_FIXTURES.map((fixture) => {
      const file = path.join(cacheDir, `${fixture.sessionId}.json`);
      return {
        fixture: fixture.id,
        sessionId: fixture.sessionId,
        file,
        bytes: common.statOf(file).size,
        sha256: common.sha256File(file),
      };
    });
    result.warmup = {
      pid: warmWeb.pid,
      port: warmWeb.port,
      logFile: warmWeb.logFile,
      opened,
      cacheFiles,
      requestCount: warmupRequests.length,
      modelCompletionRequests: warmupModelRequests,
      note: 'warm-up only opens each session so the shipped Host derives its title projection; no prompt is sent.',
    };
  } finally {
    const stopped = await common.stopProcessByPid(warmWeb.pid);
    const port = await common.waitForPortClosed(warmWeb.port);
    if (!stopped.stopped || !port.closed) {
      fail('warm-up server did not stop cleanly', { stopped, port });
    }
    if (fs.existsSync(path.join(RUN_DIR, 'warmup-web-url.txt'))) {
      fs.rmSync(path.join(RUN_DIR, 'warmup-web-url.txt'), { force: true });
    }
    const warmupLog = path.join(RUN_DIR, 'isolated-warmup-web.log');
    if (fs.existsSync(warmupLog)) {
      const redacted = fs.readFileSync(warmupLog, 'utf8').replace(/([?&]token=)[A-Za-z0-9_-]+/g, '$1<redacted>');
      fs.writeFileSync(warmupLog, redacted, { mode: 0o600 });
    }
    result.warmup = { ...(result.warmup ?? {}), stopped, portClosed: port };
  }
  log(`warm-up built ${UI_FIXTURES.length} derived session_projcache files; server stopped`);
}

function restoreFixturesForMeasuredRun() {
  stageFixtures({ writable: false, label: '0444 read-only pinned copy for the measured run' });
  const workspace = path.join(HOME, 'storages', 'workspace.json');
  if (!fs.existsSync(workspace)) fail('workspace.json disappeared during warm-up');
  const documentText = `${JSON.stringify(WORKSPACE_DOC, null, 2)}\n`;
  fs.writeFileSync(workspace, documentText, { mode: 0o600 });
  const restored = result.fixtures.map((fixture) => {
    const sha = common.sha256File(fixture.target);
    const st = common.statOf(fixture.target);
    if (sha !== fixture.sha256 || st.size !== fixture.bytes) {
      fail(`restored fixture ${fixture.fixture} does not match the pinned bytes`, { sha, st });
    }
    return {
      fixture: fixture.fixture,
      sha256: sha,
      bytes: st.size,
      mode: st.mode,
      modeOctal: st.mode.toString(8).padStart(4, '0'),
    };
  });
  const caches = (result.warmup.cacheFiles ?? []).filter((cache) => fs.existsSync(cache.file));
  if (caches.length !== UI_FIXTURES.length) {
    fail('derived session_projcache did not survive the fixture restore', { caches });
  }
  result.warmup.restoredForMeasuredRun = {
    workspaceSha256: common.sha256Text(documentText),
    fixtures: restored,
    cacheFilesRetained: caches.length,
  };
  log('restored pinned read-only fixture copies and workspace.json for the measured run');
}

async function sidebarTitleVisible(page, title) {
  try {
    await page.getByText(title, { exact: true }).first().waitFor({ state: 'visible', timeout: 10_000 });
    return { visible: true, method: 'exact-title' };
  } catch {
    try {
      await page.getByText(title).first().waitFor({ state: 'visible', timeout: 10_000 });
      return { visible: true, method: 'substring-title' };
    } catch {
      return { visible: false, method: 'not-visible' };
    }
  }
}

async function proveDiscovery() {
  const pw = common.loadPlaywright();
  const browserInstance = await browser.launchBrowser();
  const records = [];
  try {
    // Sidebar discovery: preseed FIX-1 so the app never creates a blank session.
    const first = await browser.newScenarioPage(browserInstance, {
      tokenUrl: common.readWebUrl(RUN_DIR).url,
      sessionId: FIXTURES[0].sessionId,
    });
    await browser.dismissFirstRun(first.page);
    await browser.waitForTabs(first.page);
    await browser.waitForSessionTitle(first.page, FIXTURES[0].title);
    const sidebar = { listed: [], fix3c: null, expansions: [] };
    const groups = new Map();
    for (const fixture of UI_FIXTURES) {
      // The pinned fixture manifest owns the sidebar workspace title (§10.2), so a
      // third workspace cannot silently break the sidebar-click fallback.
      const workspaceTitle = fixture.workspaceTitle;
      if (!groups.has(workspaceTitle)) groups.set(workspaceTitle, []);
      groups.get(workspaceTitle).push(fixture);
    }
    for (const [workspaceTitle, fixtures] of groups) {
      const firstVisible = await sidebarTitleVisible(first.page, fixtures[0].title);
      let expansion = 'already-expanded';
      if (!firstVisible.visible) {
        // Fallback per §10.1: click the fixture's workspace title to expand it.
        await first.page.getByText(workspaceTitle, { exact: true }).first().click({ timeout: 10_000 });
        await first.page.waitForTimeout(1_500);
        expansion = 'workspace-click';
      }
      sidebar.expansions.push({ workspaceTitle, expansion });
      for (const fixture of fixtures) {
        const found = await sidebarTitleVisible(first.page, fixture.title);
        sidebar.listed.push({ fixture: fixture.id, visible: found.visible, method: `${expansion}:${found.method}` });
      }
    }
    const fix3cTitle = first.page.getByText(
      FIXTURES.find((fixture) => fixture.id === 'FIX-3c').title,
      { exact: true },
    );
    sidebar.fix3c = (await fix3cTitle.count()) > 0 && (await fix3cTitle.first().isVisible());
    await first.context.close();

    for (const fixture of UI_FIXTURES) {
      const scenario = await browser.newScenarioPage(browserInstance, {
        tokenUrl: common.readWebUrl(RUN_DIR).url,
        sessionId: fixture.sessionId,
      });
      await browser.dismissFirstRun(scenario.page);
      await browser.waitForTabs(scenario.page);
      await browser.waitForSessionTitle(scenario.page, fixture.title);
      const tabs = await browser.readTabs(scenario.page);
      const title = await scenario.page.title();
      records.push({
        fixture: fixture.id,
        sessionId: fixture.sessionId,
        opened: true,
        observedTitle: title.replace(/\s+—\s+DeepSeek Harness$/, ''),
        expectedTitle: fixture.title,
        tabs: tabs.map((tab) => tab.text),
      });
      await scenario.context.close();
      log(`discovery: ${fixture.id} opened (${title})`);
    }

    const missing = sidebar.listed.filter((entry) => !entry.visible);
    if (missing.length > 0) fail('sidebar discovery failed for fixture sessions', { missing, sidebar });
    if (records.length !== UI_FIXTURES.length) fail('not every listed fixture session opened', records);
    if (sidebar.listed.length !== UI_FIXTURES.length) {
      fail('the sidebar discovery record does not cover every listed fixture', { sidebar });
    }
    result.discovery = {
      sidebar,
      opened: records,
      fix3cSidebarVisible: sidebar.fix3c,
      note: 'FIX-3c is staged on disk but hidden from the sidebar (origin=subagent); its own-row fold is unit-tested (T-U-14).',
    };
  } finally {
    await browserInstance.close();
  }
}

function verifyCopiesAfterDiscovery() {
  const after = result.fixtures.map((fixture) => {
    const st = common.statOf(fixture.target);
    const sha = common.sha256File(fixture.target);
    return {
      fixture: fixture.fixture,
      sha256: sha,
      bytes: st.size,
      mode: st.mode,
      modeOctal: st.mode.toString(8).padStart(4, '0'),
      match: sha === fixture.sha256 && st.size === fixture.bytes,
    };
  });
  if (after.some((fixture) => !fixture.match)) {
    fail('a staged fixture copy changed during provisioning/discovery (T-I-09 precondition)', { after });
  }
  result.fixtures = result.fixtures.map((fixture) => ({
    ...fixture,
    sha256AfterDiscovery: after.find((entry) => entry.fixture === fixture.fixture).sha256,
  }));
}

function writeHashEvidence() {
  const sourceLines = FIXTURES
    .map((fixture) => `${fixture.sha256}  ${common.fixtureSourcePath(fixture)}`)
    .join('\n');
  common.writeText(path.join(RUN_DIR, 'source-fixtures.sha256'), `${sourceLines}\n`);
  const copyLines = result.fixtures
    .map((fixture) => `${fixture.sha256}  ${fixture.target}`)
    .join('\n');
  common.writeText(path.join(RUN_DIR, 'fixtures.sha256'), `${copyLines}\n`);
}

async function main() {
  common.ensureDir(RUN_DIR);
  await verifyWorktree();
  clearPreviousRun();
  assertFixtureSourcesPresent();
  const before = snapshotLiveSessionsBefore();
  stageFixtures({ writable: true, label: '0644 warm-up copy (derived projection cache only)' });
  verifyReferencedFiles();
  recordTranscriptReferencedFiles();
  discoverTranscriptImageReferences();
  createOversizeProbe();
  await writeWorkspaceDocument();
  createProfile();
  await warmProjectionCache();
  restoreFixturesForMeasuredRun();
  const finalWeb = await bootServer();
  result.web = {
    pid: finalWeb.pid,
    pidFile: finalWeb.pidFile,
    port: finalWeb.port,
    portFile: finalWeb.portFile,
    tokenUrlFile: finalWeb.tokenUrlFile,
    tokenUrlFileMode: finalWeb.tokenUrlFileMode,
    logFile: finalWeb.logFile,
    httpReady: finalWeb.httpReady,
    urlHost: finalWeb.urlHost,
  };
  fs.chmodSync(SERVER_LOG, 0o600);
  fs.chmodSync(path.join(RUN_DIR, 'isolated-warmup-web.log'), 0o600);
  result.web.logFileMode = common.statOf(SERVER_LOG).mode.toString(8).padStart(4, '0');
  result.measurableWindow = {
    copiesRestoredBeforeBoot: true,
    copiesMode: '0444',
    note: 'T-I-09 hashes compare the pinned read-only copies after the measured run; warm-up writes are disclosed separately and restored byte-identically before this boot.',
  };
  await proveDiscovery();
  verifyCopiesAfterDiscovery();
  writeHashEvidence();

  result.status = 'pass';
  result.checks.push({
    id: 'T-I-01',
    pass: true,
    details: {
      isolatedHome: HOME,
      profile: PROFILE_NAME,
      composedFrom: '--from-default-profile web',
      pluginAdded: result.profileEvidence.bundleLink,
      dumpHasFilesTabRow: result.profileEvidence.dumpHasFilesTabRow,
      server: result.web,
      fixtures: result.fixtures.map((fixture) => ({ fixture: fixture.fixture, sha256: fixture.sha256, match: fixture.match })),
      fixtureCount: result.fixtures.length,
      referencedFiles: result.referencedFiles.map((file) => ({ path: file.path, sha256: file.sha256, bytes: file.bytes, fixture: file.fixture })),
      referencedFileCount: result.referencedFiles.length,
      transcriptReferencedFiles: result.transcriptReferencedFiles,
      transcriptReferencedFileCount: result.transcriptReferencedFiles.length,
      transcriptImageReferences: result.transcriptImageReferences,
      oversizeProbe: result.oversizeProbe,
      workspaceValidation: result.workspace.validation,
      discovery: result.discovery,
      warmup: {
        purpose: 'populate the derived session_projcache (sidebar titles) in the disposable home',
        cacheFiles: result.warmup.cacheFiles?.map((cache) => cache.fixture),
        restoredForMeasuredRun: result.warmup.restoredForMeasuredRun,
      },
    },
  });
  result.liveSessions.afterProvision = {
    count: before.count,
    aggregateSha256: before.aggregateSha256,
  };
  return result;
}

let exitCode = 0;
try {
  const final = await main();
  final.finishedAt = common.isoNow();
  common.writeJson(path.join(RUN_DIR, 'provision-evidence.json'), final);
  const json = `${JSON.stringify(final, null, 2)}\n`;
  await new Promise((resolve, reject) => {
    process.stdout.write(json, (error) => (error ? reject(error) : resolve()));
  });
} catch (error) {
  exitCode = 1;
  for (const info of [result.web, result.warmup]) {
    if (info !== undefined && Number.isInteger(info.pid) && common.pidAlive(info.pid)) {
      await common.stopProcessByPid(info.pid);
    }
  }
  const precondition = error.details?.precondition ?? null;
  const failure = {
    status: 'fail',
    gate: 'G-4',
    check: 'T-I-01',
    generatedAt: common.isoNow(),
    reason: precondition?.reason ?? 'harness-error',
    fixture: precondition?.fixture ?? null,
    path: precondition?.path ?? null,
    expected: precondition?.expected ?? null,
    observed: precondition?.observed ?? null,
    expectedBytes: precondition?.expectedBytes ?? null,
    observedBytes: precondition?.observedBytes ?? null,
    error: error.message,
    details: error.details ?? null,
    stack: error.stack,
    partial: result,
  };
  common.writeJson(path.join(RUN_DIR, 'provision-error.json'), failure);
  // The gate tees stdout to provision.json: a precondition failure must land there
  // with its fixture/reason/expected/observed fields (spec T-I-01, ASM-012).
  await new Promise((resolve) => {
    process.stdout.write(`${JSON.stringify(failure, null, 2)}\n`, resolve);
  });
  process.stderr.write(`[provision] FAIL: ${error.message}\n`);
  if (error.details !== undefined) process.stderr.write(`[provision] details: ${JSON.stringify(error.details)}\n`);
}
process.exit(exitCode);
