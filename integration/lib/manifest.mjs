/**
 * Pinned integration fixture manifest for INT-001 (spec §10.2, SD-09).
 * Pure data only: no I/O, no package imports.
 */

export const PLUGIN_ID = '@local/dsh-files-tab';
export const PROFILE_NAME = 'hai-files-tab-fixture';
export const SESSIONS_ROOT = 'sessions';
export const WORKSPACE_UNIT = { name: 'workspace', version: 2 };

/** The six pinned fixture session logs (byte-identical copies; FIX-3c is not listed in workspace.json). */
export const FIXTURES = [
  {
    id: 'FIX-1',
    sessionId: 'session-f027af7b-ffb0-44d2-bde6-b407af1893ad',
    projectKey: '--home-rohan-1_Projects-dsh_ios_app--',
    sha256: '1887bf15b1e0bb1818cbfc1fa5175240d6d58263d415f08bd762c6a4eefd6ecc',
    bytes: 963736,
    cwd: '/home/rohan/1_Projects/dsh_ios_app',
    title: 'DeepSeek harness features and use cases',
    workspaceListed: true,
  },
  {
    id: 'FIX-2',
    sessionId: 'session-d1225ddc-6cef-49da-a690-91539bb351fa',
    projectKey: '--home-rohan-1_Projects-lightwell--',
    sha256: 'cfcbde61acd7a44e9b509e78d5672ddc7301a171272edd26fbe6f7c9c45bcbfe',
    bytes: 2254590,
    cwd: '/home/rohan/1_Projects/lightwell',
    title: 'Reading recent Telegram voice notes',
    workspaceListed: true,
  },
  {
    id: 'FIX-3a',
    sessionId: 'session-157218c4-2366-40b3-8398-e6520e1df759',
    projectKey: '--home-rohan-1_Projects-lightwell--',
    sha256: '0981f54faf1df3435f36d1c52604b285e5ec3d3fec4749a50542eb9214230aad',
    bytes: 437614,
    cwd: '/home/rohan/1_Projects/lightwell',
    title: 'Pulling meeting minutes for information sources',
    workspaceListed: true,
  },
  {
    id: 'FIX-3b',
    sessionId: 'session-b072e824-afbf-49e3-b7cc-ddda6aa36924',
    projectKey: '--home-rohan-1_Projects-lightwell--',
    sha256: '725fdf120d743808bd18f2a3b7fde80dd231b56470d6dbdb9495788efb0f16c2',
    bytes: 1405612,
    cwd: '/home/rohan/1_Projects/lightwell',
    title: 'Pulling meeting minutes for information sources (1)',
    workspaceListed: true,
  },
  {
    id: 'FIX-3c',
    sessionId: '37f5a024-6fba-48a6-abab-82389aa1dae7',
    projectKey: '--home-rohan-1_Projects-lightwell--',
    sha256: '472b9bc1e4a4578b3f8f56920979ea86daa5ed6302b5c7d64d030115db7628a8',
    bytes: 216281,
    cwd: '/home/rohan/1_Projects/lightwell',
    title: 'READ-ONLY recon. Do not modify',
    workspaceListed: false,
  },
  {
    id: 'FIX-4',
    sessionId: 'session-89eaa811-f448-480e-a221-7d78c7c00567',
    projectKey: '--home-rohan-1_Projects-lightwell--',
    sha256: 'cac31e5ec109ff7cfc6328abd3b0b2bc8fb03b71eeeb5bf7b552ed670780cbf8',
    bytes: 49574,
    cwd: '/home/rohan/1_Projects/lightwell',
    title: 'Locating lightwell-meeting-minutes.com codebase',
    workspaceListed: true,
  },
];

/** Pinned storages/workspace.json v2 document (spec §10.2). FIX-3c is staged but not listed. */
export const WORKSPACE_DOC = {
  unit: WORKSPACE_UNIT,
  global: {
    initialized: true,
    workspaceIds: [
      '1f0b7c1e-5a2d-4e3f-9b6a-0c1d2e3f4a51',
      '2a1c8d2f-6b3e-4f40-8c7b-1d2e3f405162',
    ],
    archivedSessionIds: [],
    pinnedSessionIds: [],
    defaultWorkspaceId: '1f0b7c1e-5a2d-4e3f-9b6a-0c1d2e3f4a51',
  },
  tables: {
    workspaces: {
      '1f0b7c1e-5a2d-4e3f-9b6a-0c1d2e3f4a51': {
        path: '/home/rohan/1_Projects/dsh_ios_app',
        title: 'dsh_ios_app',
        sessionIds: ['session-f027af7b-ffb0-44d2-bde6-b407af1893ad'],
        createdAt: '2026-10-22T00:00:00.000Z',
        updatedAt: '2026-10-22T00:00:00.000Z',
      },
      '2a1c8d2f-6b3e-4f40-8c7b-1d2e3f405162': {
        path: '/home/rohan/1_Projects/lightwell',
        title: 'lightwell',
        sessionIds: [
          'session-d1225ddc-6cef-49da-a690-91539bb351fa',
          'session-157218c4-2366-40b3-8398-e6520e1df759',
          'session-b072e824-afbf-49e3-b7cc-ddda6aa36924',
          'session-89eaa811-f448-480e-a221-7d78c7c00567',
        ],
        createdAt: '2026-10-22T00:00:00.000Z',
        updatedAt: '2026-10-22T00:00:00.000Z',
      },
    },
  },
};

