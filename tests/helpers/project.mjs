import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** The plugin package root (the execution worktree, tests live two levels below it). */
export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

/** Read one file from the plugin package root. */
export function readProjectFile(name) {
  return readFileSync(join(ROOT, name), 'utf8');
}

/** The hand-written client module source, read once for the whole test file. */
export const CLIENT_SOURCE = readProjectFile('client.js');
