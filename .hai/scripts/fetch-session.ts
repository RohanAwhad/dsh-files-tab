/**
 * DSH-adapted session transcript fetcher for this project's checkpoint instance.
 *
 * The original skill script reads the opencode SQLite DB. This harness (DSH)
 * stores sessions as zstd-compressed JSONL under
 * `~/.dsh/sessions/<encoded-cwd>/<session-id>/session.v*.jsonl.zstd`, so this
 * copy reads that storage instead. Interface stays the same:
 *   fetch-session.ts <session-id> [--out <path>]
 *   fetch-session.ts --project <dir> [--out <path>]
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

interface SessionRow {
  id: string;
  title: string | null;
  directory: string | null;
  project_id: string | null;
  created_ms: number | null;
  updated_ms: number | null;
}

interface FetchedMessage {
  id: string;
  seq: number;
  role: "user" | "assistant";
  created_ms: number | null;
  text: string;
}

interface SessionTranscript {
  session: SessionRow;
  messages: FetchedMessage[];
}

interface RawEvent {
  type: string;
  seq?: number;
  time?: number;
  data?: Record<string, unknown>;
}

const SESSIONS_ROOT = join(homedir(), ".dsh", "sessions");

/** Encode an absolute project directory the way DSH names its session bucket. */
export function encodeProjectDir(directory: string): string {
  const parts = directory
    .replace(/\/+$/, "")
    .split("/")
    .filter((part) => part.length > 0)
    .map((part) =>
      part.replace(
        /[^A-Za-z0-9._-]/g,
        (character) => `~${character.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}`,
      ),
    );
  return `--${parts.join("-")}--`;
}

/** Newest `session.v*.jsonl.zstd` log for one session directory. */
export function sessionLogPath(sessionId: string): string | null {
  if (!existsSync(SESSIONS_ROOT)) return null;
  const candidates: Array<{ path: string; mtime: number }> = [];
  for (const bucket of readdirSync(SESSIONS_ROOT)) {
    const sessionDir = join(SESSIONS_ROOT, bucket, sessionId);
    if (!existsSync(sessionDir)) continue;
    for (const entry of readdirSync(sessionDir)) {
      if (!/^session\.v\d+\.jsonl\.zstd$/.test(entry)) continue;
      const path = join(sessionDir, entry);
      candidates.push({ path, mtime: statSync(path).mtimeMs });
    }
  }
  candidates.sort((left, right) => right.mtime - left.mtime);
  return candidates.length > 0 ? candidates[0]!.path : null;
}

/** Most recently updated session id in one project's DSH bucket. */
export function latestSessionForProject(directory: string): string | null {
  const bucket = join(SESSIONS_ROOT, encodeProjectDir(directory));
  if (!existsSync(bucket)) return null;
  const rows: Array<{ id: string; mtime: number }> = [];
  for (const entry of readdirSync(bucket)) {
    if (!entry.startsWith("session-")) continue;
    const sessionDir = join(bucket, entry);
    if (!statSync(sessionDir).isDirectory()) continue;
    for (const file of readdirSync(sessionDir)) {
      if (!/^session\.v\d+\.jsonl\.zstd$/.test(file)) continue;
      rows.push({ id: entry, mtime: statSync(join(sessionDir, file)).mtimeMs });
    }
  }
  rows.sort((left, right) => right.mtime - left.mtime);
  return rows.length > 0 ? rows[0]!.id : null;
}

function decodeLog(path: string): RawEvent[] {
  const text = execFileSync("zstd", ["-dc", path], {
    encoding: "utf8",
    timeout: 30_000,
    maxBuffer: 1024 * 1024 * 1024,
  });
  return text
    .split("\n")
    .filter((line) => line.trim() !== "")
    .map((line) => JSON.parse(line) as RawEvent);
}

function textOf(content: unknown): string {
  if (!Array.isArray(content)) return "";
  return content
    .flatMap((block) => {
      if (typeof block !== "object" || block === null) return [];
      const typed = block as { type?: unknown; text?: unknown };
      return typed.type === "text" ? [String(typed.text ?? "")] : [];
    })
    .join("\n\n");
}

export function transcriptForSession(sessionId: string): SessionTranscript {
  const logPath = sessionLogPath(sessionId);
  if (logPath === null) {
    throw new Error(`no DSH session log found for ${sessionId} under ${SESSIONS_ROOT}`);
  }
  const events = decodeLog(logPath);
  const header = events.find(
    (event) => event.type === "session" && typeof (event as unknown as { id?: unknown }).id === "string",
  ) as unknown as { id: string; cwd?: string; createdAt?: number } | undefined;
  const headerId = header?.id ?? sessionId;
  const cwd = header?.cwd ?? null;
  const created = header?.createdAt ?? null;
  let title: string | null = null;
  for (const event of events) {
    if (event.type === "session/title" && typeof event.data?.title === "string") title = event.data.title;
  }

  const messages: FetchedMessage[] = [];
  for (const event of events) {
    const data = event.data ?? {};
    if (event.type === "user/message") {
      const source = data.source as { kind?: string } | undefined;
      if (source?.kind !== "user") continue;
      const id = typeof data.id === "string" ? data.id : "";
      const text = textOf(data.content);
      if (id === "" || text === "") continue;
      messages.push({ id, seq: 0, role: "user", created_ms: event.time ?? null, text });
    } else if (event.type === "assistant/message") {
      const message = data.message as { id?: string; content?: unknown } | undefined;
      const id = typeof message?.id === "string" ? message.id : "";
      const text = textOf(message?.content);
      if (id === "" || text === "") continue;
      messages.push({ id, seq: 0, role: "assistant", created_ms: event.time ?? null, text });
    }
  }
  messages.forEach((message, position) => {
    message.seq = position + 1;
  });

  const updated = messages.length > 0 ? messages[messages.length - 1]!.created_ms : created;
  return {
    session: { id: headerId, title, directory: cwd, project_id: null, created_ms: created, updated_ms: updated },
    messages,
  };
}

function usage(): void {
  console.error("usage: fetch-session.ts <session-id> | --project <dir> [--out <path>]");
}

function runCli(): void {
  const argv = process.argv.slice(2);
  let sessionId: string | undefined;
  let projectDir: string | undefined;
  let outPath: string | undefined;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--project") {
      projectDir = argv[i + 1];
      i += 1;
    } else if (arg === "--out") {
      outPath = argv[i + 1];
      i += 1;
    } else if (arg !== undefined && !arg.startsWith("-")) {
      sessionId = arg;
    }
  }

  if (sessionId === undefined && projectDir === undefined) {
    usage();
    process.exitCode = 1;
    return;
  }

  const resolved = sessionId ?? latestSessionForProject(projectDir ?? "") ?? undefined;
  if (resolved === undefined) {
    console.error(`no session found for project ${projectDir}`);
    process.exitCode = 1;
    return;
  }

  const transcript = transcriptForSession(resolved);
  if (outPath !== undefined) {
    writeFileSync(outPath, `${JSON.stringify(transcript, null, 2)}\n`, "utf8");
  } else {
    console.log(JSON.stringify(transcript, null, 2));
  }
}

const isMain = process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  runCli();
}