/** Referenced declared files (existence + hash recorded by the provisioner; ASM-007). */
export const REFERENCED_FILES = [
  {
    path: '/home/rohan/1_Projects/dsh_ios_app/docs/research/RESEARCH_deepseek_harness.md',
    sha256: '9901f9930058b6e43e49f1f4198848da9fbe4c7a6dfafc58e58560b289416db0',
    bytes: 110268,
  },
  {
    path: '/tmp/term_evidence.png',
    sha256: '7cbcc3de7b119d427ed540c5aedd7a8db15b6a3e8d872a94d28dd088a3e939a1',
    bytes: 286642,
  },
  {
    path: '/tmp/slack_preview.png',
    sha256: '18cee3da6906077fc2870493035f027a70c6ac40eb3c489be2e6b0c90d626fa7',
    bytes: 194955,
  },
  {
    path: '/tmp/lw/ef-bakeoff-waterfall.html',
    sha256: '53b9e536e4ba027b83fe56ba38d1932fc8f5437c6f99cd72ddf3d4a80e1ba739',
    bytes: 32069,
  },
  {
    path: '/tmp/lw/shiv_sheet.xlsx',
    sha256: '83ad47c39adff876911f05f6451d2de3ac2ab049b02587d02ed6e2c7d459372f',
    bytes: 71801,
  },
  {
    path: '/tmp/lw/two-sink-decomposition.md',
    sha256: 'dfeca64249dcc0b5a81be3ac925ea75408978832b0d83cc3ae48e1a548b9c043',
    bytes: 9548,
  },
];

/** Expected folded row sets (render order), spec §10.2. */
export const EXPECTED_ROWS = {
  'FIX-1': [
    {
      path: 'docs/research/RESEARCH_deepseek_harness.md',
      seq: 689,
      index: 1,
      description:
        'Same file (structure verified: TL;DR → Overview → 16 Key Findings → Design Decisions → Eliminated Options → Next Challenge → Practical Guide → 30 Gotchas → Hardware → Next Steps → Appendices A–E → 36 source groups)',
    },
  ],
  'FIX-2': [
    {
      path: '/tmp/term_evidence.png',
      seq: 902,
      index: 0,
      description:
        'Live-run evidence — real claude opus cost events + usage.json on the ai-lightwell factory node',
    },
    {
      path: '/tmp/slack_preview.png',
      seq: 863,
      index: 0,
      description:
        "Slack render preview — cost-tracking update as a reply under Shiv's v0.5.0 cut in #lw-integration-grp",
    },
  ],
  'FIX-3a': [
    { path: '/tmp/lw/shiv_sheet.xlsx', seq: 323, index: 1 },
    { path: '/tmp/lw/ef-bakeoff-waterfall.html', seq: 323, index: 0 },
  ],
  'FIX-3b': [
    { path: '/tmp/lw/sankey_qa.png', seq: 896, index: 0 },
    { path: '/tmp/lw/report_site/index.html', seq: 862, index: 0 },
    { path: '/tmp/lw/known_repos_additions.yaml', seq: 794, index: 0 },
    { path: '/tmp/lw/sankey.svg', seq: 696, index: 1 },
    { path: '/tmp/lw/remediation-rootcause-draft.md', seq: 360, index: 0 },
    { path: '/tmp/lw/shiv_sheet.xlsx', seq: 321, index: 1 },
    { path: '/tmp/lw/ef-bakeoff-waterfall.html', seq: 321, index: 0 },
  ],
  'FIX-4': [],
};

/** Paths that must not leak between FIX-3a/FIX-3b (spec §10.2). */
export const FIX3B_ONLY_PATHS = [
  '/tmp/lw/report_site/index.html',
  '/tmp/lw/sankey.svg',
  '/tmp/lw/remediation-rootcause-draft.md',
  '/tmp/lw/known_repos_additions.yaml',
  '/tmp/lw/sankey_qa.png',
];
export const FIX3C_ONLY_PATH = '/tmp/lw/two-sink-decomposition.md';

/** Shipped preview heading that proves the markdown preview body rendered (spec T-I-04). */
export const FIX1_PREVIEW_HEADING = 'DeepSeek Harness (dsh) — Deep Research Report';

/** Copy that proves the visible status/empty surfaces (spec §6.7). */
export const COPY = {
  emptyTitle: 'No files presented in this session yet.',
  emptyHint: 'Files declared with the present tool appear here.',
  backfillRunning: 'Loading older files…',
  backfillIncomplete: 'Some older files may be missing.',
  previewError: 'Could not open this file.',
};

/** Model-completion endpoints that must never appear (spec T-I-09). */
export const MODEL_ENDPOINT_SUFFIXES = [
  '/chat/completions',
  '/completions',
  '/responses',
  '/messages',
  '/generateContent',
];

/** G-5 screenshot list (spec G-5 pass text). */
export const SCREENSHOTS = [
  'fix1-rows.png',
  'fix1-preview.png',
  'fix1-activation-click.png',
  'fix1-activation-enter.png',
  'fix1-activation-space.png',
  'fix2-before-backfill.png',
  'fix2-after-backfill.png',
  'fix2-restored-mount.png',
  'fix4-empty.png',
  'fix3a-scope.png',
  'fix3b-scope.png',
];

/** Fixtures the UI runner opens (FIX-3c is unit-only; the shipped sidebar hides subagent sessions). */
export const UI_FIXTURES = FIXTURES.filter((fixture) => fixture.workspaceListed);

/** Session id helpers used by the UI runner. */
export const SESSION = Object.fromEntries(FIXTURES.map((fixture) => [fixture.id, fixture.sessionId]));
