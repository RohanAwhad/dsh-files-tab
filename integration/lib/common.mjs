/**
 * Shared offline helpers for the INT-001 integration harness.
 * Node 24 ESM, built-ins only; Playwright is resolved from .hai/node_modules.
 */
import { createHash } from 'node:crypto';
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const WORKTREE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const LIVE_DSH_HOME = path.resolve(os.homedir(), '.dsh');
export const LIVE_SESSIONS_ROOT = path.join(LIVE_DSH_HOME, 'sessions');
export const PLAYWRIGHT_PATH = path.join(WORKTREE_ROOT, '.hai', 'node_modules', 'playwright');

export class HarnessError extends Error {
  constructor(message, details) {
    super(message);
    this.name = 'HarnessError';
    this.details = details;
  }
}

export function assert(condition, message, details) {
  if (!condition) throw new HarnessError(message, details);
}

export function assertEqual(actual, expected, label) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  assert(a === e, `${label}: expected ${e}, got ${a}`, { actual, expected });
}

export function parseRunDir(argv) {
  const at = argv.indexOf('--run-dir');
  assert(at !== -1 && argv[at + 1] !== undefined, 'usage: <script> --run-dir <RUN>');
  const runDir = path.resolve(argv[at + 1]);
  assert(path.isAbsolute(runDir), `--run-dir must resolve to an absolute path, got ${runDir}`);
  return runDir;
}

export function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

export function isoNow() {
  return new Date().toISOString();
}

export function sha256File(file) {
  return createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

export function sha256Text(text) {
  return createHash('sha256').update(text).digest('hex');
}

export function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

export function writeJson(file, value, mode) {
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`, mode === undefined ? undefined : { mode });
  return file;
}

export function writeText(file, text, mode) {
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, text, mode === undefined ? undefined : { mode });
  return file;
}

export function readText(file) {
  return fs.readFileSync(file, 'utf8');
}

export function statOf(file) {
  const st = fs.statSync(file);
  return { size: st.size, mode: st.mode & 0o777, mtimeMs: st.mtimeMs };
}

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function fixtureSourcePath(fixture) {
  return path.join(LIVE_SESSIONS_ROOT, fixture.projectKey, fixture.sessionId, 'session.v4.jsonl.zstd');
}

export function fixtureTargetPath(home, fixture) {
  return path.join(home, 'sessions', fixture.projectKey, fixture.sessionId, 'session.v4.jsonl.zstd');
}

/** Refuse any dsh invocation against the live home (spec §12.1; SD-08). */
export function assertIsolatedHome(home) {
  const resolved = path.resolve(home);
  assert(
    resolved !== LIVE_DSH_HOME && !resolved.startsWith(`${LIVE_DSH_HOME}${path.sep}`),
    `refusing to run dsh with DSH_HOME=${resolved}: the live home is read-only for this harness`,
  );
}

/**
 * Environment keys scrubbed from the isolated server's environment.
 *
 * The shipped session-header "open in app" control and the present delivery card
 * resolve their desktop actions from the Host's environment: on Linux
 * `canOpenNativePath` is `DISPLAY`/`WAYLAND_DISPLAY`-dependent
 * (`dsh-native-command/lib/index.js:205-211`), so a desktop-enabled shell makes the
 * preferred application `filemanager` (an untolerated icon 404) and makes the
 * delivery card GET `/api/present.open` for its actions (which spec T-I-10 asserts
 * never happens), while the delivered tolerance set was defined against the
 * "no desktop host" state. Pinning the detached server to no desktop session keeps
 * the rendered gate deterministic instead of environment-dependent; it removes
 * shipped desktop-only traffic and widens no tolerance.
 */
export const SERVER_ENV_SCRUB = ['DISPLAY', 'WAYLAND_DISPLAY'];

export function dshPath() {
  const found = spawnSync('bash', ['-c', 'command -v dsh'], { encoding: 'utf8' });
  assert(found.status === 0 && found.stdout.trim() !== '', 'dsh is not on PATH');
  return found.stdout.trim();
}

export function dshRuntimeRoot() {
  const dsh = fs.realpathSync(dshPath());
  const root = path.resolve(path.dirname(dsh), '..');
  assert(
    fs.existsSync(path.join(root, 'node_modules', '@deepseek-ai', 'dsh-workspace', 'lib', 'types', 'spec.js')),
    `could not locate the shipped workspace domain schema under ${root}`,
  );
  return root;
}

export function runDsh(args, { home, cwd = WORKTREE_ROOT, timeoutMs = 180_000 } = {}) {
  assert(home !== undefined, 'runDsh requires an explicit DSH_HOME');
  assertIsolatedHome(home);
  const env = { ...process.env, DSH_HOME: path.resolve(home) };
  const started = Date.now();
  const result = spawnSync('dsh', args, {
    cwd,
    env,
    encoding: 'utf8',
    timeout: timeoutMs,
    maxBuffer: 16 * 1024 * 1024,
  });
  return {
    argv: ['dsh', ...args],
    status: result.status,
    signal: result.signal,
    stdout: result.stdout ?? '',
    stderr: result.stderr ?? '',
    durationMs: Date.now() - started,
  };
}

export function dshVersion() {
  // Read the installed package manifest instead of running `dsh --version`
  // without an isolated DSH_HOME: no dsh command may touch the live home.
  return readJson(path.join(dshRuntimeRoot(), 'package.json')).version;
}

export function playwrightVersion() {
  return readJson(path.join(PLAYWRIGHT_PATH, 'package.json')).version;
}

export function gitHead() {
  return execFileSync('git', ['rev-parse', 'HEAD'], { cwd: WORKTREE_ROOT, encoding: 'utf8' }).trim();
}

export function gitBranch() {
  return execFileSync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], { cwd: WORKTREE_ROOT, encoding: 'utf8' }).trim();
}

/**
 * Record the six pinned source logs plus a cheap metadata snapshot of the whole live sessions tree.
 * Content hashes are read only for the six fixtures; the live tree is stat-only so the record is cheap.
 */
export function snapshotLiveSessions(fixtures) {
  const tree = new Map();
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.isFile()) {
        const st = fs.statSync(full);
        tree.set(path.relative(LIVE_SESSIONS_ROOT, full), { size: st.size, mtimeMs: st.mtimeMs });
      }
    }
  };
  walk(LIVE_SESSIONS_ROOT);
  const lines = [...tree.entries()]
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([rel, st]) => `${rel}\u0000${st.size}\u0000${st.mtimeMs}`);
  const fixtureSources = fixtures.map((fixture) => {
    const file = fixtureSourcePath(fixture);
    assert(fs.existsSync(file), `pinned fixture source is missing: ${file}`, { fixture: fixture.id, file });
    const st = statOf(file);
    return {
      fixture: fixture.id,
      path: file,
      relPath: path.relative(LIVE_SESSIONS_ROOT, file),
      sha256: sha256File(file),
      bytes: st.size,
      mtimeMs: st.mtimeMs,
      mode: st.mode,
    };
  });
  const fixtureDirs = fixtures.map((fixture) => {
    const dir = path.dirname(fixtureSourcePath(fixture));
    const entries = fs.readdirSync(dir, { withFileTypes: true })
      .map((entry) => `${entry.isDirectory() ? 'd' : entry.isFile() ? 'f' : 'o'} ${entry.name}`)
      .sort();
    return { fixture: fixture.id, dir, relDir: path.relative(LIVE_SESSIONS_ROOT, dir), entries };
  });
  return {
    root: LIVE_SESSIONS_ROOT,
    count: tree.size,
    totalBytes: [...tree.values()].reduce((sum, st) => sum + st.size, 0),
    aggregateSha256: sha256Text(lines.join('\n')),
    capture: {
      mode: 'metadata-only-for-live-tree; sha256 for the six pinned sources',
      entries: tree.size,
    },
    fixtureSources,
    fixtureDirs,
  };
}

export function listNewOrChangedPaths(before, after) {
  const changed = [];
  for (const [rel, st] of after.entries) {
    const prev = before.entries.get(rel);
    if (prev === undefined) changed.push({ rel, change: 'added' });
    else if (prev.size !== st.size || prev.mtimeMs !== st.mtimeMs) changed.push({ rel, change: 'changed' });
  }
  for (const rel of before.entries.keys()) {
    if (!after.entries.has(rel)) changed.push({ rel, change: 'removed' });
  }
  return changed.sort((a, b) => (a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0));
}

/** Snapshot used by cleanup: same shape as snapshotLiveSessions plus a comparable entry map. */
export function sessionsSnapshotWithMap(fixtures) {
  const snapshot = snapshotLiveSessions(fixtures);
  const entries = new Map();
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) {
        const st = fs.statSync(full);
        entries.set(path.relative(LIVE_SESSIONS_ROOT, full), { size: st.size, mtimeMs: st.mtimeMs });
      }
    }
  };
  walk(LIVE_SESSIONS_ROOT);
  return { snapshot, entries };
}

export function pidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return error.code === 'EPERM';
  }
}

export function readPid(file) {
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, 'utf8').trim();
  return /^[0-9]+$/.test(raw) ? Number(raw) : null;
}

/** Start the isolated web server detached with stdout/stderr redirected to a log file. */
export function startDetachedServer({ home, profile, cwd = WORKTREE_ROOT, logFile }) {
  assertIsolatedHome(home);
  ensureDir(path.dirname(logFile));
  const fd = fs.openSync(logFile, 'a');
  const env = { ...process.env, DSH_HOME: path.resolve(home) };
  for (const key of SERVER_ENV_SCRUB) delete env[key];
  const child = spawn('dsh', ['--profile', profile, '--port', '0', '--no-open'], {
    cwd,
    env,
    detached: true,
    stdio: ['ignore', fd, fd],
  });
  child.unref();
  fs.closeSync(fd);
  return child.pid;
}

export async function waitForServerUrl(logFile, { timeoutMs = 90_000, pid } = {}) {
  const started = Date.now();
  let text = '';
  while (Date.now() - started < timeoutMs) {
    if (fs.existsSync(logFile)) {
      text = fs.readFileSync(logFile, 'utf8');
      const matches = [...text.matchAll(/dsh web: (http:\/\/127\.0\.0\.1:(\d+)\/\?token=[A-Za-z0-9_-]+)/g)];
      const match = matches.length === 0 ? null : matches[matches.length - 1];
      if (match !== null) {
        return { url: match[1], port: Number(match[2]), log: text };
      }
    }
    if (pid !== undefined && !pidAlive(pid)) {
      throw new HarnessError(`isolated web server exited before printing its URL (pid ${pid})`, { log: text });
    }
    await sleep(100);
  }
  throw new HarnessError(`timed out after ${timeoutMs}ms waiting for the dsh web URL line`, { log: text });
}

export async function waitForHttpReady(url, { timeoutMs = 30_000 } = {}) {
  const started = Date.now();
  let last = null;
  while (Date.now() - started < timeoutMs) {
    try {
      const response = await fetch(url, { redirect: 'manual' });
      last = response.status;
      if ([200, 302, 303].includes(response.status)) return { status: response.status };
    } catch (error) {
      last = String(error);
    }
    await sleep(150);
  }
  throw new HarnessError(`HTTP readiness failed for the isolated instance (last ${last})`);
}

export async function stopProcessByPid(pid, { timeoutMs = 15_000 } = {}) {
  if (!pidAlive(pid)) return { pid, wasAlive: false, stopped: true, method: 'already-gone' };
  let method = 'SIGTERM';
  try {
    process.kill(pid, 'SIGTERM');
  } catch (error) {
    if (error.code !== 'ESRCH') throw error;
    return { pid, wasAlive: false, stopped: true, method: 'already-gone' };
  }
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (!pidAlive(pid)) return { pid, wasAlive: true, stopped: true, method };
    await sleep(100);
  }
  method = 'SIGKILL';
  try {
    process.kill(pid, 'SIGKILL');
  } catch (error) {
    if (error.code !== 'ESRCH') throw error;
  }
  const killStarted = Date.now();
  while (Date.now() - killStarted < 5_000) {
    if (!pidAlive(pid)) return { pid, wasAlive: true, stopped: true, method };
    await sleep(100);
  }
  return { pid, wasAlive: true, stopped: false, method: 'SIGKILL-timeout' };
}

export function probePort(port, timeoutMs = 500) {
  return new Promise((resolve) => {
    const socket = net.createConnection({ host: '127.0.0.1', port });
    let settled = false;
    const done = (listening) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      resolve(listening);
    };
    socket.setTimeout(timeoutMs);
    socket.once('connect', () => done(true));
    socket.once('timeout', () => done(false));
    socket.once('error', () => done(false));
  });
}

export async function waitForPortClosed(port, { timeoutMs = 15_000 } = {}) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (!(await probePort(port))) return { port, closed: true, waitedMs: Date.now() - started };
    await sleep(150);
  }
  return { port, closed: false, waitedMs: Date.now() - started };
}

export function readWebUrl(runDir) {
  const file = path.join(runDir, 'web-url.txt');
  assert(fs.existsSync(file), `missing ${file}`);
  const url = fs.readFileSync(file, 'utf8').trim();
  assert(/^http:\/\/127\.0\.0\.1:\d+\/\?token=/.test(url), 'web-url.txt does not hold a loopback token URL');
  return { url, file };
}

export function loadPlaywright() {
  const require = createRequire(path.join(PLAYWRIGHT_PATH, 'package.json'));
  return require(PLAYWRIGHT_PATH);
}
